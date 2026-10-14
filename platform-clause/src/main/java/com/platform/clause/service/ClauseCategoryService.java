package com.platform.clause.service;

import com.platform.clause.dto.ClauseCategoryRequest;
import com.platform.clause.entity.ClauseCategory;
import com.platform.clause.repository.ClauseCategoryRepository;
import com.platform.clause.repository.ClauseRepository;
import com.platform.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 条款分类服务（平台底座）。
 *
 * <p>分类支持父子层级与排序；删除前校验是否被条款或子分类引用，采用逻辑删除。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ClauseCategoryService {

    /** 祖先链回溯上限：防止历史上已存在的脏环导致防环检查自身死循环 */
    private static final int MAX_ANCESTOR_DEPTH = 100;

    private final ClauseCategoryRepository categoryRepository;
    private final ClauseRepository clauseRepository;

    /** 全部分类（未删除，按排序值升序） */
    @Transactional(readOnly = true)
    public List<ClauseCategory> list() {
        return categoryRepository.findByDeletedFalseOrderBySortOrderAscIdAsc();
    }

    /** 分类详情 */
    @Transactional(readOnly = true)
    public ClauseCategory get(Long id) {
        return categoryRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("分类不存在"));
    }

    /** 新增分类 */
    @Transactional
    public ClauseCategory create(ClauseCategoryRequest request) {
        validate(request, null);
        ClauseCategory category = new ClauseCategory();
        apply(category, request);
        ClauseCategory saved = categoryRepository.save(category);
        log.info("条款分类已创建: id={}, name={}", saved.getId(), saved.getName());
        return saved;
    }

    /** 修改分类 */
    @Transactional
    public ClauseCategory update(Long id, ClauseCategoryRequest request) {
        ClauseCategory category = categoryRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("分类不存在"));
        validate(request, id);
        apply(category, request);
        return categoryRepository.save(category);
    }

    /** 逻辑删除：先校验子分类与条款引用 */
    @Transactional
    public void delete(Long id) {
        ClauseCategory category = categoryRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("分类不存在"));
        if (categoryRepository.existsByParentIdAndDeletedFalse(id)) {
            throw BusinessException.badRequest("该分类下存在子分类，无法删除");
        }
        if (clauseRepository.countByCategoryIdAndDeletedFalse(id) > 0) {
            throw BusinessException.badRequest("该分类已被条款引用，无法删除");
        }
        category.setDeleted(true);
        categoryRepository.save(category);
        log.info("条款分类已逻辑删除: id={}", id);
    }

    private void validate(ClauseCategoryRequest request, Long selfId) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (isBlank(request.getName())) {
            throw BusinessException.badRequest("分类名称不能为空");
        }
        long parentId = request.getParentId() == null ? 0L : request.getParentId();
        if (parentId < 0) {
            throw BusinessException.badRequest("父分类非法");
        }
        if (selfId != null && parentId == selfId) {
            throw BusinessException.badRequest("父分类不能是自身");
        }
        if (parentId != 0L) {
            ClauseCategory parent = categoryRepository.findByIdAndDeletedFalse(parentId)
                    .orElseThrow(() -> BusinessException.badRequest("父分类不存在"));
            if (selfId != null) {
                ensureNoCycle(selfId, parent);
            }
        }
    }

    /**
     * 防环：从目标父节点沿祖先链向上回溯，若途中遇到自身，说明该挂载会形成环（如 A→B→A）。
     *
     * <p>仅拦"父分类是自身"不足以防多级环 —— 那种环一旦入库，前端递归渲染分类树时会
     * 无限递归或丢节点。回溯带长度上限，避免历史上已存在的脏环导致本方法自身死循环。</p>
     */
    private void ensureNoCycle(Long selfId, ClauseCategory parent) {
        Long cursor = parent.getId();
        int guard = 0;
        while (cursor != null && cursor != 0L && guard++ < MAX_ANCESTOR_DEPTH) {
            if (cursor.equals(selfId)) {
                throw BusinessException.badRequest("父分类不能是自身的下级（会形成循环）");
            }
            ClauseCategory node = categoryRepository.findByIdAndDeletedFalse(cursor).orElse(null);
            if (node == null) {
                break;
            }
            Long next = node.getParentId();
            if (next == null || next.equals(cursor)) {
                break;
            }
            cursor = next;
        }
    }

    private void apply(ClauseCategory category, ClauseCategoryRequest request) {
        category.setName(request.getName().trim());
        category.setCode(trimToNull(request.getCode()));
        category.setParentId(request.getParentId() == null ? 0L : request.getParentId());
        category.setSortOrder(request.getSortOrder() == null ? 0 : request.getSortOrder());
        category.setEnabled(request.getEnabled() == null ? Boolean.TRUE : request.getEnabled());
        category.setRemark(trimToNull(request.getRemark()));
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
