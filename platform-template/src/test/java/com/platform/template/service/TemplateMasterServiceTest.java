package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateMasterRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link TemplateMasterService} 单测：编码唯一、必填校验、逻辑删除级联、启用/停用、基线版本递增、
 * 分页过滤委派。全部纯 Mockito，不启动 Spring 上下文。
 */
@SuppressWarnings("unchecked")
class TemplateMasterServiceTest {

    private TemplateMasterRepository masterRepository;
    private TemplateLocaleVariantRepository variantRepository;
    private TemplateMasterService service;

    @BeforeEach
    void setUp() {
        masterRepository = mock(TemplateMasterRepository.class);
        variantRepository = mock(TemplateLocaleVariantRepository.class);
        service = new TemplateMasterService(masterRepository, variantRepository);
    }

    // ==================== 新增校验 ====================

    @Test
    void createRejectsMissingCode() {
        assertThatThrownBy(() -> service.create(request("   ", "名称", null)))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板编码不能为空");
        verify(masterRepository, never()).save(any(TemplateMaster.class));
    }

    @Test
    void createRejectsMissingName() {
        assertThatThrownBy(() -> service.create(request("TPL-001", "  ", null)))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板名称不能为空");
        verify(masterRepository, never()).save(any(TemplateMaster.class));
    }

    @Test
    void createRejectsDuplicateCode() {
        when(masterRepository.existsByCodeAndDeletedFalse("TPL-001")).thenReturn(true);

        assertThatThrownBy(() -> service.create(request("TPL-001", "名称", null)))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板编码已存在");
        verify(masterRepository, never()).save(any(TemplateMaster.class));
    }

