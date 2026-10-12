package com.contract.service;

import com.platform.workflow.entity.BusinessFlow;
import com.contract.entity.Contract;
import com.contract.entity.WorkflowInstance;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.UserRepository;
import com.platform.workflow.repository.BusinessFlowRepository;
import com.contract.repository.ContractRepository;
import com.contract.repository.WorkflowInstanceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.task.api.Task;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import com.platform.workflow.service.FlowableWorkflowService;

/**
 * 合同审批服务
 * 负责合同审批与Flowable工作流引擎的集成。
 * <p>
 * 流程定义解析统一走 BusinessFlow：businessKey -> processDefinitionKey -> 流程实例。
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ContractApprovalService {

    private final ContractRepository contractRepository;
    private final WorkflowInstanceRepository workflowInstanceRepository;
    private final BusinessFlowRepository businessFlowRepository;
    private final FlowableWorkflowService flowableWorkflowService;
    private final org.flowable.engine.TaskService taskService;
    private final UserRepository userRepository;

    // 合同审批对应的业务流程标识（BusinessFlow.businessKey）
    private static final String CONTRACT_APPROVAL_BUSINESS_KEY = "contract_approval";

    // 兜底流程定义Key（BusinessFlow 未配置时使用）
    private static final String DEFAULT_CONTRACT_PROCESS_KEY = "contractApproval";

    /**
     * 业务类型标识：写入流程变量 {@code bizType}，供平台审批矩阵按业务类型匹配。
     * <p>由业务模块自己声明，底座只认变量名不认具体值。</p>
     */
    private static final String BIZ_TYPE_CONTRACT = "CONTRACT";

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

        // 4. 统一通过 BusinessFlow 解析流程定义Key
        String processDefinitionKey = resolveProcessDefinitionKey();

        // 5. 准备流程变量
        Map<String, Object> variables = buildVariables(contract, userId);

        // 6. 启动Flowable流程（startProcessInstance 内部统一将合同置为 pending）
        String businessKey = String.valueOf(contractId);
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                processDefinitionKey,
                businessKey,
                variables
        );

        String processInstanceId = (String) processInstance.get("id");

        // 7. 创建本地流程实例记录
        saveWorkflowInstance(contractId, processInstanceId, userId);

        log.info("合同提交审批成功: contractId={}, processInstanceId={}, processDefinitionKey={}",
                contractId, processInstanceId, processDefinitionKey);

        // 8. 返回结果
        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);
        result.put("processInstanceId", processInstanceId);
        result.put("processDefinitionKey", processDefinitionKey);
        result.put("status", "pending");
        result.put("message", "审批流程已启动");
        return result;
    }

    /**
     * 解析合同审批使用的流程定义Key。
     * <p>
     * 统一从 BusinessFlow 读取：businessKey(contract_approval) -> processDefinitionKey。
     * 未配置时回退到默认流程 Key，保证开箱可用。
     */
    private String resolveProcessDefinitionKey() {
        return businessFlowRepository.findByBusinessKey(CONTRACT_APPROVAL_BUSINESS_KEY)
                .filter(flow -> flow.getStatus() == null || flow.getStatus() == 1)
                .map(BusinessFlow::getProcessDefinitionKey)
                .filter(key -> key != null && !key.isBlank())
                .orElse(DEFAULT_CONTRACT_PROCESS_KEY);
    }

    /**
     * 构建流程变量（null 值不写入，避免 Flowable 变量校验失败）。
     * <p>其中 {@code bizType} / {@code deptId} / {@code jurisdiction} 是平台审批矩阵
     * （{@code MatrixApproverResolver}）的匹配变量：缺失即视为该条件「不限」。
     * 合同实体暂无辖区/区域字段，故 {@code jurisdiction} 不写入（不为此新建字段）。</p>
     */
    Map<String, Object> buildVariables(Contract contract, Long userId) {
        Map<String, Object> variables = new HashMap<>();
        variables.put("contractId", contract.getId());
        // 通用业务标识，供平台 TaskAssignListener 设置任务描述（保持 contractId 不变，避免影响流程网关条件）
        putIfNotNull(variables, "businessId", contract.getId());
        putIfNotNull(variables, "contractTitle", contract.getTitle());
        putIfNotNull(variables, "contractNo", contract.getContractNo());
        putIfNotNull(variables, "contractAmount",
                contract.getAmount() != null ? contract.getAmount().toString() : "0");
        // 网关条件表达式可用的数值变量；同时供审批矩阵按金额区间匹配（必须是数值，不能是字符串）
        putIfNotNull(variables, "amount",
                contract.getAmount() != null ? contract.getAmount() : java.math.BigDecimal.ZERO);
        // 审批矩阵匹配变量：业务类型 + 发起人所属部门
        putIfNotNull(variables, "bizType", BIZ_TYPE_CONTRACT);
        putIfNotNull(variables, "deptId", resolveInitiatorDeptId(contract, userId));
        putIfNotNull(variables, "type", contract.getType());
        putIfNotNull(variables, "initiator", userId);
        putIfNotNull(variables, "contract_applicant", getApplicantUserId(contract));
        putIfNotNull(variables, "submitTime", LocalDateTime.now().toString());
        return variables;
    }

    /**
     * 解析发起人所属部门ID：合同自带部门优先，其次取发起人用户所属部门。
     * <p>任何解析失败都返回 null（矩阵按「不限」处理），绝不抛异常影响审批发起。</p>
     */
    private Long resolveInitiatorDeptId(Contract contract, Long userId) {
        if (contract.getDeptId() != null) {
            return contract.getDeptId();
        }
        if (userId == null || userRepository == null) {
            return null;
        }
        try {
            return userRepository.findById(userId)
                    .map(SysUser::getDeptId)
                    .orElse(null);
        } catch (Exception e) {
            log.warn("解析发起人部门失败，deptId 变量将被忽略: userId={}, error={}", userId, e.getMessage());
            return null;
        }
    }

    private void putIfNotNull(Map<String, Object> variables, String name, Object value) {
        if (value != null) {
            variables.put(name, value);
        }
    }

    /**
     * 创建本地流程实例记录（仅作为合同与 Flowable 实例的关联，不承载流程逻辑）。
     */
    private void saveWorkflowInstance(Long contractId, String processInstanceId, Long userId) {
        WorkflowInstance instance = new WorkflowInstance();
        instance.setContractId(contractId);
        instance.setProcessInstanceId(processInstanceId);
        instance.setStatus("running");
        instance.setStartUserId(userId);
        instance.setStartTime(LocalDateTime.now());
        workflowInstanceRepository.save(instance);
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
     * 提交合同审批（使用指定的流程定义）
     *
     * @param contractId 合同ID
     * @param userId 用户ID
     * @param processDefinitionKey 指定的流程定义Key
     * @param assignedLegalUser 可选：指定的法务审批人
     * @return 流程实例信息
     */
    @Transactional
    public Map<String, Object> submitForApprovalWithProcess(Long contractId, Long userId,
                                                            String processDefinitionKey,
                                                            String assignedLegalUser) {
        if (processDefinitionKey == null || processDefinitionKey.isBlank()) {
            throw new RuntimeException("流程定义Key不能为空");
        }

        // 校验流程定义真实存在，避免 "No static resource" / 流程不存在等模糊错误
        if (flowableWorkflowService.getProcessDefinitionByKey(processDefinitionKey) == null) {
            throw new RuntimeException("指定的流程定义不存在或未部署: " + processDefinitionKey);
        }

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
        Map<String, Object> variables = buildVariables(contract, userId);

        // 启动流程
        String businessKey = String.valueOf(contractId);
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                processDefinitionKey,
                businessKey,
                variables
        );

        String processInstanceId = (String) processInstance.get("id");

        // 指定法务审批人
        if (assignedLegalUser != null && !assignedLegalUser.isEmpty()) {
            setTaskAssignee(processInstanceId, assignedLegalUser);
        }

        // 创建本地流程实例记录
        saveWorkflowInstance(contractId, processInstanceId, userId);

        log.info("合同提交审批成功: contractId={}, processDefinitionKey={}", contractId, processDefinitionKey);

        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);
        result.put("processInstanceId", processInstanceId);
        result.put("processDefinitionKey", processDefinitionKey);
        result.put("status", "pending");
        result.put("message", "审批流程已启动");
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
                .findTopByContractIdOrderByIdDesc(contractId);

        // 注意：endTime / currentNodeId 等在流程进行中为 null，
        // 必须使用允许 null 值的容器（HashMap），不能用 Map.of。
        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);

        if (instanceOpt.isEmpty()) {
            result.put("hasProcess", false);
            result.put("status", null);
            result.put("message", "该合同尚未提交审批");
            return result;
        }

        WorkflowInstance instance = instanceOpt.get();
        result.put("hasProcess", true);
        result.put("status", instance.getStatus());
        result.put("startTime", instance.getStartTime());
        result.put("endTime", instance.getEndTime());
        result.put("startUserId", instance.getStartUserId());
        result.put("processInstanceId", instance.getProcessInstanceId());
        result.put("currentNodeId", instance.getCurrentNodeId());

        // 获取Flowable流程实例信息
        Map<String, Object> flowableProcess = null;
        List<Map<String, Object>> tasks = Collections.emptyList();
        if (instance.getProcessInstanceId() != null) {
            tasks = flowableWorkflowService.getProcessInstanceTasks(instance.getProcessInstanceId());

            flowableProcess = new HashMap<>();
            flowableProcess.put("processInstanceId", instance.getProcessInstanceId());
            flowableProcess.put("currentNodeId", instance.getCurrentNodeId());
            flowableProcess.put("tasks", tasks);

            // 已结束的流程，补充历史任务，便于前端展示完整审批轨迹
            if (!"running".equals(instance.getStatus())) {
                flowableProcess.put("historicTasks",
                        flowableWorkflowService.getHistoricTasks(instance.getProcessInstanceId()));
            }
        }
        result.put("tasks", tasks);
        result.put("processInstance", flowableProcess);
        return result;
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

    /**
     * 提交合同审批（指定审批人）
     * @param contractId 合同ID
     * @param assignedLegalUser 指定的法律审批人用户名
     */
    @Transactional
    public Map<String, Object> submitForApprovalWithAssignee(Long contractId, String assignedLegalUser) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

        if (!"draft".equals(contract.getStatus())) {
            throw new RuntimeException("只有草稿状态的合同才能提交审批");
        }

        // 统一通过 BusinessFlow 解析流程定义Key
        String processDefinitionKey = resolveProcessDefinitionKey();

        // 启动流程（startProcessInstance 内部统一将合同置为 pending）
        Map<String, Object> variables = buildVariables(contract, contract.getCreatedBy());

        String businessKey = String.valueOf(contractId);
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                processDefinitionKey,
                businessKey,
                variables
        );

        String processInstanceId = (String) processInstance.get("id");

        // 如果指定了法律审批人，设置为第一个任务的 assignee
        if (assignedLegalUser != null && !assignedLegalUser.isEmpty()) {
            setTaskAssignee(processInstanceId, assignedLegalUser);
        }

        // 创建本地流程实例记录
        saveWorkflowInstance(contractId, processInstanceId, contract.getCreatedBy());

        Map<String, Object> result = new HashMap<>();
        result.put("contractId", contractId);
        result.put("processInstanceId", processInstanceId);
        result.put("processDefinitionKey", processDefinitionKey);
        result.put("status", "pending");
        return result;
    }

    /**
     * 设置流程实例第一个任务的审批人
     */
    private void setTaskAssignee(String processInstanceId, String assignee) {
        List<org.flowable.task.api.Task> tasks = taskService.createTaskQuery()
                .processInstanceId(processInstanceId)
                .list();
        if (!tasks.isEmpty()) {
            taskService.setAssignee(tasks.get(0).getId(), assignee);
        }
    }
}
