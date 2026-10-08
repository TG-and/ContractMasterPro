package com.contract.repository;

import com.contract.entity.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 合同数据访问层
 */
@Repository
public interface ContractRepository extends JpaRepository<Contract, Long>, JpaSpecificationExecutor<Contract> {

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
     * 高级搜索（分页）
     */
    @Query("SELECT c FROM Contract c WHERE " +
           "(:keyword IS NULL OR :keyword = '' OR c.title LIKE %:keyword% OR c.contractNo LIKE %:keyword% OR c.partyA LIKE %:keyword% OR c.partyB LIKE %:keyword%) " +
           "AND (:status IS NULL OR :status = '' OR c.status = :status) " +
           "AND (:type IS NULL OR :type = '' OR c.type = :type) " +
           "AND (:partyA IS NULL OR :partyA = '' OR c.partyA LIKE %:partyA%) " +
           "AND (:partyB IS NULL OR :partyB = '' OR c.partyB LIKE %:partyB%) " +
           "AND (:minAmount IS NULL OR c.amount >= :minAmount) " +
           "AND (:maxAmount IS NULL OR c.amount <= :maxAmount) " +
           "AND (:startDateFrom IS NULL OR c.startDate >= :startDateFrom) " +
           "AND (:startDateTo IS NULL OR c.startDate <= :startDateTo) " +
           "AND (:endDateFrom IS NULL OR c.endDate >= :endDateFrom) " +
           "AND (:endDateTo IS NULL OR c.endDate <= :endDateTo)")
    Page<Contract> advancedSearch(
            @Param("keyword") String keyword,
            @Param("status") String status,
            @Param("type") String type,
            @Param("partyA") String partyA,
            @Param("partyB") String partyB,
            @Param("minAmount") BigDecimal minAmount,
            @Param("maxAmount") BigDecimal maxAmount,
            @Param("startDateFrom") LocalDate startDateFrom,
            @Param("startDateTo") LocalDate startDateTo,
            @Param("endDateFrom") LocalDate endDateFrom,
            @Param("endDateTo") LocalDate endDateTo,
            Pageable pageable);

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

    /**
     * 根据状态查询合同
     */
    List<Contract> findByStatus(String status);

    /**
     * 根据类型查询合同
     */
    List<Contract> findByType(String type);

    /**
     * 根据创建人查询合同
     */
    List<Contract> findByCreatedBy(Long createdBy);

    /**
     * 根据状态分页查询
     */
    Page<Contract> findByStatus(String status, Pageable pageable);

    /**
     * 根据类型分页查询
     */
    Page<Contract> findByType(String type, Pageable pageable);

    /**
     * 统计指定状态的合同数量
     */
    long countByStatus(String status);

    /**
     * 统计指定类型的合同数量
     */
    long countByType(String type);

    /**
     * 统计指定创建人的合同数量
     */
    long countByCreatedBy(Long createdBy);

    /**
     * 根据日期范围查询合同
     */
    @Query("SELECT c FROM Contract c WHERE c.startDate >= :startDate AND c.startDate <= :endDate")
    List<Contract> findByDateRange(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    /**
     * 根据状态和日期范围查询合同
     */
    @Query("SELECT c FROM Contract c WHERE c.status = :status AND c.startDate >= :startDate AND c.startDate <= :endDate")
    List<Contract> findByStatusAndDateRange(
            @Param("status") String status,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);

    /**
     * 统计各状态各类型的合同数量
     */
    @Query("SELECT c.status, c.type, COUNT(c) FROM Contract c GROUP BY c.status, c.type")
    List<Object[]> countByStatusAndType();

    /**
     * 统计指定日期创建的合同数量
     */
    @Query("SELECT COUNT(c) FROM Contract c WHERE c.createdAt >= :startOfDay AND c.createdAt < :endOfDay")
    long countByCreatedAtBetween(@Param("startOfDay") LocalDateTime startOfDay, @Param("endOfDay") LocalDateTime endOfDay);
}