    @Test
    void createAppliesDefaultsAndSaves() {
        when(masterRepository.existsByCodeAndDeletedFalse("TPL-NEW")).thenReturn(false);
        when(masterRepository.save(any(TemplateMaster.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateMaster created = service.create(request("  TPL-NEW  ", "  标准模板  ", null));

        assertThat(created.getCode()).isEqualTo("TPL-NEW");
        assertThat(created.getName()).isEqualTo("标准模板");
        assertThat(created.getBaselineVersionNo()).isEqualTo(1);
        assertThat(created.getStatus()).isEqualTo(1);
        assertThat(created.getDeleted()).isFalse();
        verify(masterRepository).save(created);
    }

    // ==================== 修改 ====================

    @Test
    void updateRejectsDuplicateCodeExcludingSelf() {
        TemplateMaster existing = existing(5L, "TPL-OLD", 1);
        when(masterRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));
        when(masterRepository.existsByCodeAndDeletedFalseAndIdNot("TPL-DUP", 5L)).thenReturn(true);

        assertThatThrownBy(() -> service.update(5L, request("TPL-DUP", "名称", null)))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("模板编码已存在");
        verify(masterRepository, never()).save(any(TemplateMaster.class));
    }

    @Test
    void updateIncrementsBaselineVersionWhenBaselineChanges() {
        TemplateMaster existing = existing(5L, "TPL-001", 2);
        existing.setBaselineTitle("旧标题");
        existing.setBaselineContent("旧正文");
        when(masterRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));
        when(masterRepository.existsByCodeAndDeletedFalseAndIdNot("TPL-001", 5L)).thenReturn(false);
        when(masterRepository.save(any(TemplateMaster.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateMasterRequest change = request("TPL-001", "名称", "新正文");
        change.setBaselineTitle("旧标题");
        TemplateMaster updated = service.update(5L, change);

        assertThat(updated.getBaselineVersionNo()).isEqualTo(3);
        assertThat(updated.getBaselineContent()).isEqualTo("新正文");
    }

    @Test
    void updateKeepsBaselineVersionWhenBaselineUnchanged() {
        TemplateMaster existing = existing(5L, "TPL-001", 2);
        existing.setBaselineTitle("同一标题");
        existing.setBaselineContent("同一正文");
        when(masterRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));
        when(masterRepository.existsByCodeAndDeletedFalseAndIdNot("TPL-001", 5L)).thenReturn(false);
        when(masterRepository.save(any(TemplateMaster.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateMasterRequest same = request("TPL-001", "改名不改基线", "同一正文");
        same.setBaselineTitle("同一标题");
        TemplateMaster updated = service.update(5L, same);

        assertThat(updated.getBaselineVersionNo()).isEqualTo(2);
        assertThat(updated.getName()).isEqualTo("改名不改基线");
    }

    // ==================== 状态 ====================

    @Test
    void updateStatusRejectsInvalidValue() {
        assertThatThrownBy(() -> service.updateStatus(1L, 7))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("状态值非法");
        verify(masterRepository, never()).save(any(TemplateMaster.class));
    }

    @Test
    void updateStatusTogglesAndSaves() {
        TemplateMaster existing = existing(3L, "TPL-003", 1);
        when(masterRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(existing));
        when(masterRepository.save(any(TemplateMaster.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TemplateMaster toggled = service.updateStatus(3L, 0);

        assertThat(toggled.getStatus()).isZero();
        verify(masterRepository).save(existing);
    }

    // ==================== 逻辑删除 + 级联 ====================

    @Test
    void deletePerformsLogicalDeleteAndCascadesVariants() {
        TemplateMaster existing = existing(7L, "TPL-007", 1);
        TemplateLocaleVariant variant = new TemplateLocaleVariant();
        variant.setId(70L);
        variant.setTemplateId(7L);
        variant.setStatus(TemplateLocaleVariant.STATUS_ENABLED);
        when(masterRepository.findByIdAndDeletedFalse(7L)).thenReturn(Optional.of(existing));
        when(variantRepository.findByTemplateIdAndDeletedFalseOrderByLocaleAsc(7L))
                .thenReturn(List.of(variant));
        when(masterRepository.save(any(TemplateMaster.class))).thenAnswer(invocation -> invocation.getArgument(0));

        service.delete(7L);

        assertThat(existing.getDeleted()).isTrue();
        assertThat(existing.getStatus()).isZero();
        assertThat(variant.getDeleted()).isTrue();
        assertThat(variant.getStatus()).isEqualTo(TemplateLocaleVariant.STATUS_DISABLED);
        verify(masterRepository).save(existing);
        verify(variantRepository).saveAll(List.of(variant));
        verify(masterRepository, never()).delete(any(TemplateMaster.class));
        verify(masterRepository, never()).deleteById(anyLong());
    }

    @Test
    void getThrowsWhenMasterNotFound() {
        when(masterRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.get(404L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("主模板不存在");
    }

    // ==================== 过滤 ====================

    @Test
    void searchDelegatesToRepositoryWithSpecification() {
        TemplateMaster hit = existing(1L, "TPL-001", 1);
        Page<TemplateMaster> page = new PageImpl<>(List.of(hit));
        when(masterRepository.findAll(any(Specification.class), any(Pageable.class))).thenReturn(page);

        Page<TemplateMaster> result = service.search("nda", "合同", 1, PageRequest.of(0, 10));

        assertThat(result.getTotalElements()).isEqualTo(1);
        assertThat(result.getContent()).containsExactly(hit);
        verify(masterRepository).findAll(any(Specification.class), any(Pageable.class));
    }

    // ==================== helpers ====================

    private TemplateMasterRequest request(String code, String name, String baselineContent) {
        TemplateMasterRequest request = new TemplateMasterRequest();
        request.setCode(code);
        request.setName(name);
        request.setBaselineContent(baselineContent);
        return request;
    }

    private TemplateMaster existing(Long id, String code, int baselineVersionNo) {
        TemplateMaster master = new TemplateMaster();
        master.setId(id);
        master.setCode(code);
        master.setName("模板-" + code);
        master.setStatus(1);
        master.setBaselineVersionNo(baselineVersionNo);
        master.setDeleted(false);
        return master;
    }
}
