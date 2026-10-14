package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateResolveResult;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link TemplateResolverService} 单测：命中启用变体、locale 大小写不敏感、无变体回退基线并标识 fallback、
 * 仅停用变体不回退命中、模板不存在 404、locale 为空参数错误。
 */
class TemplateResolverServiceTest {

    private static final Long TEMPLATE_ID = 1L;

    private TemplateMasterRepository masterRepository;
    private TemplateLocaleVariantRepository variantRepository;
    private TemplateResolverService service;

    @BeforeEach
    void setUp() {
        masterRepository = mock(TemplateMasterRepository.class);
        variantRepository = mock(TemplateLocaleVariantRepository.class);
        service = new TemplateResolverService(masterRepository, variantRepository);

        TemplateMaster master = new TemplateMaster();
        master.setId(TEMPLATE_ID);
        master.setCode("TPL-001");
        master.setName("主模板");
        master.setBaselineTitle("基线标题");
        master.setBaselineContent("基线正文");
        master.setBaselineVersionNo(4);
        when(masterRepository.findByIdAndDeletedFalse(TEMPLATE_ID)).thenReturn(Optional.of(master));
    }

    @Test
    void resolveRejectsNullTemplateId() {
        assertThatThrownBy(() -> service.resolve(null, "zh-CN"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("主模板ID不能为空");
    }

    @Test
    void resolveRejectsBlankLocale() {
        assertThatThrownBy(() -> service.resolve(TEMPLATE_ID, "   "))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("语言不能为空");
    }

    @Test
    void resolveThrows404WhenTemplateNotFound() {
        when(masterRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.resolve(404L, "zh-CN"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("主模板不存在");
    }

    @Test
    void resolveHitsEnabledLocaleVariant() {
        when(variantRepository.findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                TEMPLATE_ID, TemplateLocaleVariant.STATUS_ENABLED))
                .thenReturn(List.of(variant(30L, "en-US", 2, "英文标题", "English body")));

        TemplateResolveResult result = service.resolve(TEMPLATE_ID, "en-US");

        assertThat(result.isFallback()).isFalse();
        assertThat(result.getSource()).isEqualTo("LOCALE_VARIANT");
        assertThat(result.getVariantId()).isEqualTo(30L);
        assertThat(result.getVersionNo()).isEqualTo(2);
        assertThat(result.getTitle()).isEqualTo("英文标题");
        assertThat(result.getContent()).isEqualTo("English body");
        assertThat(result.getTemplateCode()).isEqualTo("TPL-001");
    }

    @Test
    void resolveMatchesLocaleCaseInsensitively() {
        when(variantRepository.findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                TEMPLATE_ID, TemplateLocaleVariant.STATUS_ENABLED))
                .thenReturn(List.of(variant(31L, "zh-CN", 1, "中文标题", "中文正文")));

        TemplateResolveResult result = service.resolve(TEMPLATE_ID, "zh-cn");

        assertThat(result.isFallback()).isFalse();
        assertThat(result.getVariantId()).isEqualTo(31L);
        assertThat(result.getLocale()).isEqualTo("zh-cn");
    }

    @Test
    void resolveFallsBackToBaselineWhenNoEnabledVariant() {
        when(variantRepository.findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                TEMPLATE_ID, TemplateLocaleVariant.STATUS_ENABLED))
                .thenReturn(List.of());

        TemplateResolveResult result = service.resolve(TEMPLATE_ID, "de-DE");

        assertThat(result.isFallback()).isTrue();
        assertThat(result.getSource()).isEqualTo("MASTER_BASELINE");
        assertThat(result.getVariantId()).isNull();
        assertThat(result.getVersionNo()).isEqualTo(4);
        assertThat(result.getTitle()).isEqualTo("基线标题");
        assertThat(result.getContent()).isEqualTo("基线正文");
    }

    @Test
    void resolveIgnoresDisabledVariantAndFallsBack() {
        // 数据库里只有一条停用变体：解析只查「启用」状态，因此查不到 → 回退基线
        when(variantRepository.findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                TEMPLATE_ID, TemplateLocaleVariant.STATUS_ENABLED))
                .thenReturn(List.of());
        when(variantRepository.findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                TEMPLATE_ID, TemplateLocaleVariant.STATUS_DISABLED))
                .thenReturn(List.of(variant(32L, "zh-CN", 1, "停用标题", "停用正文")));

        TemplateResolveResult result = service.resolve(TEMPLATE_ID, "zh-CN");

        assertThat(result.isFallback()).isTrue();
        assertThat(result.getContent()).isEqualTo("基线正文");
        // 仅以「启用」状态查询，绝不以停用状态查询
        verify(variantRepository).findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                eq(TEMPLATE_ID), eq(TemplateLocaleVariant.STATUS_ENABLED));
        verify(variantRepository, never()).findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                anyLong(), eq(TemplateLocaleVariant.STATUS_DISABLED));
    }

    // ==================== helpers ====================

    private TemplateLocaleVariant variant(Long id, String locale, int versionNo, String title, String content) {
        TemplateLocaleVariant variant = new TemplateLocaleVariant();
        variant.setId(id);
        variant.setTemplateId(TEMPLATE_ID);
        variant.setLocale(locale);
        variant.setTitle(title);
        variant.setContent(content);
        variant.setVersionNo(versionNo);
        variant.setStatus(TemplateLocaleVariant.STATUS_ENABLED);
        variant.setDeleted(false);
        return variant;
    }
}
