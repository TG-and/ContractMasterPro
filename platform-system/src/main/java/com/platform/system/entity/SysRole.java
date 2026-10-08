package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

/**
 * 系统角色实体类
 */
@Data
@Entity
@Table(name = "sys_role")
public class SysRole {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String name;

    @Column(nullable = false, unique = true, length = 50)
    private String code;

    @Column(length = 200)
    private String description;

    @Column(nullable = false)
    private Integer status = 1; // 0禁用/1启用

    /**
     * 数据范围：1-全部 2-本部门 3-本部门及子部门 4-仅本人
     */
    @Column(name = "data_scope")
    private Integer dataScope = 1;

    /**
     * 数据范围为指定部门时，存储部门ID列表（JSON格式）
     */
    @Column(name = "data_dept_ids")
    private String dataDeptIds;

    /**
     * Flowable Identity Service中的角色组ID
     * 用于将系统角色映射到Flowable的角色组
     */
    @Column(name = "flowable_group_id")
    private String flowableGroupId;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "sys_role_permission",
        joinColumns = @JoinColumn(name = "role_id"),
        inverseJoinColumns = @JoinColumn(name = "permission_id")
    )
    private Set<SysPermission> permissions = new HashSet<>();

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
