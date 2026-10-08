package com.contract.service;

import com.contract.entity.BusinessFlow;
import com.contract.entity.Contract;
import com.contract.repository.BusinessFlowRepository;
import com.contract.repository.ContractRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.HistoryService;
import org.flowable.engine.ProcessEngine;
import org.flowable.engine.RepositoryService;
import org.flowable.engine.RuntimeService;
import org.flowable.engine.TaskService;
import org.flowable.engine.history.HistoricProcessInstance;
import org.flowable.engine.repository.Deployment;
import org.flowable.engine.repository.ProcessDefinition;
import org.flowable.engine.runtime.ProcessInstance;
import org.flowable.identitylink.api.IdentityLink;
import org.flowable.task.api.Task;
import org.flowable.task.api.history.HistoricTaskInstance;
import org.flowable.variable.api.history.HistoricVariableInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Flowable 工作流服务
 * 提供流程定义管理、流程实例管理、任务管理等功能
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class FlowableWorkflowService {

    @Autowired
    private ProcessEngine processEngine;

    private final RepositoryService repositoryService;
    private final RuntimeService runtimeService;
    private final TaskService taskService;
    private final HistoryService historyService;
    private final ContractRepository contractRepository;

    @Autowired
    private BusinessFlowRepository businessFlowRepository;

    @Autowired
    private ObjectMapper objectMapper;

    // ==================== 流程定义管理 ====================

    /**
     * 获取所有流程定义（支持分页）
     */
    public Map<String, Object> getAllProcessDefinitions(Integer page, Integer size) {
        // 获取总数
        long total = repositoryService.createProcessDefinitionQuery().count();

        // 计算分页
        int firstResult = page * size;
        List<ProcessDefinition> processDefinitions = repositoryService.createProcessDefinitionQuery()
                .orderByProcessDefinitionKey().asc()
                .listPage(firstResult, size);

        List<Map<String, Object>> content = processDefinitions.stream()
                .map(this::convertProcessDefinition)
                .collect(Collectors.toList());

        // 返回分页结果
        Map<String, Object> result = new HashMap<>();
        result.put("content", content);
        result.put("totalElements", total);
        result.put("totalPages", (total + size - 1) / size);
        result.put("number", page);
        result.put("size", size);

        return result;
    }

    /**
     * 获取流程定义详情
     */
    public Map<String, Object> getProcessDefinition(String processDefinitionId) {
        ProcessDefinition processDefinition = repositoryService.createProcessDefinitionQuery()
                .processDefinitionId(processDefinitionId)
                .singleResult();

        if (processDefinition == null) {
            return null;
        }

        return convertProcessDefinition(processDefinition);
    }

    /**
     * 根据流程定义Key获取流程定义
     */
    public ProcessDefinition getProcessDefinitionByKey(String processDefinitionKey) {
        return repositoryService.createProcessDefinitionQuery()
                .processDefinitionKey(processDefinitionKey)
                .latestVersion()
                .singleResult();
    }

    /**
     * 部署流程定义（BPMN XML）
     */
    @Transactional
    public Deployment deployProcess(String name, String key, String bpmnXml) {
        Deployment deployment = repositoryService.createDeployment()
                .name(name)
                .key(key)
                .addString(key + ".bpmn20.xml", bpmnXml)
                .deploy();

        log.info("流程部署成功: deploymentId={}, name={}, key={}",
                deployment.getId(), deployment.getName(), deployment.getKey());

        return deployment;
    }

    /**
     * 部署流程定义（通过文件路径）
     */
    @Transactional
    public Deployment deployProcessFromFile(String filePath) {
        Deployment deployment = repositoryService.createDeployment()
                .addClasspathResource(filePath)
                .deploy();

        log.info("流程部署成功: deploymentId={}, name={}",
                deployment.getId(), deployment.getName());

        return deployment;
    }

    /**
     * 转换 Vue Flow 设计并部署，同时保证流程 key 与 BusinessFlow 映射一致。
     * <p>
     * 部署成功后按 businessKey（默认取 processKey）维护一条
     * {@code businessKey -> processDefinitionKey} 映射，业务侧即可通过 BusinessFlow 启动流程。
     */
    @Transactional
    public Map<String, Object> convertAndDeploy(String processKey, String processName,
                                                List<Map<String, Object>> nodes,
                                                List<Map<String, Object>> edges,
                                                String businessKey) {
        String bpmnXml = convertVueFlowToBpmnXml(processKey, processName, nodes, edges);
        Deployment deployment = deployProcess(processName, processKey, bpmnXml);

        String resolvedBusinessKey = (businessKey == null || businessKey.isBlank())
                ? processKey : businessKey.trim();
        BusinessFlow businessFlow = businessFlowRepository.findByBusinessKey(resolvedBusinessKey)
                .orElseGet(BusinessFlow::new);
        businessFlow.setBusinessKey(resolvedBusinessKey);
        businessFlow.setBusinessName(processName != null && !processName.isBlank()
                ? processName : resolvedBusinessKey);
        businessFlow.setProcessDefinitionKey(processKey);
        businessFlow.setProcessDefinitionName(processName);
        businessFlow.setStatus(1);
        businessFlowRepository.save(businessFlow);

        log.info("业务流程映射已同步: businessKey={}, processDefinitionKey={}",
                resolvedBusinessKey, processKey);

        Map<String, Object> result = new HashMap<>();
        result.put("deploymentId", deployment.getId());
        result.put("name", deployment.getName());
        result.put("key", deployment.getKey());
        result.put("deploymentTime", deployment.getDeploymentTime());
        result.put("businessKey", resolvedBusinessKey);
        result.put("bpmnXml", bpmnXml);
        return result;
    }

    /**
     * 删除流程定义
     */
    @Transactional
    public void deleteProcessDefinition(String processDefinitionId, Boolean cascade) {
        if (cascade != null && cascade) {
            repositoryService.deleteDeployment(processDefinitionId, true);
        } else {
            repositoryService.deleteDeployment(processDefinitionId, false);
        }
        log.info("流程定义删除成功: processDefinitionId={}", processDefinitionId);
    }

    /**
     * 激活流程定义
     */
    @Transactional
    public void activateProcessDefinition(String processDefinitionId) {
        repositoryService.activateProcessDefinitionById(processDefinitionId);
        log.info("流程定义激活成功: processDefinitionId={}", processDefinitionId);
    }

    /**
     * 挂起流程定义
     */
    @Transactional
    public void suspendProcessDefinition(String processDefinitionId) {
        repositoryService.suspendProcessDefinitionById(processDefinitionId);
        log.info("流程定义挂起成功: processDefinitionId={}", processDefinitionId);
    }

    /**
     * 获取流程定义的所有候选启动者
     */
    public List<Map<String, Object>> getProcessDefinitionStarters(String processDefinitionId) {
        List<IdentityLink> identityLinks = repositoryService.getIdentityLinksForProcessDefinition(processDefinitionId);

        return identityLinks.stream()
                .filter(link -> "candidate".equals(link.getType()) && link.getUserId() != null)
                .map(link -> {
                    Map<String, Object> starter = new HashMap<>();
                    starter.put("userId", link.getUserId());
                    starter.put("type", "user");
                    return starter;
                })
                .collect(Collectors.toList());
    }

    // ==================== 流程实例管理 ====================

    /**
     * 启动流程实例
     * 注意：不使用@Transactional注解，因为Flowable自己管理事务
     */
    public Map<String, Object> startProcessInstance(String processDefinitionKey, String businessKey, Map<String, Object> variables) {
        // 获取流程定义
        ProcessDefinition processDefinition = getProcessDefinitionByKey(processDefinitionKey);
        if (processDefinition == null) {
            throw new RuntimeException("流程定义不存在: " + processDefinitionKey);
        }

        // 检查流程是否挂起
        if (processDefinition.isSuspended()) {
            throw new RuntimeException("流程定义已挂起: " + processDefinitionKey);
        }

        // 启动流程实例
        ProcessInstance processInstance = runtimeService.startProcessInstanceByKey(
                processDefinitionKey,
                businessKey,
                variables != null ? variables : new HashMap<>());

        log.info("流程实例启动成功: processInstanceId={}, processDefinitionKey={}, businessKey={}",
                processInstance.getId(), processDefinitionKey, businessKey);

        // 如果有businessKey（合同ID），更新合同状态
        if (businessKey != null && businessKey.matches("\\d+")) {
            Long contractId = Long.parseLong(businessKey);
            updateContractStatus(contractId, "pending");
        }

        return convertProcessInstance(processInstance);
    }

    /**
     * 启动流程实例（通过流程定义ID）
     * 注意：不使用@Transactional注解，因为Flowable自己管理事务
     */
    public Map<String, Object> startProcessInstanceById(String processDefinitionId, String businessKey, Map<String, Object> variables) {
        ProcessInstance processInstance = runtimeService.startProcessInstanceById(
                processDefinitionId,
                businessKey,
                variables != null ? variables : new HashMap<>());

        log.info("流程实例启动成功: processInstanceId={}, processDefinitionId={}, businessKey={}",
                processInstance.getId(), processDefinitionId, businessKey);

        // 如果有businessKey（合同ID），更新合同状态
        if (businessKey != null && businessKey.matches("\\d+")) {
            Long contractId = Long.parseLong(businessKey);
            updateContractStatus(contractId, "pending");
        }

        return convertProcessInstance(processInstance);
    }

    /**
     * 根据业务标识启动流程（新增方法）
     */
    public Map<String, Object> startProcessInstanceByBusinessKey(String businessKey, Map<String, Object> variables) {
        // 1. 根据 businessKey 查询 BusinessFlow 配置
        BusinessFlow businessFlow = businessFlowRepository.findByBusinessKey(businessKey)
                .orElseThrow(() -> new RuntimeException("未找到业务流程配置: " + businessKey));

        // 2. 获取流程定义 Key
        String processDefinitionKey = businessFlow.getProcessDefinitionKey();
        if (processDefinitionKey == null || processDefinitionKey.isEmpty()) {
            throw new RuntimeException("业务流程未配置流程定义 Key: " + businessKey);
        }

        // 3. 合并流程变量（配置变量 + 传入变量）
        Map<String, Object> mergedVariables = new HashMap<>();
        if (businessFlow.getProcessVariables() != null) {
            Map<String, Object> configVars = parseJson(businessFlow.getProcessVariables());
            mergedVariables.putAll(configVars);
        }
        if (variables != null) {
            mergedVariables.putAll(variables);
        }

        // 4. 调用原有方法启动流程
        return startProcessInstance(processDefinitionKey, businessKey, mergedVariables);
    }

    /**
     * 获取流程实例详情
     */
    public Map<String, Object> getProcessInstance(String processInstanceId) {
        ProcessInstance processInstance = runtimeService.createProcessInstanceQuery()
                .processInstanceId(processInstanceId)
                .singleResult();

        if (processInstance == null) {
            // 尝试从历史记录中获取
            HistoricProcessInstance historicProcessInstance = historyService.createHistoricProcessInstanceQuery()
                    .processInstanceId(processInstanceId)
                    .singleResult();
            if (historicProcessInstance != null) {
                return convertHistoricProcessInstance(historicProcessInstance);
            }
            return null;
        }

        return convertProcessInstance(processInstance);
    }

    /**
     * 获取所有运行中的流程实例（支持分页）
     */
    public Map<String, Object> getRunningProcessInstances(String processDefinitionKey, Integer page, Integer size) {
        // 获取总数
        long total;
        if (processDefinitionKey != null && !processDefinitionKey.isEmpty()) {
            total = runtimeService.createProcessInstanceQuery()
                    .processDefinitionKey(processDefinitionKey)
                    .count();
        } else {
            total = runtimeService.createProcessInstanceQuery()
                    .count();
        }

        // 计算分页
        int firstResult = page * size;
        List<ProcessInstance> processInstances;

        if (processDefinitionKey != null && !processDefinitionKey.isEmpty()) {
            processInstances = runtimeService.createProcessInstanceQuery()
                    .processDefinitionKey(processDefinitionKey)
                    .orderByStartTime().desc()
                    .listPage(firstResult, size);
        } else {
            processInstances = runtimeService.createProcessInstanceQuery()
                    .orderByStartTime().desc()
                    .listPage(firstResult, size);
        }

        List<Map<String, Object>> content = processInstances.stream()
                .map(this::convertProcessInstance)
                .collect(Collectors.toList());

        // 返回分页结果
        Map<String, Object> result = new HashMap<>();
        result.put("content", content);
        result.put("totalElements", total);
        result.put("totalPages", (total + size - 1) / size);
        result.put("number", page);
        result.put("size", size);

        return result;
    }

    /**
     * 终止流程实例
     */
    public void terminateProcessInstance(String processInstanceId, String reason) {
        // 获取流程实例信息
        ProcessInstance processInstance = runtimeService.createProcessInstanceQuery()
                .processInstanceId(processInstanceId)
                .singleResult();

        if (processInstance != null) {
            String businessKey = processInstance.getBusinessKey();
            // 终止前先更新关联的合同状态
            if (businessKey != null) {
                try {
                    Long contractId = Long.parseLong(businessKey);
                    updateContractStatus(contractId, "rejected");
                } catch (Exception e) {
                    log.warn("更新合同状态失败: businessKey={}, error={}", businessKey, e.getMessage());
                }
            }
        }

        // 检查是否存在于运行表中
        long count = runtimeService.createProcessInstanceQuery()
                .processInstanceId(processInstanceId)
                .count();

        if (count > 0) {
            runtimeService.deleteProcessInstance(processInstanceId, reason);
            log.info("流程实例终止成功: processInstanceId={}, reason={}", processInstanceId, reason);
        } else {
            log.warn("流程实例不存在或已结束: processInstanceId={}", processInstanceId);
        }
    }

    /**
     * 终止流程实例（通过业务Key）
     */
    @Transactional
    public void terminateProcessInstanceByBusinessKey(String businessKey, String reason) {
        // 先更新关联的合同状态
        if (businessKey != null) {
            try {
                Long contractId = Long.parseLong(businessKey);
                updateContractStatus(contractId, "rejected");
            } catch (Exception e) {
                log.warn("更新合同状态失败: businessKey={}, error={}", businessKey, e.getMessage());
            }
        }

        List<ProcessInstance> processInstances = runtimeService.createProcessInstanceQuery()
                .processInstanceBusinessKey(businessKey)
                .list();

        for (ProcessInstance processInstance : processInstances) {
            runtimeService.deleteProcessInstance(processInstance.getId(), reason);
        }
        log.info("流程实例终止成功: businessKey={}, reason={}", businessKey, reason);
    }

    /**
     * 暂停流程实例
     */
    @Transactional
    public void suspendProcessInstance(String processInstanceId) {
        runtimeService.suspendProcessInstanceById(processInstanceId);
        log.info("流程实例暂停成功: processInstanceId={}", processInstanceId);
    }

    /**
     * 激活流程实例
     */
    @Transactional
    public void activateProcessInstance(String processInstanceId) {
        runtimeService.activateProcessInstanceById(processInstanceId);
        log.info("流程实例激活成功: processInstanceId={}", processInstanceId);
    }

    // ==================== 任务管理 ====================

    /**
     * 获取所有待办任务
     */
    public List<Map<String, Object>> getAllTasks() {
        List<Task> tasks = taskService.createTaskQuery()
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取任务列表（指定用户的待办任务）
     */
    public List<Map<String, Object>> getTasks(String assignee) {
        List<Task> tasks = taskService.createTaskQuery()
                .taskAssignee(assignee)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取候选任务列表
     */
    public List<Map<String, Object>> getCandidateTasks(String candidateUser) {
        List<Task> tasks = taskService.createTaskQuery()
                .taskCandidateUser(candidateUser)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取用户可以参与的所有任务
     */
    public List<Map<String, Object>> getUserTasks(String userId) {
        List<Task> tasks = taskService.createTaskQuery()
                .taskCandidateOrAssigned(userId)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取角色组的任务列表
     */
    public List<Map<String, Object>> getGroupTasks(String groupId) {
        List<Task> tasks = taskService.createTaskQuery()
                .taskCandidateGroup(groupId)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 根据任务定义Key获取任务列表
     * 用于法务总监查看所有法务审批节点任务
     */
    public List<Map<String, Object>> getTasksByTaskDefinitionKey(String taskDefinitionKey) {
        List<Task> tasks = taskService.createTaskQuery()
                .taskDefinitionKey(taskDefinitionKey)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取指定流程实例的任务列表
     */
    public List<Map<String, Object>> getProcessInstanceTasks(String processInstanceId) {
        List<Task> tasks = taskService.createTaskQuery()
                .processInstanceId(processInstanceId)
                .orderByTaskCreateTime().desc()
                .list();

        return tasks.stream()
                .map(this::convertTask)
                .collect(Collectors.toList());
    }

    /**
     * 获取任务详情
     */
    public Map<String, Object> getTask(String taskId) {
        Task task = taskService.createTaskQuery()
                .taskId(taskId)
                .singleResult();

        if (task == null) {
            return null;
        }

        return convertTask(task);
    }

    /**
     * 认领任务
     */
    @Transactional
    public void claimTask(String taskId, String userId) {
        taskService.claim(taskId, userId);
        log.info("任务认领成功: taskId={}, userId={}", taskId, userId);
    }

    /**
     * 取消认领任务
     */
    @Transactional
    public void unclaimTask(String taskId) {
        taskService.unclaim(taskId);
        log.info("任务取消认领成功: taskId={}", taskId);
    }

    /**
     * 委派任务
     */
    @Transactional
    public void delegateTask(String taskId, String delegateUserId) {
        taskService.delegateTask(taskId, delegateUserId);
        log.info("任务委派成功: taskId={}, delegateUserId={}", taskId, delegateUserId);
    }

    /**
     * 转办任务
     */
    @Transactional
    public void transferTask(String taskId, String transferUserId) {
        taskService.setAssignee(taskId, transferUserId);
        log.info("任务转办成功: taskId={}, transferUserId={}", taskId, transferUserId);
    }

    /**
     * 完成任务
     */
    @Transactional
    public Map<String, Object> completeTask(String taskId, Map<String, Object> variables) {
        Task task = taskService.createTaskQuery()
                .taskId(taskId)
                .singleResult();

        if (task == null) {
            throw new RuntimeException("任务不存在: " + taskId);
        }

        // 设置审批意见
        if (variables != null && variables.containsKey("comment")) {
            taskService.addComment(taskId, task.getProcessInstanceId(), (String) variables.get("comment"));
        }

        // 完成任务
        taskService.complete(taskId, variables != null ? variables : new HashMap<>());

        log.info("任务完成成功: taskId={}, processInstanceId={}", taskId, task.getProcessInstanceId());

        // 合同状态由 ProcessEndListener 在流程真正结束时统一更新，这里不再重复更新。

        Map<String, Object> result = new HashMap<>();
        result.put("taskId", taskId);
        result.put("processInstanceId", task.getProcessInstanceId());
        result.put("status", "completed");
        return result;
    }

    /**
     * 审批通过
     */
    @Transactional
    public Map<String, Object> approveTask(String taskId, String userId, String comment) {
        Map<String, Object> variables = new HashMap<>();
        variables.put("approved", true);
        variables.put("comment", comment);
        variables.put("approver", userId);

        return completeTask(taskId, variables);
    }

    /**
     * 审批驳回
     */
    @Transactional
    public Map<String, Object> rejectTask(String taskId, String userId, String comment) {
        Task task = taskService.createTaskQuery()
                .taskId(taskId)
                .singleResult();

        if (task == null) {
            throw new RuntimeException("任务不存在: " + taskId);
        }

        Map<String, Object> variables = new HashMap<>();
        variables.put("approved", false);
        variables.put("comment", comment);
        variables.put("approver", userId);

        // 驳回时完成任务，由 BPMN 路由到驳回结束事件
        // （结束事件挂载 ProcessEndListener，统一将合同置为 rejected）
        taskService.complete(taskId, variables);

        log.info("任务驳回成功: taskId={}, processInstanceId={}", taskId, task.getProcessInstanceId());

        Map<String, Object> result = new HashMap<>();
        result.put("taskId", taskId);
        result.put("processInstanceId", task.getProcessInstanceId());
        result.put("status", "rejected");
        return result;
    }

    /**
     * 获取任务数量
     */
    public long getTaskCount(String assignee) {
        return taskService.createTaskQuery()
                .taskAssignee(assignee)
                .count();
    }

    // ==================== 历史记录 ====================

    /**
     * 获取历史流程实例（支持分页）
     */
    public Map<String, Object> getHistoricProcessInstances(String businessKey, Integer page, Integer size) {
        // 获取总数
        long total = historyService.createHistoricProcessInstanceQuery()
                .processInstanceBusinessKey(businessKey)
                .count();

        // 计算分页
        int firstResult = page * size;
        List<HistoricProcessInstance> historicProcessInstances = historyService.createHistoricProcessInstanceQuery()
                .processInstanceBusinessKey(businessKey)
                .orderByProcessInstanceStartTime().desc()
                .listPage(firstResult, size);

        List<Map<String, Object>> content = historicProcessInstances.stream()
                .map(this::convertHistoricProcessInstance)
                .collect(Collectors.toList());

        // 返回分页结果
        Map<String, Object> result = new HashMap<>();
        result.put("content", content);
        result.put("totalElements", total);
        result.put("totalPages", (total + size - 1) / size);
        result.put("number", page);
        result.put("size", size);

        return result;
    }

    /**
     * 获取历史任务
     */
    public List<Map<String, Object>> getHistoricTasks(String processInstanceId) {
        List<HistoricTaskInstance> historicTaskInstances = historyService.createHistoricTaskInstanceQuery()
                .processInstanceId(processInstanceId)
                .orderByTaskCreateTime().asc()
                .list();

        return historicTaskInstances.stream()
                .map(this::convertHistoricTaskInstance)
                .collect(Collectors.toList());
    }

    /**
     * 获取历史流程变量
     */
    public Map<String, Object> getHistoricVariables(String processInstanceId) {
        List<HistoricVariableInstance> historicVariables = historyService.createHistoricVariableInstanceQuery()
                .processInstanceId(processInstanceId)
                .list();

        Map<String, Object> variables = new HashMap<>();
        for (HistoricVariableInstance variable : historicVariables) {
            variables.put(variable.getVariableName(), variable.getValue());
        }
        return variables;
    }

    // ==================== 流程设计器相关 ====================

    /**
     * 获取流程定义的BPMN XML
     */
    public String getProcessDefinitionBpmnXml(String processDefinitionId) {
        ProcessDefinition processDefinition = repositoryService.createProcessDefinitionQuery()
                .processDefinitionId(processDefinitionId)
                .singleResult();

        if (processDefinition == null) {
            return null;
        }

        try (InputStream is = repositoryService.getResourceAsStream(processDefinition.getDeploymentId(), processDefinition.getResourceName());
             BufferedReader reader = new BufferedReader(new InputStreamReader(is))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append("\n");
            }
            return sb.toString();
        } catch (Exception e) {
            log.error("获取流程定义BPMN XML失败", e);
            return null;
        }
    }

    /**
     * 获取流程定义的BPMN XML（通过Key）
     */
    public String getProcessDefinitionBpmnXmlByKey(String processDefinitionKey) {
        ProcessDefinition processDefinition = getProcessDefinitionByKey(processDefinitionKey);
        if (processDefinition == null) {
            return null;
        }
        try (InputStream is = repositoryService.getResourceAsStream(processDefinition.getDeploymentId(), processDefinition.getResourceName());
             BufferedReader reader = new BufferedReader(new InputStreamReader(is))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append("\n");
            }
            return sb.toString();
        } catch (Exception e) {
            log.error("获取流程定义BPMN XML失败", e);
            return null;
        }
    }

    /**
     * 转换Vue Flow节点为BPMN XML。
     * <p>
     * 关键约束：
     * <ul>
     *     <li>只引用真实存在的监听器：静态候选人在 userTask 上直接声明，
     *     动态审批人使用 {@code delegateExpression="${taskAssignListener}"}；
     *     结束事件挂载 {@code delegateExpression="${processEndListener}"}。</li>
     *     <li>不再生成 {@code ${xxx_assignee}} 这类未定义变量，避免任务创建时空指针。</li>
     *     <li>流程 id 使用传入的 processKey，保证与 BusinessFlow.processDefinitionKey 一致。</li>
     * </ul>
     */
    public String convertVueFlowToBpmnXml(String processKey, String processName,
                                          List<Map<String, Object>> nodes,
                                          List<Map<String, Object>> edges) {
        String safeProcessKey = sanitizeIdentifier(processKey, "process_" + System.currentTimeMillis());

        StringBuilder xml = new StringBuilder();
        xml.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
        xml.append("<definitions xmlns=\"http://www.omg.org/spec/BPMN/20100524/MODEL\" ");
        xml.append("xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" ");
        xml.append("xmlns:flowable=\"http://flowable.org/bpmn\" ");
        xml.append("xmlns:bpmndi=\"http://www.omg.org/spec/BPMN/20100524/DI\" ");
        xml.append("xmlns:omgdc=\"http://www.omg.org/spec/DD/20100524/DC\" ");
        xml.append("xmlns:omgdi=\"http://www.omg.org/spec/DD/20100524/DI\" ");
        xml.append("typeLanguage=\"http://www.w3.org/2001/XMLSchema\" ");
        xml.append("expressionLanguage=\"http://www.w3.org/1999/XPath\" ");
        xml.append("targetNamespace=\"http://www.flowable.org/processdef\">\n");

        // 生成process节点
        xml.append("  <process id=\"").append(safeProcessKey).append("\" name=\"")
                .append(escapeXml(processName)).append("\" isExecutable=\"true\">\n");

        // 生成节点
        Map<String, String> nodeIds = new HashMap<>();
        int nodeCounter = 1;
        boolean hasEndEvent = false;

        if (nodes != null) {
            for (Map<String, Object> node : nodes) {
                if (node == null) {
                    continue;
                }
                String nodeId = asString(node.get("id"));
                String nodeType = asString(node.get("type"));

                // 跳过连线/分组等非 BPMN 节点
                if (nodeId == null || isIgnoredNode(nodeType)) {
                    continue;
                }

                Map<String, Object> data = asMap(node.get("data"));
                String label = asString(data.get("label"));
                if (label == null || label.isEmpty()) {
                    label = nodeType;
                }

                // 为每个节点生成唯一且合法的 ID
                String bpmnNodeId = sanitizeIdentifier(nodeId + "_" + nodeCounter, "node_" + nodeCounter);
                nodeIds.put(nodeId, bpmnNodeId);

                if ("start".equals(nodeType)) {
                    xml.append("    <startEvent id=\"").append(bpmnNodeId).append("\" name=\"")
                            .append(escapeXml(label)).append("\"/>\n");
                } else if ("end".equals(nodeType)) {
                    hasEndEvent = true;
                    xml.append("    <endEvent id=\"").append(bpmnNodeId).append("\" name=\"")
                            .append(escapeXml(label)).append("\">\n");
                    xml.append("      <extensionElements>\n");
                    // 引用真实存在的 Spring Bean，流程结束时统一更新合同状态
                    xml.append("        <flowable:executionListener event=\"end\" delegateExpression=\"${processEndListener}\"/>\n");
                    xml.append("      </extensionElements>\n");
                    xml.append("    </endEvent>\n");
                } else if ("approval".equals(nodeType) || "counterSign".equals(nodeType) || "orSign".equals(nodeType)) {
                    appendUserTask(xml, bpmnNodeId, label, data);
                } else if ("condition".equals(nodeType) || "gateway".equals(nodeType)) {
                    // 排他网关
                    xml.append("    <exclusiveGateway id=\"").append(bpmnNodeId).append("\" name=\"")
                            .append(escapeXml(label)).append("\"/>\n");
                } else {
                    // 默认用户任务
                    appendUserTask(xml, bpmnNodeId, label, data);
                }
                nodeCounter++;
            }
        }

        if (!hasEndEvent) {
            log.warn("Vue Flow 转 BPMN 后未发现结束事件，合同状态将无法由 ProcessEndListener 自动更新: processKey={}", safeProcessKey);
        }

        // 生成顺序流（连线）
        if (edges != null) {
            for (Map<String, Object> edge : edges) {
                if (edge == null) {
                    continue;
                }
                String sourceId = asString(edge.get("source"));
                String targetId = asString(edge.get("target"));
                String label = asString(edge.get("label"));

                String bpmnSourceId = nodeIds.get(sourceId);
                String bpmnTargetId = nodeIds.get(targetId);
                if (bpmnSourceId == null || bpmnTargetId == null) {
                    continue;
                }

                xml.append("    <sequenceFlow id=\"flow_").append(sanitizeIdentifier(sourceId, "s"))
                        .append("_").append(sanitizeIdentifier(targetId, "t"))
                        .append("\" sourceRef=\"").append(bpmnSourceId)
                        .append("\" targetRef=\"").append(bpmnTargetId).append("\"");

                if (label != null && !label.isEmpty()) {
                    xml.append(" name=\"").append(escapeXml(label)).append("\"");
                }

                // 添加条件表达式
                Map<String, Object> data = asMap(edge.get("data"));
                String conditionType = asString(data.get("conditionType"));
                if (conditionType != null && !conditionType.isEmpty()) {
                    String conditionExpr = buildConditionExpression(data);
                    xml.append(">\n      <conditionExpression xsi:type=\"tFormalExpression\">")
                            .append(escapeXml(conditionExpr)).append("</conditionExpression>\n    </sequenceFlow>\n");
                } else {
                    xml.append("/>\n");
                }
            }
        }

        xml.append("  </process>\n");

        // 生成BPMNDI
        xml.append("  <bpmndi:BPMNDiagram id=\"BPMNDiagram_").append(safeProcessKey).append("\">\n");
        xml.append("    <bpmndi:BPMNPlane id=\"BPMNPlane_").append(safeProcessKey)
                .append("\" bpmnElement=\"").append(safeProcessKey).append("\">\n");

        // 生成DI节点
        int x = 100;
        int y = 100;
        if (nodes != null) {
            for (Map<String, Object> node : nodes) {
                if (node == null) {
                    continue;
                }
                String nodeType = asString(node.get("type"));
                if (isIgnoredNode(nodeType)) {
                    continue;
                }

                String nodeId = asString(node.get("id"));
                String bpmnNodeId = nodeIds.get(nodeId);
                if (bpmnNodeId != null) {
                    Map<String, Object> position = asMap(node.get("position"));
                    Object posX = position.get("x");
                    Object posY = position.get("y");
                    if (posX instanceof Number number) {
                        x = number.intValue();
                    }
                    if (posY instanceof Number number) {
                        y = number.intValue();
                    }
                    xml.append("      <bpmndi:BPMNShape id=\"DI_").append(bpmnNodeId).append("\" bpmnElement=\"")
                            .append(bpmnNodeId).append("\">\n");
                    xml.append("        <omgdc:Bounds x=\"").append(x).append("\" y=\"").append(y)
                            .append("\" width=\"80\" height=\"56\"/>\n");
                    xml.append("      </bpmndi:BPMNShape>\n");
                }
            }
        }
        xml.append("    </bpmndi:BPMNPlane>\n");
        xml.append("  </bpmndi:BPMNDiagram>\n");
        xml.append("</definitions>");

        return xml.toString();
    }

    /**
     * 生成 userTask：优先使用 BPMN 原生候选人属性；未配置审批人时挂载动态分配监听器。
     */
    private void appendUserTask(StringBuilder xml, String bpmnNodeId, String label, Map<String, Object> data) {
        String candidateGroups = joinValues(data.get("roles"));
        String candidateUsers = joinValues(data.get("approvers"));

        xml.append("    <userTask id=\"").append(bpmnNodeId).append("\" name=\"")
                .append(escapeXml(label)).append("\"");
        if (!candidateGroups.isEmpty()) {
            xml.append(" flowable:candidateGroups=\"").append(escapeXml(candidateGroups)).append("\"");
        } else if (!candidateUsers.isEmpty()) {
            xml.append(" flowable:candidateUsers=\"").append(escapeXml(candidateUsers)).append("\"");
        }
        xml.append(">\n");

        // 未显式配置审批人时，使用真实存在的动态分配监听器（从流程变量读取）
        if (candidateGroups.isEmpty() && candidateUsers.isEmpty()) {
            xml.append("      <extensionElements>\n");
            xml.append("        <flowable:taskListener event=\"create\" delegateExpression=\"${taskAssignListener}\"/>\n");
            xml.append("      </extensionElements>\n");
        }
        xml.append("    </userTask>\n");
    }

    private boolean isIgnoredNode(String nodeType) {
        if (nodeType == null) {
            return true;
        }
        return "default".equals(nodeType)
                || nodeType.contains("Input")
                || nodeType.contains("Output")
                || nodeType.contains("Group");
    }

    private Map<String, Object> asMap(Object value) {
        if (value instanceof Map<?, ?> map) {
            Map<String, Object> result = new HashMap<>();
            map.forEach((k, v) -> result.put(String.valueOf(k), v));
            return result;
        }
        return new HashMap<>();
    }

    private String asString(Object value) {
        return value == null ? null : String.valueOf(value);
    }

    /**
     * 将前端传入的数组/逗号字符串统一拼接为逗号分隔字符串。
     */
    private String joinValues(Object value) {
        if (value == null) {
            return "";
        }
        if (value instanceof Iterable<?> iterable) {
            List<String> values = new ArrayList<>();
            for (Object item : iterable) {
                if (item != null && !String.valueOf(item).isBlank()) {
                    values.add(String.valueOf(item).trim());
                }
            }
            return String.join(",", values);
        }
        return String.valueOf(value).trim();
    }

    /**
     * 生成合法的 BPMN id（NCName）：仅保留字母/数字/下划线/中划线，首字符不能是数字。
     */
    private String sanitizeIdentifier(String raw, String fallback) {
        if (raw == null || raw.isBlank()) {
            return fallback;
        }
        String cleaned = raw.trim().replaceAll("[^A-Za-z0-9_\\-]", "_");
        if (cleaned.isEmpty()) {
            return fallback;
        }
        char first = cleaned.charAt(0);
        if (!Character.isLetter(first) && first != '_') {
            cleaned = "p_" + cleaned;
        }
        return cleaned;
    }

    private String escapeXml(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&apos;");
    }

    /**
     * 获取流程版本列表
     */
    public List<Map<String, Object>> getProcessDefinitionVersions(String processDefinitionKey) {
        List<ProcessDefinition> processDefinitions = repositoryService.createProcessDefinitionQuery()
                .processDefinitionKey(processDefinitionKey)
                .orderByProcessDefinitionVersion().desc()
                .list();

        return processDefinitions.stream()
                .map(this::convertProcessDefinition)
                .collect(Collectors.toList());
    }

    /**
     * 复制流程（创建新版本）
     */
    @Transactional
    public Deployment copyProcess(String processDefinitionId, String newName) {
        // 获取原流程定义
        ProcessDefinition originalProcessDefinition = repositoryService.createProcessDefinitionQuery()
                .processDefinitionId(processDefinitionId)
                .singleResult();

        if (originalProcessDefinition == null) {
            throw new RuntimeException("流程定义不存在: " + processDefinitionId);
        }

        // 获取原流程的BPMN XML
        String bpmnXml;
        try (InputStream is = repositoryService.getResourceAsStream(
                originalProcessDefinition.getDeploymentId(),
                originalProcessDefinition.getResourceName());
             BufferedReader reader = new BufferedReader(new InputStreamReader(is))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append("\n");
            }
            bpmnXml = sb.toString();
        } catch (Exception e) {
            throw new RuntimeException("获取原流程BPMN XML失败", e);
        }

        // 生成新的key（添加时间戳避免冲突）
        String newKey = originalProcessDefinition.getKey() + "_copy_" + System.currentTimeMillis();

        // 部署新流程
        Deployment deployment = repositoryService.createDeployment()
                .name(newName != null ? newName : originalProcessDefinition.getName() + " (Copy)")
                .key(newKey)
                .addString(newKey + ".bpmn20.xml", bpmnXml)
                .deploy();

        log.info("流程复制成功: originalDeploymentId={}, newDeploymentId={}, newKey={}",
                originalProcessDefinition.getDeploymentId(), deployment.getId(), newKey);

        return deployment;
    }

    /**
     * 获取所有部署记录
     */
    public List<Map<String, Object>> getDeployments(String processDefinitionKey) {
        List<Deployment> deployments;

        if (processDefinitionKey != null && !processDefinitionKey.isEmpty()) {
            deployments = repositoryService.createDeploymentQuery()
                    .orderByDeploymentTime().desc()
                    .list();

            // 过滤指定流程的部署
            List<ProcessDefinition> processDefinitions = repositoryService.createProcessDefinitionQuery()
                    .processDefinitionKey(processDefinitionKey)
                    .list();

            Set<String> deploymentIds = processDefinitions.stream()
                    .map(ProcessDefinition::getDeploymentId)
                    .collect(Collectors.toSet());

            deployments = deployments.stream()
                    .filter(d -> deploymentIds.contains(d.getId()))
                    .collect(Collectors.toList());
        } else {
            deployments = repositoryService.createDeploymentQuery()
                    .orderByDeploymentTime().desc()
                    .list();
        }

        return deployments.stream()
                .map(this::convertDeployment)
                .collect(Collectors.toList());
    }

    /**
     * 转换Deployment对象为Map
     */
    private Map<String, Object> convertDeployment(Deployment deployment) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", deployment.getId());
        map.put("name", deployment.getName());
        map.put("key", deployment.getKey());
        map.put("deploymentTime", deployment.getDeploymentTime());
        map.put("category", deployment.getCategory());
        map.put("tenantId", deployment.getTenantId());
        return map;
    }

    /**
     * 删除部署
     */
    @Transactional
    public void deleteDeployment(String deploymentId, Boolean cascade) {
        if (cascade != null && cascade) {
            repositoryService.deleteDeployment(deploymentId, true);
        } else {
            repositoryService.deleteDeployment(deploymentId, false);
        }
        log.info("部署删除成功: deploymentId={}", deploymentId);
    }

    // ==================== 私有方法 ====================

    private Map<String, Object> parseJson(String json) {
        if (json == null || json.isEmpty()) {
            return new HashMap<>();
        }
        try {
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {});
        } catch (Exception e) {
            log.warn("JSON 解析失败: {}", e.getMessage());
            return new HashMap<>();
        }
    }

    private void updateContractStatus(Long contractId, String status) {
        Optional<Contract> contractOpt = contractRepository.findById(contractId);
        if (contractOpt.isPresent()) {
            Contract contract = contractOpt.get();
            contract.setStatus(status);
            contract.setUpdatedAt(java.time.LocalDateTime.now());
            contractRepository.save(contract);
            log.info("合同状态更新成功: contractId={}, status={}", contractId, status);
        }
    }

    private Map<String, Object> convertProcessDefinition(ProcessDefinition pd) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", pd.getId());
        map.put("key", pd.getKey());
        map.put("name", pd.getName());
        map.put("version", pd.getVersion());
        map.put("deploymentId", pd.getDeploymentId());
        map.put("description", pd.getDescription());
        map.put("category", pd.getCategory());
        map.put("suspended", pd.isSuspended());
        map.put("resourceName", pd.getResourceName());
        map.put("diagramResourceName", pd.getDiagramResourceName());
        map.put("tenantId", pd.getTenantId());
        return map;
    }

    private Map<String, Object> convertProcessInstance(ProcessInstance pi) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", pi.getId());
        map.put("processDefinitionId", pi.getProcessDefinitionId());
        map.put("processDefinitionKey", pi.getProcessDefinitionKey());
        map.put("businessKey", pi.getBusinessKey());
        map.put("startTime", pi.getStartTime());
        map.put("suspended", pi.isSuspended());
        map.put("tenantId", pi.getTenantId());
        map.put("name", pi.getName());
        map.put("description", pi.getDescription());
        return map;
    }

    private Map<String, Object> convertHistoricProcessInstance(HistoricProcessInstance hpi) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", hpi.getId());
        map.put("processDefinitionId", hpi.getProcessDefinitionId());
        map.put("processDefinitionKey", hpi.getProcessDefinitionKey());
        map.put("businessKey", hpi.getBusinessKey());
        map.put("startTime", hpi.getStartTime());
        map.put("endTime", hpi.getEndTime());
        map.put("durationInMillis", hpi.getDurationInMillis());
        map.put("tenantId", hpi.getTenantId());
        map.put("name", hpi.getName());
        map.put("description", hpi.getDescription());
        map.put("deleteReason", hpi.getDeleteReason());
        map.put("startUserId", hpi.getStartUserId());
        return map;
    }

    private Map<String, Object> convertTask(Task task) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", task.getId());
        map.put("name", task.getName());
        map.put("description", task.getDescription());
        map.put("assignee", task.getAssignee());
        map.put("owner", task.getOwner());
        map.put("processDefinitionId", task.getProcessDefinitionId());
        map.put("processInstanceId", task.getProcessInstanceId());
        map.put("taskDefinitionKey", task.getTaskDefinitionKey());
        map.put("createTime", task.getCreateTime());
        map.put("dueDate", task.getDueDate());
        map.put("priority", task.getPriority());
        map.put("category", task.getCategory());
        map.put("suspended", task.isSuspended());
        map.put("tenantId", task.getTenantId());

        // 获取流程变量
        Map<String, Object> variables = taskService.getVariables(task.getId());
        map.put("variables", variables);

        return map;
    }

    private Map<String, Object> convertHistoricTaskInstance(HistoricTaskInstance hti) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", hti.getId());
        map.put("name", hti.getName());
        map.put("description", hti.getDescription());
        map.put("assignee", hti.getAssignee());
        map.put("owner", hti.getOwner());
        map.put("processDefinitionId", hti.getProcessDefinitionId());
        map.put("processInstanceId", hti.getProcessInstanceId());
        map.put("taskDefinitionKey", hti.getTaskDefinitionKey());
        map.put("createTime", hti.getCreateTime());
        map.put("priority", hti.getPriority());
        map.put("category", hti.getCategory());
        map.put("tenantId", hti.getTenantId());
        map.put("deleteReason", hti.getDeleteReason());
        return map;
    }

    /**
     * 构建条件表达式
     */
    private String buildConditionExpression(Map<String, Object> data) {
        String conditionType = (String) data.get("conditionType");

        if ("amount".equals(conditionType)) {
            String operator = (String) data.get("amountOperator");
            Number amountValue = toNumber(data.get("amountValue"));
            String op = mapOperator(operator);
            return String.format("${amount %s %d}", op, amountValue.longValue());

        } else if ("type".equals(conditionType)) {
            String typeValue = (String) data.get("typeValue");
            return String.format("${type == '%s'}", typeValue);

        } else if ("expression".equals(conditionType)) {
            String expression = (String) data.get("expression");
            return expression != null ? expression : "${approved == true}";
        }

        return "${approved == true}";
    }

    /**
     * 转换操作符
     */
    private String mapOperator(String operator) {
        if (operator == null) {
            return ">";
        }
        return switch (operator) {
            case "gt" -> ">";
            case "lt" -> "<";
            case "gte" -> ">=";
            case "lte" -> "<=";
            case "eq" -> "==";
            default -> ">";
        };
    }

    /**
     * 转换为数字
     */
    private Number toNumber(Object value) {
        if (value == null) {
            return 0;
        }
        if (value instanceof Number) {
            return (Number) value;
        }
        return Long.valueOf(String.valueOf(value));
    }

    /**
     * 构建组合条件表达式
     * 支持 combined 条件类型，如 ${amount > 100000 && approved == true}
     */
    private String buildCombinedCondition(Map<String, Object> data) {
        StringBuilder expr = new StringBuilder("${");
        List<String> conditions = new ArrayList<>();

        if ("amount".equals(data.get("conditionType"))) {
            String operator = (String) data.get("amountOperator");
            Number value = toNumber(data.get("amountValue"));
            String op = mapOperator(operator);
            conditions.add(String.format("amount %s %d", op, value.longValue()));
        }

        if ("type".equals(data.get("conditionType"))) {
            String typeValue = (String) data.get("typeValue");
            conditions.add(String.format("type == '%s'", typeValue));
        }

        expr.append(String.join(" && ", conditions));
        expr.append("}");
        return expr.toString();
    }
}
