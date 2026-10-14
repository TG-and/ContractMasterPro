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
 * 模板 locale 变体（平台底座，通用能力）。
 *
 * <p>隶属于某个 {@link TemplateMaster}，承载某一语言/地区下的标题与正文。
 * <b>唯一性规则</b>：同一主模板下同一 locale 至多只能有<b>一个启用中</b>的变体，
 * 由服务层校验并给出明确错误（draft/停用变体可并存，便于草稿与灰度）。
 * 每次保存正文/标题都会生成 {@link TemplateVariantVersion} 历史快照并递增 {@code versionNo}。</p>
 */
@Data
@Entity
@Table(
        name = "platform_template_locale_variant",
        indexes = {
                @Index(name = "idx_template_variant_master", columnList = "template_id"),
                @Index(name = "idx_template_variant_locale", columnList = "locale"),
                @Index(name = "idx_template_variant_master_locale", columnList = "template_id,locale")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class TemplateLocaleVariant {

    /** 变体状态：启用 */
    public static final int STATUS_ENABLED = 1;
    /** 变体状态：停用 */
    public static final int STATUS_DISABLED = 0;
    /** 变体状态：草稿 */
    public static final int STATUS_DRAFT = 2;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属主模板ID */
    @Column(name = "template_id", nullable = false)
    private Long templateId;

    /** 语言/地区，如 zh-CN / en-US / de-DE（必填） */
    @Column(name = "locale", nullable = false, length = 20)
    private String locale;

    /** 变体标题（必填） */
    @Column(name = "title", nullable = false, length = 300)
    private String title;

    /** 变体正文（必填，纯文本） */
    @Column(name = "content", nullable = false, columnDefinition = "TEXT")
    private String content;

    /** 状态：1-启用，0-停用，2-草稿 */
    @Column(name = "status", nullable = false)
    private Integer status = STATUS_DRAFT;

    /** 版本号，从 1 开始；每次保存正文/标题递增 */
    @Column(name = "version_no", nullable = false)
    private Integer versionNo = 1;

    /** 最近一次变更说明 */
    @Column(name = "change_note", length = 500)
    private String changeNote;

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
            status = STATUS_DRAFT;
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
