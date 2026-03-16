package com.contract.service;

import com.contract.entity.Message;
import com.contract.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * 消息服务
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;

    // 消息类型常量
    public static final String TYPE_APPROVAL_PENDING = "approval_pending";    // 待审批
    public static final String TYPE_APPROVAL_PASSED = "approval_passed";      // 审批通过
    public static final String TYPE_APPROVAL_REJECTED = "approval_rejected";  // 审批拒绝
    public static final String TYPE_CONTRACT_STATUS = "contract_status";        // 合同状态变更
    public static final String TYPE_SYSTEM = "system";                        // 系统通知

    /**
     * 获取用户消息列表（分页）
     */
    public Page<Message> getUserMessages(Long userId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return messageRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);
    }

    /**
     * 获取用户消息列表（分页，可按已读状态筛选）
     */
    public Page<Message> getUserMessages(Long userId, int page, int size, Boolean isRead) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        if (isRead != null) {
            return messageRepository.findByUserIdAndIsReadOrderByCreatedAtDesc(userId, isRead, pageable);
        }
        return messageRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);
    }

    /**
     * 获取用户未读消息列表
     */
    public List<Message> getUnreadMessages(Long userId) {
        return messageRepository.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId);
    }

    /**
     * 获取未读消息数量
     */
    public long getUnreadCount(Long userId) {
        return messageRepository.countByUserIdAndIsReadFalse(userId);
    }

    /**
     * 获取消息详情
     */
    public Optional<Message> getMessageById(Long id) {
        return messageRepository.findById(id);
    }

    /**
     * 标记消息为已读
     */
    @Transactional
    public Message markAsRead(Long id) {
        Message message = messageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("消息不存在"));

        if (!message.getIsRead()) {
            message.setIsRead(true);
            message.setReadAt(LocalDateTime.now());
            message = messageRepository.save(message);
            log.info("消息标记为已读: id={}", id);
        }

        return message;
    }

    /**
     * 标记所有消息为已读
     */
    @Transactional
    public Map<String, Object> markAllAsRead(Long userId) {
        int count = messageRepository.markAllAsReadByUserId(userId);
        log.info("用户{}标记{}条消息为已读", userId, count);

        Map<String, Object> result = new HashMap<>();
        result.put("userId", userId);
        result.put("markedCount", count);
        result.put("message", "标记成功");
        return result;
    }

    /**
     * 删除消息
     */
    @Transactional
    public void deleteMessage(Long id) {
        if (!messageRepository.existsById(id)) {
            throw new RuntimeException("消息不存在");
        }
        messageRepository.deleteById(id);
        log.info("消息删除成功: id={}", id);
    }

    /**
     * 发送消息
     */
    @Transactional
    public Message sendMessage(Message message) {
        if (message.getUserId() == null) {
            throw new IllegalArgumentException("接收用户ID不能为空");
        }
        if (message.getTitle() == null || message.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("消息标题不能为空");
        }
        if (message.getType() == null || message.getType().trim().isEmpty()) {
            throw new IllegalArgumentException("消息类型不能为空");
        }

        message.setIsRead(false);
        message = messageRepository.save(message);
        log.info("消息发送成功: id={}, userId={}, type={}", message.getId(), message.getUserId(), message.getType());

        return message;
    }

    /**
     * 发送审批待办通知
     */
    public Message sendApprovalPending(Long userId, Long contractId, String contractTitle, String taskName) {
        Message message = new Message();
        message.setUserId(userId);
        message.setTitle("待审批任务");
        message.setContent("您有一个待审批任务：「" + contractTitle + "」，请及时处理。");
        message.setType(TYPE_APPROVAL_PENDING);
        message.setRelatedId(contractId);
        message.setRelatedType("contract");
        return sendMessage(message);
    }

    /**
     * 发送审批通过通知
     */
    public Message sendApprovalPassed(Long userId, Long contractId, String contractTitle) {
        Message message = new Message();
        message.setUserId(userId);
        message.setTitle("审批通过");
        message.setContent("您的合同「" + contractTitle + "」已通过审批。");
        message.setType(TYPE_APPROVAL_PASSED);
        message.setRelatedId(contractId);
        message.setRelatedType("contract");
        return sendMessage(message);
    }

    /**
     * 发送审批拒绝通知
     */
    public Message sendApprovalRejected(Long userId, Long contractId, String contractTitle, String reason) {
        Message message = new Message();
        message.setUserId(userId);
        message.setTitle("审批拒绝");
        String content = "您的合同「" + contractTitle + "」未通过审批";
        if (reason != null && !reason.isEmpty()) {
            content += "，原因：" + reason;
        }
        message.setContent(content + "。");
        message.setType(TYPE_APPROVAL_REJECTED);
        message.setRelatedId(contractId);
        message.setRelatedType("contract");
        return sendMessage(message);
    }

    /**
     * 发送合同状态变更通知
     */
    public Message sendContractStatusChange(Long userId, Long contractId, String contractTitle, String oldStatus, String newStatus) {
        Message message = new Message();
        message.setUserId(userId);
        message.setTitle("合同状态变更");
        message.setContent("合同「" + contractTitle + "」状态已从「" + oldStatus + "」变更为「" + newStatus + "」。");
        message.setType(TYPE_CONTRACT_STATUS);
        message.setRelatedId(contractId);
        message.setRelatedType("contract");
        return sendMessage(message);
    }

    /**
     * 发送系统通知
     */
    public Message sendSystemNotification(Long userId, String title, String content) {
        Message message = new Message();
        message.setUserId(userId);
        message.setTitle(title);
        message.setContent(content);
        message.setType(TYPE_SYSTEM);
        return sendMessage(message);
    }

    /**
     * 广播消息给多个用户
     */
    @Transactional
    public void broadcastMessage(List<Long> userIds, String title, String content, String type) {
        for (Long userId : userIds) {
            Message message = new Message();
            message.setUserId(userId);
            message.setTitle(title);
            message.setContent(content);
            message.setType(type);
            messageRepository.save(message);
        }
        log.info("广播消息给{}个用户: title={}", userIds.size(), title);
    }

    /**
     * 获取消息统计
     */
    public Map<String, Object> getMessageStats(Long userId) {
        long total = messageRepository.countByUserId(userId);
        long unread = messageRepository.countByUserIdAndIsReadFalse(userId);
        long read = total - unread;

        Map<String, Object> stats = new HashMap<>();
        stats.put("total", total);
        stats.put("unread", unread);
        stats.put("read", read);
        return stats;
    }
}
