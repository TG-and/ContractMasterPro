package com.platform.workflow.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 审批矩阵规则请求（新增/修改）。
 */
@Data
public class ApprovalMatrixRuleRequest {

    private String name;

    private String bizType;

    private Long deptId;

    private BigDecimal amountMin;

    private BigDecimal amountMax;

    private String jurisdiction;

    private Integer priority;

    private Integer status;

    private String description;

    /** 审批链节点（按 seq/提交顺序作为审批顺序） */
    private List<ApprovalMatrixNodeRequest> nodes;
}
