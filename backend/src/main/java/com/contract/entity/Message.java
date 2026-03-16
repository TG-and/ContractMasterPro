package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 系统消息实体类
 */
@Data
@Entity
@Table(name = "sys_message")
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 接收用户ID
     */
    @Column(name = "user_id", nullable = false)
    private Long userId;

    /**
     * 消息标题
     */
    @Column(nullable = false, length = 200)
    private String title;

    /**
     * 消息内容
     */
    @Column(columnDefinition = "TEXT")
    private String content;

    /**
     * 消息类型: approval_pending-待审批, approval_passed-审批通过, approval_rejected-审批拒绝,
     * contract_status-合同状态变更, system-系统通知
     */
    @Column(nullable = false, length = 50)
    private String type;

    /**
     * 关联业务ID（如合同ID）
     */
    @Column(name = "related_id")
    private Long relatedId;

    /**
     * 关联业务类型（如contract, approval等）
     */
    @Column(name = "related_type", length = 50)
    private String relatedType;

    /**
     * 是否已读
     */
    @Column(name = "is_read", nullable = false)
    private Boolean isRead = false;

    /**
     * 读取时间
     */
    @Column(name = "read_at")
    private LocalDateTime readAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        if (isRead == null) {
            isRead = false;
        }
    }
}
