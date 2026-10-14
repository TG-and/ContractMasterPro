package com.platform.template.repository;

import com.platform.template.entity.TemplateVariantVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 模板变体历史快照仓储（平台底座）。
 */
@Repository
public interface TemplateVariantVersionRepository extends JpaRepository<TemplateVariantVersion, Long> {

    /** 某变体的全部历史快照，版本号倒序（最新在前） */
    List<TemplateVariantVersion> findByVariantIdOrderByVersionNoDesc(Long variantId);

    /** 取某变体指定版本号的快照 */
    Optional<TemplateVariantVersion> findFirstByVariantIdAndVersionNo(Long variantId, Integer versionNo);

    /** 取某变体的最新快照版本号 */
    Optional<TemplateVariantVersion> findFirstByVariantIdOrderByVersionNoDesc(Long variantId);
}
