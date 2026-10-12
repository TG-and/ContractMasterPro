package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 币种主数据（平台通用）。
 *
 * <p>金额展示、本地化格式与统计分组均以此为准；不耦合任何具体业务模块。</p>
 */
@Data
@Entity
@Table(name = "sys_currency")
public class SysCurrency {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** ISO 4217 币种代码，如 CNY / USD / EUR */
    @Column(nullable = false, unique = true, length = 3)
    private String code;

    /** 币种名称（默认中文展示名） */
    @Column(nullable = false, length = 100)
    private String name;

    /** 币种符号，如 ¥ / $ / € */
    @Column(length = 10)
    private String symbol;

    /** 小数位数 */
    @Column(nullable = false)
    private Integer decimals = 2;

    /** 是否启用 */
    @Column(nullable = false)
    private Boolean enabled = true;

    /** 排序 */
    @Column(name = "sort_order")
    private Integer sortOrder = 0;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (decimals == null) decimals = 2;
        if (enabled == null) enabled = true;
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
