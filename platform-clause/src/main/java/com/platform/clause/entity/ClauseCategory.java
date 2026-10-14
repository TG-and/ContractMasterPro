package com.platform.clause.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Data;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * 条款分类（平台底座，通用能力）。
 *
 * <p>支持父子层级的分类树，供条款归类与检索使用。平台模块不感知任何具体业务，
 * 分类只描述条款的归属，不硬编码业务类型。</p>
 */
@Data
@Entity
@Table(
        name = "platform_clause_category",
        indexes = @Index(name = "idx_clause_category_parent", columnList = "parent_id")
)
@EntityListeners(AuditingEntityListener.class)
public class ClauseCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 分类名称（必填） */
    @Column(name = "name", nullable = false, length = 100)
    private String name;

    /** 分类编码（可选，便于外部引用） */
    @Column(name = "code", length = 50)
    private String code;

    /** 父分类ID，顶级为 0 */
    @Column(name = "parent_id", nullable = false)
    private Long parentId = 0L;

    /** 排序值，数值越小越靠前 */
    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    /** 是否启用 */
    @Column(name = "enabled", nullable = false)
    private Boolean enabled = true;

    /** 逻辑删除标记 */
    @Column(name = "is_deleted", nullable = false)
    private Boolean deleted = false;

    /** 备注 */
    @Column(name = "remark", length = 500)
    private String remark;

    @CreatedBy
    @Column(name = "create_by", length = 100, updatable = false)
    private String createBy;

    @CreatedDate
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @LastModifiedBy
    @Column(name = "update_by", length = 100)
    private String updateBy;

    @LastModifiedDate
    @Column(name = "update_time")
    private LocalDateTime updateTime;

    @PrePersist
    protected void onCreate() {
        if (createTime == null) {
            createTime = LocalDateTime.now();
        }
        if (parentId == null) {
            parentId = 0L;
        }
        if (sortOrder == null) {
            sortOrder = 0;
        }
        if (enabled == null) {
            enabled = true;
        }
        if (deleted == null) {
            deleted = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        if (updateTime == null) {
            updateTime = LocalDateTime.now();
        }
    }
}
