package com.platform.workflow.listener;

import com.platform.workflow.spi.BusinessProcessHandler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.DelegateExecution;
import org.flowable.engine.delegate.ExecutionListener;
import org.springframework.stereotype.Component;

/**
 * 流程结束监听器
 * <p>
 * 流程实例结束（到达 endEvent）时，统一回调实现了 {@link BusinessProcessHandler} 的业务处理器，
 * 由其把流程结果映射到各自的业务状态。平台底座不感知任何具体业务实体，只通过 businessKey 泛化识别。
 * <p>
 * 由 BPMN 通过 {@code delegateExpression="${processEndListener}"} 引用，因此可以注入 Spring Bean。
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ProcessEndListener implements ExecutionListener {

    private final java.util.List<BusinessProcessHandler> businessProcessHandlers;

    @Override
    public void notify(DelegateExecution execution) {
        String processInstanceId = execution.getProcessInstanceId();

        // 1. 优先使用 Flowable 流程实例的 businessKey；2. 回退到流程变量 businessId。
        String businessKey = execution.getProcessInstanceBusinessKey();
        if (businessKey == null) {
            Object businessId = execution.getVariable("businessId");
            if (businessId != null) {
                businessKey = String.valueOf(businessId);
            }
        }

        log.info("流程结束监听器触发: processInstanceId={}, businessKey={}",
                processInstanceId, businessKey);

        if (businessKey == null) {
            log.warn("流程结束监听器未获取到业务标识，跳过业务状态回调: processInstanceId={}", processInstanceId);
            return;
        }

        // 流程结果：审批节点完成时写入 approved 变量，网关据此路由。
        Boolean approved = toBoolean(execution.getVariable("approved"));

        for (BusinessProcessHandler handler : businessProcessHandlers) {
            try {
                if (handler.supports(businessKey)) {
                    handler.onProcessEnded(businessKey, Boolean.TRUE.equals(approved));
                }
            } catch (Exception e) {
                log.error("回调业务流程结束失败: businessKey={}, handler={}, error={}",
                        businessKey, handler.getClass().getName(), e.getMessage(), e);
            }
        }

        log.info("流程结束回调完成: businessKey={}, approved={}, processInstanceId={}",
                businessKey, approved, processInstanceId);
    }

    private Boolean toBoolean(Object value) {
        if (value instanceof Boolean bool) {
            return bool;
        }
        if (value != null) {
            return Boolean.parseBoolean(String.valueOf(value));
        }
        return null;
    }
}
