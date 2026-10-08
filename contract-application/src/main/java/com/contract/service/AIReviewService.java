package com.contract.service;

import com.contract.entity.AIReviewRecord;
import com.contract.repository.AIReviewRecordRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

/**
 * AI审核服务（模拟实现）
 */
@Service
public class AIReviewService {

    private final AIReviewRecordRepository reviewRecordRepository;
    private final ObjectMapper objectMapper;
    private final Random random = new Random();

    public AIReviewService(AIReviewRecordRepository reviewRecordRepository) {
        this.reviewRecordRepository = reviewRecordRepository;
        this.objectMapper = new ObjectMapper();
    }

    /**
     * 审核合同内容
     */
    public AIReviewResult reviewContract(String content, String contractType) {
        // 模拟AI分析
        List<RiskIssue> issues = generateRiskAnalysis(content);

        // 确定风险等级
        String riskLevel = determineRiskLevel(issues);

        // 生成修改建议
        String suggestions = generateSuggestions(issues);

        return new AIReviewResult(riskLevel, issues, suggestions);
    }

    /**
     * 生成风险分析
     */
    private List<RiskIssue> generateRiskAnalysis(String content) {
        List<RiskIssue> issues = new ArrayList<>();

        // 基于内容关键词模拟风险识别
        if (content.contains("违约金") || content.contains("赔偿")) {
            issues.add(new RiskIssue(
                    "违约责任条款不明确",
                    "high",
                    "合同中未明确约定违约方的具体赔偿金额或计算方式，可能导致争议时难以主张权益。",
                    "建议添加具体的违约金金额或计算比例，如按合同金额的20%支付违约金。"
            ));
        }

        if (content.contains("争议") || content.contains("仲裁")) {
            issues.add(new RiskIssue(
                    "争议解决条款需完善",
                    "medium",
                    "争议解决方式仅约定了仲裁，建议同时明确诉讼管辖法院，以便有备选方案。",
                    "建议补充约定：如仲裁条款无效，由甲方所在地人民法院管辖。"
            ));
        }

        if (content.contains("知识产权") || content.contains("版权")) {
            issues.add(new RiskIssue(
                    "知识产权归属约定不明",
                    "low",
                    "对于合同执行过程中产生的知识产权归属未做明确约定。",
                    "建议明确约定：合同执行过程中产生的知识产权归甲方所有。"
            ));
        }

        if (content.contains("不可抗力")) {
            issues.add(new RiskIssue(
                    "不可抗力条款需完善",
                    "medium",
                    "不可抗力条款过于简单，未明确通知义务和证明要求。",
                    "建议补充：发生不可抗力事件时，应在24小时内书面通知对方，并提供相关证明。"
            ));
        }

        if (content.contains("保密") || content.contains("机密")) {
            issues.add(new RiskIssue(
                    "保密义务范围需明确",
                    "low",
                    "保密条款的范围和期限未做具体约定。",
                    "建议明确：保密期限为合同终止后3年，保密范围包括所有商业秘密。"
            ));
        }

        // 如果没有发现明显风险点
        if (issues.isEmpty()) {
            issues.add(new RiskIssue(
                    "合同条款较为完善",
                    "low",
                    "未发现明显风险点，建议关注履行过程中的履约管理。",
                    "建议建立合同履约跟踪机制，定期检查合同执行情况。"
            ));
        }

        return issues;
    }

    /**
     * 确定风险等级
     */
    private String determineRiskLevel(List<RiskIssue> issues) {
        boolean hasHigh = issues.stream().anyMatch(i -> "high".equals(i.getSeverity()));
        boolean hasMedium = issues.stream().anyMatch(i -> "medium".equals(i.getSeverity()));

        if (hasHigh) return "high";
        if (hasMedium) return "medium";
        return "low";
    }

