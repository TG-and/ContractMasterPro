package com.platform.workflow.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.workflow.dto.ApprovalMatrixRuleRequest;
import com.platform.workflow.dto.ApprovalMatrixRuleResponse;
import com.platform.workflow.service.ApprovalMatrixService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 审批矩阵配置接口（平台级，通用）。
 *
 * <p>管理员在 UI 上配置「什么条件下走什么审批链」，提交审批时由
 * {@code MatrixApproverResolver} 按矩阵解析审批人。路径统一在
 * {@code /api/platform/} 下；异常交给 {@code GlobalExceptionHandler}。</p>
 */
@RestController
@RequestMapping("/api/platform/approval-matrix")
@RequiredArgsConstructor
public class ApprovalMatrixController {

    private final ApprovalMatrixService approvalMatrixService;

    /** 规则列表（含有序审批链） */
    @GetMapping
    public ResponseEntity<ApiResponse<List<ApprovalMatrixRuleResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.success(approvalMatrixService.list()));
    }

    /** 规则详情 */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ApprovalMatrixRuleResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(approvalMatrixService.get(id)));
    }

    /** 新增规则 */
    @PostMapping
    public ResponseEntity<ApiResponse<ApprovalMatrixRuleResponse>> create(
            @RequestBody ApprovalMatrixRuleRequest request) {
        ApprovalMatrixRuleResponse created = approvalMatrixService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改规则 */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ApprovalMatrixRuleResponse>> update(
            @PathVariable Long id, @RequestBody ApprovalMatrixRuleRequest request) {
        return ResponseEntity.ok(ApiResponse.success(approvalMatrixService.update(id, request)));
    }

    /** 启用/停用 */
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<ApprovalMatrixRuleResponse>> updateStatus(
            @PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Integer status = body == null ? null : body.get("status");
        return ResponseEntity.ok(ApiResponse.success(approvalMatrixService.updateStatus(id, status)));
    }

    /** 删除规则 */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        approvalMatrixService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
