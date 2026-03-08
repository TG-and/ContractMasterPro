package com.contract.controller;

import com.contract.service.FlowableWorkflowService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.flowable.engine.repository.Deployment;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

/**
 * Flowable 工作流管理控制器
 * 提供流程定义、流程实例、任务管理API
 */
@RestController
@RequestMapping("/api/workflow")
@RequiredArgsConstructor
public class FlowableController {

    private final FlowableWorkflowService flowableWorkflowService;

    // ==================== 流程定义管理 ====================

    /**
     * 获取所有流程定义
     */
    @GetMapping("/process-definitions")
    public ResponseEntity<List<Map<String, Object>>> getAllProcessDefinitions() {
        return ResponseEntity.ok(flowableWorkflowService.getAllProcessDefinitions());
    }

    /**
     * 获取流程定义详情
     */
    @GetMapping("/process-definitions/{processDefinitionId}")
    public ResponseEntity<Map<String, Object>> getProcessDefinition(@PathVariable String processDefinitionId) {
        Map<String, Object> processDefinition = flowableWorkflowService.getProcessDefinition(processDefinitionId);
        if (processDefinition == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(processDefinition);
    }

    /**
     * 部署流程定义（通过BPMN XML）
     */
    @PostMapping("/process-definitions/deploy")
    public ResponseEntity<Map<String, Object>> deployProcess(@RequestBody DeployRequest request) {
        Deployment deployment = flowableWorkflowService.deployProcess(
                request.getName(),
                request.getKey(),
                request.getBpmnXml()
        );

        Map<String, Object> result = Map.of(
                "deploymentId", deployment.getId(),
                "name", deployment.getName(),
                "key", deployment.getKey(),
                "deploymentTime", deployment.getDeploymentTime()
        );
        return ResponseEntity.ok(result);
    }

    /**
     * 部署流程定义（通过文件上传）
     */
    @PostMapping("/process-definitions/deploy/file")
    public ResponseEntity<Map<String, Object>> deployProcessFromFile(@RequestParam("file") MultipartFile file) {
        // 注意：实际部署需要先将文件保存到临时目录
        // 这里简化处理，返回提示信息
        return ResponseEntity.ok(Map.of(
                "message", "请使用BPMN XML部署接口",
                "example", "POST /api/workflow/process-definitions/deploy"
        ));
    }

    /**
     * 删除流程定义
     */
    @DeleteMapping("/process-definitions/{processDefinitionId}")
    public ResponseEntity<Void> deleteProcessDefinition(
            @PathVariable String processDefinitionId,
            @RequestParam(value = "cascade", defaultValue = "false") Boolean cascade) {
        flowableWorkflowService.deleteProcessDefinition(processDefinitionId, cascade);
        return ResponseEntity.ok().build();
    }

    /**
     * 激活流程定义
     */
    @PostMapping("/process-definitions/{processDefinitionId}/activate")
    public ResponseEntity<Void> activateProcessDefinition(@PathVariable String processDefinitionId) {
        flowableWorkflowService.activateProcessDefinition(processDefinitionId);
        return ResponseEntity.ok().build();
    }

    /**
     * 挂起流程定义
     */
    @PostMapping("/process-definitions/{processDefinitionId}/suspend")
    public ResponseEntity<Void> suspendProcessDefinition(@PathVariable String processDefinitionId) {
        flowableWorkflowService.suspendProcessDefinition(processDefinitionId);
        return ResponseEntity.ok().build();
    }

    // ==================== 流程实例管理 ====================

    /**
     * 启动流程实例
     */
    @PostMapping("/instances")
    public ResponseEntity<Map<String, Object>> startProcessInstance(@RequestBody StartProcessRequest request) {
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
                request.getProcessDefinitionKey(),
                request.getBusinessKey(),
                request.getVariables()
        );
        return ResponseEntity.ok(processInstance);
    }

    /**
     * 启动流程实例（通过流程定义ID）
     */
    @PostMapping("/instances/by-id")
    public ResponseEntity<Map<String, Object>> startProcessInstanceById(@RequestBody StartProcessByIdRequest request) {
        Map<String, Object> processInstance = flowableWorkflowService.startProcessInstanceById(
                request.getProcessDefinitionId(),
                request.getBusinessKey(),
                request.getVariables()
        );
        return ResponseEntity.ok(processInstance);
    }

