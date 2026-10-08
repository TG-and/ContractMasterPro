package com.contract.service;

import com.contract.entity.BusinessFlow;
import com.contract.repository.BusinessFlowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BusinessFlowService {

    private final BusinessFlowRepository repository;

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
        existing.setProcessDefinitionName(businessFlow.getProcessDefinitionName());
        existing.setProcessDefinitionVersion(businessFlow.getProcessDefinitionVersion());
        existing.setProcessVariables(businessFlow.getProcessVariables());

        return repository.save(existing);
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
