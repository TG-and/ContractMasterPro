package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateVariantRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.entity.TemplateVariantVersion;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import com.platform.template.repository.TemplateVariantVersionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 模板 locale 变体服务（平台底座）。
 *
 * <p>核心规则：</p>
 * <ul>
 *   <li><b>同 locale 唯一启用</b>：同一主模板下同一 locale 至多一个启用中变体，
 *       新增、修改、启停时都校验；草稿/停用变体可并存。</li>
 *   <li><b>保存即快照</b>：新增与修改都会写入一条历史快照并递增版本号；</li>
 *   <li><b>回滚不改历史</b>：回滚把目标版本内容复制为一个<b>新版本</b>，
 *       历史记录只增不改。</li>
 * </ul>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TemplateLocaleVariantService {

    private final TemplateLocaleVariantRepository variantRepository;
    private final TemplateMasterRepository masterRepository;
    private final TemplateVariantVersionRepository versionRepository;

    /** 某主模板下的变体列表（未删除） */
    @Transactional(readOnly = true)
    public List<TemplateLocaleVariant> listByTemplate(Long templateId) {
        requireMaster(templateId);
        return variantRepository.findByTemplateIdAndDeletedFalseOrderByLocaleAsc(templateId);
    }

    /** 变体详情（忽略已逻辑删除） */
    @Transactional(readOnly = true)
    public TemplateLocaleVariant get(Long id) {
        return variantRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("模板变体不存在"));
    }

    /** 新增变体：校验主模板存在、字段必填、同 locale 唯一启用；版本号从 1 开始并生成初始快照 */
    @Transactional
    public TemplateLocaleVariant create(Long templateId, TemplateVariantRequest request) {
        requireMaster(templateId);
        validate(request);
        String locale = normalizeLocale(request.getLocale());
        int status = request.getStatus() == null ? TemplateLocaleVariant.STATUS_DRAFT : request.getStatus();
        if (status == TemplateLocaleVariant.STATUS_ENABLED
                && variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalse(
                        templateId, locale, TemplateLocaleVariant.STATUS_ENABLED)) {
            throw BusinessException.badRequest("该语言下已存在启用中的变体，请先停用后再启用");
        }

        TemplateLocaleVariant variant = new TemplateLocaleVariant();
        variant.setTemplateId(templateId);
        variant.setLocale(locale);
        variant.setTitle(request.getTitle().trim());
        variant.setContent(request.getContent());
        variant.setStatus(status);
        variant.setVersionNo(1);
        variant.setChangeNote(trimToNull(request.getChangeNote()));
        TemplateLocaleVariant saved = variantRepository.save(variant);
        writeSnapshot(saved, "CREATE", saved.getChangeNote() == null ? "初始版本" : saved.getChangeNote());
        log.info("模板变体已创建: id={}, templateId={}, locale={}, status={}",
                saved.getId(), templateId, locale, status);
        return saved;
    }

    /** 修改变体：同 locale 唯一启用（排除自身）；保存即递增版本号并生成快照 */
    @Transactional
    public TemplateLocaleVariant update(Long id, TemplateVariantRequest request) {
        TemplateLocaleVariant variant = get(id);
        validate(request);
        String locale = normalizeLocale(request.getLocale());
        int status = request.getStatus() == null ? variant.getStatus() : request.getStatus();
        if (status == TemplateLocaleVariant.STATUS_ENABLED
                && variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
                        variant.getTemplateId(), locale, TemplateLocaleVariant.STATUS_ENABLED, id)) {
            throw BusinessException.badRequest("该语言下已存在启用中的变体，请先停用后再启用");
        }

        variant.setLocale(locale);
        variant.setTitle(request.getTitle().trim());
        variant.setContent(request.getContent());
        variant.setStatus(status);
        variant.setChangeNote(trimToNull(request.getChangeNote()));
        variant.setVersionNo((variant.getVersionNo() == null ? 1 : variant.getVersionNo()) + 1);
        TemplateLocaleVariant saved = variantRepository.save(variant);
        writeSnapshot(saved, "UPDATE", saved.getChangeNote());
        log.info("模板变体已更新: id={}, locale={}, versionNo={}", id, locale, saved.getVersionNo());
        return saved;
    }

    /**
     * 启用/停用/置草稿。不生成历史快照（快照只记录内容变化）。
     * 启用时校验同 locale 唯一启用。
     */
    @Transactional
    public TemplateLocaleVariant updateStatus(Long id, Integer status) {
        validateStatus(status);
        TemplateLocaleVariant variant = get(id);
        if (status == TemplateLocaleVariant.STATUS_ENABLED
                && variantRepository.existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
                        variant.getTemplateId(), variant.getLocale(),
                        TemplateLocaleVariant.STATUS_ENABLED, id)) {
            throw BusinessException.badRequest("该语言下已存在启用中的变体，请先停用后再启用");
        }
        variant.setStatus(status);
        return variantRepository.save(variant);
    }

    /** 逻辑删除变体 */
    @Transactional
    public void delete(Long id) {
        TemplateLocaleVariant variant = get(id);
        variant.setDeleted(true);
        variant.setStatus(TemplateLocaleVariant.STATUS_DISABLED);
        variantRepository.save(variant);
        log.info("模板变体已逻辑删除: id={}", id);
    }

    /** 变体历史版本列表（版本号倒序，最新在前） */
    @Transactional(readOnly = true)
    public List<TemplateVariantVersion> listVersions(Long variantId) {
        get(variantId);
        return versionRepository.findByVariantIdOrderByVersionNoDesc(variantId);
    }

    /** 查看指定历史版本内容 */
    @Transactional(readOnly = true)
    public TemplateVariantVersion getVersion(Long variantId, Integer versionNo) {
        get(variantId);
        if (versionNo == null) {
            throw BusinessException.badRequest("版本号不能为空");
        }
        return versionRepository.findFirstByVariantIdAndVersionNo(variantId, versionNo)
                .orElseThrow(() -> BusinessException.notFound("历史版本不存在"));
    }

    /**
     * 回滚到指定历史版本：把目标版本的标题/正文复制为<b>新版本</b>（版本号 = 当前 + 1），
     * 并写入一条 ROLLBACK 快照。历史记录保持不变。
     */
    @Transactional
    public TemplateLocaleVariant rollback(Long variantId, Integer versionNo) {
        TemplateLocaleVariant variant = get(variantId);
        if (versionNo == null) {
            throw BusinessException.badRequest("版本号不能为空");
        }
        TemplateVariantVersion target = versionRepository.findFirstByVariantIdAndVersionNo(variantId, versionNo)
                .orElseThrow(() -> BusinessException.notFound("历史版本不存在"));

        int oldVersion = variant.getVersionNo() == null ? 1 : variant.getVersionNo();
        int newVersion = oldVersion + 1;
        variant.setTitle(target.getTitle());
        variant.setContent(target.getContent());
        variant.setVersionNo(newVersion);
        variant.setChangeNote("回滚到版本 v" + versionNo);
        TemplateLocaleVariant saved = variantRepository.save(variant);
        writeSnapshot(saved, "ROLLBACK", saved.getChangeNote());
        log.info("模板变体已回滚: variantId={}, from={}, toVersion={}, newVersion={}",
                variantId, oldVersion, versionNo, newVersion);
        return saved;
    }

    /** 写入一条不可变历史快照 */
    private void writeSnapshot(TemplateLocaleVariant variant, String changeType, String changeNote) {
        TemplateVariantVersion snapshot = new TemplateVariantVersion();
        snapshot.setVariantId(variant.getId());
        snapshot.setTemplateId(variant.getTemplateId());
        snapshot.setLocale(variant.getLocale());
        snapshot.setTitle(variant.getTitle());
        snapshot.setContent(variant.getContent());
        snapshot.setChangeNote(changeNote);
        snapshot.setVersionNo(variant.getVersionNo());
        snapshot.setChangeType(changeType);
        snapshot.setOperatedBy(currentUser());
        snapshot.setOperatedTime(LocalDateTime.now());
        versionRepository.save(snapshot);
    }

    private TemplateMaster requireMaster(Long templateId) {
        if (templateId == null) {
            throw BusinessException.badRequest("主模板ID不能为空");
        }
        return masterRepository.findByIdAndDeletedFalse(templateId)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
    }

    private void validate(TemplateVariantRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (isBlank(request.getLocale())) {
            throw BusinessException.badRequest("语言不能为空");
        }
        if (isBlank(request.getTitle())) {
            throw BusinessException.badRequest("变体标题不能为空");
        }
        if (isBlank(request.getContent())) {
            throw BusinessException.badRequest("变体正文不能为空");
        }
        validateStatus(request.getStatus());
    }

    private void validateStatus(Integer status) {
        if (status != null
                && status != TemplateLocaleVariant.STATUS_ENABLED
                && status != TemplateLocaleVariant.STATUS_DISABLED
                && status != TemplateLocaleVariant.STATUS_DRAFT) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）/ 2（草稿）");
        }
    }

    private String normalizeLocale(String locale) {
        return locale == null ? null : locale.trim();
    }

    private String currentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            return "system";
        }
        return authentication.getName();
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
