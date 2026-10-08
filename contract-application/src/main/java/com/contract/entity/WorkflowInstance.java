package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 流程实例实体类
 */
@Data
@Entity
@Table(name = "workflow_instance")
public class WorkflowInstance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 关联的自定义流程定义ID。
     * 流程统一由 Flowable 驱动后该字段不再必填，仅保留用于历史数据兼容。
     */
    @Column(name = "workflow_id")
    private Long workflowId;

    @Column(name = "contract_id", nullable = false)
    private Long contractId;

    @Column(name = "process_instance_id", length = 100)
    private String processInstanceId;

    @Column(nullable = false, length = 20)
    private String status = "running"; // running: 运行中, completed: 已完成, rejected: 已拒绝, cancelled: 已取消

    @Column(name = "current_node_id", length = 100)
    private String currentNodeId;

    @Column(name = "start_user_id")
    private Long startUserId;

    @Column(name = "start_time")
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @PrePersist
    public void prePersist() {
        if (startTime == null) {
            startTime = LocalDateTime.now();
        }
    }
}
