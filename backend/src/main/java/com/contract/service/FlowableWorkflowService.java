package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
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

    // ==================== 流程定义管理 ====================

    /**
     * 获取所有流程定义
     */
    public List<Map<String, Object>> getAllProcessDefinitions() {
        List<ProcessDefinition> processDefinitions = repositoryService.createProcessDefinitionQuery()
                .orderByProcessDefinitionKey().asc()
                .list();

        return processDefinitions.stream()
                .map(this::convertProcessDefinition)
                .collect(Collectors.toList());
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
     */
    @Transactional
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
     */
    @Transactional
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
     * 获取所有运行中的流程实例
     */
    public List<Map<String, Object>> getRunningProcessInstances(String processDefinitionKey) {
        List<ProcessInstance> processInstances;

        if (processDefinitionKey != null && !processDefinitionKey.isEmpty()) {
            processInstances = runtimeService.createProcessInstanceQuery()
                    .processDefinitionKey(processDefinitionKey)
                    .orderByStartTime().desc()
                    .list();
        } else {
            processInstances = runtimeService.createProcessInstanceQuery()
                    .orderByStartTime().desc()
                    .list();
        }

        return processInstances.stream()
                .map(this::convertProcessInstance)
                .collect(Collectors.toList());
    }

    /**
     * 终止流程实例
     */
    @Transactional
    public void terminateProcessInstance(String processInstanceId, String reason) {
        runtimeService.deleteProcessInstance(processInstanceId, reason);
        log.info("流程实例终止成功: processInstanceId={}, reason={}", processInstanceId, reason);
    }

    /**
     * 终止流程实例（通过业务Key）
     */
    @Transactional
    public void terminateProcessInstanceByBusinessKey(String businessKey, String reason) {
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
     * 获取历史流程实例
     */
    public List<Map<String, Object>> getHistoricProcessInstances(String businessKey) {
        List<HistoricProcessInstance> historicProcessInstances = historyService.createHistoricProcessInstanceQuery()
                .processInstanceBusinessKey(businessKey)
                .orderByProcessInstanceStartTime().desc()
                .list();

        return historicProcessInstances.stream()
                .map(this::convertHistoricProcessInstance)
                .collect(Collectors.toList());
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

    // ==================== 私有方法 ====================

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
}
