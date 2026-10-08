package com.contract.listener;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.DelegateExecution;
import org.flowable.engine.delegate.ExecutionListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

/**
 * 流程结束监听器
 * <p>
 * 流程实例结束（到达 endEvent）时统一更新合同状态。这是合同状态从“审批中”流转到
 * “已通过/已拒绝”的唯一入口，避免在任务完成、驳回等各处重复更新导致状态不一致。
 * <p>
 * 由 BPMN 通过 {@code delegateExpression="${processEndListener}"} 引用，因此可以注入 Spring Bean。
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ProcessEndListener implements ExecutionListener {

    private final ContractRepository contractRepository;

    @Override
    public void notify(DelegateExecution execution) {
        String processInstanceId = execution.getProcessInstanceId();

        // 1. 优先使用流程变量 contractId；2. 回退到 Flowable 流程实例的 businessKey。
        Long contractId = toLong(execution.getVariable("contractId"));
        String businessKey = execution.getProcessInstanceBusinessKey();
        if (contractId == null) {
            contractId = toLong(businessKey);
        }

        log.info("流程结束监听器触发: processInstanceId={}, contractId={}, businessKey={}",
                processInstanceId, contractId, businessKey);

        if (contractId == null) {
            log.warn("流程结束监听器未获取到 contractId，跳过合同状态更新: processInstanceId={}, businessKey={}",
                    processInstanceId, businessKey);
            return;
        }

        // 流程结果：审批节点完成时写入 approved 变量，网关据此路由。
        Boolean approved = toBoolean(execution.getVariable("approved"));
        String targetStatus = Boolean.TRUE.equals(approved) ? "approved" : "rejected";

        try {
            Contract contract = contractRepository.findById(contractId).orElse(null);
            if (contract == null) {
                log.warn("流程结束监听器未找到合同: contractId={}", contractId);
                return;
            }

            // 幂等：状态已经是终态时不重复写库
            if (targetStatus.equals(contract.getStatus())) {
                log.info("合同状态无需更新: contractId={}, status={}", contractId, contract.getStatus());
                return;
            }

            contract.setStatus(targetStatus);
            contract.setUpdatedAt(LocalDateTime.now());
            contractRepository.save(contract);

            log.info("合同状态已更新: contractId={}, status={}, processInstanceId={}",
                    contractId, targetStatus, processInstanceId);
        } catch (Exception e) {
            log.error("更新合同状态失败: contractId={}, error={}", contractId, e.getMessage(), e);
        }
    }

    private Long toLong(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number number) {
            return number.longValue();
        }
        String text = String.valueOf(value).trim();
        if (text.isEmpty() || !text.matches("\\d+")) {
            return null;
        }
        try {
            return Long.parseLong(text);
        } catch (NumberFormatException e) {
            return null;
        }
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
