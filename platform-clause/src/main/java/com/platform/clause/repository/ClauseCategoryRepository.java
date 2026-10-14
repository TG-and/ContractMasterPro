package com.platform.clause.repository;

import com.platform.clause.entity.ClauseCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 条款分类仓储（平台底座）。
 */
@Repository
public interface ClauseCategoryRepository extends JpaRepository<ClauseCategory, Long> {

    /** 全部未删除分类，按排序值升序 */
    List<ClauseCategory> findByDeletedFalseOrderBySortOrderAscIdAsc();

    /** 按ID查询未删除分类 */
    Optional<ClauseCategory> findByIdAndDeletedFalse(Long id);

    /** 是否存在未删除的子分类（分类删除引用校验用） */
    boolean existsByParentIdAndDeletedFalse(Long parentId);
}
