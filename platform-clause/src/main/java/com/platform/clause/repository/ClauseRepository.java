package com.platform.clause.repository;

import com.platform.clause.entity.Clause;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 条款仓储（平台底座）。
 */
@Repository
public interface ClauseRepository extends JpaRepository<Clause, Long>, JpaSpecificationExecutor<Clause> {

    /** 编号是否已被未删除的条款占用 */
    boolean existsByClauseNoAndDeletedFalse(String clauseNo);

    /** 编号是否已被其它未删除的条款占用（更新时排除自身） */
    boolean existsByClauseNoAndDeletedFalseAndIdNot(String clauseNo, Long id);

    /** 按ID查询未删除条款 */
    Optional<Clause> findByIdAndDeletedFalse(Long id);

    /** 统计某分类下未删除的条款数（分类删除引用校验用） */
    long countByCategoryIdAndDeletedFalse(Long categoryId);
}
