package com.contract.listener;

import com.platform.workflow.service.FlowableWorkflowService;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.TaskListener;
import org.flowable.task.service.delegate.DelegateTask;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * 合同审批任务监听器
 * 用于在任务创建时自动分配给对应的审批人
 */
@Slf4j
@Component
public class ContractApprovalTaskListener implements TaskListener {

    @Autowired
    private FlowableWorkflowService workflowService;

    @Override
    public void notify(DelegateTask delegateTask) {
        String taskType = delegateTask.getTaskDefinitionKey();
        String processInstanceId = delegateTask.getProcessInstanceId();

        log.info("任务创建: taskType={}, processInstanceId={}, taskId={}",
                taskType, processInstanceId, delegateTask.getId());

        // 根据任务类型设置不同的处理人
        switch (taskType) {
            case "deptManagerApproval":
                // 部门经理审批 - 根据合同申请人确定
                String applicant = (String) delegateTask.getVariable("contract_applicant");
                if (applicant != null) {
                    delegateTask.setAssignee(applicant);
                    log.info("部门经理审批任务分配给: {}", applicant);
                } else {
                    // 如果没有申请人，分配给角色组
                    delegateTask.addCandidateGroup("manager");
                    log.info("部门经理审批任务分配给角色组: manager");
                }
                break;

            case "legalApproval":
                // 法务审核 - 分配给法务角色用户
                delegateTask.addCandidateGroup("legal");
                log.info("法务审核任务分配给角色: legal");
                break;

            case "financeApproval":
                // 财务审批 - 分配给财务角色用户
                delegateTask.addCandidateGroup("finance");
                log.info("财务审批任务分配给角色: finance");
                break;

            case "generalManagerApproval":
                // 总经理审批 - 分配给总经理角色用户
                delegateTask.addCandidateGroup("general_manager");
                log.info("总经理审批任务分配给角色: general_manager");
                break;

            default:
                log.warn("未知的任务类型: {}", taskType);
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
                return "总经理审批";
            default:
                return null;
        }
    }
}
