package com.contract.controller;

import com.contract.entity.Message;
import com.contract.service.MessageService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 消息控制器
 */
@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    /**
     * 获取用户消息列表（分页）
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getMessages(
            @RequestParam(required = false) Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) Boolean isRead) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "用户ID不能为空"));
        }
        Page<Message> messages = messageService.getUserMessages(userId, page, size, isRead);

        Map<String, Object> result = new HashMap<>();
        result.put("content", messages.getContent());
        result.put("totalPages", messages.getTotalPages());
        result.put("totalElements", messages.getTotalElements());
        result.put("pageNumber", messages.getNumber());
        result.put("pageSize", messages.getSize());

        return ResponseEntity.ok(result);
    }

    /**
     * 获取用户未读消息
     */
    @GetMapping("/unread")
    public ResponseEntity<Map<String, Object>> getUnreadMessages(@RequestParam Long userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "用户ID不能为空"));
        }
        List<Message> messages = messageService.getUnreadMessages(userId);
        return ResponseEntity.ok(Map.of(
                "messages", messages,
                "count", messages.size()
        ));
    }

    /**
     * 获取未读消息数量
     */
    @GetMapping("/unread-count")
    public ResponseEntity<Map<String, Object>> getUnreadCount(@RequestParam Long userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "用户ID不能为空"));
        }
        long count = messageService.getUnreadCount(userId);
        return ResponseEntity.ok(Map.of("count", count));
    }

    /**
     * 获取消息详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<Message> getMessageById(@PathVariable Long id) {
        return messageService.getMessageById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 标记消息为已读
     */
    @PutMapping("/{id}/read")
    public ResponseEntity<Message> markAsRead(@PathVariable Long id) {
        try {
            Message message = messageService.markAsRead(id);
            return ResponseEntity.ok(message);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * 标记所有消息为已读
     */
    @PutMapping("/read-all")
    public ResponseEntity<Map<String, Object>> markAllAsRead(@RequestParam Long userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "用户ID不能为空"));
        }
        Map<String, Object> result = messageService.markAllAsRead(userId);
        return ResponseEntity.ok(result);
    }

    /**
     * 删除消息
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long id) {
        try {
            messageService.deleteMessage(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * 发送消息
     */
    @PostMapping
    public ResponseEntity<Message> sendMessage(@RequestBody MessageRequest request) {
        try {
            Message message = new Message();
            message.setUserId(request.getUserId());
            message.setTitle(request.getTitle());
            message.setContent(request.getContent());
            message.setType(request.getType());
            message.setRelatedId(request.getRelatedId());
            message.setRelatedType(request.getRelatedType());

            Message sent = messageService.sendMessage(message);
            return ResponseEntity.ok(sent);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * 获取消息统计
     */
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getMessageStats(@RequestParam Long userId) {
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "用户ID不能为空"));
        }
        Map<String, Object> stats = messageService.getMessageStats(userId);
        return ResponseEntity.ok(stats);
    }

    /**
     * 发送审批待办通知
     */
    @PostMapping("/approval-pending")
    public ResponseEntity<Message> sendApprovalPending(@RequestBody ApprovalPendingRequest request) {
        try {
            Message message = messageService.sendApprovalPending(
                    request.getUserId(),
                    request.getContractId(),
                    request.getContractTitle(),
                    request.getTaskName()
            );
            return ResponseEntity.ok(message);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * 发送审批通过通知
     */
    @PostMapping("/approval-passed")
    public ResponseEntity<Message> sendApprovalPassed(@RequestBody ApprovalResultRequest request) {
        try {
            Message message = messageService.sendApprovalPassed(
                    request.getUserId(),
                    request.getContractId(),
                    request.getContractTitle()
            );
            return ResponseEntity.ok(message);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * 发送审批拒绝通知
     */
    @PostMapping("/approval-rejected")
    public ResponseEntity<Message> sendApprovalRejected(@RequestBody ApprovalRejectedRequest request) {
        try {
            Message message = messageService.sendApprovalRejected(
                    request.getUserId(),
                    request.getContractId(),
                    request.getContractTitle(),
                    request.getReason()
            );
            return ResponseEntity.ok(message);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // ==================== 请求体类 ====================

    @Data
    public static class MessageRequest {
        private Long userId;
        private String title;
        private String content;
        private String type;
        private Long relatedId;
        private String relatedType;
    }

    @Data
    public static class ApprovalPendingRequest {
        private Long userId;
        private Long contractId;
        private String contractTitle;
        private String taskName;
    }

    @Data
    public static class ApprovalResultRequest {
        private Long userId;
        private Long contractId;
        private String contractTitle;
    }

    @Data
    public static class ApprovalRejectedRequest {
        private Long userId;
        private Long contractId;
        private String contractTitle;
        private String reason;
    }
}
