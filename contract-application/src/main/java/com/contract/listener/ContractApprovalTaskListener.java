package com.contract.listener;

import com.platform.workflow.service.ApproverResolutionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.TaskListener;
import org.flowable.task.service.delegate.DelegateTask;
import org.springframework.stereotype.Component;

/**
 * 合同审批任务监听器
 * 用于在任务创建时自动分配给对应的审批人。
 *
 * <p>「部门经理审批」等按组织层级确定的节点，统一交由平台的动态审批人策略解析
 * （业务侧默认策略为：部门负责人 → 上级部门负责人 → 兜底角色），
 * 不再把审批人硬编码成申请人自己；法务/财务/总经理等按角色组确定的节点保留候选组。</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ContractApprovalTaskListener implements TaskListener {

    private final ApproverResolutionService approverResolutionService;

    @Override
    public void notify(DelegateTask delegateTask) {
        String taskType = delegateTask.getTaskDefinitionKey();
        String processInstanceId = delegateTask.getProcessInstanceId();

        log.info("任务创建: taskType={}, processInstanceId={}, taskId={}",
                taskType, processInstanceId, delegateTask.getId());

        switch (taskType) {
            case "deptManagerApproval":
                // 部门经理审批 - 按「部门负责人 → 上级部门负责人 → 兜底角色」动态解析
                assignByDeptHierarchy(delegateTask, taskType);
                break;

            case "legalApproval":
                delegateTask.addCandidateGroup("legal");
                log.info("法务审核任务分配给角色: legal");
                break;

            case "financeApproval":
                delegateTask.addCandidateGroup("finance");
                log.info("财务审批任务分配给角色: finance");
                break;

            case "generalManagerApproval":
            case "gmApproval":
                assignByDeptHierarchy(delegateTask, taskType);
                break;

            default:
                log.warn("未知的任务类型: {}", taskType);
                // 未知节点也尝试动态解析，避免任务无人可办
                assignByDeptHierarchy(delegateTask, taskType);
        }

        // 设置任务名称
        String taskName = getTaskName(taskType);
        if (taskName != null) {
            delegateTask.setName(taskName);
        }

        // 获取合同信息作为任务描述
        try {
            String businessKey = delegateTask.getVariable("contractId") != null
                    ? String.valueOf(delegateTask.getVariable("contractId"))
                    : null;
            if (businessKey != null) {
                delegateTask.setDescription("审批合同ID: " + businessKey);
                // 添加合同标题作为局部变量
                String contractTitle = (String) delegateTask.getVariable("contractTitle");
                if (contractTitle != null) {
                    delegateTask.setDescription("审批合同: " + contractTitle + " (ID: " + businessKey + ")");
                }
            }
        } catch (Exception e) {
            log.warn("获取流程实例信息失败: {}", e.getMessage());
        }
    }

    /**
     * 通过平台动态审批人策略分配；异常时退化到兜底角色组，保证任务可被处理。
     */
    private void assignByDeptHierarchy(DelegateTask delegateTask, String taskType) {
        try {
            approverResolutionService.resolveAndApply(delegateTask);
        } catch (Exception e) {
            log.warn("动态审批人解析失败，退化为兜底角色组: taskType={}, error={}", taskType, e.getMessage());
            delegateTask.addCandidateGroup("manager");
        }
    }

    /**
     * 获取任务显示名称
     */
    private String getTaskName(String taskType) {
        switch (taskType) {
            case "deptManagerApproval":
                return "部门经理审批";
            case "legalApproval":
                return "法务审核";
            case "financeApproval":
                return "财务审批";
            case "generalManagerApproval":
            case "gmApproval":
                return "总经理审批";
            default:
                return null;
        }
    }
}
