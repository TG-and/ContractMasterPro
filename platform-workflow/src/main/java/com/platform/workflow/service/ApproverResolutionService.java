package com.platform.workflow.service;

import com.platform.workflow.spi.ApproverContext;
import com.platform.workflow.spi.ApproverResolution;
import com.platform.workflow.spi.ApproverResolver;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.task.service.delegate.DelegateTask;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * 动态审批人解析调度器（平台底座）。
 *
 * <p>负责把所有 {@link ApproverResolver} 按优先级串起来，取第一个非空结果，
 * 并统一把结果挂载到 Flowable 用户任务上。平台不感知任何具体业务。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ApproverResolutionService {

    /**
     * 平台约定的「发起人」流程变量名；业务可覆盖自己的变量，但建议同时写入 initiator。
     */
    public static final String VAR_INITIATOR = "initiator";

    private final List<ApproverResolver> resolvers;

    /**
     * 依优先级解析审批人；任何策略异常都不会向外抛出。
     *
     * @return 永不为 null；无任何策略命中时返回空结果
     */
    public ApproverResolution resolve(ApproverContext context) {
        if (context == null || resolvers == null || resolvers.isEmpty()) {
            return ApproverResolution.empty();
        }
        return resolvers.stream()
                .filter(Objects::nonNull)
                .sorted(Comparator.comparingInt(ApproverResolver::getOrder))
                .filter(resolver -> safeSupports(resolver, context))
                .map(resolver -> safeResolve(resolver, context))
                .filter(resolution -> resolution != null && !resolution.isEmpty())
                .findFirst()
                .orElseGet(ApproverResolution::empty);
    }

    /**
     * 解析并挂载到任务（候选用户 / 候选组）。无结果时不改动任务，交由后续兜底逻辑处理。
     */
    public ApproverResolution resolveAndApply(DelegateTask delegateTask) {
        if (delegateTask == null) {
            return ApproverResolution.empty();
        }
        ApproverResolution resolution = resolve(buildContext(delegateTask));
        applyToTask(delegateTask, resolution);
        return resolution;
    }

    /**
     * 把解析结果挂载到任务上。
     */
    public void applyToTask(DelegateTask delegateTask, ApproverResolution resolution) {
        if (delegateTask == null || resolution == null || resolution.isEmpty()) {
            return;
        }
        if (resolution.getCandidateUsers() != null) {
            for (String user : resolution.getCandidateUsers()) {
                if (user != null && !user.isBlank()) {
                    delegateTask.addCandidateUser(user.trim());
                }
            }
        }
        if (resolution.getCandidateGroups() != null) {
            for (String group : resolution.getCandidateGroups()) {
                if (group != null && !group.isBlank()) {
                    delegateTask.addCandidateGroup(group.trim());
                }
            }
        }
        log.info("动态审批人解析完成: taskId={}, taskDefinitionKey={}, users={}, groups={}, source={}",
                delegateTask.getId(), delegateTask.getTaskDefinitionKey(),
                resolution.getCandidateUsers(), resolution.getCandidateGroups(), resolution.getSource());
    }

    /**
     * 从 Flowable 任务构建通用的解析上下文。
     */
    public ApproverContext buildContext(DelegateTask delegateTask) {
        Map<String, Object> variables = safeVariables(delegateTask);
        Object initiator = variables.get(VAR_INITIATOR);
        String businessKey = variables.get("businessId") != null
                ? String.valueOf(variables.get("businessId"))
                : variables.get("businessKey") != null ? String.valueOf(variables.get("businessKey")) : null;

        return ApproverContext.builder()
                .businessKey(businessKey)
                .processInstanceId(delegateTask.getProcessInstanceId())
                .taskId(delegateTask.getId())
                .taskDefinitionKey(delegateTask.getTaskDefinitionKey())
                .initiatorUserId(initiator == null ? null : String.valueOf(initiator))
                .variables(variables)
                .build();
    }

    private boolean safeSupports(ApproverResolver resolver, ApproverContext context) {
        try {
            return resolver.supports(context);
        } catch (Exception e) {
            log.warn("审批人策略 supports 异常，已跳过: resolver={}, error={}",
                    resolver.getClass().getSimpleName(), e.getMessage());
            return false;
        }
    }

    private ApproverResolution safeResolve(ApproverResolver resolver, ApproverContext context) {
        try {
            return resolver.resolve(context);
        } catch (Exception e) {
            log.warn("审批人策略 resolve 异常，已跳过: resolver={}, error={}",
                    resolver.getClass().getSimpleName(), e.getMessage());
            return null;
        }
    }

    private Map<String, Object> safeVariables(DelegateTask delegateTask) {
        try {
            Map<String, Object> variables = delegateTask.getVariables();
            return variables == null ? new HashMap<>() : variables;
        } catch (Exception e) {
            log.warn("读取流程变量失败，使用空上下文: taskId={}, error={}", delegateTask.getId(), e.getMessage());
            return new HashMap<>();
        }
    }
}
