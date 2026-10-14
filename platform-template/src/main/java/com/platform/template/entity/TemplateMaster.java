package com.platform.template.entity;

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
 * 主模板（平台底座，通用能力）。
 *
 * <p>同一份标准模板需要在不同国家/语言下呈现不同版本时，以「主模板 + locale 变体」建模：
 * 主模板保存稳定的标识（编码/名称/业务分类）与<b>基线内容</b>，各 locale 变体在其下独立维护。
 * 当某 locale 尚未维护变体时，解析接口回退到这里的基线内容。</p>
 *
 * <p>平台模块不感知任何具体业务，业务分类为自由文本标签，不硬编码业务类型。</p>
 */
@Data
@Entity
@Table(
        name = "platform_template_master",
        indexes = {
                @Index(name = "idx_template_master_code", columnList = "code"),
                @Index(name = "idx_template_master_category", columnList = "category")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class TemplateMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 模板编码（未删除记录中唯一，如 TPL-NDA-STD）。
     * <p>不做数据库级 unique 约束：逻辑删除后编码需可被复用，
     * 唯一性由服务层对「未删除」记录校验。</p>
     */
    @Column(name = "code", nullable = false, length = 64)
    private String code;

    /** 模板名称（必填） */
    @Column(name = "name", nullable = false, length = 200)
    private String name;

    /** 业务分类（自由文本标签，平台不硬依赖具体业务） */
    @Column(name = "category", length = 100)
    private String category;

    /** 基线标题（无 locale 变体时回退使用） */
    @Column(name = "baseline_title", length = 300)
    private String baselineTitle;

    /** 基线正文（无 locale 变体时回退使用） */
    @Column(name = "baseline_content", columnDefinition = "TEXT")
    private String baselineContent;

    /** 当前基线版本号，从 1 开始；基线内容变化时递增 */
    @Column(name = "baseline_version_no", nullable = false)
    private Integer baselineVersionNo = 1;

    /** 状态：1-启用，0-停用 */
    @Column(name = "status", nullable = false)
    private Integer status = 1;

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
        if (baselineVersionNo == null) {
            baselineVersionNo = 1;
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
