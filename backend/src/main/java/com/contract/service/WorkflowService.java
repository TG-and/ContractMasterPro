package com.contract.service;

import com.contract.entity.Contract;
import com.contract.entity.Workflow;
import com.contract.entity.WorkflowInstance;
import com.contract.repository.ContractRepository;
import com.contract.repository.WorkflowInstanceRepository;
import com.contract.repository.WorkflowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * 流程管理服务
 */
@Service
@RequiredArgsConstructor
public class WorkflowService {

    private final WorkflowRepository workflowRepository;
    private final WorkflowInstanceRepository workflowInstanceRepository;
    private final ContractRepository contractRepository;

    /**
     * 获取所有流程
     */
    public List<Workflow> getAllWorkflows() {
        return workflowRepository.findAll();
    }

    /**
     * 根据ID获取流程详情
     */
    public Optional<Workflow> getWorkflowById(Long id) {
        return workflowRepository.findById(id);
    }

    /**
     * 创建流程
     */
    @Transactional
    public Workflow createWorkflow(Workflow workflow) {
        return workflowRepository.save(workflow);
    }

    /**
     * 更新流程
     */
    @Transactional
    public Workflow updateWorkflow(Long id, Workflow workflow) {
        Workflow existing = workflowRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("流程不存在"));

        existing.setName(workflow.getName());
        existing.setDescription(workflow.getDescription());
        existing.setNodes(workflow.getNodes());
        existing.setEdges(workflow.getEdges());
        existing.setStatus(workflow.getStatus());

        return workflowRepository.save(existing);
    }

    /**
     * 删除流程
     */
    @Transactional
    public void deleteWorkflow(Long id) {
        workflowRepository.deleteById(id);
    }

    /**
     * 启动流程实例
     */
    @Transactional
    public WorkflowInstance startWorkflow(Long workflowId, Long contractId, Long userId) {
        // 验证流程是否存在
        Workflow workflow = workflowRepository.findById(workflowId)
                .orElseThrow(() -> new RuntimeException("流程不存在"));

        // 验证流程是否启用
        if (workflow.getStatus() != 1) {
            throw new RuntimeException("流程未启用");
        }

        // 验证合同是否存在
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new RuntimeException("合同不存在"));

        // 检查合同是否已有运行中的流程实例
        Optional<WorkflowInstance> existingInstance = workflowInstanceRepository
                .findByContractIdAndStatus(contractId, "running");
        if (existingInstance.isPresent()) {
            throw new RuntimeException("该合同已有运行中的流程实例");
        }

        // 创建流程实例
        WorkflowInstance instance = new WorkflowInstance();
        instance.setWorkflowId(workflowId);
        instance.setContractId(contractId);
        instance.setStatus("running");
        instance.setStartUserId(userId);
        instance.setStartTime(LocalDateTime.now());

        // 从流程定义中获取起始节点
        String nodes = workflow.getNodes();
        if (nodes != null && nodes.contains("\"start\"")) {
            instance.setCurrentNodeId("start");
        }

        // 更新合同状态
        contract.setStatus("pending");
        contractRepository.save(contract);

        return workflowInstanceRepository.save(instance);
    }

    /**
     * 获取流程实例列表
     */
    public List<WorkflowInstance> getAllInstances() {
        return workflowInstanceRepository.findAll();
    }

    /**
     * 根据ID获取流程实例
     */
    public Optional<WorkflowInstance> getInstanceById(Long id) {
        return workflowInstanceRepository.findById(id);
    }

    /**
     * 根据合同ID获取流程实例
     */
    public Optional<WorkflowInstance> getInstanceByContractId(Long contractId) {
        return workflowInstanceRepository.findByContractId(contractId);
    }

    /**
     * 完成流程实例
     */
    @Transactional
    public WorkflowInstance completeInstance(Long instanceId) {
        WorkflowInstance instance = workflowInstanceRepository.findById(instanceId)
                .orElseThrow(() -> new RuntimeException("流程实例不存在"));

        instance.setStatus("completed");
        instance.setEndTime(LocalDateTime.now());

        // 更新合同状态
        Contract contract = contractRepository.findById(instance.getContractId())
                .orElseThrow(() -> new RuntimeException("合同不存在"));
        contract.setStatus("approved");
        contractRepository.save(contract);

        return workflowInstanceRepository.save(instance);
    }

    /**
     * 拒绝流程实例
     */
    @Transactional
    public WorkflowInstance rejectInstance(Long instanceId) {
        WorkflowInstance instance = workflowInstanceRepository.findById(instanceId)
                .orElseThrow(() -> new RuntimeException("流程实例不存在"));

        instance.setStatus("rejected");
        instance.setEndTime(LocalDateTime.now());

        // 更新合同状态
        Contract contract = contractRepository.findById(instance.getContractId())
                .orElseThrow(() -> new RuntimeException("合同不存在"));
        contract.setStatus("rejected");
        contractRepository.save(contract);

        return workflowInstanceRepository.save(instance);
    }
}
