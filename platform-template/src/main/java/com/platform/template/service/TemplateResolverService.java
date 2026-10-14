package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateResolveResult;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 模板内容解析服务（平台底座）。
 *
 * <p>给定主模板 + locale，解析最终应使用的内容：</p>
 * <ol>
 *   <li>命中该 locale 的<b>启用中</b>变体（locale 大小写不敏感，取版本号最大者）；</li>
 *   <li>否则回退到主模板基线内容，并标识 {@code fallback=true}。</li>
 * </ol>
 * <p>该服务供上层业务（合同起草等）按辖区/语言自动选版本，平台侧不含任何业务概念。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TemplateResolverService {

    private final TemplateMasterRepository masterRepository;
    private final TemplateLocaleVariantRepository variantRepository;

    /** 解析主模板在指定 locale 下应使用的内容 */
    @Transactional(readOnly = true)
    public TemplateResolveResult resolve(Long templateId, String locale) {
        if (templateId == null) {
            throw BusinessException.badRequest("主模板ID不能为空");
        }
        if (locale == null || locale.isBlank()) {
            throw BusinessException.badRequest("语言不能为空");
        }
        TemplateMaster master = masterRepository.findByIdAndDeletedFalse(templateId)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
        String normalized = locale.trim();

        List<TemplateLocaleVariant> enabled = variantRepository
                .findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
                        templateId, TemplateLocaleVariant.STATUS_ENABLED);
        Optional<TemplateLocaleVariant> hit = enabled.stream()
                .filter(variant -> variant.getLocale() != null && variant.getLocale().equalsIgnoreCase(normalized))
                .findFirst();

        TemplateResolveResult result = new TemplateResolveResult();
        result.setTemplateId(master.getId());
        result.setTemplateCode(master.getCode());
        result.setTemplateName(master.getName());
        result.setLocale(normalized);

        if (hit.isPresent()) {
            TemplateLocaleVariant variant = hit.get();
            result.setTitle(variant.getTitle());
            result.setContent(variant.getContent());
            result.setFallback(false);
            result.setSource("LOCALE_VARIANT");
            result.setVariantId(variant.getId());
            result.setVersionNo(variant.getVersionNo());
            log.info("模板解析命中 locale 变体: templateId={}, locale={}, variantId={}",
                    templateId, normalized, variant.getId());
        } else {
            result.setTitle(master.getBaselineTitle());
            result.setContent(master.getBaselineContent());
            result.setFallback(true);
            result.setSource("MASTER_BASELINE");
            result.setVariantId(null);
            result.setVersionNo(master.getBaselineVersionNo());
            log.info("模板解析回退主模板基线: templateId={}, locale={}", templateId, normalized);
        }
        return result;
    }
}
