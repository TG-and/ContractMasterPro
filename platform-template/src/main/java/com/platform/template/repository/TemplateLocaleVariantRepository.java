package com.platform.template.repository;

import com.platform.template.entity.TemplateLocaleVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 模板 locale 变体仓储（平台底座）。
 *
 * <p>locale 的唯一性判定使用 {@code IgnoreCase}（大小写不敏感），
 * 避免出现 zh-CN / zh-cn 被当作两个 locale 而同时启用。</p>
 */
@Repository
public interface TemplateLocaleVariantRepository extends JpaRepository<TemplateLocaleVariant, Long> {

    /** 某主模板下未删除的变体，按 locale 排序 */
    List<TemplateLocaleVariant> findByTemplateIdAndDeletedFalseOrderByLocaleAsc(Long templateId);

    /** 按ID查询未删除变体 */
    Optional<TemplateLocaleVariant> findByIdAndDeletedFalse(Long id);

    /** 某主模板下某 locale 是否已有启用中变体（大小写不敏感） */
    boolean existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalse(
            Long templateId, String locale, Integer status);

    /** 某主模板下某 locale 是否已有启用中变体，排除自身（大小写不敏感） */
    boolean existsByTemplateIdAndLocaleIgnoreCaseAndStatusAndDeletedFalseAndIdNot(
            Long templateId, String locale, Integer status, Long id);

    /** 统计某主模板下未删除变体数 */
    long countByTemplateIdAndDeletedFalse(Long templateId);

    /** 取某主模板下所有处于指定状态的变体，版本号倒序（解析时按 locale 匹配） */
    List<TemplateLocaleVariant> findByTemplateIdAndStatusAndDeletedFalseOrderByVersionNoDesc(
            Long templateId, Integer status);
}
