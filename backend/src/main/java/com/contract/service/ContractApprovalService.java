package com.contract.service;

import com.contract.entity.Contract;
import com.contract.entity.WorkflowInstance;
import com.contract.repository.ContractRepository;
import com.contract.repository.WorkflowInstanceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * 合同审批服务
 * 负责合同审批与Flowable工作流引擎的集成
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ContractApprovalService {

    private final ContractRepository contractRepository;
    private final WorkflowInstanceRepository workflowInstanceRepository;
    private final FlowableWorkflowService flowableWorkflowService;

    // 默认的合同审批流程定义Key
    private static final String DEFAULT_CONTRACT_PROCESS_KEY = "contractApproval";

    /**
     * 提交合同审批
     * 1. 更新合同状态为"pending"
     * 2. 启动Flowable流程实例
     * 3. 创建本地流程实例记录
     *
     * @param contractId 合同ID
     * @param userId 用户ID
     * @return 流程实例信息
     */
    @Transactional
    public Map<String, Object> submitForApproval(Long contractId, Long userId) {
        // 1. 验证合同是否存在
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        // 2. 检查合同状态
        if ("approved".equals(contract.getStatus())) {
            throw new RuntimeException("合同已审批通过，无法再次提交");
        }
        if ("pending".equals(contract.getStatus())) {
            throw new RuntimeException("合同已在审批中");
        }

        // 3. 检查是否已有运行中的流程实例
        Optional<WorkflowInstance> existingInstance = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (existingInstance.isPresent()) {
            throw new RuntimeException("该合同已有运行中的流程实例");
        }

        // 4. 准备流程变量
        Map<String, Object> variables = new HashMap<>();
        variables.put("contractId", contractId);
        variables.put("contractTitle", contract.getTitle());
        variables.put("contractNo", contract.getContractNo());
        variables.put("contractAmount", contract.getAmount() != null ? contract.getAmount().toString() : "0");
        variables.put("initiator", userId);
        variables.put("contract_applicant", getApplicantUserId(contract));
        variables.put("submitTime", LocalDateTime.now().toString());

        // 5. 启动Flowable流程
        String businessKey = String.valueOf(contractId);
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                DEFAULT_CONTRACT_PROCESS_KEY,
                businessKey,
                variables
        );

        String processInstanceId = (String) processInstance.get("id");

        // 6. 更新合同状态
        contract.setStatus("pending");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        // 7. 创建本地流程实例记录
        WorkflowInstance instance = new WorkflowInstance();
        instance.setWorkflowId(1L); // 默认使用第一个流程定义
        instance.setContractId(contractId);
        instance.setProcessInstanceId(processInstanceId);
        instance.setStatus("running");
        instance.setStartUserId(userId);
        instance.setStartTime(LocalDateTime.now());
        workflowInstanceRepository.save(instance);

        log.info("合同提交审批成功: contractId={}, processInstanceId={}", contractId, processInstanceId);

        // 8. 返回结果
        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);
        result.put("processInstanceId", processInstanceId);
        result.put("status", "pending");
        result.put("message", "合同已提交审批");
        return result;
    }

    /**
     * 获取合同申请人用户ID
     */
    private String getApplicantUserId(Contract contract) {
        // 优先使用创建人
        if (contract.getCreatedBy() != null) {
            return String.valueOf(contract.getCreatedBy());
        }
        // 如果没有创建人，使用部门经理角色
        return "manager";
    }

    /**
     * 提交合同审批（使用自定义流程）
     *
     * @param contractId 合同ID
     * @param userId 用户ID
     * @param processDefinitionKey 自定义流程定义Key
     * @return 流程实例信息
     */
    @Transactional
    public Map<String, Object> submitForApprovalWithProcess(Long contractId, Long userId, String processDefinitionKey) {
        // 验证合同
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        // 检查状态
        if ("approved".equals(contract.getStatus())) {
            throw new RuntimeException("合同已审批通过，无法再次提交");
        }

        // 检查是否已有运行中的流程实例
        Optional<WorkflowInstance> existingInstance = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (existingInstance.isPresent()) {
            throw new RuntimeException("该合同已有运行中的流程实例");
        }

        // 准备流程变量
        Map<String, Object> variables = new HashMap<>();
        variables.put("contractId", contractId);
        variables.put("contractTitle", contract.getTitle());
        variables.put("contractNo", contract.getContractNo());
        variables.put("contractAmount", contract.getAmount() != null ? contract.getAmount().toString() : "0");
        variables.put("initiator", userId);
        variables.put("contract_applicant", getApplicantUserId(contract));
        variables.put("submitTime", LocalDateTime.now().toString());

        // 启动流程
        String businessKey = String.valueOf(contractId);
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                processDefinitionKey,
                businessKey,
                variables
        );

        String processInstanceId = (String) processInstance.get("id");

        // 更新合同状态
        contract.setStatus("pending");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        // 创建本地流程实例记录
        WorkflowInstance instance = new WorkflowInstance();
        instance.setWorkflowId(1L);
        instance.setContractId(contractId);
        instance.setProcessInstanceId(processInstanceId);
        instance.setStatus("running");
        instance.setStartUserId(userId);
        instance.setStartTime(LocalDateTime.now());
        workflowInstanceRepository.save(instance);

        log.info("合同提交审批成功: contractId={}, processDefinitionKey={}", contractId, processDefinitionKey);

        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);
        result.put("processInstanceId", processInstanceId);
        result.put("status", "pending");
        return result;
    }

    /**
     * 取消合同审批
     *
     * @param contractId 合同ID
     * @param reason 取消原因
     */
    @Transactional
    public void cancelApproval(Long contractId, String reason) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        if (!"pending".equals(contract.getStatus())) {
            throw new RuntimeException("合同不在审批中，无法取消");
        }

        // 终止Flowable流程
        flowableWorkflowService.terminateProcessInstanceByBusinessKey(
                String.valueOf(contractId),
                reason != null ? reason : "取消审批"
        );

        // 更新合同状态为draft
        contract.setStatus("draft");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        // 更新本地流程实例状态
        Optional<WorkflowInstance> instanceOpt = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (instanceOpt.isPresent()) {
            WorkflowInstance instance = instanceOpt.get();
            instance.setStatus("cancelled");
            instance.setEndTime(LocalDateTime.now());
            workflowInstanceRepository.save(instance);
        }

        log.info("合同审批取消成功: contractId={}", contractId);
    }

    /**
     * 获取合同的审批进度
     *
     * @param contractId 合同ID
     * @return 审批进度信息
     */
    public Map<String, Object> getApprovalProgress(Long contractId) {
        Optional<WorkflowInstance> instanceOpt = workflowInstanceRepository
                .findByContractId(contractId);

        if (instanceOpt.isEmpty()) {
            return Map.of(
                    "contractId", contractId,
                    "hasProcess", false,
                    "message", "该合同尚未提交审批"
            );
        }

        WorkflowInstance instance = instanceOpt.get();

        // 获取Flowable流程实例信息
        Map<String, Object> flowableProcess = null;
        if ("running".equals(instance.getStatus()) && instance.getProcessInstanceId() != null) {
            // 获取运行中的任务
            var tasks = flowableWorkflowService.getProcessInstanceTasks(instance.getProcessInstanceId());
            flowableProcess = Map.of(
                    "processInstanceId", instance.getProcessInstanceId(),
                    "currentNodeId", instance.getCurrentNodeId() != null ? instance.getCurrentNodeId() : "审批中",
                    "tasks", tasks
            );
        }

        return Map.of(
                "contractId", contractId,
                "hasProcess", true,
                "status", instance.getStatus(),
                "startTime", instance.getStartTime(),
                "endTime", instance.getEndTime(),
                "processInstance", flowableProcess
        );
    }

    /**
     * 直接批准合同（跳过审批流程）
     *
     * @param contractId 合同ID
     */
    @Transactional
    public void approveContractDirectly(Long contractId) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        if (!"pending".equals(contract.getStatus())) {
            throw new RuntimeException("合同不在审批中");
        }

        contract.setStatus("approved");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        // 更新本地流程实例
        Optional<WorkflowInstance> instanceOpt = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (instanceOpt.isPresent()) {
            WorkflowInstance instance = instanceOpt.get();
            instance.setStatus("completed");
            instance.setEndTime(LocalDateTime.now());
            workflowInstanceRepository.save(instance);
        }

        log.info("合同直接批准成功: contractId={}", contractId);
    }

    /**
     * 直接拒绝合同（跳过审批流程）
     *
     * @param contractId 合同ID
     * @param reason 拒绝原因
     */
    @Transactional
    public void rejectContractDirectly(Long contractId, String reason) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        if (!"pending".equals(contract.getStatus())) {
            throw new RuntimeException("合同不在审批中");
        }

        contract.setStatus("rejected");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        // 更新本地流程实例
        Optional<WorkflowInstance> instanceOpt = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (instanceOpt.isPresent()) {
            WorkflowInstance instance = instanceOpt.get();
            instance.setStatus("rejected");
            instance.setEndTime(LocalDateTime.now());
            workflowInstanceRepository.save(instance);
        }

        log.info("合同直接拒绝成功: contractId={}, reason={}", contractId, reason);
    }

    /**
     * 流程终止时更新合同状态
     */
    @Transactional
    public void updateContractStatusOnTermination(Long contractId, String reason) {
        try {
            Contract contract = contractRepository.findById(contractId).orElse(null);
            if (contract != null && "pending".equals(contract.getStatus())) {
                contract.setStatus("rejected");
                contract.setUpdatedAt(LocalDateTime.now());
                contractRepository.save(contract);
                log.info("流程终止，合同状态已更新: contractId={}, reason={}", contractId, reason);
            }
        } catch (Exception e) {
            log.error("更新合同状态失败: contractId={}, error={}", contractId, e.getMessage(), e);
        }
    }
}
