package com.platform.template.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.Data;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * 模板变体历史快照（平台底座，通用能力）。
 *
 * <p>不可变记录：每次保存变体（新增/修改/回滚）写入一条，保存当时的标题、正文、
 * 变更说明、版本号与操作人/时间。历史一旦写入<b>不再修改</b>；回滚会生成一个
 * <b>新版本</b>（复制目标版本内容），而不是篡改历史。</p>
 */
@Data
@Entity
@Table(
        name = "platform_template_variant_version",
        indexes = {
                @Index(name = "idx_template_version_variant", columnList = "variant_id"),
                @Index(name = "idx_template_version_variant_no", columnList = "variant_id,version_no")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class TemplateVariantVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属变体ID */
    @Column(name = "variant_id", nullable = false)
    private Long variantId;

    /** 所属主模板ID（冗余，便于按主模板追溯） */
    @Column(name = "template_id", nullable = false)
    private Long templateId;

    /** 快照时的 locale */
    @Column(name = "locale", length = 20)
    private String locale;

    /** 快照标题 */
    @Column(name = "title", length = 300)
    private String title;

    /** 快照正文 */
    @Column(name = "content", columnDefinition = "TEXT")
    private String content;

    /** 变更说明 */
    @Column(name = "change_note", length = 500)
    private String changeNote;

    /** 快照版本号（对应变体当时的 versionNo） */
    @Column(name = "version_no", nullable = false)
    private Integer versionNo;

    /** 操作类型：CREATE / UPDATE / ROLLBACK */
    @Column(name = "change_type", length = 20)
    private String changeType;

    /** 操作人（显式记录，便于历史展示；审计字段由 JPA 自动填充） */
    @Column(name = "operated_by", length = 100)
    private String operatedBy;

    /** 操作时间 */
    @Column(name = "operated_time")
    private LocalDateTime operatedTime;

    @CreatedBy
    @Column(name = "create_by", length = 100, updatable = false)
    private String createBy;

    @CreatedDate
    @Column(name = "create_time", updatable = false)
    private LocalDateTime createTime;

    @PrePersist
    protected void onCreate() {
        if (createTime == null) {
            createTime = LocalDateTime.now();
        }
        if (operatedTime == null) {
            operatedTime = LocalDateTime.now();
        }
    }
}
