package com.platform.workflow.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 业务流程配置实体
 * 用于配置业务类型与流程定义的映射关系
 */
@Data
@Entity
@Table(name = "sys_business_flow")
public class BusinessFlow {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 业务标识（唯一）
     */
    @Column(name = "business_key", nullable = false, unique = true)
    private String businessKey;

    /**
     * 业务名称
     */
    @Column(name = "business_name", nullable = false)
    private String businessName;

    /**
     * 描述
     */
    @Column(name = "description")
    private String description;

    /**
     * 关联的流程定义ID
     */
    @Column(name = "process_definition_id")
    private String processDefinitionId;

    /**
     * 流程定义 Key（用于启动流程）
     */
    @Column(name = "process_definition_key")
    private String processDefinitionKey;

    /**
     * 关联的流程定义名称
     */
    @Column(name = "process_definition_name")
    private String processDefinitionName;

    /**
     * 流程版本
     */
    @Column(name = "process_definition_version")
    private Integer processDefinitionVersion;

    /**
     * 流程变量（JSON格式）
     */
    @Column(name = "process_variables", columnDefinition = "TEXT")
    private String processVariables;

    /**
     * 状态：1-启用，0-禁用
     */
    @Column(name = "status")
    private Integer status = 1;

    /**
     * 创建时间
     */
    @Column(name = "create_time")
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    @Column(name = "update_time")
    private LocalDateTime updateTime;

    @PrePersist
    protected void onCreate() {
        createTime = LocalDateTime.now();
        updateTime = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updateTime = LocalDateTime.now();
    }
}
