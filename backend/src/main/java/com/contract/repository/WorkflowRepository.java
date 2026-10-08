package com.contract.repository;

import com.contract.entity.Workflow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 流程定义数据访问层
 */
@Repository
public interface WorkflowRepository extends JpaRepository<Workflow, Long> {

    /**
     * 根据状态查询流程列表
     */
    List<Workflow> findByStatus(Integer status);
}
