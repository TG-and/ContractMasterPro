package com.contract.repository;

import com.contract.entity.ContractRenewalHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 合同续约历史仓储（合同业务模块）。
 */
@Repository
public interface ContractRenewalHistoryRepository extends JpaRepository<ContractRenewalHistory, Long> {

    /** 某条续约记录的历史（新→旧） */
    List<ContractRenewalHistory> findByRenewalIdOrderByCreateTimeDesc(Long renewalId);

    /** 某合同下全部续约历史（新→旧） */
    List<ContractRenewalHistory> findByContractIdOrderByCreateTimeDesc(Long contractId);
}
