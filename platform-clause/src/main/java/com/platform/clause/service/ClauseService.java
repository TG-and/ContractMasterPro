package com.platform.clause.service;

import com.platform.clause.dto.ClauseRequest;
import com.platform.clause.entity.Clause;
import com.platform.clause.repository.ClauseCategoryRepository;
import com.platform.clause.repository.ClauseRepository;
import com.platform.clause.repository.ClauseSpecifications;
import com.platform.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 可复用条款服务（平台底座）。
 *
 * <p>职责：条款的分页检索、增删改、启用/停用、复制为新版本。
 * 条款为平台级资产，不感知任何具体业务；删除采用逻辑删除。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ClauseService {

    private final ClauseRepository clauseRepository;
    private final ClauseCategoryRepository categoryRepository;

    /** 分页检索：未删除 + 关键字/分类/语言/辖区/状态过滤 */
    @Transactional(readOnly = true)
    public Page<Clause> search(String keyword, Long categoryId, String locale,
                               String jurisdiction, Integer status, Pageable pageable) {
        Specification<Clause> spec = ClauseSpecifications.notDeleted()
                .and(ClauseSpecifications.keyword(keyword))
                .and(ClauseSpecifications.categoryId(categoryId))
                .and(ClauseSpecifications.locale(locale))
                .and(ClauseSpecifications.jurisdiction(jurisdiction))
                .and(ClauseSpecifications.status(status));
        return clauseRepository.findAll(spec, pageable);
    }

    /** 条款详情（忽略已逻辑删除） */
    @Transactional(readOnly = true)
    public Clause get(Long id) {
        return clauseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("条款不存在"));
    }

    /** 新增条款：编号唯一、标题/正文/语言必填、分类存在性校验 */
    @Transactional
    public Clause create(ClauseRequest request) {
        validate(request);
        String clauseNo = request.getClauseNo().trim();
        if (clauseRepository.existsByClauseNoAndDeletedFalse(clauseNo)) {
            throw BusinessException.badRequest("条款编号已存在");
        }
        Clause clause = new Clause();
        apply(clause, request, clauseNo);
        clause.setVersionNo(1);
        Clause saved = clauseRepository.save(clause);
        log.info("条款已创建: id={}, clauseNo={}", saved.getId(), saved.getClauseNo());
        return saved;
    }

    /** 修改条款：编号唯一（排除自身） */
    @Transactional
    public Clause update(Long id, ClauseRequest request) {
        Clause clause = clauseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("条款不存在"));
        validate(request);
        String clauseNo = request.getClauseNo().trim();
        if (clauseRepository.existsByClauseNoAndDeletedFalseAndIdNot(clauseNo, id)) {
            throw BusinessException.badRequest("条款编号已存在");
        }
        apply(clause, request, clauseNo);
        Clause saved = clauseRepository.save(clause);
        log.info("条款已更新: id={}, clauseNo={}", id, saved.getClauseNo());
        return saved;
    }

    /** 启用/停用 */
    @Transactional
    public Clause updateStatus(Long id, Integer status) {
        if (status == null || (status != 0 && status != 1)) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
        Clause clause = clauseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("条款不存在"));
        clause.setStatus(status);
        return clauseRepository.save(clause);
    }

    /**
     * 复制为新版本：版本号 +1，编号在原编号基础上追加版本后缀以保证唯一；
     * 新版本默认停用（0），需人工校对后再启用。
     */
    @Transactional
    public Clause copyAsNewVersion(Long id) {
        Clause source = clauseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("条款不存在"));
        int newVersion = (source.getVersionNo() == null ? 1 : source.getVersionNo()) + 1;
        String baseNo = source.getClauseNo();
        String newNo = baseNo + "-v" + newVersion;
        int suffix = 1;
        while (clauseRepository.existsByClauseNoAndDeletedFalse(newNo)) {
            newNo = baseNo + "-v" + newVersion + "-" + suffix;
            suffix++;
        }

        Clause copy = new Clause();
        copy.setClauseNo(newNo);
        copy.setTitle(source.getTitle());
        copy.setContent(source.getContent());
        copy.setCategoryId(source.getCategoryId());
        copy.setLocale(source.getLocale());
        copy.setJurisdiction(source.getJurisdiction());
        copy.setStatus(0);
        copy.setVersionNo(newVersion);
        copy.setTags(source.getTags());
        copy.setApplicableTypes(source.getApplicableTypes());
        copy.setRemark(source.getRemark());
        Clause saved = clauseRepository.save(copy);
        log.info("条款已复制为新版本: sourceId={}, newId={}, newClauseNo={}", id, saved.getId(), newNo);
        return saved;
    }

    /** 逻辑删除（不物理删除），同时停用 */
    @Transactional
    public void delete(Long id) {
        Clause clause = clauseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("条款不存在"));
        clause.setDeleted(true);
        clause.setStatus(0);
        clauseRepository.save(clause);
        log.info("条款已逻辑删除: id={}", id);
    }

    private void validate(ClauseRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (isBlank(request.getClauseNo())) {
            throw BusinessException.badRequest("条款编号不能为空");
        }
        if (isBlank(request.getTitle())) {
            throw BusinessException.badRequest("条款标题不能为空");
        }
        if (isBlank(request.getContent())) {
            throw BusinessException.badRequest("条款正文不能为空");
        }
        if (isBlank(request.getLocale())) {
            throw BusinessException.badRequest("语言不能为空");
        }
        if (request.getStatus() != null && request.getStatus() != 0 && request.getStatus() != 1) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
        if (request.getCategoryId() != null
                && categoryRepository.findByIdAndDeletedFalse(request.getCategoryId()).isEmpty()) {
            throw BusinessException.badRequest("所选分类不存在");
        }
    }

    private void apply(Clause clause, ClauseRequest request, String clauseNo) {
        clause.setClauseNo(clauseNo);
        clause.setTitle(request.getTitle().trim());
        clause.setContent(request.getContent());
        clause.setCategoryId(request.getCategoryId());
        clause.setLocale(request.getLocale().trim());
        clause.setJurisdiction(trimToUpperNull(request.getJurisdiction()));
        clause.setStatus(request.getStatus() == null ? 1 : request.getStatus());
        clause.setTags(trimToNull(request.getTags()));
        clause.setApplicableTypes(trimToNull(request.getApplicableTypes()));
        clause.setRemark(trimToNull(request.getRemark()));
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private String trimToUpperNull(String value) {
        String trimmed = trimToNull(value);
        return trimmed == null ? null : trimmed.toUpperCase();
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
