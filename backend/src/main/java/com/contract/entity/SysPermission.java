package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;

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

    @Column(nullable = false, length = 50)
    private String code; // view, add, edit, delete, export

    @Column(length = 20)
    private String type;
}
