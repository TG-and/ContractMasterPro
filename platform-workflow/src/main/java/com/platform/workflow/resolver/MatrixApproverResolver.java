package com.platform.workflow.resolver;

import com.platform.system.entity.SysDept;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysDeptRepository;
import com.platform.system.repository.UserRepository;
import com.platform.workflow.entity.ApprovalMatrixNode;
import com.platform.workflow.entity.ApprovalMatrixRule;
import com.platform.workflow.repository.ApprovalMatrixNodeRepository;
import com.platform.workflow.repository.ApprovalMatrixRuleRepository;
import com.platform.workflow.spi.ApproverContext;
import com.platform.workflow.spi.ApproverResolution;
import com.platform.workflow.spi.ApproverResolver;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * 基于「审批矩阵」配置的审批人解析策略（平台底座）。
 *
 * <p>按「业务类型 + 金额区间 + 组织/部门 + 辖区」从启用的规则中筛出**优先级最高**
 * （priority 数值最小）的一条，再按节点 {@code seq} 升序返回有序审批链。</p>
 *
 * <p>上下文约定（业务方通过流程变量传入，均为可选，未传则不匹配对应条件）：</p>
 * <ul>
 *     <li>{@code bizType}：业务类型；</li>
 *     <li>{@code amount}：金额；</li>
 *     <li>{@code deptId}：组织/部门ID；</li>
 *     <li>{@code jurisdiction}：辖区/区域。</li>
 * </ul>
 *
 * <p><b>兜底约定：</b>未命中任何规则时返回空结果，由平台调度器继续尝试后续策略
 * （例如部门负责人逐级上溯），因此优先级必须排在兜底策略之前。</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class MatrixApproverResolver implements ApproverResolver {

    /** 在兜底策略（部门负责人，order=1000）之前尝试 */
    public static final int ORDER = 100;

    private static final String TYPE_ROLE = "ROLE";
    private static final String TYPE_USER = "USER";
    private static final String TYPE_DEPT_LEADER = "DEPT_LEADER";

    private final ApprovalMatrixRuleRepository ruleRepository;
    private final ApprovalMatrixNodeRepository nodeRepository;
    private final SysDeptRepository sysDeptRepository;
    private final UserRepository userRepository;

    @Override
    public boolean supports(ApproverContext context) {
        return context != null;
    }

    @Override
    public int getOrder() {
        return ORDER;
    }

    @Override
    public ApproverResolution resolve(ApproverContext context) {
        if (context == null) {
            return ApproverResolution.empty();
        }
        try {
            String bizType = asString(context.getVariable("bizType"));
            String jurisdiction = asString(context.getVariable("jurisdiction"));
            Long deptId = asLong(context.getVariable("deptId"));
            BigDecimal amount = asBigDecimal(context.getVariable("amount"));

            ApprovalMatrixRule matched = null;
            for (ApprovalMatrixRule rule : ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)) {
                if (matches(rule, bizType, deptId, amount, jurisdiction)) {
                    matched = rule;
                    break;
                }
            }
            if (matched == null) {
                return ApproverResolution.empty();
            }

            List<ApprovalMatrixNode> nodes = nodeRepository.findByRuleIdOrderBySeqAscIdAsc(matched.getId());
            Set<String> users = new LinkedHashSet<>();
            Set<String> groups = new LinkedHashSet<>();
            for (ApprovalMatrixNode node : nodes) {
                applyNode(node, context, deptId, users, groups);
            }

            ApproverResolution resolution = ApproverResolution.builder()
                    .candidateUsers(new ArrayList<>(users))
                    .candidateGroups(new ArrayList<>(groups))
                    .source("matrix:" + matched.getName())
                    .build();
            if (!resolution.isEmpty()) {
                log.info("审批矩阵命中规则: ruleId={}, ruleName={}, bizType={}, deptId={}, jurisdiction={}, users={}, groups={}",
                        matched.getId(), matched.getName(), bizType, deptId, jurisdiction, users, groups);
            }
            return resolution;
        } catch (Exception e) {
            // SPI 约定：任何异常都不得抛给流程引擎，返回空结果交由后续策略兜底
            log.warn("审批矩阵解析异常，返回空结果交由兜底策略: error={}", e.getMessage());
            return ApproverResolution.empty();
        }
    }

    private boolean matches(ApprovalMatrixRule rule, String bizType, Long deptId,
                            BigDecimal amount, String jurisdiction) {
        if (!isBlank(rule.getBizType()) && !rule.getBizType().equalsIgnoreCase(bizType)) {
            return false;
        }
        if (rule.getDeptId() != null && !rule.getDeptId().equals(deptId)) {
            return false;
        }
        if (rule.getAmountMin() != null && (amount == null || amount.compareTo(rule.getAmountMin()) < 0)) {
            return false;
        }
        if (rule.getAmountMax() != null && (amount == null || amount.compareTo(rule.getAmountMax()) > 0)) {
            return false;
        }
        if (!isBlank(rule.getJurisdiction()) && !rule.getJurisdiction().equalsIgnoreCase(jurisdiction)) {
            return false;
        }
        return true;
    }

    private void applyNode(ApprovalMatrixNode node, ApproverContext context, Long contextDeptId,
                           Set<String> users, Set<String> groups) {
        String type = node.getApproverType() == null ? "" : node.getApproverType().trim().toUpperCase();
        switch (type) {
            case TYPE_ROLE -> addIfPresent(groups, node.getApproverValue());
            case TYPE_USER -> addIfPresent(users, node.getApproverValue());
            case TYPE_DEPT_LEADER -> resolveDeptLeader(node, context, contextDeptId, users);
            default -> log.warn("审批矩阵节点审批人类型未知，已跳过: nodeId={}, type={}", node.getId(), node.getApproverType());
        }
    }

    /** 解析部门负责人为具体用户；负责人即发起人时跳过（避免自审批） */
    private void resolveDeptLeader(ApprovalMatrixNode node, ApproverContext context, Long contextDeptId,
                                   Set<String> users) {
        Long deptId = asLong(node.getApproverValue());
        if (deptId == null) {
            deptId = contextDeptId;
        }
        if (deptId == null) {
            return;
        }
        SysDept dept = sysDeptRepository.findById(deptId).orElse(null);
        if (dept == null || dept.getLeaderUserId() == null) {
            return;
        }
        if (dept.getLeaderUserId().equals(parseLong(context.getInitiatorUserId()))) {
            return;
        }
        SysUser leader = userRepository.findById(dept.getLeaderUserId()).orElse(null);
        if (leader != null) {
            addIfPresent(users, leader.getUsername());
        }
    }

    private void addIfPresent(Set<String> target, String value) {
        if (!isBlank(value)) {
            target.add(value.trim());
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String asString(Object value) {
        if (value == null) {
            return null;
        }
        String str = String.valueOf(value).trim();
        return str.isEmpty() ? null : str;
    }

    private Long asLong(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number number) {
            return number.longValue();
        }
        return parseLong(String.valueOf(value));
    }

    private Long parseLong(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return Long.parseLong(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private BigDecimal asBigDecimal(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof BigDecimal decimal) {
            return decimal;
        }
        if (value instanceof Number number) {
            return new BigDecimal(number.toString());
        }
        String str = String.valueOf(value).trim();
        if (str.isEmpty()) {
            return null;
        }
        try {
            return new BigDecimal(str);
        } catch (NumberFormatException e) {
            return null;
        }
    }
}
