package com.contract.controller;

import com.contract.entity.Contract;
import com.contract.service.ContractService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 合同管理控制器
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final ContractService contractService;

    /**
     * 获取合同列表（分页）
     */
    @GetMapping
    public ResponseEntity<Page<Contract>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(contractService.findAll(PageRequest.of(page, size)));
    }

    /**
     * 搜索合同
     */
    @GetMapping("/search")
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
    public ResponseEntity<Contract> create(@RequestBody Contract contract) {
        return ResponseEntity.ok(contractService.create(contract));
    }

    /**
     * 更新合同
     */
    @PutMapping("/{id}")
    public ResponseEntity<Contract> update(@PathVariable Long id, @RequestBody Contract contract) {
        return ResponseEntity.ok(contractService.update(id, contract));
    }

    /**
     * 删除合同
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contractService.delete(id);
        return ResponseEntity.ok().build();
    }

    /**
     * 提交合同审批
     */
    @PostMapping("/{id}/submit")
    public ResponseEntity<Contract> submit(@PathVariable Long id) {
        return ResponseEntity.ok(contractService.submit(id));
    }
}
