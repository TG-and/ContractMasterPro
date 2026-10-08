package com.platform.workflow.listener;

import com.platform.workflow.service.ApproverResolutionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.TaskListener;
import org.flowable.task.service.delegate.DelegateTask;
import org.springframework.stereotype.Component;

/**
 * 任务分配监听器
 * 用于在任务创建时根据流程变量自动分配任务给对应用户或角色。
 *
 * <p>分配顺序：</p>
 * <ol>
 *     <li>若流程变量声明了 {@code approverType=user/role}，按声明分配；</li>
 *     <li>否则交给可扩展的「动态审批人解析策略」（{@link ApproverResolutionService}），
 *     由业务模块决定具体审批人；</li>
 *     <li>策略无结果时保持任务未分配，记录告警，不影响流程继续运行。</li>
 * </ol>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class TaskAssignListener implements TaskListener {

    private final ApproverResolutionService approverResolutionService;

    @Override
    public void notify(DelegateTask delegateTask) {
        String taskId = delegateTask.getId();
        String taskDefinitionKey = delegateTask.getTaskDefinitionKey();
        String processInstanceId = delegateTask.getProcessInstanceId();

        log.info("任务分配监听器触发: taskId={}, taskDefinitionKey={}, processInstanceId={}",
                taskId, taskDefinitionKey, processInstanceId);

        boolean assigned = applyStaticApprover(delegateTask);

        // 静态配置未产生任何候选人时，走动态审批人解析策略
        if (!assigned) {
            try {
                approverResolutionService.resolveAndApply(delegateTask);
            } catch (Exception e) {
                // 审批人解析绝不能阻断流程
                log.warn("动态审批人解析失败，任务保持未分配: taskId={}, error={}", taskId, e.getMessage());
            }
        }

        // 设置任务名称（保持原行为）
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

        log.info("任务分配完成: taskId={}", taskId);
    }

    /**
     * 按流程变量 approverType 做静态分配。
     *
     * @return true 表示至少添加了一个候选人或候选组
     */
    private boolean applyStaticApprover(DelegateTask delegateTask) {
        String approverType = (String) delegateTask.getVariable("approverType");
        if (approverType == null || approverType.isEmpty()) {
            return false;
        }

        boolean assigned = false;
        if ("role".equals(approverType)) {
            String candidateRoles = (String) delegateTask.getVariable("candidateRoles");
            if (candidateRoles != null && !candidateRoles.isEmpty()) {
                for (String role : candidateRoles.split(",")) {
                    role = role.trim();
                    if (!role.isEmpty()) {
                        delegateTask.addCandidateGroup(role);
                        log.info("任务分配给角色组: {}", role);
                        assigned = true;
                    }
                }
            } else {
                log.warn("任务分配失败：审批类型为role但未设置candidateRoles，taskId={}", delegateTask.getId());
            }
        } else if ("user".equals(approverType)) {
            String candidateUsers = (String) delegateTask.getVariable("candidateUsers");
            if (candidateUsers != null && !candidateUsers.isEmpty()) {
                for (String user : candidateUsers.split(",")) {
                    user = user.trim();
                    if (!user.isEmpty()) {
                        delegateTask.addCandidateUser(user);
                        log.info("任务分配给用户: {}", user);
                        assigned = true;
                    }
                }
            } else {
                log.warn("任务分配失败：审批类型为user但未设置candidateUsers，taskId={}", delegateTask.getId());
            }
        } else {
            log.warn("任务分配监听器：未知的审批类型approverType={}，taskId={}", approverType, delegateTask.getId());
        }
        return assigned;
    }
}
