package com.platform.system.repository;

import com.platform.system.entity.SysPermission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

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

    /**
     * 根据权限编码查询
     */
    Optional<SysPermission> findByCode(String code);

    /**
     * 根据类型查询权限
     */
    List<SysPermission> findByType(String type);

    /**
     * 根据多个菜单ID查询权限
     */
    List<SysPermission> findByMenuIdIn(List<Long> menuIds);
}