    /**
     * 生成修改建议
     */
    private String generateSuggestions(List<RiskIssue> issues) {
        StringBuilder sb = new StringBuilder();
        sb.append("综合修改建议：\n\n");

        long highCount = issues.stream().filter(i -> "high".equals(i.getSeverity())).count();
        long mediumCount = issues.stream().filter(i -> "medium".equals(i.getSeverity())).count();

        if (highCount > 0) {
            sb.append("1. 重点关注").append(highCount).append("个高风险问题，建议优先处理。\n");
        }

        if (mediumCount > 0) {
            sb.append("2. 建议完善").append(mediumCount).append("个中等风险问题，提高合同安全性。\n");
        }

        sb.append("3. 建议在正式签署前，由法务部门进行最终审核。\n");
        sb.append("4. 建议建立合同版本管理机制，保留修改历史。\n");

        return sb.toString();
    }

    @Data
    public static class AIReviewResult {
        private String riskLevel;
        private List<RiskIssue> issues;
        private String suggestions;

        public AIReviewResult(String riskLevel, List<RiskIssue> issues, String suggestions) {
            this.riskLevel = riskLevel;
            this.issues = issues;
            this.suggestions = suggestions;
        }
    }

    @Data
    public static class RiskIssue {
        private String title;
        private String severity;
        private String description;
        private String suggestion;

        public RiskIssue(String title, String severity, String description, String suggestion) {
            this.title = title;
            this.severity = severity;
            this.description = description;
            this.suggestion = suggestion;
        }
    }

    /**
     * 审核请求参数
     */
    @Data
    public static class ReviewParams {
        private Long contractId;
        private String contractNo;
        private Long reviewerId;
        private String reviewerName;
        private String contractType;
        private String content;
        private String focusPoints;
        private String fileUrl;
    }

    /**
     * 审核记录保存结果
     */
    @Data
    public static class ReviewRecordResult {
        private Long recordId;
        private String riskLevel;
        private List<RiskIssue> issues;
        private String suggestions;

        public ReviewRecordResult(Long recordId, String riskLevel, List<RiskIssue> issues, String suggestions) {
            this.recordId = recordId;
            this.riskLevel = riskLevel;
            this.issues = issues;
            this.suggestions = suggestions;
        }
    }

    /**
     * 审核合同并保存记录
     */
    public ReviewRecordResult review(ReviewParams params) {
        // 模拟AI分析
        List<RiskIssue> issues = generateRiskAnalysis(params.getContent());

        // 确定风险等级
        String riskLevel = determineRiskLevel(issues);

        // 生成修改建议
        String suggestions = generateSuggestions(issues);

        // 保存审核记录
        AIReviewRecord record = new AIReviewRecord();
        record.setContractId(params.getContractId());
        record.setContractNo(params.getContractNo());
        record.setReviewerId(params.getReviewerId());
        record.setReviewerName(params.getReviewerName());
        record.setContractType(params.getContractType());
        record.setFocusPoints(params.getFocusPoints());
        record.setFileUrl(params.getFileUrl());
        record.setRiskLevel(riskLevel);

        // 将审核结果序列化为JSON
        try {
            Map<String, Object> resultMap = new HashMap<>();
            resultMap.put("issues", issues);
            resultMap.put("suggestions", suggestions);
            record.setResult(objectMapper.writeValueAsString(resultMap));
        } catch (JsonProcessingException e) {
            record.setResult("{}");
        }

        AIReviewRecord savedRecord = reviewRecordRepository.save(record);

        return new ReviewRecordResult(savedRecord.getId(), riskLevel, issues, suggestions);
    }

    /**
     * 获取审核历史（支持分页）
     */
    public Page<AIReviewRecord> getReviewHistory(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return reviewRecordRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    /**
     * 获取审核历史（根据审核人）
     */
    public Page<AIReviewRecord> getReviewerHistory(Long reviewerId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return reviewRecordRepository.findByReviewerId(reviewerId, pageable);
    }

    /**
     * 获取合同的审核历史
     */
    public Page<AIReviewRecord> getContractReviewHistory(Long contractId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return reviewRecordRepository.findByContractId(contractId, pageable);
    }

    /**
     * 获取单个审核记录详情
     */
    public AIReviewRecord getReviewRecordById(Long id) {
        return reviewRecordRepository.findById(id).orElse(null);
    }
}
