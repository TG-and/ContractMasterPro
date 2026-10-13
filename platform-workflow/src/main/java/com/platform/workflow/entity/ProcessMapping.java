package com.platform.workflow.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 业务流程映射（平台底座，通用抽象）。
 *
 * <p>描述「某业务类型（{@code bizType}）应使用哪个已部署的流程定义」：同一业务类型可配置
 * 多条映射（例如按版本/场景分流），其中最多允许一条为默认映射；解析时优先取启用中的默认映射，
 * 否则取优先级最小（数值越小越优先）的启用映射。</p>
 *
 * <p>底座不感知任何具体业务，{@code bizType} 由业务方声明（如实体类型标识），
 * 不出现任何合同业务字样。</p>
 */
@Data
@Entity
@Table(name = "sys_process_mapping")
public class ProcessMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 业务类型键（由业务方声明，如 ORDER、PURCHASE） */
    @Column(name = "biz_type", nullable = false, length = 100)
    private String bizType;

    /** 映射名称（管理员可读） */
    @Column(name = "name", nullable = false, length = 200)
    private String name;

    /** 目标流程定义 Key（须为已部署的流程定义） */
    @Column(name = "process_definition_key", nullable = false, length = 200)
    private String processDefinitionKey;

    /** 流程定义名称（冗余存储，便于展示；解析时以引擎最新定义为准） */
    @Column(name = "process_definition_name", length = 200)
    private String processDefinitionName;

    /** 描述 */
    @Column(name = "description", length = 500)
    private String description;

    /** 优先级，数值越小越优先（未设默认时的择优依据） */
    @Column(name = "priority", nullable = false)
    private Integer priority = 100;

    /** 是否为该 bizType 的默认映射（同一 bizType 至多一条） */
    @Column(name = "is_default", nullable = false)
    private Boolean defaultFlag = false;

    /** 状态：1-启用，0-停用 */
    @Column(name = "status", nullable = false)
    private Integer status = 1;

    @Column(name = "create_time")
    private LocalDateTime createTime;

    @Column(name = "update_time")
    private LocalDateTime updateTime;

    @PrePersist
    protected void onCreate() {
        createTime = LocalDateTime.now();
        updateTime = LocalDateTime.now();
        if (priority == null) {
            priority = 100;
        }
        if (defaultFlag == null) {
            defaultFlag = false;
        }
        if (status == null) {
            status = 1;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updateTime = LocalDateTime.now();
    }
}
