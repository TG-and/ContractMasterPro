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

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * 审批矩阵规则（平台底座，通用抽象）。
 *
 * <p>一条规则描述「在什么条件下走哪条审批链」：业务类型、组织/部门、金额区间、辖区
 * 任意组合；命中后由规则下的 {@link ApprovalMatrixNode} 按顺序给出审批人。
 * 平台不感知任何具体业务，{@code bizType} 等均由业务方在流程变量中传入。</p>
 */
@Data
@Entity
@Table(name = "sys_approval_matrix_rule")
public class ApprovalMatrixRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 规则名称 */
    @Column(name = "name", nullable = false, length = 200)
    private String name;

    /** 业务类型（由业务方传入，如实体类型标识；为空表示不限业务） */
    @Column(name = "biz_type", length = 100)
    private String bizType;

    /** 组织/部门ID（可选，为空表示不限部门） */
    @Column(name = "dept_id")
    private Long deptId;

    /** 金额下限（可选，含） */
    @Column(name = "amount_min", precision = 18, scale = 2)
    private BigDecimal amountMin;

    /** 金额上限（可选，含） */
    @Column(name = "amount_max", precision = 18, scale = 2)
    private BigDecimal amountMax;

    /** 辖区/区域（可选，为空表示不限辖区） */
    @Column(name = "jurisdiction", length = 100)
    private String jurisdiction;

    /** 优先级，数值越小越优先 */
    @Column(name = "priority", nullable = false)
    private Integer priority = 100;

    /** 状态：1-启用，0-停用 */
    @Column(name = "status", nullable = false)
    private Integer status = 1;

    /** 备注说明 */
    @Column(name = "description", length = 500)
    private String description;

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
        if (status == null) {
            status = 1;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updateTime = LocalDateTime.now();
    }
}
