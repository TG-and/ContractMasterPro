package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateVariantRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.entity.TemplateVariantVersion;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import com.platform.template.repository.TemplateVariantVersionRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link TemplateLocaleVariantService} 单测：字段必填、同 locale 唯一启用、保存即快照且版本递增、
 * 回滚产生新版本且不篡改历史、状态流转、逻辑删除。
 */
class TemplateLocaleVariantServiceTest {

    private static final Long TEMPLATE_ID = 1L;

    private TemplateLocaleVariantRepository variantRepository;
    private TemplateMasterRepository masterRepository;
    private TemplateVariantVersionRepository versionRepository;
    private TemplateLocaleVariantService service;

    @BeforeEach
    void setUp() {
        variantRepository = mock(TemplateLocaleVariantRepository.class);
        masterRepository = mock(TemplateMasterRepository.class);
        versionRepository = mock(TemplateVariantVersionRepository.class);
        service = new TemplateLocaleVariantService(variantRepository, masterRepository, versionRepository);

        TemplateMaster master = new TemplateMaster();
        master.setId(TEMPLATE_ID);
        master.setCode("TPL-001");
        master.setName("主模板");
        when(masterRepository.findByIdAndDeletedFalse(TEMPLATE_ID)).thenReturn(Optional.of(master));
    }

    // ==================== 新增校验 ====================

