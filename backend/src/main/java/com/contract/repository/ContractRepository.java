package com.contract.repository;

import com.contract.entity.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * 合同数据访问层
 */
@Repository
public interface ContractRepository extends JpaRepository<Contract, Long> {

    /**
     * 根据关键词搜索合同
     */
    @Query("SELECT c FROM Contract c WHERE " +
           "c.title LIKE %:keyword% OR " +
           "c.contractNo LIKE %:keyword% OR " +
           "c.partyA LIKE %:keyword% OR " +
           "c.partyB LIKE %:keyword%")
    List<Contract> searchByKeyword(@Param("keyword") String keyword);

    /**
     * 分页查询所有合同
     */
    Page<Contract> findAll(Pageable pageable);

    /**
     * 统计各状态的合同数量
     */
    @Query("SELECT c.status, COUNT(c) FROM Contract c GROUP BY c.status")
    List<Object[]> countByStatus();

    /**
     * 统计各类型的合同数量
     */
    @Query("SELECT c.type, COUNT(c) FROM Contract c GROUP BY c.type")
    List<Object[]> countByType();

    /**
     * 查询即将到期的合同（指定天数内）
     */
    @Query("SELECT c FROM Contract c WHERE c.endDate IS NOT NULL " +
           "AND c.endDate >= :startDate AND c.endDate <= :endDate " +
           "ORDER BY c.endDate ASC")
    List<Contract> findExpiringContracts(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);

    /**
     * 统计已过期的合同数量
     */
    @Query("SELECT COUNT(c) FROM Contract c WHERE c.endDate IS NOT NULL AND c.endDate < :date")
    long countExpiredContracts(@Param("date") LocalDate date);

    /**
     * 统计总金额
     */
    @Query("SELECT COALESCE(SUM(c.amount), 0) FROM Contract c")
    java.math.BigDecimal sumTotalAmount();
}
