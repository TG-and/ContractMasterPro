package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 系统权限实体类
 */
@Data
@Entity
@Table(name = "sys_permission")
public class SysPermission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "menu_id")
    private Long menuId;

    @Column(nullable = false, length = 100)
    private String name;

    // 权限编码，统一「资源:操作」格式，如 system:user:create
    @Column(nullable = false, unique = true, length = 50)
    private String code;

    @Column(length = 20)
    private String type; // menu, button

    @Column(name = "sort")
    private Integer sort;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
