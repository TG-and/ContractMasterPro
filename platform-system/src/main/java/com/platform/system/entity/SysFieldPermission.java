package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 字段级权限实体
 * 控制角色对特定实体字段的读写权限
 */
@Data
@Entity
@Table(name = "sys_field_permission",
       uniqueConstraints = @UniqueConstraint(columnNames = {"role_id", "entity_name", "field_name"}))
public class SysFieldPermission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 角色ID
     */
    @Column(name = "role_id", nullable = false)
    private Long roleId;

    /**
     * 实体名称，如 Order、Supplier
     */
    @Column(name = "entity_name", nullable = false, length = 100)
    private String entityName;

    /**
     * 字段名称
     */
    @Column(name = "field_name", nullable = false, length = 100)
    private String fieldName;

    /**
     * 是否可读（默认true）
     */
    @Column(name = "readable")
    private Boolean readable = true;

    /**
     * 是否可写（默认true）
     */
    @Column(name = "writable")
    private Boolean writable = true;

    /**
     * 字段脱敏类型：none, mask, hash, custom
     * none: 不脱敏
     * mask: 脱敏（如手机号 138****1234）
     * hash: 哈希（如密码）
     * custom: 自定义脱敏
     */
    @Column(name = "mask_type", length = 20)
    private String maskType = "none";

    /**
     * 自定义脱敏表达式（当maskType=custom时使用）
     */
    @Column(name = "mask_expression", length = 200)
    private String maskExpression;

    /**
     * 创建时间
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
