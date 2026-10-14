package com.platform.template.repository;

import com.platform.template.entity.TemplateMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 主模板仓储（平台底座）。
 */
@Repository
public interface TemplateMasterRepository extends JpaRepository<TemplateMaster, Long>,
        JpaSpecificationExecutor<TemplateMaster> {

    /** 编码是否已被未删除的主模板占用 */
    boolean existsByCodeAndDeletedFalse(String code);

    /** 编码是否已被其它未删除的主模板占用（更新时排除自身） */
    boolean existsByCodeAndDeletedFalseAndIdNot(String code, Long id);

    /** 按ID查询未删除主模板 */
    Optional<TemplateMaster> findByIdAndDeletedFalse(Long id);
}
