package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;

/**
 * 角色菜单关联实体类
 */
@Data
@Entity
@Table(name = "sys_role_menu")
public class SysRoleMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "role_id", nullable = false)
    private Long roleId;

    @Column(name = "menu_id", nullable = false)
    private Long menuId;

    @Column(columnDefinition = "TEXT")
    private String permissions; // JSON数组 ["view","edit","delete"]

    // 新增：按钮权限JSON，格式: ["contract:add", "contract:edit", "contract:delete"]
    @Column(name = "button_permissions", columnDefinition = "TEXT")
    private String buttonPermissions;
}
