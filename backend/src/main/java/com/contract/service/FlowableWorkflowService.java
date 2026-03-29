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

        // 检查流程是否结束，如果结束则更新合同状态
        checkAndUpdateContractStatus(task.getProcessInstanceId());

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

        // 驳回时直接终止流程
        taskService.complete(taskId, variables);

        // 更新合同状态为已拒绝
        String businessKey = runtimeService.createProcessInstanceQuery()
                .processInstanceId(task.getProcessInstanceId())
                .singleResult() != null ?
                runtimeService.createProcessInstanceQuery()
                        .processInstanceId(task.getProcessInstanceId())
                        .singleResult().getBusinessKey() : null;

        if (businessKey != null && businessKey.matches("\\d+")) {
            Long contractId = Long.parseLong(businessKey);
            updateContractStatus(contractId, "rejected");
        }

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
     * 转换Vue Flow节点为BPMN XML
     * 这是一个简化版本的转换，实际生产环境可能需要更复杂的逻辑
     */
    public String convertVueFlowToBpmnXml(String processKey, String processName,
                                          List<Map<String, Object>> nodes,
                                          List<Map<String, Object>> edges) {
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
        xml.append("  <process id=\"").append(processKey).append("\" name=\"").append(processName).append("\" isExecutable=\"true\">\n");

        // 生成节点
        Map<String, String> nodeIds = new HashMap<>();
        int nodeCounter = 1;

        for (Map<String, Object> node : nodes) {
            String nodeId = (String) node.get("id");
            String nodeType = (String) node.get("type");
            String label = (String) ((Map<String, Object>) node.get("data")).getOrDefault("label", nodeType);

            // 跳过连线节点
            if ("default".equals(nodeType) || nodeType.contains("Input") || nodeType.contains("Output") || nodeType.contains("Group")) {
                continue;
            }

            // 为每个节点生成唯一ID
            String bpmnNodeId = nodeId + "_" + nodeCounter;
            nodeIds.put(nodeId, bpmnNodeId);

            if ("start".equals(nodeType)) {
                xml.append("    <startEvent id=\"").append(bpmnNodeId).append("\" name=\"").append(label).append("\"/>\n");
            } else if ("end".equals(nodeType)) {
                xml.append("    <endEvent id=\"").append(bpmnNodeId).append("\" name=\"").append(label).append("\"/>\n");
            } else if ("approval".equals(nodeType) || "counterSign".equals(nodeType) || "orSign".equals(nodeType)) {
                // 用户任务
                xml.append("    <userTask id=\"").append(bpmnNodeId).append("\" name=\"").append(label).append("\" ");
                xml.append("flowable:assignee=\"${").append(processKey).append("_assignee}\" ");
                xml.append("flowable:dueDate=\"${").append(processKey).append("_dueDate}\">\n");

                // 添加扩展元素
                Map<String, Object> data = (Map<String, Object>) node.get("data");
                if (data != null) {
                    String approverType = (String) data.getOrDefault("approverType", "user");
                    xml.append("      <extensionElements>\n");
                    xml.append("        <flowable:taskListener event=\"create\" class=\"com.contract.listener.TaskAssignListener\"/>\n");
                    xml.append("        <flowable:variable name=\"approverType\" value=\"").append(approverType).append("\"/>\n");

                    if ("role".equals(approverType)) {
                        List<String> roles = (List<String>) data.get("roles");
                        if (roles != null && !roles.isEmpty()) {
                            xml.append("        <flowable:variable name=\"candidateRoles\" value=\"").append(String.join(",", roles)).append("\"/>\n");
                        }
                    } else {
                        List<String> approvers = (List<String>) data.get("approvers");
                        if (approvers != null && !approvers.isEmpty()) {
                            xml.append("        <flowable:variable name=\"candidateUsers\" value=\"").append(String.join(",", approvers)).append("\"/>\n");
                        }
                    }
                    xml.append("      </extensionElements>\n");
                }
                xml.append("    </userTask>\n");
            } else if ("condition".equals(nodeType)) {
                // 排他网关
                xml.append("    <exclusiveGateway id=\"").append(bpmnNodeId).append("\" name=\"").append(label).append("\"/>\n");
            } else {
                // 默认用户任务
                xml.append("    <userTask id=\"").append(bpmnNodeId).append("\" name=\"").append(label).append("\"/>\n");
            }
            nodeCounter++;
        }

        // 生成顺序流（连线）
        for (Map<String, Object> edge : edges) {
            String sourceId = (String) edge.get("source");
            String targetId = (String) edge.get("target");
            String label = (String) edge.getOrDefault("label", "");

            String bpmnSourceId = nodeIds.get(sourceId);
            String bpmnTargetId = nodeIds.get(targetId);

            if (bpmnSourceId != null && bpmnTargetId != null) {
                xml.append("    <sequenceFlow id=\"flow_").append(sourceId).append("_").append(targetId)
                    .append("\" sourceRef=\"").append(bpmnSourceId)
                    .append("\" targetRef=\"").append(bpmnTargetId).append("\"");

                if (label != null && !label.isEmpty()) {
                    xml.append(" name=\"").append(label).append("\"");
                }

                // 添加条件表达式
                Map<String, Object> data = (Map<String, Object>) edge.get("data");
                if (data != null && data.get("conditionType") != null) {
                    String conditionType = (String) data.get("conditionType");
                    if (conditionType != null && !conditionType.isEmpty()) {
                        String conditionExpr = buildConditionExpression(data);
                        xml.append(">\n      <conditionExpression xsi:type=\"tFormalExpression\">").append(conditionExpr).append("</conditionExpression>\n    </sequenceFlow>\n");
                        continue;
                    }
                }
                xml.append("/>\n");
            }
        }

        xml.append("  </process>\n");

        // 生成BPMNDI
        xml.append("  <bpmndi:BPMNDiagram id=\"BPMNDiagram_").append(processKey).append("\">\n");
        xml.append("    <bpmndi:BPMNPlane id=\"BPMNPlane_").append(processKey).append("\" bpmnElement=\"").append(processKey).append("\">\n");

        // 生成DI节点
        int x = 100;
        int y = 100;
        for (Map<String, Object> node : nodes) {
            String nodeType = (String) node.get("type");
            if ("default".equals(nodeType) || nodeType.contains("Input") || nodeType.contains("Output") || nodeType.contains("Group")) {
                continue;
            }

            String nodeId = (String) node.get("id");
            String bpmnNodeId = nodeIds.get(nodeId);
            if (bpmnNodeId != null) {
                Map<String, Object> position = (Map<String, Object>) node.get("position");
                if (position != null) {
                    x = ((Number) position.getOrDefault("x", x)).intValue();
                    y = ((Number) position.getOrDefault("y", y)).intValue();
                }
                xml.append("      <bpmndi:BPMNShape id=\"DI_").append(bpmnNodeId).append("\" bpmnElement=\"")
                   .append(bpmnNodeId).append("\">\n");
                xml.append("        <omgdc:Bounds x=\"").append(x).append("\" y=\"").append(y)
                   .append("\" width=\"80\" height=\"56\"/>\n");
                xml.append("      </bpmndi:BPMNShape>\n");
            }
        }
        xml.append("    </bpmndi:BPMNPlane>\n");
        xml.append("  </bpmndi:BPMNDiagram>\n");
        xml.append("</definitions>");

        return xml.toString();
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
            contractRepository.save(contract);
            log.info("合同状态更新成功: contractId={}, status={}", contractId, status);
        }
    }

    private void checkAndUpdateContractStatus(String processInstanceId) {
        ProcessInstance processInstance = runtimeService.createProcessInstanceQuery()
                .processInstanceId(processInstanceId)
                .singleResult();

        if (processInstance == null) {
            // 流程已结束，从历史记录中获取businessKey
            HistoricProcessInstance historicProcessInstance = historyService.createHistoricProcessInstanceQuery()
                    .processInstanceId(processInstanceId)
                    .singleResult();

            if (historicProcessInstance != null && historicProcessInstance.getBusinessKey() != null) {
                String businessKey = historicProcessInstance.getBusinessKey();
                if (businessKey.matches("\\d+")) {
                    Long contractId = Long.parseLong(businessKey);
                    // 检查流程是否被拒绝
                    Boolean approved = (Boolean) historyService.createHistoricVariableInstanceQuery()
                            .processInstanceId(processInstanceId)
                            .variableName("approved")
                            .singleResult().getValue();

                    if (approved != null && approved) {
                        updateContractStatus(contractId, "approved");
                    } else {
                        updateContractStatus(contractId, "rejected");
                    }
                }
            }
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
