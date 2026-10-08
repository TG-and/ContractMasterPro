package com.platform.workflow.spi;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

/**
 * 审批人解析上下文（平台底座，泛化抽象）。
 *
 * <p>平台不感知任何具体业务，只把流程/任务相关的通用信息透传给策略实现：
 * 流程定义键、任务定义键、发起人标识与流程变量。业务策略可自行从
 * {@link #getVariables()} 中读取自己约定的变量名（如业务单号、部门等）。</p>
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApproverContext {

    /**
     * 业务标识（businessKey），平台侧唯一识别业务对象。
     */
    private String businessKey;

    /**
     * 流程实例ID。
     */
    private String processInstanceId;

    /**
     * 任务ID。
     */
    private String taskId;

    /**
     * 任务定义Key（BPMN 节点 id）。
     */
    private String taskDefinitionKey;

    /**
     * 发起人标识（通常是用户ID的字符串形式）。
     */
    private String initiatorUserId;

    /**
     * 流程变量快照（只读用途，策略不应修改）。
     */
    @Builder.Default
    private Map<String, Object> variables = new HashMap<>();

    /**
     * 安全获取流程变量。
     */
    public Object getVariable(String name) {
        return variables == null ? null : variables.get(name);
    }
}
