package com.platform.workflow.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

/**
 * 审批矩阵节点（平台底座，通用抽象）。
 *
 * <p>一个节点代表审批链上的一环：按 {@code seq} 升序排列。审批人类型支持
 * {@code ROLE}（角色码）、{@code USER}（用户标识）、{@code DEPT_LEADER}（部门负责人）。</p>
 */
@Data
@Entity
@Table(name = "sys_approval_matrix_node")
public class ApprovalMatrixNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属规则ID */
    @Column(name = "rule_id", nullable = false)
    private Long ruleId;

    /** 序号，决定审批顺序（升序） */
    @Column(name = "seq", nullable = false)
    private Integer seq;

    /** 审批人类型：ROLE / USER / DEPT_LEADER */
    @Column(name = "approver_type", nullable = false, length = 30)
    private String approverType;

    /** 审批人标识：角色码 / 用户标识 / 部门ID（DEPT_LEADER 可为空表示取上下文部门） */
    @Column(name = "approver_value", length = 100)
    private String approverValue;

    /** 显示名称（仅用于界面展示） */
    @Column(name = "display_name", length = 200)
    private String displayName;
}
