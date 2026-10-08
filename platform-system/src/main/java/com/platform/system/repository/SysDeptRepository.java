package com.platform.system.repository;

import com.platform.system.entity.SysDept;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 部门数据访问层
 */
@Repository
public interface SysDeptRepository extends JpaRepository<SysDept, Long> {

    /**
     * 根据父部门ID查询子部门
     */
    List<SysDept> findByParentIdOrderBySortAsc(Long parentId);

    /**
     * 查询所有部门（按排序字段）
     */
    List<SysDept> findAllByOrderBySortAsc();

    /**
     * 检查部门名称是否已存在
     */
    boolean existsByName(String name);

    /**
     * 检查部门名称是否已存在（排除指定ID）
     */
    boolean existsByNameAndIdNot(String name, Long id);

    /**
     * 查询所有启用的部门
     */
    List<SysDept> findByStatusOrderBySortAsc(Integer status);

    /**
     * 根据父部门ID和状态查询子部门
     */
    List<SysDept> findByParentIdAndStatusOrderBySortAsc(Long parentId, Integer status);

    /**
     * 查询子部门数量
     */
    long countByParentId(Long parentId);

    /**
     * 根据部门名称模糊查询
     */
    List<SysDept> findByNameContaining(String name);
}
