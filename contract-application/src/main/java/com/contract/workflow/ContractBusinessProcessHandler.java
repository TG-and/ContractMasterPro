package com.contract.workflow;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.platform.workflow.spi.BusinessProcessHandler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Optional;

/**
 * 合同业务流程生命周期处理器。
 * <p>
 * 平台工作流（{@code FlowableWorkflowService} / {@code ProcessEndListener}）只通过
 * {@code businessKey} 泛化回调业务侧，本处理器负责把流程生命周期映射回合同状态：
 * <ul>
 *     <li>流程启动 → {@code pending}（审批中）；</li>
 *     <li>流程结束 {@code approved=true} → {@code approved}，否则 → {@code rejected}；</li>
 *     <li>流程终止 → {@code rejected}。</li>
 * </ul>
 * 该语义与平台化之前 {@code FlowableWorkflowService} 直接更新合同状态的旧行为等价。
 * 合同主键为数字型业务标识（{@code businessKey}），故仅处理纯数字 businessKey。
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ContractBusinessProcessHandler implements BusinessProcessHandler {

    private final ContractRepository contractRepository;

    @Override
    public boolean supports(String businessKey) {
        return businessKey != null && businessKey.matches("\\d+");
    }

    @Override
    public void onProcessStarted(String businessKey) {
        // 旧行为：启动流程后将合同置为 pending
        updateStatus(parseId(businessKey), "pending", false);
    }

    @Override
    public void onProcessEnded(String businessKey, boolean approved) {
        // 旧行为：流程通过 → approved，驳回/未通过 → rejected；重复回调时保持幂等
        updateStatus(parseId(businessKey), approved ? "approved" : "rejected", true);
    }

    @Override
    public void onProcessTerminated(String businessKey) {
        // 旧 FlowableWorkflowService.terminateProcessInstance 行为：终止即置为 rejected
        updateStatus(parseId(businessKey), "rejected", false);
    }

    /**
     * 把 businessKey 解析为合同主键；非数字时返回 null（防御性，supports 已做过滤）。
     */
    private Long parseId(String businessKey) {
        if (businessKey == null || !businessKey.matches("\\d+")) {
            return null;
        }
        try {
            return Long.valueOf(businessKey);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * 更新合同状态。
     *
     * @param id         合同ID
     * @param status     目标状态
     * @param idempotent 为 true 时，若当前状态已等于目标状态则跳过，避免重复写库
     */
    private void updateStatus(Long id, String status, boolean idempotent) {
        if (id == null) {
            return;
        }
        try {
            Optional<Contract> contractOpt = contractRepository.findById(id);
            if (contractOpt.isEmpty()) {
                log.warn("合同不存在，跳过状态更新: contractId={}, targetStatus={}", id, status);
                return;
            }
            Contract contract = contractOpt.get();
            if (idempotent && status.equals(contract.getStatus())) {
                log.debug("合同状态已为目标值，跳过更新: contractId={}, status={}", id, status);
                return;
            }
            contract.setStatus(status);
            contract.setUpdatedAt(LocalDateTime.now());
            contractRepository.save(contract);
            log.info("合同状态更新成功: contractId={}, status={}", id, status);
        } catch (Exception e) {
            log.error("更新合同状态失败: contractId={}, targetStatus={}, error={}",
                    id, status, e.getMessage(), e);
        }
    }
}
