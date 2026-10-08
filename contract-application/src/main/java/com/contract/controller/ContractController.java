package com.contract.controller;

import com.platform.common.annotation.DataScope;
import com.platform.security.jwt.JwtTokenProvider;
import com.contract.entity.Contract;
import com.platform.system.entity.SysUser;
import com.contract.service.ContractApprovalService;
import com.contract.service.ContractService;
import com.platform.system.service.SysLogService;
import com.platform.system.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 合同管理控制器
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final ContractService contractService;
    private final ContractApprovalService contractApprovalService;
    private final SysLogService sysLogService;
    private final UserService userService;
    private final JwtTokenProvider jwtTokenProvider;

    /**
     * 获取当前登录用户
     */
    private SysUser getCurrentUser(String token) {
        if (token == null || token.isEmpty()) {
            return null;
        }
        try {
            String username = jwtTokenProvider.getUsernameFromToken(token.replace("Bearer ", ""));
            return userService.getUserByUsername(username).orElse(null);
        } catch (Exception e) {
            return null;
        }
    }

    /**
     * 记录操作日志
     */
    private void logOperation(String token, String module, String action, String description, String ipAddress, boolean success, String errorMessage) {
        try {
            SysUser user = getCurrentUser(token);
            if (user != null) {
                sysLogService.logOperation(user.getId(), user.getUsername(), user.getRealName(),
                        module, action, description, ipAddress, null, null, null,
                        success, errorMessage, null);
            }
        } catch (Exception e) {
            // 忽略日志记录错误
        }
    }

    /**
     * 获取合同列表（分页）
     */
    @GetMapping
    @DataScope
    public ResponseEntity<Page<Contract>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        if (status != null && !status.isEmpty()) {
            return ResponseEntity.ok(contractService.findByStatus(status, PageRequest.of(page, size, sort)));
        }
        if (type != null && !type.isEmpty()) {
            return ResponseEntity.ok(contractService.findByType(type, PageRequest.of(page, size, sort)));
        }
        return ResponseEntity.ok(contractService.findAll(PageRequest.of(page, size, sort)));
    }

    /**
     * 高级搜索（分页）
     */
    @GetMapping("/search/advanced")
    @DataScope
    public ResponseEntity<Page<Contract>> advancedSearch(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String partyA,
            @RequestParam(required = false) String partyB,
            @RequestParam(required = false) BigDecimal minAmount,
            @RequestParam(required = false) BigDecimal maxAmount,
            @RequestParam(required = false) LocalDate startDateFrom,
            @RequestParam(required = false) LocalDate startDateTo,
            @RequestParam(required = false) LocalDate endDateFrom,
            @RequestParam(required = false) LocalDate endDateTo) {

        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Page<Contract> result = contractService.advancedSearch(
                keyword, status, type, partyA, partyB,
                minAmount, maxAmount,
                startDateFrom, startDateTo,
                endDateFrom, endDateTo,
                PageRequest.of(page, size, sort));

        return ResponseEntity.ok(result);
    }

    /**
     * 获取所有合同列表（不分页）
     */
    @GetMapping("/all")
    @DataScope
    public ResponseEntity<List<Contract>> getAllContracts() {
        return ResponseEntity.ok(contractService.findAll());
    }

    /**
     * 根据状态获取合同列表
     */
    @GetMapping("/status/{status}")
    @DataScope
    public ResponseEntity<List<Contract>> getByStatus(@PathVariable String status) {
        return ResponseEntity.ok(contractService.findByStatus(status));
    }

    /**
     * 根据类型获取合同列表
     */
    @GetMapping("/type/{type}")
    @DataScope
    public ResponseEntity<List<Contract>> getByType(@PathVariable String type) {
        return ResponseEntity.ok(contractService.findByType(type));
    }

    /**
     * 根据创建人获取合同列表
     */
    @GetMapping("/creator/{userId}")
    @DataScope
    public ResponseEntity<List<Contract>> getByCreator(@PathVariable Long userId) {
        return ResponseEntity.ok(contractService.findByCreatedBy(userId));
    }

    /**
     * 根据日期范围查询合同
     */
    @GetMapping("/date-range")
    @DataScope
    public ResponseEntity<List<Contract>> getByDateRange(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate,
            @RequestParam(required = false) String status) {
        if (status != null && !status.isEmpty()) {
            return ResponseEntity.ok(contractService.findByStatusAndDateRange(status, startDate, endDate));
        }
        return ResponseEntity.ok(contractService.findByDateRange(startDate, endDate));
    }

    /**
     * 搜索合同
     */
    @GetMapping("/search")
    @DataScope
    public ResponseEntity<List<Contract>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(contractService.search(keyword));
    }

    /**
     * 获取合同详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Contract> getById(@PathVariable Long id) {
        return contractService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建合同
     */
    @PostMapping
    public ResponseEntity<Contract> create(
            @RequestBody Contract contract,
            @RequestHeader(value = "Authorization", required = false) String token) {
        Contract created = contractService.create(contract);
        logOperation(token, "contract", "create", "创建合同：" + created.getTitle(), null, true, null);
        return ResponseEntity.ok(created);
    }

    /**
     * 更新合同
     */
    @PutMapping("/{id}")
    public ResponseEntity<Contract> update(
            @PathVariable Long id,
            @RequestBody Contract contract,
            @RequestHeader(value = "Authorization", required = false) String token) {
        Contract updated = contractService.update(id, contract);
        logOperation(token, "contract", "edit", "编辑合同：" + updated.getTitle(), null, true, null);
        return ResponseEntity.ok(updated);
    }

    /**
     * 删除合同
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id,
            @RequestHeader(value = "Authorization", required = false) String token) {
        Contract contract = contractService.findById(id).orElse(null);
        String title = contract != null ? contract.getTitle() : "ID:" + id;
        contractService.delete(id);
        logOperation(token, "contract", "delete", "删除合同：" + title, null, true, null);
        return ResponseEntity.ok().build();
    }

    /**
     * 提交合同审批
     */
    @PostMapping("/{id}/submit")
    public ResponseEntity<Map<String, Object>> submitContract(
            @PathVariable Long id,
            @RequestHeader(value = "Authorization", required = false) String token,
            @RequestBody(required = false) Map<String, String> request) {
        try {
            String assignedLegalUser = request != null ? request.get("assignedLegalUser") : null;
            Map<String, Object> result = contractApprovalService.submitForApprovalWithAssignee(id, assignedLegalUser);
            logOperation(token, "approval", "approve", "提交合同审批，ID：" + id, null, true, null);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            logOperation(token, "approval", "approve", "提交合同审批失败，ID：" + id, null, false, e.getMessage());
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        }
    }

    /**
     * 批量删除合同
     */
    @DeleteMapping("/batch")
    public ResponseEntity<Map<String, Object>> batchDelete(@RequestBody List<Long> ids) {
        for (Long id : ids) {
            contractService.delete(id);
        }
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "批量删除成功",
                "deletedCount", ids.size()
        ));
    }

    /**
     * 导出合同（返回合同数据供前端下载）
     */
    @GetMapping("/export")
    @DataScope
    public ResponseEntity<List<Contract>> exportContracts(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) LocalDate startDate,
            @RequestParam(required = false) LocalDate endDate) {
        List<Contract> contracts;
        if (status != null && !status.isEmpty()) {
            contracts = contractService.findByStatus(status);
        } else if (type != null && !type.isEmpty()) {
            contracts = contractService.findByType(type);
        } else if (startDate != null && endDate != null) {
            contracts = contractService.findByDateRange(startDate, endDate);
        } else {
            contracts = contractService.findAll();
        }
        return ResponseEntity.ok(contracts);
    }

    /**
     * 生成合同编号
     * 格式: CTR-{日期}-{序号}
     * 序号每日从001开始递增
     */
    @GetMapping("/generate-no")
    public ResponseEntity<Map<String, String>> generateContractNo() {
        String contractNo = contractService.generateContractNo();
        return ResponseEntity.ok(Map.of("contractNo", contractNo));
    }
}
