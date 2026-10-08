package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 系统菜单实体类
 * 菜单类型：0-目录 1-菜单 2-按钮
 */
@Data
@Entity
@Table(name = "sys_menu")
public class SysMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "parent_id")
    private Long parentId;

    @Column(nullable = false, length = 100)
    private String name;

    /**
     * 路由路径
     */
    @Column(length = 200)
    private String path;

    /**
     * 组件路径
     */
    @Column(length = 200)
    private String component;

    /**
     * 菜单图标
     */
    @Column(length = 50)
    private String icon;

    /**
     * 排序
     */
    @Column(name = "sort")
    private Integer sort;

    /**
     * 菜单类型：0-目录 1-菜单 2-按钮
     * page-页面菜单, button-按钮
     */
    @Column(length = 20)
    private String type = "page";

    /**
     * 权限标识
     */
    @Column(length = 100)
    private String permission;

    /**
     * 是否可见
     */
    @Column(nullable = false)
    private Boolean visible = true;

    /**
     * 是否缓存
     */
    @Column(nullable = false)
    private Boolean keepAlive = true;

    /**
     * 是否总是显示
     */
    @Column(nullable = false)
    private Boolean alwaysShow = false;

    /**
     * 菜单状态：0-禁用 1-启用
     */
    @Column(nullable = false)
    private Integer status = 1;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /**
     * 子菜单列表（不映射到数据库，仅用于前端展示）
     */
    @Transient
    private List<SysMenu> children = new ArrayList<>();

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
