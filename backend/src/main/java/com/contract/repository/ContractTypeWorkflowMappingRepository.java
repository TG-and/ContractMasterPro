package com.contract.repository;

import com.contract.entity.ContractTypeWorkflowMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ContractTypeWorkflowMappingRepository extends JpaRepository<ContractTypeWorkflowMapping, Long> {

    /**
     * 根据合同类型查询映射配置
     */
    Optional<ContractTypeWorkflowMapping> findByContractTypeAndStatus(String contractType, Integer status);

    /**
     * 获取所有启用的映射配置
     */
    List<ContractTypeWorkflowMapping> findAllByStatus(Integer status);

    /**
     * 根据合同类型查询（不考虑状态）
     */
    Optional<ContractTypeWorkflowMapping> findByContractType(String contractType);

    /**
     * 检查合同类型是否已存在映射
     */
    boolean existsByContractType(String contractType);
}
