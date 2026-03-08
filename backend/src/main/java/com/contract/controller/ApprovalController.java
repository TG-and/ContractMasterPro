package com.contract.controller;

import com.contract.entity.ApprovalTask;
import com.contract.service.ApprovalService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 审批流程控制器
 */
@RestController
@RequestMapping("/api/approval")
@RequiredArgsConstructor
public class ApprovalController {

    private final ApprovalService approvalService;

    /**
     * 获取待办任务列表
     */
    @GetMapping("/todo")
    public ResponseEntity<Page<ApprovalTask>> getTodoList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(approvalService.getTodoList(assignee, page, size));
    }

    /**
     * 获取已办任务列表
     */
    @GetMapping("/done")
    public ResponseEntity<Page<ApprovalTask>> getDoneList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(approvalService.getDoneList(assignee, page, size));
    }

    /**
     * 获取待办数量
     */
    @GetMapping("/todo/count")
    public ResponseEntity<Map<String, Long>> getTodoCount(
            @RequestParam(defaultValue = "admin") String assignee) {
        return ResponseEntity.ok(Map.of("count", approvalService.getTodoCount(assignee)));
    }

    /**
     * 审批通过
     */
    @PostMapping("/tasks/{id}/approve")
    public ResponseEntity<ApprovalTask> approve(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(approvalService.approve(id, request.getUserId(), request.getComment()));
    }

    /**
     * 审批驳回
     */
    @PostMapping("/tasks/{id}/reject")
    public ResponseEntity<ApprovalTask> reject(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(approvalService.reject(id, request.getUserId(), request.getComment()));
    }

    /**
     * 转审
     */
    @PostMapping("/tasks/{id}/transfer")
    public ResponseEntity<ApprovalTask> transfer(
            @PathVariable Long id,
            @RequestBody ApprovalRequest request) {
        if (request.getToUserId() == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(approvalService.transfer(id, request.getUserId(), request.getToUserId(), request.getComment()));
    }

    @Data
    public static class ApprovalRequest {
        private Long userId;      // 用户ID
        private String comment;   // 审批意见
        private Long toUserId;    // 转审目标用户ID (仅转审时使用)
    }
}
