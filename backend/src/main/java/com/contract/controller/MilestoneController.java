package com.contract.controller;

import com.contract.entity.ContractMilestone;
import com.contract.service.MilestoneService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 里程碑管理控制器
 */
@RestController
@RequestMapping("/api/contracts/{contractId}/milestones")
@RequiredArgsConstructor
public class MilestoneController {

    private final MilestoneService milestoneService;

    /**
     * 获取合同下的所有里程碑
     */
    @GetMapping
    public ResponseEntity<List<ContractMilestone>> list(@PathVariable Long contractId) {
        return ResponseEntity.ok(milestoneService.findByContractId(contractId));
    }

    /**
     * 获取里程碑详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<ContractMilestone> getById(
            @PathVariable Long contractId,
            @PathVariable Long id) {
        return milestoneService.findById(id)
                .filter(m -> m.getContractId().equals(contractId))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建里程碑
     */
    @PostMapping
    public ResponseEntity<ContractMilestone> create(
            @PathVariable Long contractId,
            @RequestBody ContractMilestone milestone) {
        milestone.setContractId(contractId);
        return ResponseEntity.ok(milestoneService.create(milestone));
    }

    /**
     * 更新里程碑
     */
    @PutMapping("/{id}")
    public ResponseEntity<ContractMilestone> update(
            @PathVariable Long contractId,
            @PathVariable Long id,
            @RequestBody ContractMilestone milestone) {
        ContractMilestone existing = milestoneService.findById(id)
                .orElseThrow(() -> new RuntimeException("里程碑不存在"));

        if (!existing.getContractId().equals(contractId)) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(milestoneService.update(id, milestone));
    }

    /**
     * 删除里程碑
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long contractId,
            @PathVariable Long id) {
        milestoneService.findById(id)
                .ifPresent(m -> {
                    if (m.getContractId().equals(contractId)) {
                        milestoneService.delete(id);
                    }
                });
        return ResponseEntity.ok().build();
    }
}
