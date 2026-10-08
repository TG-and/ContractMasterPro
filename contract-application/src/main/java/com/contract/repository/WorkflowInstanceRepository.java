package com.contract.repository;

import com.contract.entity.WorkflowInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 流程实例数据访问层
 */
@Repository
public interface WorkflowInstanceRepository extends JpaRepository<WorkflowInstance, Long> {

    /**
     * 根据合同ID查询流程实例
     */
    Optional<WorkflowInstance> findByContractId(Long contractId);

    /**
     * 根据合同ID查询<b>最新</b>一条流程实例。
     * <p>同一合同可能因「取消后重新提交」存在多条历史记录，
     * 用该方法避免非唯一结果导致 500。</p>
     */
    Optional<WorkflowInstance> findTopByContractIdOrderByIdDesc(Long contractId);

    /**
     * 根据合同ID查询运行中的流程实例
     */
    Optional<WorkflowInstance> findByContractIdAndStatus(Long contractId, String status);

    /**
     * 根据流程定义ID查询流程实例列表
     */
    List<WorkflowInstance> findByWorkflowId(Long workflowId);

    /**
     * 根据状态查询流程实例列表
     */
    List<WorkflowInstance> findByStatus(String status);
}
