package com.contract.controller;

import com.contract.dto.ContractRenewalRequest;
import com.contract.dto.RenewalExecuteRequest;
import com.contract.entity.ContractRenewal;
import com.contract.entity.ContractRenewalHistory;
import com.contract.enums.RenewalStatus;
import com.contract.service.ContractRenewalService;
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

import java.util.List;
import java.util.Map;

/**
 * 合同续约管理接口（合同业务模块）。
 *
 * <p>合同子资源 {@code /{contractId}/renewals} 与优先级更高的聚合查询
 * {@code /renewals/upcoming|stats}。</p>
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractRenewalController {

    private final ContractRenewalService renewalService;

    /** 某合同下的续约记录 */
    @GetMapping("/{contractId}/renewals")
    @RequiresPermissions("renewal:view")
    public ResponseEntity<ApiResponse<List<ContractRenewal>>> list(
            @PathVariable Long contractId,
            @RequestParam(required = false) RenewalStatus status) {
        return ResponseEntity.ok(ApiResponse.success(renewalService.listByContract(contractId, status)));
    }

    /** 新增续约配置 */
    @PostMapping("/{contractId}/renewals")
    @RequiresPermissions("renewal:create")
    public ResponseEntity<ApiResponse<ContractRenewal>> create(
            @PathVariable Long contractId,
            @RequestBody ContractRenewalRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(renewalService.create(contractId, request)));
    }

    /** 即将到期合同（已进入提醒窗口） */
    @GetMapping("/renewals/upcoming")
    @RequiresPermissions("renewal:view")
    public ResponseEntity<ApiResponse<List<ContractRenewal>>> upcoming() {
        return ResponseEntity.ok(ApiResponse.success(renewalService.findUpcoming()));
    }

    /** 续约统计 */
    @GetMapping("/renewals/stats")
    @RequiresPermissions("renewal:view")
    public ResponseEntity<ApiResponse<Map<String, Object>>> stats() {
        return ResponseEntity.ok(ApiResponse.success(renewalService.stats()));
    }

    /** 续约详情 */
    @GetMapping("/renewals/{id}")
    @RequiresPermissions("renewal:view")
    public ResponseEntity<ApiResponse<ContractRenewal>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(renewalService.get(id)));
    }

    /** 修改续约配置 */
    @PutMapping("/renewals/{id}")
    @RequiresPermissions("renewal:update")
    public ResponseEntity<ApiResponse<ContractRenewal>> update(
            @PathVariable Long id,
            @RequestBody ContractRenewalRequest request) {
        return ResponseEntity.ok(ApiResponse.success(renewalService.update(id, request)));
    }

    /** 逻辑删除续约配置 */
    @DeleteMapping("/renewals/{id}")
    @RequiresPermissions("renewal:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        renewalService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    /** 执行续约 */
    @PostMapping("/renewals/{id}/execute")
    @RequiresPermissions("renewal:update")
    public ResponseEntity<ApiResponse<ContractRenewal>> execute(
            @PathVariable Long id,
            @RequestBody RenewalExecuteRequest request) {
        return ResponseEntity.ok(ApiResponse.success(renewalService.executeRenewal(id, request)));
    }

    /** 续约历史 */
    @GetMapping("/renewals/{id}/history")
    @RequiresPermissions("renewal:view")
    public ResponseEntity<ApiResponse<List<ContractRenewalHistory>>> history(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(renewalService.getHistory(id)));
    }
}
