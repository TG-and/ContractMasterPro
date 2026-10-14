package com.platform.clause.repository;

import com.platform.clause.entity.Clause;
import org.springframework.data.jpa.domain.Specification;

/**
 * 条款查询规格（平台底座）。
 *
 * <p>所有过滤条件在为空时退化为 {@code conjunction()}，既保证「未删除」始终生效，
 * 也避免在 JPQL 里拼接可选参数导致的类型推断问题。关键字匹配编号/标题/标签。</p>
 */
public final class ClauseSpecifications {

    private ClauseSpecifications() {
    }

    /** 未逻辑删除（兼容历史数据 deleted 为 NULL 的情况） */
    public static Specification<Clause> notDeleted() {
        return (root, query, cb) -> cb.or(
                cb.isNull(root.get("deleted")),
                cb.isFalse(root.get("deleted")));
    }

    /** 关键字：匹配编号 / 标题 / 标签（不区分大小写） */
    public static Specification<Clause> keyword(String keyword) {
        return (root, query, cb) -> {
            if (isBlank(keyword)) {
                return cb.conjunction();
            }
            String pattern = "%" + keyword.trim().toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("clauseNo")), pattern),
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("tags")), pattern));
        };
    }

    /** 分类过滤 */
    public static Specification<Clause> categoryId(Long categoryId) {
        return (root, query, cb) -> categoryId == null
                ? cb.conjunction()
                : cb.equal(root.get("categoryId"), categoryId);
    }

    /** 语言过滤（不区分大小写） */
    public static Specification<Clause> locale(String locale) {
        return (root, query, cb) -> isBlank(locale)
                ? cb.conjunction()
                : cb.equal(cb.lower(root.get("locale")), locale.trim().toLowerCase());
    }

    /** 辖区过滤（不区分大小写） */
    public static Specification<Clause> jurisdiction(String jurisdiction) {
        return (root, query, cb) -> isBlank(jurisdiction)
                ? cb.conjunction()
                : cb.equal(cb.upper(root.get("jurisdiction")), jurisdiction.trim().toUpperCase());
    }

    /** 状态过滤（1-启用 / 0-停用） */
    public static Specification<Clause> status(Integer status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
