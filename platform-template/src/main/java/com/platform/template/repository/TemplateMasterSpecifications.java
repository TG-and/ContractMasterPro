package com.platform.template.repository;

import com.platform.template.entity.TemplateMaster;
import org.springframework.data.jpa.domain.Specification;

/**
 * 主模板查询规格（平台底座）。
 *
 * <p>所有过滤条件在为空时退化为 {@code conjunction()}，既保证「未删除」始终生效，
 * 也避免在 JPQL 里拼接可选参数导致的类型推断问题。关键字匹配编码/名称/分类。</p>
 */
public final class TemplateMasterSpecifications {

    private TemplateMasterSpecifications() {
    }

    /** 未逻辑删除（兼容历史数据 deleted 为 NULL 的情况） */
    public static Specification<TemplateMaster> notDeleted() {
        return (root, query, cb) -> cb.or(
                cb.isNull(root.get("deleted")),
                cb.isFalse(root.get("deleted")));
    }

    /** 关键字：匹配编码 / 名称 / 分类（不区分大小写） */
    public static Specification<TemplateMaster> keyword(String keyword) {
        return (root, query, cb) -> {
            if (isBlank(keyword)) {
                return cb.conjunction();
            }
            String pattern = "%" + keyword.trim().toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("code")), pattern),
                    cb.like(cb.lower(root.get("name")), pattern),
                    cb.like(cb.lower(root.get("category")), pattern));
        };
    }

    /** 业务分类过滤（不区分大小写） */
    public static Specification<TemplateMaster> category(String category) {
        return (root, query, cb) -> isBlank(category)
                ? cb.conjunction()
                : cb.equal(cb.lower(root.get("category")), category.trim().toLowerCase());
    }

    /** 状态过滤（1-启用 / 0-停用） */
    public static Specification<TemplateMaster> status(Integer status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
