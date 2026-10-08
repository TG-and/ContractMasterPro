package com.contract.listener;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.delegate.DelegateExecution;
import org.flowable.engine.delegate.ExecutionListener;
import org.springframework.stereotype.Component;

/**
 * 流程结束监听器
 * 用于在流程结束时更新合同状态
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ProcessEndListener implements ExecutionListener {

    private final ContractRepository contractRepository;

    @Override
    public void notify(DelegateExecution execution) {
        String processInstanceId = execution.getProcessInstanceId();

        // 从流程变量中获取合同ID
        Object contractIdObj = execution.getVariable("contractId");
        Object businessKey = execution.getVariable("businessKey");

        log.info("流程结束监听器触发: processInstanceId={}, contractId={}, businessKey={}",
                processInstanceId, contractIdObj, businessKey);

        Long contractId = null;

        // 优先使用businessKey变量
        if (businessKey != null) {
            try {
                contractId = Long.parseLong(String.valueOf(businessKey));
            } catch (Exception e) {
                log.warn("businessKey解析失败: {}", businessKey);
            }
        }

        // 其次使用contractId变量
        if (contractId == null && contractIdObj != null) {
            try {
                if (contractIdObj instanceof Number) {
                    contractId = ((Number) contractIdObj).longValue();
                } else {
                    contractId = Long.parseLong(String.valueOf(contractIdObj));
                }
            } catch (Exception e) {
                log.warn("contractId解析失败: {}", contractIdObj);
            }
        }

        if (contractId != null) {
            try {
                Contract contract = contractRepository.findById(contractId).orElse(null);

                if (contract != null) {
                    // 检查流程结果
                    Boolean approved = (Boolean) execution.getVariable("approved");

                    if (approved != null && approved) {
                        contract.setStatus("approved");
                        log.info("合同审批通过: contractId={}", contractId);
                    } else {
                        contract.setStatus("rejected");
                        log.info("合同审批被拒绝: contractId={}", contractId);
                    }

                    contractRepository.save(contract);
                    log.info("合同状态已更新: contractId={}, status={}",
                            contractId, contract.getStatus());
                }
            } catch (Exception e) {
                log.error("更新合同状态失败: contractId={}, error={}", contractId, e.getMessage(), e);
            }
        }
    }
}
