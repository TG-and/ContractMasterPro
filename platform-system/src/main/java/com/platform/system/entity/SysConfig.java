package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "sys_config")
public class SysConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "config_key", nullable = false, unique = true, length = 100)
    private String configKey;

    @Column(name = "config_name", nullable = false, length = 200)
    private String configName;

    @Column(name = "config_type", length = 50)
    private String configType; // 值类型：string, number, boolean, json（兼容历史 text）

    @Column(name = "config_value", columnDefinition = "TEXT")
    private String configValue;

    /** 参数分组（如 platform / file / notification），便于设置中心按组筛选 */
    @Column(name = "config_group", length = 100)
    private String configGroup = "general";

    @Column(length = 500)
    private String description;

    /** 是否内置参数：内置参数不允许删除，只能改值 */
    @Column(name = "builtin")
    private Boolean builtin = Boolean.FALSE;

    @Column(nullable = false)
    private Integer status = 1; // 0禁用 1启用

    @Column(name = "sort")
    private Integer sort;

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
