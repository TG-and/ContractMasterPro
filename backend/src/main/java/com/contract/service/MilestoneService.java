package com.contract.service;

import com.contract.entity.ContractMilestone;
import com.contract.repository.MilestoneRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 里程碑管理服务
 */
@Service
@RequiredArgsConstructor
public class MilestoneService {

    private final MilestoneRepository milestoneRepository;

    /**
     * 根据合同ID查询所有里程碑
     */
    public List<ContractMilestone> findByContractId(Long contractId) {
        return milestoneRepository.findByContractIdOrderByPlannedDateAsc(contractId);
    }

    /**
     * 根据ID查询里程碑
     */
    public Optional<ContractMilestone> findById(Long id) {
        return milestoneRepository.findById(id);
    }

    /**
     * 创建里程碑
     */
    @Transactional
    public ContractMilestone create(ContractMilestone milestone) {
        return milestoneRepository.save(milestone);
    }

    /**
     * 更新里程碑
     */
    @Transactional
    public ContractMilestone update(Long id, ContractMilestone milestone) {
        ContractMilestone existing = milestoneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("里程碑不存在"));

        existing.setName(milestone.getName());
        existing.setPlannedDate(milestone.getPlannedDate());
        existing.setActualDate(milestone.getActualDate());
        existing.setStatus(milestone.getStatus());
        existing.setRemark(milestone.getRemark());

        return milestoneRepository.save(existing);
    }

    /**
     * 删除里程碑
     */
    @Transactional
    public void delete(Long id) {
        milestoneRepository.deleteById(id);
    }

    /**
     * 统计合同下各状态的里程碑数量
     */
    public long countByStatus(Long contractId, String status) {
        return milestoneRepository.countByContractIdAndStatus(contractId, status);
    }
}
