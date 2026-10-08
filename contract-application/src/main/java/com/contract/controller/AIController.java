package com.contract.controller;

import com.contract.entity.AIReviewRecord;
import com.contract.service.AIReviewService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * AI智能助手控制器
 */
@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final AIReviewService aiReviewService;

    /**
     * 合同AI审核
     */
    @PostMapping("/review")
    public ResponseEntity<AIReviewService.ReviewRecordResult> reviewContract(@RequestBody ReviewRequest request) {
        AIReviewService.ReviewParams params = new AIReviewService.ReviewParams();
        params.setContractId(request.getContractId());
        params.setContractNo(request.getContractNo());
        params.setReviewerId(request.getReviewerId());
        params.setReviewerName(request.getReviewerName());
        params.setContractType(request.getContractType());
        params.setContent(request.getContent());
        params.setFocusPoints(request.getFocusPoints());
        params.setFileUrl(request.getFileUrl());
        return ResponseEntity.ok(aiReviewService.review(params));
    }

    /**
     * 获取审核历史列表（支持分页）
     */
    @GetMapping("/history")
    public ResponseEntity<Page<AIReviewRecord>> getReviewHistory(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) Long reviewerId) {
        if (reviewerId != null) {
            return ResponseEntity.ok(aiReviewService.getReviewerHistory(reviewerId, page, size));
        }
        return ResponseEntity.ok(aiReviewService.getReviewHistory(page, size));
    }

    /**
     * 获取审核详情
     */
    @GetMapping("/history/{id}")
    public ResponseEntity<AIReviewRecord> getReviewDetail(@PathVariable Long id) {
        AIReviewRecord record = aiReviewService.getReviewRecordById(id);
        if (record == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(record);
    }

    /**
     * 获取合同的审核历史
     */
    @GetMapping("/contract/{contractId}/history")
    public ResponseEntity<Page<AIReviewRecord>> getContractReviewHistory(
            @PathVariable Long contractId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(aiReviewService.getContractReviewHistory(contractId, page, size));
    }

    @Data
    public static class ReviewRequest {
        private Long contractId;
        private String contractNo;
        private Long reviewerId;
        private String reviewerName;
        private String contractType;
        private String content;
        private String focusPoints;
        private String fileUrl;
    }
}
