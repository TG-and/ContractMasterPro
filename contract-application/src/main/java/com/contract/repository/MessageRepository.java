package com.contract.repository;

import com.contract.entity.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 消息数据访问层
 */
@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    /**
     * 根据用户ID查询消息列表（分页）
     */
    Page<Message> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);

    /**
     * 根据用户ID查询未读消息列表
     */
    List<Message> findByUserIdAndIsReadFalseOrderByCreatedAtDesc(Long userId);

    /**
     * 根据用户ID和已读状态查询消息列表（分页）
     */
    Page<Message> findByUserIdAndIsReadOrderByCreatedAtDesc(Long userId, Boolean isRead, Pageable pageable);

    /**
     * 统计用户未读消息数量
     */
    long countByUserIdAndIsReadFalse(Long userId);

    /**
     * 统计用户消息数量
     */
    long countByUserId(Long userId);

    /**
     * 根据用户ID删除消息
     */
    @Modifying
    @Query("DELETE FROM Message m WHERE m.userId = :userId")
    void deleteByUserId(@Param("userId") Long userId);

    /**
     * 根据关联ID和类型查询消息
     */
    List<Message> findByRelatedIdAndRelatedType(Long relatedId, String relatedType);

    /**
     * 标记用户所有消息为已读
     */
    @Modifying
    @Query("UPDATE Message m SET m.isRead = true, m.readAt = CURRENT_TIMESTAMP WHERE m.userId = :userId AND m.isRead = false")
    int markAllAsReadByUserId(@Param("userId") Long userId);
}
