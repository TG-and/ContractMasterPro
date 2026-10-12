package com.platform.workflow.repository;

import com.platform.workflow.entity.ApprovalMatrixNode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 审批矩阵节点仓储。
 */
@Repository
public interface ApprovalMatrixNodeRepository extends JpaRepository<ApprovalMatrixNode, Long> {

    /** 按规则查询节点，按序号升序 */
    List<ApprovalMatrixNode> findByRuleIdOrderBySeqAscIdAsc(Long ruleId);

    /** 删除某规则的所有节点 */
    void deleteByRuleId(Long ruleId);

    /** 规则是否已有节点 */
    boolean existsByRuleId(Long ruleId);
}
