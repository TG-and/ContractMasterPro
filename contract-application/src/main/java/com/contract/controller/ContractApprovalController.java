package com.contract.controller;

import com.contract.entity.WorkflowInstance;
import com.contract.repository.WorkflowInstanceRepository;
import com.contract.service.ContractApprovalService;
import com.platform.workflow.service.FlowableWorkflowService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * 合同审批控制器
 * 处理合同提交审批、取消审批、获取审批进度等请求
 */
@RestController
@RequestMapping("/api/contract-approval")
@RequiredArgsConstructor
public class ContractApprovalController {

    private final ContractApprovalService contractApprovalService;
    private final FlowableWorkflowService flowableWorkflowService;
    private final WorkflowInstanceRepository workflowInstanceRepository;

    /**
     * 提交合同审批
     * 启动Flowable流程实例
     */
    @PostMapping("/submit/{contractId}")
    public ResponseEntity<Map<String, Object>> submitForApproval(
            @PathVariable Long contractId,
            @RequestBody SubmitRequest request) {
        try {
            Map<String, Object> result = contractApprovalService.submitForApproval(
                    contractId,
                    request.getUserId()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 提交合同审批（使用自定义流程）
     */
    @PostMapping("/submit/{contractId}/with-process")
    public ResponseEntity<Map<String, Object>> submitForApprovalWithProcess(
            @PathVariable Long contractId,
            @RequestBody SubmitWithProcessRequest request) {
        try {
            Map<String, Object> result = contractApprovalService.submitForApprovalWithProcess(
                    contractId,
                    request.getUserId(),
                    request.getProcessDefinitionKey(),
                    request.getAssignedLegalUser()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 取消合同审批
     */
    @PostMapping("/cancel/{contractId}")
    public ResponseEntity<Map<String, Object>> cancelApproval(
            @PathVariable Long contractId,
            @RequestBody CancelRequest request) {
        try {
            contractApprovalService.cancelApproval(contractId, request.getReason());
            return ResponseEntity.ok(Map.of(
                    "contractId", contractId,
                    "status", "cancelled",
                    "message", "审批已取消"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 获取审批进度
     */
    @GetMapping("/progress/{contractId}")
    public ResponseEntity<Map<String, Object>> getApprovalProgress(@PathVariable Long contractId) {
        try {
            return ResponseEntity.ok(contractApprovalService.getApprovalProgress(contractId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 获取合同审批历史记录
     */
    @GetMapping("/history/{contractId}")
    public ResponseEntity<Map<String, Object>> getApprovalHistory(@PathVariable Long contractId) {
        try {
            // 获取本地流程实例记录
            // 获取本地流程实例记录（取最新一条，兼容取消后重新提交）
            Optional<WorkflowInstance> instanceOpt = workflowInstanceRepository.findTopByContractIdOrderByIdDesc(contractId);

            Map<String, Object> result = new HashMap<>();
            result.put("contractId", contractId);

            if (instanceOpt.isPresent()) {
                WorkflowInstance instance = instanceOpt.get();
                result.put("hasHistory", true);
                result.put("status", instance.getStatus());
                result.put("startTime", instance.getStartTime());
                result.put("endTime", instance.getEndTime());
                result.put("startUserId", instance.getStartUserId());

                // 获取Flowable历史任务
                if (instance.getProcessInstanceId() != null) {
                    List<Map<String, Object>> historicTasks = flowableWorkflowService.getHistoricTasks(instance.getProcessInstanceId());
                    result.put("historicTasks", historicTasks);

                    // 获取Flowable历史变量
                    Map<String, Object> historicVariables = flowableWorkflowService.getHistoricVariables(instance.getProcessInstanceId());
                    result.put("historicVariables", historicVariables);
                }
            } else {
                result.put("hasHistory", false);
                result.put("message", "该合同尚未提交审批");
            }

            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 获取所有有审批记录的合同
     */
    @GetMapping("/history")
    public ResponseEntity<Map<String, Object>> getAllApprovalHistory() {
        try {
            List<WorkflowInstance> instances = workflowInstanceRepository.findAll();

            List<Map<String, Object>> historyList = new ArrayList<>();
            for (WorkflowInstance instance : instances) {
                Map<String, Object> item = new HashMap<>();
                item.put("contractId", instance.getContractId());
                item.put("status", instance.getStatus());
                item.put("startTime", instance.getStartTime());
                item.put("endTime", instance.getEndTime());
                item.put("startUserId", instance.getStartUserId());
                historyList.add(item);
            }

            return ResponseEntity.ok(Map.of(
                    "total", historyList.size(),
                    "history", historyList
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 直接批准合同
     */
    @PostMapping("/approve/{contractId}")
    public ResponseEntity<Map<String, Object>> approveDirectly(@PathVariable Long contractId) {
        try {
            contractApprovalService.approveContractDirectly(contractId);
            return ResponseEntity.ok(Map.of(
                    "contractId", contractId,
                    "status", "approved",
                    "message", "合同已批准"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 直接拒绝合同
     */
    @PostMapping("/reject/{contractId}")
    public ResponseEntity<Map<String, Object>> rejectDirectly(
            @PathVariable Long contractId,
            @RequestBody RejectRequest request) {
        try {
            contractApprovalService.rejectContractDirectly(contractId, request.getReason());
            return ResponseEntity.ok(Map.of(
                    "contractId", contractId,
                    "status", "rejected",
                    "message", "合同已拒绝"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    /**
     * 获取审批统计信息
     */
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getApprovalStatistics() {
        try {
            List<WorkflowInstance> instances = workflowInstanceRepository.findAll();

            long totalCount = instances.size();
            long runningCount = instances.stream().filter(i -> "running".equals(i.getStatus())).count();
            long completedCount = instances.stream().filter(i -> "completed".equals(i.getStatus())).count();
            long cancelledCount = instances.stream().filter(i -> "cancelled".equals(i.getStatus())).count();
            long rejectedCount = instances.stream().filter(i -> "rejected".equals(i.getStatus())).count();

            return ResponseEntity.ok(Map.of(
                    "totalCount", totalCount,
                    "runningCount", runningCount,
                    "completedCount", completedCount,
                    "cancelledCount", cancelledCount,
                    "rejectedCount", rejectedCount
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(errorBody(e));
        }
    }

    // ==================== 请求体类 ====================

    /**
     * 构造允许 null 值的错误响应体。
     * <p>不能用 {@code Map.of("error", e.getMessage())}：异常 message 可能为 null，
     * 会在异常处理阶段再次抛出 NullPointerException。</p>
     */
    private Map<String, Object> errorBody(Exception e) {
        Map<String, Object> body = new HashMap<>();
        body.put("success", false);
        body.put("error", e.getMessage() != null && !e.getMessage().isBlank()
                ? e.getMessage()
                : e.getClass().getSimpleName());
        return body;
    }

    @Data
    public static class SubmitRequest {
        private Long userId;
    }

    @Data
    public static class SubmitWithProcessRequest {
        private Long userId;
        private String processDefinitionKey;
        private String assignedLegalUser;
    }

    @Data
    public static class CancelRequest {
        private String reason;
    }

    @Data
    public static class RejectRequest {
        private String reason;
    }
}
