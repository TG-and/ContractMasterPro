package com.contract.controller;

import com.contract.entity.ApprovalTask;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysRoleRepository;
import com.platform.system.repository.UserRepository;
import com.contract.service.ApprovalService;
import com.platform.workflow.service.FlowableWorkflowService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 审批流程控制器
 */
@RestController
@RequestMapping("/api/approval")
@RequiredArgsConstructor
public class ApprovalController {

    private final ApprovalService approvalService;
    private final FlowableWorkflowService flowableWorkflowService;
    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;

    /**
     * 获取待办任务列表
     */
    @GetMapping("/todo")
    public ResponseEntity<Page<ApprovalTask>> getTodoList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(approvalService.getTodoList(assignee, page, size));
    }

    /**
     * 获取Flowable待办任务列表
     * 根据用户角色决定查询范围：
     * - 法务总监(legal_director)：查所有法务节点任务
     * - 其他用户：查分配给自己的任务
     */
    @GetMapping("/flowable/tasks")
    public ResponseEntity<Map<String, Object>> getFlowableTasks() {
        String username = getCurrentUsername();
        List<Map<String, Object>> tasks;

        boolean isLegalDirector = isUserInRole(username, "legal_director");

        if (isLegalDirector) {
            tasks = flowableWorkflowService.getTasksByTaskDefinitionKey("legalApproval");
        } else {
            tasks = flowableWorkflowService.getTasks(username);
        }

        return ResponseEntity.ok(Map.of(
                "tasks", tasks,
                "total", (long) tasks.size()
        ));
    }

    /**
     * 获取当前登录用户名
     */
    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    /**
     * 判断用户是否属于指定角色
     */
    private boolean isUserInRole(String username, String roleCode) {
        SysUser user = userRepository.findByUsername(username).orElse(null);
        if (user == null || user.getRoleId() == null) {
            return false;
        }
        SysRole role = roleRepository.findByCode(roleCode).orElse(null);
        return role != null && role.getId().equals(user.getRoleId());
    }

    /**
     * 获取用户候选任务列表
     */
    @GetMapping("/flowable/candidate-tasks/{userId}")
    public ResponseEntity<Map<String, Object>> getCandidateTasks(@PathVariable String userId) {
        List<Map<String, Object>> tasks = flowableWorkflowService.getCandidateTasks(userId);
        return ResponseEntity.ok(Map.of(
                "tasks", tasks,
                "total", tasks.size()
        ));
    }

    /**
     * 获取所有用户可参与的任务
     */
    @GetMapping("/flowable/user-tasks/{userId}")
    public ResponseEntity<Map<String, Object>> getUserTasks(@PathVariable String userId) {
        List<Map<String, Object>> tasks = flowableWorkflowService.getUserTasks(userId);
        return ResponseEntity.ok(Map.of(
                "tasks", tasks,
                "total", tasks.size()
        ));
    }

    /**
     * 获取已办任务列表
     */
    @GetMapping("/done")
    public ResponseEntity<Page<ApprovalTask>> getDoneList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(approvalService.getDoneList(assignee, page, size));
    }

    /**
     * 获取待办数量
     */
    @GetMapping("/todo/count")
    public ResponseEntity<Map<String, Long>> getTodoCount(
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(Map.of("count", approvalService.getTodoCount(assignee)));
    }

    /**
     * 获取Flowable待办任务数量
     */
    @GetMapping("/flowable/todo/count")
    public ResponseEntity<Map<String, Object>> getFlowableTodoCount(
            @RequestParam(required = false) String assignee) {
        long count = flowableWorkflowService.getTaskCount(assignee != null ? assignee : "admin");
        return ResponseEntity.ok(Map.of(
                "count", count,
                "assignee", assignee != null ? assignee : "admin"
        ));
    }

    /**
     * 审批通过（本地任务）
     */
    @PostMapping("/tasks/{id}/approve")
    public ResponseEntity<ApprovalTask> approve(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(approvalService.approve(id, request.getUserId(), request.getComment()));
    }

    /**
     * Flowable任务审批通过
     */
    @PostMapping("/flowable/tasks/{taskId}/approve")
    public ResponseEntity<Map<String, Object>> approveFlowableTask(
            @PathVariable String taskId,
            @RequestBody FlowableApprovalRequest request) {
        try {
            Map<String, Object> result = flowableWorkflowService.approveTask(
                    taskId,
                    request.getUserId(),
                    request.getComment()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * Flowable任务审批驳回
     */
    @PostMapping("/flowable/tasks/{taskId}/reject")
    public ResponseEntity<Map<String, Object>> rejectFlowableTask(
            @PathVariable String taskId,
            @RequestBody FlowableApprovalRequest request) {
        try {
            Map<String, Object> result = flowableWorkflowService.rejectTask(
                    taskId,
                    request.getUserId(),
                    request.getComment()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 完成任务（Flowable）
     */
    @PostMapping("/flowable/tasks/{taskId}/complete")
    public ResponseEntity<Map<String, Object>> completeFlowableTask(
            @PathVariable String taskId,
            @RequestBody(required = false) Map<String, Object> variables) {
        try {
            Map<String, Object> result = flowableWorkflowService.completeTask(
                    taskId,
                    variables != null ? variables : new HashMap<>()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 审批驳回（本地任务）
     */
    @PostMapping("/tasks/{id}/reject")
    public ResponseEntity<ApprovalTask> reject(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(approvalService.reject(id, request.getUserId(), request.getComment()));
    }

    /**
     * 转审
     */
    @PostMapping("/tasks/{id}/transfer")
    public ResponseEntity<ApprovalTask> transfer(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        if (request.getToUserId() == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(approvalService.transfer(id, request.getUserId(), request.getToUserId(), request.getComment()));
    }

    /**
     * 认领任务（Flowable）
     */
    @PostMapping("/flowable/tasks/{taskId}/claim")
    public ResponseEntity<Map<String, Object>> claimTask(
            @PathVariable String taskId,
            @RequestBody Map<String, String> request) {
        try {
            flowableWorkflowService.claimTask(taskId, request.get("userId"));
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "任务认领成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 取消认领任务（Flowable）
     */
    @PostMapping("/flowable/tasks/{taskId}/unclaim")
    public ResponseEntity<Map<String, Object>> unclaimTask(@PathVariable String taskId) {
        try {
            flowableWorkflowService.unclaimTask(taskId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "任务取消认领成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 委派任务（Flowable）
     */
    @PostMapping("/flowable/tasks/{taskId}/delegate")
    public ResponseEntity<Map<String, Object>> delegateTask(
            @PathVariable String taskId,
            @RequestBody Map<String, String> request) {
        try {
            flowableWorkflowService.delegateTask(taskId, request.get("delegateUserId"));
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "任务委派成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 转办任务（Flowable）
     */
    @PostMapping("/flowable/tasks/{taskId}/transfer")
    public ResponseEntity<Map<String, Object>> transferFlowableTask(
            @PathVariable String taskId,
            @RequestBody Map<String, String> request) {
        try {
            flowableWorkflowService.transferTask(taskId, request.get("transferUserId"));
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "任务转办成功"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    /**
     * 获取任务详情
     */
    @GetMapping("/flowable/tasks/{taskId}")
    public ResponseEntity<Map<String, Object>> getTaskDetail(@PathVariable String taskId) {
        Map<String, Object> task = flowableWorkflowService.getTask(taskId);
        if (task == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(task);
    }

    /**
     * 获取流程实例的任务列表
     */
    @GetMapping("/flowable/process/{processInstanceId}/tasks")
    public ResponseEntity<List<Map<String, Object>>> getProcessTasks(@PathVariable String processInstanceId) {
        List<Map<String, Object>> tasks = flowableWorkflowService.getProcessInstanceTasks(processInstanceId);
        return ResponseEntity.ok(tasks);
    }

    /**
     * 获取历史任务记录
     */
    @GetMapping("/flowable/history/tasks/{processInstanceId}")
    public ResponseEntity<List<Map<String, Object>>> getHistoricTasks(@PathVariable String processInstanceId) {
        List<Map<String, Object>> tasks = flowableWorkflowService.getHistoricTasks(processInstanceId);
        return ResponseEntity.ok(tasks);
    }

    /**
     * 获取历史流程变量
     */
    @GetMapping("/flowable/history/variables/{processInstanceId}")
    public ResponseEntity<Map<String, Object>> getHistoricVariables(@PathVariable String processInstanceId) {
        Map<String, Object> variables = flowableWorkflowService.getHistoricVariables(processInstanceId);
        return ResponseEntity.ok(variables);
    }

    @Data
    public static class ApprovalRequest {
        private Long userId;      // 用户ID
        private String comment;   // 审批意见
        private Long toUserId;    // 转审目标用户ID (仅转审时使用)
    }

    @Data
    public static class FlowableApprovalRequest {
        private String userId;
        private String comment;
    }
}
