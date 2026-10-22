package com.contract.controller;

import com.contract.dto.ContractObligationRequest;
import com.contract.dto.ObligationCompletionResult;
import com.contract.entity.ContractObligation;
import com.contract.enums.ObligationStatus;
import com.contract.enums.ObligationType;
import com.contract.service.ContractObligationService;
import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 合同义务台账接口（合同业务模块）。
 *
 * <p>路径位于 {@code /api/contracts} 下：合同子资源
 * {@code /{contractId}/obligations} 与优先匹配的聚合查询
 * {@code /obligations/upcoming|overdue|stats}。</p>
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractObligationController {

    private final ContractObligationService obligationService;

    /** 某合同下的义务列表（状态/类型/是否逾期过滤） */
    @GetMapping("/{contractId}/obligations")
    @RequiresPermissions("obligation:view")
    public ResponseEntity<ApiResponse<List<ContractObligation>>> list(
            @PathVariable Long contractId,
            @RequestParam(required = false) ObligationStatus status,
            @RequestParam(required = false) ObligationType type,
            @RequestParam(required = false) Boolean overdue) {
        return ResponseEntity.ok(ApiResponse.success(
                obligationService.listByContract(contractId, status, type, overdue)));
    }

    /** 新增义务 */
    @PostMapping("/{contractId}/obligations")
    @RequiresPermissions("obligation:create")
    public ResponseEntity<ApiResponse<ContractObligation>> create(
            @PathVariable Long contractId,
            @RequestBody ContractObligationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(obligationService.create(contractId, request)));
    }

    /** 即将到期义务（dueDate 在 N 天内，含今天与第 N 天） */
    @GetMapping("/obligations/upcoming")
    @RequiresPermissions("obligation:view")
    public ResponseEntity<ApiResponse<List<ContractObligation>>> upcoming(
            @RequestParam(defaultValue = "30") int days) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.findUpcoming(days)));
    }

    /** 已逾期义务（动态判定） */
    @GetMapping("/obligations/overdue")
    @RequiresPermissions("obligation:view")
    public ResponseEntity<ApiResponse<List<ContractObligation>>> overdue() {
        return ResponseEntity.ok(ApiResponse.success(obligationService.findOverdue()));
    }

    /** 义务统计（待办/逾期/即将到期/已完成） */
    @GetMapping("/obligations/stats")
    @RequiresPermissions("obligation:view")
    public ResponseEntity<ApiResponse<Map<String, Object>>> stats(
            @RequestParam(defaultValue = "30") int days) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.stats(days)));
    }

    /** 义务详情 */
    @GetMapping("/obligations/{id}")
    @RequiresPermissions("obligation:view")
    public ResponseEntity<ApiResponse<ContractObligation>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.get(id)));
    }

    /** 修改义务 */
    @PutMapping("/obligations/{id}")
    @RequiresPermissions("obligation:update")
    public ResponseEntity<ApiResponse<ContractObligation>> update(
            @PathVariable Long id,
            @RequestBody ContractObligationRequest request) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.update(id, request)));
    }

    /** 逻辑删除义务 */
    @DeleteMapping("/obligations/{id}")
    @RequiresPermissions("obligation:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        obligationService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 标记完成（周期性义务会追加下一期） */
    @PostMapping("/obligations/{id}/complete")
    @RequiresPermissions("obligation:update")
    public ResponseEntity<ApiResponse<ObligationCompletionResult>> complete(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, String> body) {
        String note = body == null ? null : body.get("completionNote");
        return ResponseEntity.ok(ApiResponse.success(obligationService.markDone(id, note)));
    }

    /** 取消义务 */
    @PostMapping("/obligations/{id}/cancel")
    @RequiresPermissions("obligation:update")
    public ResponseEntity<ApiResponse<ContractObligation>> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.cancel(id)));
    }

    /** 重新打开义务 */
    @PostMapping("/obligations/{id}/reopen")
    @RequiresPermissions("obligation:update")
    public ResponseEntity<ApiResponse<ContractObligation>> reopen(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(obligationService.reopen(id)));
    }

    /** 按需刷新逾期状态（幂等） */
    @PostMapping("/obligations/refresh-overdue")
    @RequiresPermissions("obligation:update")
    public ResponseEntity<ApiResponse<Map<String, Object>>> refreshOverdue() {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("refreshed", obligationService.refreshOverdueStatuses());
        return ResponseEntity.ok(ApiResponse.success(result));
    }
}
