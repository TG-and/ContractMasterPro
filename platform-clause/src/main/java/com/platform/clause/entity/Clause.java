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
 * 可复用条款（平台底座，通用能力）。
 *
 * <p>把通用的签约条款沉淀为可检索、可分类、多语言、带辖区标签的资产，
 * 供上层业务（合同、模板等）引用。条款带语言与辖区标签，便于按市场复用；
 * {@code applicableTypes} 为自由文本标签（逗号分隔），平台<b>不</b>硬依赖任何业务模块。</p>
 */
@Data
@Entity
@Table(
        name = "platform_clause",
        indexes = {
                @Index(name = "idx_clause_no", columnList = "clause_no"),
                @Index(name = "idx_clause_category", columnList = "category_id"),
                @Index(name = "idx_clause_locale", columnList = "locale"),
                @Index(name = "idx_clause_jurisdiction", columnList = "jurisdiction")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class Clause {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 条款编号（未删除记录中唯一，如 LB-GDPR-001）。
     * <p>不做数据库级 unique 约束：逻辑删除后编号需可被复用，
     * 唯一性由服务层对「未删除」记录校验。</p>
     */
    @Column(name = "clause_no", nullable = false, length = 50)
    private String clauseNo;

    /** 条款标题（必填） */
    @Column(name = "title", nullable = false, length = 300)
    private String title;

    /** 条款正文（纯文本，前端用多行文本域） */
    @Column(name = "content", nullable = false, columnDefinition = "TEXT")
    private String content;

    /** 所属分类ID（可为空表示未分类） */
    @Column(name = "category_id")
    private Long categoryId;

    /** 语言，如 zh-CN / en-US（必填） */
    @Column(name = "locale", nullable = false, length = 20)
    private String locale;

    /** 辖区/司法区域，如 CN / SG / US / DE / AE（可为空） */
    @Column(name = "jurisdiction", length = 20)
    private String jurisdiction;

    /** 状态：1-启用，0-停用 */
    @Column(name = "status", nullable = false)
    private Integer status = 1;

    /** 版本号，从 1 开始，复制为新版本时递增 */
    @Column(name = "version_no", nullable = false)
    private Integer versionNo = 1;

    /** 标签（逗号分隔的自由文本，便于检索） */
    @Column(name = "tags", length = 500)
    private String tags;

    /** 适用类型标签（逗号分隔的自由文本，平台不硬依赖具体业务） */
    @Column(name = "applicable_types", length = 500)
    private String applicableTypes;

    /** 备注 */
    @Column(name = "remark", length = 500)
    private String remark;

    /** 逻辑删除标记 */
    @Column(name = "is_deleted", nullable = false)
    private Boolean deleted = false;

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
        if (status == null) {
            status = 1;
        }
        if (versionNo == null) {
            versionNo = 1;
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