    @Test
    void createRejectsMissingLocale() {
        TemplateVariantRequest request = request("  ", "标题", "正文", null);
        assertThatThrownBy(() -> service.create(TEMPLATE_ID, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("语言不能为空");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    @Test
    void createRejectsMissingTitle() {
        TemplateVariantRequest request = request("zh-CN", "  ", "正文", null);
        assertThatThrownBy(() -> service.create(TEMPLATE_ID, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("变体标题不能为空");
    }

    @Test
    void createRejectsMissingContent() {
        TemplateVariantRequest request = request("zh-CN", "标题", null, null);
        assertThatThrownBy(() -> service.create(TEMPLATE_ID, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("变体正文不能为空");
    }

    @Test
    void createRejectsDuplicateEnabledLocale() {
        TemplateVariantRequest request = request("zh-CN", "标题", "正文",
                TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalse(
                TEMPLATE_ID, "zh-CN", TemplateLocaleVariant.STATUS_ENABLED)).thenReturn(true);

        assertThatThrownBy(() -> service.create(TEMPLATE_ID, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("该语言下已存在启用中的变体");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    @Test
    void createSavesAndWritesInitialSnapshot() {
        TemplateVariantRequest request = request("zh-CN", "  中文标题  ", "中文正文",
                TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalse(
                TEMPLATE_ID, "zh-CN", TemplateLocaleVariant.STATUS_ENABLED)).thenReturn(false);
        when(variantRepository.save(any(TemplateLocaleVariant.class))).thenAnswer(invocation -> {
            TemplateLocaleVariant variant = invocation.getArgument(0);
            variant.setId(100L);
            return variant;
        });

        TemplateLocaleVariant created = service.create(TEMPLATE_ID, request);

        assertThat(created.getVersionNo()).isEqualTo(1);
        assertThat(created.getStatus()).isEqualTo(TemplateLocaleVariant.STATUS_ENABLED);
        assertThat(created.getTitle()).isEqualTo("中文标题");

        ArgumentCaptor<TemplateVariantVersion> captor =
                ArgumentCaptor.forClass(TemplateVariantVersion.class);
        verify(versionRepository).save(captor.capture());
        TemplateVariantVersion snapshot = captor.getValue();
        assertThat(snapshot.getVariantId()).isEqualTo(100L);
        assertThat(snapshot.getTemplateId()).isEqualTo(TEMPLATE_ID);
        assertThat(snapshot.getVersionNo()).isEqualTo(1);
        assertThat(snapshot.getChangeType()).isEqualTo("CREATE");
        assertThat(snapshot.getTitle()).isEqualTo("中文标题");
        assertThat(snapshot.getContent()).isEqualTo("中文正文");
    }

    // ==================== 修改：版本递增 + 快照 ====================

    @Test
    void updateIncrementsVersionAndWritesSnapshot() {
        TemplateLocaleVariant existing = existing(10L, "zh-CN", 1, TemplateLocaleVariant.STATUS_DRAFT);
        when(variantRepository.findByIdAndDeletedFalse(10L)).thenReturn(Optional.of(existing));
        when(variantRepository.save(any(TemplateLocaleVariant.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateVariantRequest request = request("zh-CN", "新标题", "新正文", null);
        TemplateLocaleVariant updated = service.update(10L, request);

        assertThat(updated.getVersionNo()).isEqualTo(2);
        assertThat(updated.getTitle()).isEqualTo("新标题");

        ArgumentCaptor<TemplateVariantVersion> captor =
                ArgumentCaptor.forClass(TemplateVariantVersion.class);
        verify(versionRepository).save(captor.capture());
        assertThat(captor.getValue().getVersionNo()).isEqualTo(2);
        assertThat(captor.getValue().getChangeType()).isEqualTo("UPDATE");
        assertThat(captor.getValue().getContent()).isEqualTo("新正文");
    }

    @Test
    void updateRejectsDuplicateEnabledLocaleExcludingSelf() {
        TemplateLocaleVariant existing = existing(10L, "zh-CN", 1, TemplateLocaleVariant.STATUS_DRAFT);
        when(variantRepository.findByIdAndDeletedFalse(10L)).thenReturn(Optional.of(existing));
        when(variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
                TEMPLATE_ID, "zh-CN", TemplateLocaleVariant.STATUS_ENABLED, 10L)).thenReturn(true);

        TemplateVariantRequest request = request("zh-CN", "标题", "正文",
                TemplateLocaleVariant.STATUS_ENABLED);
        assertThatThrownBy(() -> service.update(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("该语言下已存在启用中的变体");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    // ==================== 状态流转 ====================

    @Test
    void updateStatusRejectsInvalidValue() {
        assertThatThrownBy(() -> service.updateStatus(10L, 9))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("状态值非法");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    @Test
    void updateStatusToEnabledRejectsDuplicate() {
        TemplateLocaleVariant existing = existing(10L, "zh-CN", 1, TemplateLocaleVariant.STATUS_DRAFT);
        when(variantRepository.findByIdAndDeletedFalse(10L)).thenReturn(Optional.of(existing));
        when(variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
                TEMPLATE_ID, "zh-CN", TemplateLocaleVariant.STATUS_ENABLED, 10L)).thenReturn(true);

        assertThatThrownBy(() -> service.updateStatus(10L, TemplateLocaleVariant.STATUS_ENABLED))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("该语言下已存在启用中的变体");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    @Test
    void updateStatusToEnabledSavesWhenUniqueCheckPasses() {
        TemplateLocaleVariant existing = existing(10L, "zh-CN", 1, TemplateLocaleVariant.STATUS_DRAFT);
        when(variantRepository.findByIdAndDeletedFalse(10L)).thenReturn(Optional.of(existing));
        when(variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
                TEMPLATE_ID, "zh-CN", TemplateLocaleVariant.STATUS_ENABLED, 10L)).thenReturn(false);
        when(variantRepository.save(any(TemplateLocaleVariant.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateLocaleVariant enabled = service.updateStatus(10L, TemplateLocaleVariant.STATUS_ENABLED);

        assertThat(enabled.getStatus()).isEqualTo(TemplateLocaleVariant.STATUS_ENABLED);
        // 状态流转不写内容快照
        verify(versionRepository, never()).save(any(TemplateVariantVersion.class));
    }

    // ==================== 回滚 ====================

    @Test
    void rollbackCreatesNewVersionAndNeverMutatesHistory() {
        TemplateLocaleVariant variant = existing(20L, "zh-CN", 3, TemplateLocaleVariant.STATUS_ENABLED);
        variant.setTitle("当前标题");
        variant.setContent("当前正文");
        TemplateVariantVersion target = snapshot(20L, 1, "旧标题", "旧正文");

        when(variantRepository.findByIdAndDeletedFalse(20L)).thenReturn(Optional.of(variant));
        when(versionRepository.findFirstByVariantIdAndVersionNo(20L, 1)).thenReturn(Optional.of(target));
        when(variantRepository.save(any(TemplateLocaleVariant.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateLocaleVariant rolledBack = service.rollback(20L, 1);

        // 变体内容回到目标版本，但版本号递增（产生新版本）
        assertThat(rolledBack.getVersionNo()).isEqualTo(4);
        assertThat(rolledBack.getTitle()).isEqualTo("旧标题");
        assertThat(rolledBack.getContent()).isEqualTo("旧正文");

        ArgumentCaptor<TemplateVariantVersion> captor =
                ArgumentCaptor.forClass(TemplateVariantVersion.class);
        verify(versionRepository).save(captor.capture());
        TemplateVariantVersion newSnapshot = captor.getValue();
        assertThat(newSnapshot.getVersionNo()).isEqualTo(4);
        assertThat(newSnapshot.getChangeType()).isEqualTo("ROLLBACK");
        assertThat(newSnapshot.getTitle()).isEqualTo("旧标题");
        assertThat(newSnapshot.getContent()).isEqualTo("旧正文");

        // 历史快照对象本身未被篡改，且没有任何删除/覆盖写操作
        assertThat(target.getVersionNo()).isEqualTo(1);
        assertThat(target.getTitle()).isEqualTo("旧标题");
        assertThat(target.getContent()).isEqualTo("旧正文");
        verify(versionRepository, never()).delete(any(TemplateVariantVersion.class));
        verify(versionRepository, never()).deleteById(anyLong());
    }

    @Test
    void rollbackRejectsUnknownVersion() {
        TemplateLocaleVariant variant = existing(20L, "zh-CN", 3, TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.findByIdAndDeletedFalse(20L)).thenReturn(Optional.of(variant));
        when(versionRepository.findFirstByVariantIdAndVersionNo(20L, 99)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.rollback(20L, 99))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("历史版本不存在");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    // ==================== 历史查询 / 删除 ====================

    @Test
    void listVersionsDelegatesAndRejectsMissingVariant() {
        TemplateLocaleVariant variant = existing(20L, "zh-CN", 2, TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.findByIdAndDeletedFalse(20L)).thenReturn(Optional.of(variant));
        TemplateVariantVersion v2 = snapshot(20L, 2, "标题2", "正文2");
        when(versionRepository.findByVariantIdOrderByVersionNoDesc(20L)).thenReturn(List.of(v2));

        List<TemplateVariantVersion> versions = service.listVersions(20L);

        assertThat(versions).containsExactly(v2);

        when(variantRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.listVersions(404L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板变体不存在");
    }

    @Test
    void getVersionThrowsWhenSnapshotMissing() {
        TemplateLocaleVariant variant = existing(20L, "zh-CN", 2, TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.findByIdAndDeletedFalse(20L)).thenReturn(Optional.of(variant));
        when(versionRepository.findFirstByVariantIdAndVersionNo(eq(20L), eq(5)))
                .thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getVersion(20L, 5))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("历史版本不存在");
    }

    @Test
    void deletePerformsLogicalDeleteNotPhysical() {
        TemplateLocaleVariant existing = existing(7L, "zh-CN", 1, TemplateLocaleVariant.STATUS_ENABLED);
        when(variantRepository.findByIdAndDeletedFalse(7L)).thenReturn(Optional.of(existing));
        when(variantRepository.save(any(TemplateLocaleVariant.class))).thenAnswer(invocation -> invocation.getArgument(0));

        service.delete(7L);

        assertThat(existing.getDeleted()).isTrue();
        assertThat(existing.getStatus()).isEqualTo(TemplateLocaleVariant.STATUS_DISABLED);
        verify(variantRepository).save(existing);
        verify(variantRepository, never()).delete(any(TemplateLocaleVariant.class));
        verify(variantRepository, never()).deleteById(anyLong());
    }

    @Test
    void getThrowsWhenVariantNotFound() {
        when(variantRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.get(404L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板变体不存在");
    }

    @Test
    void createRejectsWhenMasterNotFound() {
        when(masterRepository.findByIdAndDeletedFalse(TEMPLATE_ID)).thenReturn(Optional.empty());
        TemplateVariantRequest request = request("zh-CN", "标题", "正文", null);

        assertThatThrownBy(() -> service.create(TEMPLATE_ID, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("主模板不存在");
        verify(variantRepository, never()).save(any(TemplateLocaleVariant.class));
    }

    // ==================== helpers ====================

    private TemplateVariantRequest request(String locale, String title, String content, Integer status) {
        TemplateVariantRequest request = new TemplateVariantRequest();
        request.setLocale(locale);
        request.setTitle(title);
        request.setContent(content);
        request.setStatus(status);
        return request;
    }

    private TemplateLocaleVariant existing(Long id, String locale, int versionNo, int status) {
        TemplateLocaleVariant variant = new TemplateLocaleVariant();
        variant.setId(id);
        variant.setTemplateId(TEMPLATE_ID);
        variant.setLocale(locale);
        variant.setTitle("标题-" + id);
        variant.setContent("正文-" + id);
        variant.setVersionNo(versionNo);
        variant.setStatus(status);
        variant.setDeleted(false);
        return variant;
    }

    private TemplateVariantVersion snapshot(Long variantId, int versionNo, String title, String content) {
        TemplateVariantVersion snapshot = new TemplateVariantVersion();
        snapshot.setVariantId(variantId);
        snapshot.setTemplateId(TEMPLATE_ID);
        snapshot.setLocale("zh-CN");
        snapshot.setVersionNo(versionNo);
        snapshot.setTitle(title);
        snapshot.setContent(content);
        return snapshot;
    }
}
