package com.platform.workflow.dto;

import com.platform.workflow.entity.ApprovalMatrixNode;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 审批矩阵规则响应（含有序审批链）。
 */
@Data
public class ApprovalMatrixRuleResponse {

    private Long id;

    private String name;

    private String bizType;

    private Long deptId;

    private BigDecimal amountMin;

    private BigDecimal amountMax;

    private String jurisdiction;

    private Integer priority;

    private Integer status;

    private String description;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;

    private List<ApprovalMatrixNode> nodes = new ArrayList<>();
}
