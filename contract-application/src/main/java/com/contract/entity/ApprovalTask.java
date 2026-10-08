package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 审批任务实体
 */
@Data
@Entity
@Table(name = "approval_task")
public class ApprovalTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "process_instance_id")
    private String processInstanceId;

    @Column(name = "task_id")
    private String taskId;

    @Column(name = "task_name")
    private String taskName;

    @Column(name = "task_definition_key")
    private String taskDefinitionKey;

    @Column(name = "process_type")
    private String processType;

    @Column(name = "title")
    private String title;

    @Column(name = "initiator")
    private String initiator;

    @Column(name = "assignee")
    private String assignee;

    @Column(name = "task_type")
    private String taskType; // approve(普通审批), sign(会签), or(或签)

    @Column(name = "status")
    private String status; // pending, completed, rejected, transferred

    @Column(name = "action")
    private String action; // approve, reject, transfer

    @Column(name = "comment")
    private String comment; // 审批意见

    @Column(name = "transferred_to")
    private Long transferredTo; // 转审目标用户ID

    @Column(name = "priority")
    private Integer priority;

    @Column(name = "due_date")
    private LocalDateTime dueDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
