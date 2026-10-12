package com.platform.workflow.repository;

import com.platform.workflow.entity.ApprovalMatrixRule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 审批矩阵规则仓储。
 */
@Repository
public interface ApprovalMatrixRuleRepository extends JpaRepository<ApprovalMatrixRule, Long> {

    /** 按状态查询，优先级升序（数值小者优先），同优先级按ID升序，保证解析结果稳定 */
    List<ApprovalMatrixRule> findByStatusOrderByPriorityAscIdAsc(Integer status);

    /** 全部规则，优先级升序 */
    List<ApprovalMatrixRule> findAllByOrderByPriorityAscIdAsc();
}
