package com.contract.repository;

import com.contract.entity.ContractMilestone;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 里程碑数据访问层
 */
@Repository
public interface MilestoneRepository extends JpaRepository<ContractMilestone, Long> {

    /**
     * 根据合同ID查询所有里程碑
     */
    List<ContractMilestone> findByContractIdOrderByPlannedDateAsc(Long contractId);

    /**
     * 根据合同ID和状态查询里程碑
     */
    List<ContractMilestone> findByContractIdAndStatusOrderByPlannedDateAsc(Long contractId, String status);

    /**
     * 统计合同下各状态的里程碑数量
     */
    long countByContractIdAndStatus(Long contractId, String status);
}
