package com.platform.workflow.dto;

import lombok.Data;

/**
 * 审批矩阵节点请求（新增/修改规则时随规则一起提交）。
 */
@Data
public class ApprovalMatrixNodeRequest {

    /** 序号，决定审批顺序；为空时按提交顺序自动编号 */
    private Integer seq;

    /** 审批人类型：ROLE / USER / DEPT_LEADER */
    private String approverType;

    /** 审批人标识：角色码 / 用户标识 / 部门ID */
    private String approverValue;

    /** 显示名称 */
    private String displayName;
}
