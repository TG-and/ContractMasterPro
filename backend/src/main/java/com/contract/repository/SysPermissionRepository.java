package com.contract.repository;

import com.contract.entity.SysPermission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 权限数据访问层
 */
@Repository
public interface SysPermissionRepository extends JpaRepository<SysPermission, Long> {

    /**
     * 根据菜单ID查询权限
     */
    List<SysPermission> findByMenuId(Long menuId);

    /**
     * 根据菜单ID删除权限
     */
    void deleteByMenuId(Long menuId);
}
