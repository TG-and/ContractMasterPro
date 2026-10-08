package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 合同类型与审批流程映射实体
 * 用于配置不同合同类型对应的审批流程
 */
@Data
@Entity
@Table(name = "contract_type_workflow_mapping")
public class ContractTypeWorkflowMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * 合同类型
     */
    @Column(name = "contract_type", nullable = false, length = 50)
    private String contractType;

    /**
     * 合同类型名称
     */
    @Column(name = "contract_type_name", length = 100)
    private String contractTypeName;

    /**
     * 对应的Flowable流程定义Key
     */
    @Column(name = "process_definition_key", nullable = false, length = 100)
    private String processDefinitionKey;

    /**
     * 流程定义名称
     */
    @Column(name = "process_definition_name", length = 200)
    private String processDefinitionName;

    /**
     * 描述
     */
    @Column(name = "description")
    private String description;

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
