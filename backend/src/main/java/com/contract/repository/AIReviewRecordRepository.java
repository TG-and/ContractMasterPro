package com.contract.repository;

import com.contract.entity.AIReviewRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * AI审核记录数据访问层
 */
@Repository
public interface AIReviewRecordRepository extends JpaRepository<AIReviewRecord, Long> {

    /**
     * 获取合同的所有审核记录
     */
    List<AIReviewRecord> findByContractId(Long contractId);

    /**
     * 获取合同的所有审核记录（分页）
     */
    Page<AIReviewRecord> findByContractId(Long contractId, Pageable pageable);

    /**
     * 获取审核人的审核记录
     */
    List<AIReviewRecord> findByReviewerId(Long reviewerId);

    /**
     * 获取审核人的审核记录（分页）
     */
    Page<AIReviewRecord> findByReviewerId(Long reviewerId, Pageable pageable);

    /**
     * 获取所有记录（按时间倒序）
     */
    List<AIReviewRecord> findAllByOrderByCreatedAtDesc();

    /**
     * 获取所有记录（按时间倒序，分页）
     */
    Page<AIReviewRecord> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
