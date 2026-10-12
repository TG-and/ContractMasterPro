package com.platform.system.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 系统用户实体类
 */
@Data
@Entity
@Table(name = "sys_user")
public class SysUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String username;

    @JsonIgnore
    @Column(nullable = false)
    private String passwordHash;

    @Column(length = 100)
    private String realName;

    @Column(length = 100)
    private String email;

    @Column(length = 20)
    private String mobile;

    @Column(name = "dept_id")
    private Long deptId;

    @Column(name = "role_id")
    private Long roleId;

    /**
     * 多角色支持 - 用户拥有的所有角色ID列表
     */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "sys_user_roles", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "role_id_val")
    private List<Long> roleIds = new ArrayList<>();

    /**
     * 获取第一个角色ID（兼容单角色场景）
     */
    public Long getRoleId() {
        if (roleId != null) {
            return roleId;
        }
        return roleIds != null && !roleIds.isEmpty() ? roleIds.get(0) : null;
    }

    @Column(length = 500)
    private String avatar;

    /** 语言偏好，如 zh-CN / en-US */
    @Column(length = 10)
    private String locale;

    /** 时区偏好，如 Asia/Shanghai */
    @Column(length = 50)
    private String timezone;

    /** 默认币种，ISO 4217 代码 */
    @Column(name = "default_currency", length = 3)
    private String defaultCurrency;

    private Integer status = 1;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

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
