package com.platform.system.repository;

import com.platform.system.entity.SysMenu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 菜单数据访问层
 */
@Repository
public interface SysMenuRepository extends JpaRepository<SysMenu, Long> {

    /**
     * 根据父ID查询子菜单
     */
    List<SysMenu> findByParentIdOrderBySortAsc(Long parentId);

    /**
     * 根据角色ID查询关联的菜单
     */
    @Query("SELECT m FROM SysMenu m WHERE m.id IN (SELECT rm.menuId FROM SysRoleMenu rm WHERE rm.roleId = :roleId)")
    List<SysMenu> findMenusByRoleId(Long roleId);

    /**
     * 查询所有菜单并按sort排序
     */
    List<SysMenu> findAllByOrderBySortAsc();

    /**
     * 根据状态查询菜单
     */
    List<SysMenu> findByStatus(Integer status);

    /**
     * 根据角色ID和状态查询关联的菜单
     */
    @Query("SELECT m FROM SysMenu m WHERE m.id IN (SELECT rm.menuId FROM SysRoleMenu rm WHERE rm.roleId = :roleId) AND m.status = :status")
    List<SysMenu> findMenusByRoleIdAndStatus(Long roleId, Integer status);
}
