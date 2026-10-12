package com.platform.system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 通知模板（平台底座，通用）。
 *
 * <p>同一模板键可按语言维护多份（zh-CN / en-US）；正文支持
 * <code>{{placeholder}}</code> 占位符，由 {@code TemplateRenderer} 渲染。</p>
 */
@Data
@Entity
@Table(name = "sys_notification_template",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_notification_template_key_locale",
                columnNames = {"template_key", "locale"}))
public class SysNotificationTemplate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 模板键，如 approval.task.created */
    @Column(name = "template_key", nullable = false, length = 100)
    private String templateKey;

    /** 语言：zh-CN / en-US */
    @Column(name = "locale", nullable = false, length = 20)
    private String locale;

    @Column(name = "title_template", length = 500)
    private String titleTemplate;

    @Column(name = "body_template", columnDefinition = "TEXT")
    private String bodyTemplate;

    @Column(length = 500)
    private String description;

    /** 0 停用 / 1 启用 */
    @Column(nullable = false)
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