    /**
     * 获取所有运行中的流程实例
     */
    @GetMapping("/instances")
    public ResponseEntity<List<Map<String, Object>>> getRunningProcessInstances(
            @RequestParam(value = "processDefinitionKey", required = false) String processDefinitionKey) {
        return ResponseEntity.ok(flowableWorkflowService.getRunningProcessInstances(processDefinitionKey));
    }

    /**
     * 获取流程实例详情
     */
    @GetMapping("/instances/{processInstanceId}")
    public ResponseEntity<Map<String, Object>> getProcessInstance(@PathVariable String processInstanceId) {
        Map<String, Object> processInstance = flowableWorkflowService.getProcessInstance(processInstanceId);
        if (processInstance == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(processInstance);
    }

    /**
     * 终止流程实例
     */
    @DeleteMapping("/instances/{processInstanceId}")
    public ResponseEntity<Void> terminateProcessInstance(
            @PathVariable String processInstanceId,
            @RequestParam(value = "reason", defaultValue = "手动终止") String reason) {
        flowableWorkflowService.terminateProcessInstance(processInstanceId, reason);
        return ResponseEntity.ok().build();
    }

    /**
     * 终止流程实例（通过业务Key）
     */
    @DeleteMapping("/instances/by-business-key/{businessKey}")
    public ResponseEntity<Void> terminateProcessInstanceByBusinessKey(
            @PathVariable String businessKey,
            @RequestParam(value = "reason", defaultValue = "手动终止") String reason) {
        flowableWorkflowService.terminateProcessInstanceByBusinessKey(businessKey, reason);
        return ResponseEntity.ok().build();
    }

    /**
     * 暂停流程实例
     */
    @PostMapping("/instances/{processInstanceId}/suspend")
    public ResponseEntity<Void> suspendProcessInstance(@PathVariable String processInstanceId) {
        flowableWorkflowService.suspendProcessInstance(processInstanceId);
        return ResponseEntity.ok().build();
    }

    /**
     * 激活流程实例
     */
    @PostMapping("/instances/{processInstanceId}/activate")
    public ResponseEntity<Void> activateProcessInstance(@PathVariable String processInstanceId) {
        flowableWorkflowService.activateProcessInstance(processInstanceId);
        return ResponseEntity.ok().build();
    }

    /**
     * 获取历史流程实例
     */
    @GetMapping("/instances/history/{businessKey}")
    public ResponseEntity<List<Map<String, Object>>> getHistoricProcessInstances(@PathVariable String businessKey) {
        return ResponseEntity.ok(flowableWorkflowService.getHistoricProcessInstances(businessKey));
    }

    // ==================== 任务管理 ====================

    /**
     * 获取待办任务列表
     */
    @GetMapping("/tasks")
    public ResponseEntity<List<Map<String, Object>>> getTasks(
            @RequestParam(value = "assignee", required = false) String assignee,
            @RequestParam(value = "candidateUser", required = false) String candidateUser) {
        List<Map<String, Object>> tasks;
        if (assignee != null && !assignee.isEmpty()) {
            tasks = flowableWorkflowService.getTasks(assignee);
        } else if (candidateUser != null && !candidateUser.isEmpty()) {
            tasks = flowableWorkflowService.getCandidateTasks(candidateUser);
        } else {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(tasks);
    }

    /**
     * 获取用户可以参与的所有任务
     */
    @GetMapping("/tasks/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getUserTasks(@PathVariable String userId) {
        return ResponseEntity.ok(flowableWorkflowService.getUserTasks(userId));
    }

    /**
     * 获取指定流程实例的任务列表
     */
    @GetMapping("/tasks/process/{processInstanceId}")
    public ResponseEntity<List<Map<String, Object>>> getProcessInstanceTasks(@PathVariable String processInstanceId) {
        return ResponseEntity.ok(flowableWorkflowService.getProcessInstanceTasks(processInstanceId));
    }

    /**
     * 获取任务详情
     */
    @GetMapping("/tasks/{taskId}")
    public ResponseEntity<Map<String, Object>> getTask(@PathVariable String taskId) {
        Map<String, Object> task = flowableWorkflowService.getTask(taskId);
        if (task == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(task);
    }

    /**
     * 认领任务
     */
    @PostMapping("/tasks/{taskId}/claim")
    public ResponseEntity<Void> claimTask(
            @PathVariable String taskId,
            @RequestBody ClaimRequest request) {
        flowableWorkflowService.claimTask(taskId, request.getUserId());
        return ResponseEntity.ok().build();
    }

    /**
     * 取消认领任务
     */
    @PostMapping("/tasks/{taskId}/unclaim")
    public ResponseEntity<Void> unclaimTask(@PathVariable String taskId) {
        flowableWorkflowService.unclaimTask(taskId);
        return ResponseEntity.ok().build();
    }

    /**
     * 委派任务
     */
    @PostMapping("/tasks/{taskId}/delegate")
    public ResponseEntity<Void> delegateTask(
            @PathVariable String taskId,
            @RequestBody DelegateRequest request) {
        flowableWorkflowService.delegateTask(taskId, request.getUserId());
        return ResponseEntity.ok().build();
    }

    /**
     * 转办任务
     */
    @PostMapping("/tasks/{taskId}/transfer")
    public ResponseEntity<Void> transferTask(
            @PathVariable String taskId,
            @RequestBody TransferRequest request) {
        flowableWorkflowService.transferTask(taskId, request.getUserId());
        return ResponseEntity.ok().build();
    }

    /**
     * 完成任务
     */
    @PostMapping("/tasks/{taskId}/complete")
    public ResponseEntity<Map<String, Object>> completeTask(
            @PathVariable String taskId,
            @RequestBody(required = false) CompleteTaskRequest request) {
        Map<String, Object> variables = request != null ? request.getVariables() : null;
        return ResponseEntity.ok(flowableWorkflowService.completeTask(taskId, variables));
    }

    /**
     * 审批通过
     */
    @PostMapping("/tasks/{taskId}/approve")
    public ResponseEntity<Map<String, Object>> approveTask(
            @PathVariable String taskId,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(flowableWorkflowService.approveTask(
                taskId,
                request.getUserId(),
                request.getComment()
        ));
    }

    /**
     * 审批驳回
     */
    @PostMapping("/tasks/{taskId}/reject")
    public ResponseEntity<Map<String, Object>> rejectTask(
            @PathVariable String taskId,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(flowableWorkflowService.rejectTask(
                taskId,
                request.getUserId(),
                request.getComment()
        ));
    }

    /**
     * 获取任务数量
     */
    @GetMapping("/tasks/count")
    public ResponseEntity<Map<String, Long>> getTaskCount(@RequestParam String assignee) {
        return ResponseEntity.ok(Map.of("count", flowableWorkflowService.getTaskCount(assignee)));
    }

    /**
     * 获取历史任务
     */
    @GetMapping("/tasks/history/{processInstanceId}")
    public ResponseEntity<List<Map<String, Object>>> getHistoricTasks(@PathVariable String processInstanceId) {
        return ResponseEntity.ok(flowableWorkflowService.getHistoricTasks(processInstanceId));
    }

    /**
     * 获取历史流程变量
     */
    @GetMapping("/variables/{processInstanceId}")
    public ResponseEntity<Map<String, Object>> getHistoricVariables(@PathVariable String processInstanceId) {
        return ResponseEntity.ok(flowableWorkflowService.getHistoricVariables(processInstanceId));
    }

    // ==================== 请求体类 ====================

    @Data
    public static class DeployRequest {
        private String name;
        private String key;
        private String bpmnXml;
    }

    @Data
    public static class StartProcessRequest {
        private String processDefinitionKey;
        private String businessKey;
        private Map<String, Object> variables;
    }

    @Data
    public static class StartProcessByIdRequest {
        private String processDefinitionId;
        private String businessKey;
        private Map<String, Object> variables;
    }

    @Data
    public static class ClaimRequest {
        private String userId;
    }

    @Data
    public static class DelegateRequest {
        private String userId;
    }

    @Data
    public static class TransferRequest {
        private String userId;
    }

    @Data
    public static class CompleteTaskRequest {
        private Map<String, Object> variables;
    }

    @Data
    public static class ApprovalRequest {
        private String userId;
        private String comment;
    }
}
