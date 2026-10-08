package com.contract.repository;

import com.contract.entity.ApprovalTask;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 审批任务仓储
 */
@Repository
public interface ApprovalTaskRepository extends JpaRepository<ApprovalTask, Long> {

    /**
     * 查询待办任务
     */
    Page<ApprovalTask> findByAssigneeAndStatus(String assignee, String status, Pageable pageable);

    /**
     * 查询待办任务（无分页）
     */
    List<ApprovalTask> findByAssigneeAndStatus(String assignee, String status);

    /**
     * 查询已办任务
     */
    Page<ApprovalTask> findByAssigneeAndStatusNot(String assignee, String status, Pageable pageable);

    /**
     * 查询所有待办任务
     */
    List<ApprovalTask> findByStatus(String status);

    /**
     * 统计待办数量
     */
    long countByAssigneeAndStatus(String assignee, String status);

    /**
     * 根据processInstanceId和status查询任务（用于会签/或签）
     */
    List<ApprovalTask> findByProcessInstanceIdAndStatus(String processInstanceId, String status);

    /**
     * 根据processInstanceId查询所有相关任务
     */
    List<ApprovalTask> findByProcessInstanceId(String processInstanceId);

    /**
     * 查询待办任务（包含任务类型）
     */
    Page<ApprovalTask> findByAssigneeAndStatusIn(String assignee, List<String> statuses, Pageable pageable);
}
