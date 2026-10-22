package com.contract.repository;

import com.contract.entity.ContractRenewal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 合同续约仓储（合同业务模块）。
 */
@Repository
public interface ContractRenewalRepository
        extends JpaRepository<ContractRenewal, Long>, JpaSpecificationExecutor<ContractRenewal> {

    /** 按ID查询未删除续约记录 */
    Optional<ContractRenewal> findByIdAndDeletedFalse(Long id);

    /** 是否存在未删除续约记录 */
    boolean existsByIdAndDeletedFalse(Long id);
}
