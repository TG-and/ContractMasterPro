package com.platform.workflow.service;

import com.platform.workflow.entity.BusinessFlow;
import com.platform.workflow.repository.BusinessFlowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BusinessFlowService {

    private final BusinessFlowRepository repository;
    private final FlowableWorkflowService flowableWorkflowService;

    public List<BusinessFlow> getAllBusinessFlows() {
        return repository.findAll();
    }

    public List<BusinessFlow> getActiveBusinessFlows() {
        return repository.findAllByStatus(1);
    }

    public Optional<BusinessFlow> getBusinessFlowById(Long id) {
        return repository.findById(id);
    }

    public BusinessFlow getBusinessFlowByKey(String businessKey) {
        return repository.findByBusinessKey(businessKey).orElse(null);
    }

    @Transactional
    public BusinessFlow createBusinessFlow(BusinessFlow businessFlow) {
        if (repository.existsByBusinessKey(businessFlow.getBusinessKey())) {
            throw new RuntimeException("业务标识已存在: " + businessFlow.getBusinessKey());
        }
        resolveProcessDefinitionKey(businessFlow);
        return repository.save(businessFlow);
    }

    @Transactional
    public BusinessFlow updateBusinessFlow(Long id, BusinessFlow businessFlow) {
        BusinessFlow existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("业务配置不存在: " + id));

        // 检查businessKey是否被其他记录使用
        if (!existing.getBusinessKey().equals(businessFlow.getBusinessKey()) &&
                repository.existsByBusinessKeyAndIdNot(businessFlow.getBusinessKey(), id)) {
            throw new RuntimeException("业务标识已被使用: " + businessFlow.getBusinessKey());
        }

        existing.setBusinessName(businessFlow.getBusinessName());
        existing.setDescription(businessFlow.getDescription());
        existing.setProcessDefinitionId(businessFlow.getProcessDefinitionId());

        boolean hasIncomingKey = businessFlow.getProcessDefinitionKey() != null
                && !businessFlow.getProcessDefinitionKey().isBlank();
        boolean hasIncomingId = businessFlow.getProcessDefinitionId() != null
                && !businessFlow.getProcessDefinitionId().isBlank();

        if (hasIncomingKey) {
            existing.setProcessDefinitionKey(businessFlow.getProcessDefinitionKey());
            existing.setProcessDefinitionName(businessFlow.getProcessDefinitionName());
            existing.setProcessDefinitionVersion(businessFlow.getProcessDefinitionVersion());
        } else if (hasIncomingId) {
            // 前端按流程定义ID提交：允许切换流程，清空后按新 ID 重新解析
            existing.setProcessDefinitionKey(null);
            existing.setProcessDefinitionName(businessFlow.getProcessDefinitionName());
            existing.setProcessDefinitionVersion(null);
        }
        // 既没有 key 也没有 id 时，保留已有映射

        existing.setProcessVariables(businessFlow.getProcessVariables());
        resolveProcessDefinitionKey(existing);

        return repository.save(existing);
    }

    /**
     * 保证 BusinessFlow 拥有可用于启动流程的 processDefinitionKey。
     * <p>
     * 前端目前按 Flowable 流程定义 ID（如 processKey:1:xxx）提交，
     * 这里统一解析出 key，避免出现“只有 id 没有 key”导致业务无法启动流程。
     */
    private void resolveProcessDefinitionKey(BusinessFlow businessFlow) {
        if (businessFlow.getProcessDefinitionKey() != null
                && !businessFlow.getProcessDefinitionKey().isBlank()) {
            return;
        }
        String processDefinitionId = businessFlow.getProcessDefinitionId();
        if (processDefinitionId == null || processDefinitionId.isBlank()) {
            return;
        }

        Map<String, Object> definition = flowableWorkflowService.getProcessDefinition(processDefinitionId);
        if (definition != null) {
            Object key = definition.get("key");
            Object name = definition.get("name");
            Object version = definition.get("version");
            if (key != null) {
                businessFlow.setProcessDefinitionKey(String.valueOf(key));
            }
            if (businessFlow.getProcessDefinitionName() == null && name != null) {
                businessFlow.setProcessDefinitionName(String.valueOf(name));
            }
            if (businessFlow.getProcessDefinitionVersion() == null && version instanceof Integer intVersion) {
                businessFlow.setProcessDefinitionVersion(intVersion);
            }
            return;
        }

        // 兜底：Flowable 流程定义 ID 形如 key:version:deploymentId
        int separator = processDefinitionId.indexOf(':');
        businessFlow.setProcessDefinitionKey(
                separator > 0 ? processDefinitionId.substring(0, separator) : processDefinitionId);
    }

    @Transactional
    public void deleteBusinessFlow(Long id) {
        repository.deleteById(id);
    }

    @Transactional
    public BusinessFlow updateStatus(Long id, Integer status) {
        BusinessFlow existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("业务配置不存在: " + id));
        existing.setStatus(status);
        return repository.save(existing);
    }
}
