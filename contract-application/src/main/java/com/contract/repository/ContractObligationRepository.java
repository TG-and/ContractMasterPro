package com.contract.repository;

import com.contract.entity.ContractObligation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * 合同义务仓储（合同业务模块）。
 */
@Repository
public interface ContractObligationRepository
        extends JpaRepository<ContractObligation, Long>, JpaSpecificationExecutor<ContractObligation> {

    /** 按ID查询未删除义务 */
    Optional<ContractObligation> findByIdAndDeletedFalse(Long id);

    /** 是否存在未删除义务 */
    boolean existsByIdAndDeletedFalse(Long id);
}
