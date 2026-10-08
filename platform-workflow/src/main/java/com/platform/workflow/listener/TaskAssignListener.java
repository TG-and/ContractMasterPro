package com.platform.workflow.listener;

import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.TaskListener;
import org.flowable.task.service.delegate.DelegateTask;
import org.springframework.stereotype.Component;

/**
 * 任务分配监听器
 * 用于在任务创建时根据流程变量自动分配任务给对应用户或角色
 */
@Slf4j
@Component
public class TaskAssignListener implements TaskListener {

    @Override
    public void notify(DelegateTask delegateTask) {
        String taskId = delegateTask.getId();
        String taskDefinitionKey = delegateTask.getTaskDefinitionKey();
        String processInstanceId = delegateTask.getProcessInstanceId();

        log.info("任务分配监听器触发: taskId={}, taskDefinitionKey={}, processInstanceId={}",
                taskId, taskDefinitionKey, processInstanceId);

        // 获取审批类型：user（指定用户）或 role（角色）
        String approverType = (String) delegateTask.getVariable("approverType");

        if ("role".equals(approverType)) {
            // 根据角色分配任务
            String candidateRoles = (String) delegateTask.getVariable("candidateRoles");
            if (candidateRoles != null && !candidateRoles.isEmpty()) {
                String[] roles = candidateRoles.split(",");
                for (String role : roles) {
                    role = role.trim();
                    if (!role.isEmpty()) {
                        delegateTask.addCandidateGroup(role);
                        log.info("任务分配给角色组: {}", role);
                    }
                }
            } else {
                log.warn("任务分配失败：审批类型为role但未设置candidateRoles，taskId={}", taskId);
            }
        } else if ("user".equals(approverType)) {
            // 根据用户分配任务
            String candidateUsers = (String) delegateTask.getVariable("candidateUsers");
            if (candidateUsers != null && !candidateUsers.isEmpty()) {
                String[] users = candidateUsers.split(",");
                for (String user : users) {
                    user = user.trim();
                    if (!user.isEmpty()) {
                        delegateTask.addCandidateUser(user);
                        log.info("任务分配给用户: {}", user);
                    }
                }
            } else {
                log.warn("任务分配失败：审批类型为user但未设置candidateUsers，taskId={}", taskId);
            }
        } else {
            log.warn("任务分配监听器：未知的审批类型approverType={}，taskId={}", approverType, taskId);
        }

        // 设置任务名称
        String taskName = delegateTask.getName();
        if (taskName != null && !taskName.isEmpty()) {
            delegateTask.setName(taskName);
        }

        // 设置任务描述：优先业务标识 businessId，其次通用 businessKey
        String businessKey = delegateTask.getVariable("businessId") != null
                ? String.valueOf(delegateTask.getVariable("businessId"))
                : delegateTask.getVariable("businessKey") != null
                        ? String.valueOf(delegateTask.getVariable("businessKey"))
                        : null;

        if (businessKey != null) {
            delegateTask.setDescription("业务键: " + businessKey);
        }

        log.info("任务分配完成: taskId={}, approverType={}", taskId, approverType);
    }
}
