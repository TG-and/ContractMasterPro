package com.contract.controller;

import com.contract.entity.Workflow;
import com.contract.entity.WorkflowInstance;
import com.contract.service.WorkflowService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 流程管理控制器
 */
@RestController
@RequestMapping("/api/workflows")
@RequiredArgsConstructor
public class WorkflowController {

    private final WorkflowService workflowService;

    /**
     * 获取流程列表
     */
    @GetMapping
    public ResponseEntity<List<Workflow>> list() {
        return ResponseEntity.ok(workflowService.getAllWorkflows());
    }

    /**
     * 获取流程详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Workflow> getById(@PathVariable Long id) {
        return workflowService.getWorkflowById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建流程
     */
    @PostMapping
    public ResponseEntity<Workflow> create(@RequestBody Workflow workflow) {
        return ResponseEntity.ok(workflowService.createWorkflow(workflow));
    }

    /**
     * 更新流程
     */
    @PutMapping("/{id}")
    public ResponseEntity<Workflow> update(@PathVariable Long id, @RequestBody Workflow workflow) {
        return ResponseEntity.ok(workflowService.updateWorkflow(id, workflow));
    }

    /**
     * 删除流程
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        workflowService.deleteWorkflow(id);
        return ResponseEntity.ok().build();
    }

    /**
     * 启动流程
     */
    @PostMapping("/{id}/start")
    public ResponseEntity<WorkflowInstance> start(
            @PathVariable Long id,
            @RequestBody Map<String, Long> request) {
        Long contractId = request.get("contractId");
        Long userId = request.get("userId");
        return ResponseEntity.ok(workflowService.startWorkflow(id, contractId, userId));
    }

    /**
     * 获取所有流程实例
     */
    @GetMapping("/instances")
    public ResponseEntity<List<WorkflowInstance>> getAllInstances() {
        return ResponseEntity.ok(workflowService.getAllInstances());
    }

    /**
     * 获取流程实例详情
     */
    @GetMapping("/instances/{id}")
    public ResponseEntity<WorkflowInstance> getInstanceById(@PathVariable Long id) {
        return workflowService.getInstanceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 根据合同ID获取流程实例
     */
    @GetMapping("/instances/contract/{contractId}")
    public ResponseEntity<WorkflowInstance> getInstanceByContractId(@PathVariable Long contractId) {
        return workflowService.getInstanceByContractId(contractId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 完成流程实例
     */
    @PostMapping("/instances/{id}/complete")
    public ResponseEntity<WorkflowInstance> completeInstance(@PathVariable Long id) {
        return ResponseEntity.ok(workflowService.completeInstance(id));
    }

    /**
     * 拒绝流程实例
     */
    @PostMapping("/instances/{id}/reject")
    public ResponseEntity<WorkflowInstance> rejectInstance(@PathVariable Long id) {
        return ResponseEntity.ok(workflowService.rejectInstance(id));
    }
}
