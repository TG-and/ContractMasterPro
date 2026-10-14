package com.platform.template.service;

import com.platform.common.exception.BusinessException;
import com.platform.template.dto.TemplateMasterRequest;
import com.platform.template.entity.TemplateLocaleVariant;
import com.platform.template.entity.TemplateMaster;
import com.platform.template.repository.TemplateLocaleVariantRepository;
import com.platform.template.repository.TemplateMasterRepository;
import com.platform.template.repository.TemplateMasterSpecifications;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 主模板服务（平台底座）。
 *
 * <p>职责：主模板的分页检索、增删改、启用/停用。编码在「未删除」记录内唯一，
 * 删除采用逻辑删除并级联逻辑删除其下所有 locale 变体（避免出现悬挂变体）。
 * 基线版本号在基线标题/正文发生变化时递增。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TemplateMasterService {

    private final TemplateMasterRepository masterRepository;
    private final TemplateLocaleVariantRepository variantRepository;

    /** 分页检索：未删除 + 关键字/分类/状态过滤 */
    @Transactional(readOnly = true)
    public Page<TemplateMaster> search(String keyword, String category, Integer status, Pageable pageable) {
        Specification<TemplateMaster> spec = TemplateMasterSpecifications.notDeleted()
                .and(TemplateMasterSpecifications.keyword(keyword))
                .and(TemplateMasterSpecifications.category(category))
                .and(TemplateMasterSpecifications.status(status));
        return masterRepository.findAll(spec, pageable);
    }

    /** 主模板详情（忽略已逻辑删除） */
    @Transactional(readOnly = true)
    public TemplateMaster get(Long id) {
        return masterRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
    }

    /** 新增主模板：编码/名称必填、编码唯一 */
    @Transactional
    public TemplateMaster create(TemplateMasterRequest request) {
        validate(request);
        String code = request.getCode().trim();
        if (masterRepository.existsByCodeAndDeletedFalse(code)) {
            throw BusinessException.badRequest("模板编码已存在");
        }
        TemplateMaster master = new TemplateMaster();
        apply(master, request);
        master.setCode(code);
        master.setBaselineVersionNo(1);
        TemplateMaster saved = masterRepository.save(master);
        log.info("主模板已创建: id={}, code={}", saved.getId(), saved.getCode());
        return saved;
    }

    /** 修改主模板：编码唯一（排除自身）；基线内容变化时基线版本号递增 */
    @Transactional
    public TemplateMaster update(Long id, TemplateMasterRequest request) {
        TemplateMaster master = masterRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
        validate(request);
        String code = request.getCode().trim();
        if (masterRepository.existsByCodeAndDeletedFalseAndIdNot(code, id)) {
            throw BusinessException.badRequest("模板编码已存在");
        }
        boolean baselineChanged = !equalsNullSafe(master.getBaselineTitle(), trimToNull(request.getBaselineTitle()))
                || !equalsNullSafe(master.getBaselineContent(), request.getBaselineContent());
        apply(master, request);
        master.setCode(code);
        if (baselineChanged) {
            master.setBaselineVersionNo((master.getBaselineVersionNo() == null ? 1 : master.getBaselineVersionNo()) + 1);
        }
        TemplateMaster saved = masterRepository.save(master);
        log.info("主模板已更新: id={}, code={}, baselineVersionNo={}",
                id, saved.getCode(), saved.getBaselineVersionNo());
        return saved;
    }

    /** 启用/停用主模板 */
    @Transactional
    public TemplateMaster updateStatus(Long id, Integer status) {
        if (status == null || (status != 0 && status != 1)) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
        TemplateMaster master = masterRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
        master.setStatus(status);
        return masterRepository.save(master);
    }

    /** 逻辑删除主模板，并级联逻辑删除其下所有未删除的 locale 变体 */
    @Transactional
    public void delete(Long id) {
        TemplateMaster master = masterRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("主模板不存在"));
        master.setDeleted(true);
        master.setStatus(0);
        masterRepository.save(master);

        List<TemplateLocaleVariant> variants = variantRepository.findByTemplateIdAndDeletedFalseOrderByLocaleAsc(id);
        for (TemplateLocaleVariant variant : variants) {
            variant.setDeleted(true);
            variant.setStatus(TemplateLocaleVariant.STATUS_DISABLED);
        }
        if (!variants.isEmpty()) {
            variantRepository.saveAll(variants);
        }
        log.info("主模板已逻辑删除: id={}, 级联变体数={}", id, variants.size());
    }

    private void validate(TemplateMasterRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (isBlank(request.getCode())) {
            throw BusinessException.badRequest("模板编码不能为空");
        }
        if (isBlank(request.getName())) {
            throw BusinessException.badRequest("模板名称不能为空");
        }
        if (request.getStatus() != null && request.getStatus() != 0 && request.getStatus() != 1) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
    }

    private void apply(TemplateMaster master, TemplateMasterRequest request) {
        master.setName(request.getName().trim());
        master.setCategory(trimToNull(request.getCategory()));
        master.setBaselineTitle(trimToNull(request.getBaselineTitle()));
        master.setBaselineContent(request.getBaselineContent());
        master.setStatus(request.getStatus() == null ? 1 : request.getStatus());
        master.setRemark(trimToNull(request.getRemark()));
    }

    private boolean equalsNullSafe(String left, String right) {
        return left == null ? right == null : left.equals(right);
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
