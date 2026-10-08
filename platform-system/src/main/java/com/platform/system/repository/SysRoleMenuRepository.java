package com.platform.system.repository;

import com.platform.system.entity.SysRoleMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 角色菜单关联数据访问层
 */
@Repository
public interface SysRoleMenuRepository extends JpaRepository<SysRoleMenu, Long> {

    /**
     * 根据角色ID查询角色菜单关联
     */
    List<SysRoleMenu> findByRoleId(Long roleId);

    /**
     * 根据角色ID和菜单ID查询
     */
    SysRoleMenu findByRoleIdAndMenuId(Long roleId, Long menuId);

    /**
     * 根据角色ID删除关联
     */
    @Modifying
    @Query("DELETE FROM SysRoleMenu rm WHERE rm.roleId = :roleId")
    void deleteByRoleId(Long roleId);

    /**
     * 根据菜单ID删除关联
     */
    @Modifying
    @Query("DELETE FROM SysRoleMenu rm WHERE rm.menuId = :menuId")
    void deleteByMenuId(Long menuId);

    /**
     * 统计角色菜单关联数量
     */
    long count();
}
