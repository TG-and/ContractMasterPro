package com.contract.controller;

import com.contract.service.ContractApprovalService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 合同审批控制器
 * 处理合同提交审批、取消审批、获取审批进度等请求
 */
@RestController
@RequestMapping("/api/contract-approval")
@RequiredArgsConstructor
public class ContractApprovalController {

    private final ContractApprovalService contractApprovalService;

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
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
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
                    request.getProcessDefinitionKey()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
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
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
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
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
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
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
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
            return ResponseEntity.badRequest().body(Map.of(
                    "error", e.getMessage()
            ));
        }
    }

    // ==================== 请求体类 ====================

    @Data
    public static class SubmitRequest {
        private Long userId;
    }

    @Data
    public static class SubmitWithProcessRequest {
        private Long userId;
        private String processDefinitionKey;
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
