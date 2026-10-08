package com.contract.controller;

import com.contract.entity.ContractTypeWorkflowMapping;
import com.contract.entity.Workflow;
import com.contract.entity.WorkflowInstance;
import com.contract.repository.ContractTypeWorkflowMappingRepository;
import com.contract.service.WorkflowService;
import com.contract.service.FlowableWorkflowService;
import lombok.RequiredArgsConstructor;
import org.flowable.engine.repository.Deployment;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * 流程管理控制器
 */
@RestController
@RequestMapping("/api/workflows")
@RequiredArgsConstructor
public class WorkflowController {

    private final WorkflowService workflowService;
    private final FlowableWorkflowService flowableWorkflowService;
    private final ContractTypeWorkflowMappingRepository typeWorkflowMappingRepository;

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

    /**
     * 部署BPMN流程定义
     */
    @PostMapping("/process-definitions/convert-and-deploy")
    public ResponseEntity<Map<String, Object>> convertAndDeploy(@RequestBody Map<String, String> request) {
        String processKey = request.get("processKey");
        String processName = request.get("processName");
        String xml = request.get("xml");

        try {
            Deployment deployment = flowableWorkflowService.deployProcess(processName, processKey, xml);

            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("deploymentId", deployment.getId());
            result.put("deploymentName", deployment.getName());
            result.put("deploymentKey", deployment.getKey());
            result.put("deploymentTime", deployment.getDeploymentTime());

            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", e.getMessage());
            return ResponseEntity.status(500).body(result);
        }
    }

    // ==================== 合同类型-审批流程映射API ====================

    /**
     * 获取所有合同类型-审批流程映射配置
     */
    @GetMapping("/type-mapping")
    public ResponseEntity<List<ContractTypeWorkflowMapping>> getAllTypeMappings() {
        return ResponseEntity.ok(typeWorkflowMappingRepository.findAll());
    }

    /**
     * 获取启用的合同类型-审批流程映射配置
     */
    @GetMapping("/type-mapping/active")
    public ResponseEntity<List<ContractTypeWorkflowMapping>> getActiveTypeMappings() {
        return ResponseEntity.ok(typeWorkflowMappingRepository.findAllByStatus(1));
    }

    /**
     * 根据合同类型获取映射配置
     */
    @GetMapping("/type-mapping/contract-type/{contractType}")
    public ResponseEntity<ContractTypeWorkflowMapping> getTypeMappingByContractType(@PathVariable String contractType) {
        return typeWorkflowMappingRepository.findByContractType(contractType)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 获取合同类型-审批流程映射详情
     */
    @GetMapping("/type-mapping/{id}")
    public ResponseEntity<ContractTypeWorkflowMapping> getTypeMappingById(@PathVariable("id") Long id) {
        return typeWorkflowMappingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建或更新合同类型-审批流程映射
     */
    @PostMapping("/type-mapping")
    public ResponseEntity<ContractTypeWorkflowMapping> createOrUpdateTypeMapping(
            @RequestBody ContractTypeWorkflowMapping mapping) {
        // 如果有ID，则是更新
        if (mapping.getId() != null) {
            ContractTypeWorkflowMapping existing = typeWorkflowMappingRepository.findById(mapping.getId())
                    .orElseThrow(() -> new RuntimeException("映射配置不存在"));

            existing.setContractType(mapping.getContractType());
            existing.setContractTypeName(mapping.getContractTypeName());
            existing.setProcessDefinitionKey(mapping.getProcessDefinitionKey());
            existing.setProcessDefinitionName(mapping.getProcessDefinitionName());
            existing.setDescription(mapping.getDescription());
            existing.setStatus(mapping.getStatus());

            return ResponseEntity.ok(typeWorkflowMappingRepository.save(existing));
        }

        // 检查合同类型是否已存在映射
        if (typeWorkflowMappingRepository.existsByContractType(mapping.getContractType())) {
            throw new RuntimeException("合同类型[" + mapping.getContractType() + "]已存在映射配置");
        }

        return ResponseEntity.ok(typeWorkflowMappingRepository.save(mapping));
    }

    /**
     * 更新合同类型-审批流程映射
     */
    @PutMapping("/type-mapping/{id}")
    public ResponseEntity<ContractTypeWorkflowMapping> updateTypeMapping(
            @PathVariable("id") Long id,
            @RequestBody ContractTypeWorkflowMapping mapping) {
        ContractTypeWorkflowMapping existing = typeWorkflowMappingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("映射配置不存在"));

        existing.setContractTypeName(mapping.getContractTypeName());
        existing.setProcessDefinitionKey(mapping.getProcessDefinitionKey());
        existing.setProcessDefinitionName(mapping.getProcessDefinitionName());
        existing.setDescription(mapping.getDescription());
        existing.setStatus(mapping.getStatus());

        return ResponseEntity.ok(typeWorkflowMappingRepository.save(existing));
    }

    /**
     * 删除合同类型-审批流程映射
     */
    @DeleteMapping("/type-mapping/{id}")
    public ResponseEntity<Void> deleteTypeMapping(@PathVariable("id") Long id) {
        typeWorkflowMappingRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
