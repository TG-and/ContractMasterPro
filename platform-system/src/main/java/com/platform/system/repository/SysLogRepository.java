package com.platform.system.repository;

import com.platform.system.entity.SysLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 系统操作日志数据访问层
 */
@Repository
public interface SysLogRepository extends JpaRepository<SysLog, Long> {

    /**
     * 根据用户ID查询日志
     */
    Page<SysLog> findByUserId(Long userId, Pageable pageable);

    /**
     * 根据用户名查询日志
     */
    Page<SysLog> findByUsername(String username, Pageable pageable);

    /**
     * 根据模块查询日志
     */
    Page<SysLog> findByModule(String module, Pageable pageable);

    /**
     * 根据操作类型查询日志
     */
    Page<SysLog> findByAction(String action, Pageable pageable);

    /**
     * 根据状态查询日志
     */
    Page<SysLog> findByStatus(String status, Pageable pageable);

    /**
     * 根据时间范围查询日志
     */
    Page<SysLog> findByCreatedAtBetween(LocalDateTime startTime, LocalDateTime endTime, Pageable pageable);

    /**
     * 组合条件查询日志
     */
    @Query("SELECT l FROM SysLog l WHERE " +
           "(:username IS NULL OR l.username LIKE %:username%) AND " +
           "(:module IS NULL OR l.module = :module) AND " +
           "(:action IS NULL OR l.action = :action) AND " +
           "(:status IS NULL OR l.status = :status) AND " +
           "(:startTime IS NULL OR l.createdAt >= :startTime) AND " +
           "(:endTime IS NULL OR l.createdAt <= :endTime)")
    Page<SysLog> findByConditions(
            @Param("username") String username,
            @Param("module") String module,
            @Param("action") String action,
            @Param("status") String status,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime,
            Pageable pageable);

    /**
     * 统计总日志数量
     */
    long count();

    /**
     * 统计今日日志数量
     */
    long countByCreatedAtAfter(LocalDateTime startOfDay);

    /**
     * 统计错误日志数量
     */
    long countByStatus(String status);

    /**
     * 查询最近的日志
     */
    List<SysLog> findTop10ByOrderByCreatedAtDesc();

    /**
     * 根据模块和操作类型统计
     */
    long countByModuleAndAction(String module, String action);
}
