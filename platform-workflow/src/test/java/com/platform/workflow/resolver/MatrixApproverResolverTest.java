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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/**
 * {@link MatrixApproverResolver} 关键分支单测：
 * 命中规则、优先级择优、各类条件不匹配返回空、DEPT_LEADER 解析。
 */
class MatrixApproverResolverTest {

    private ApprovalMatrixRuleRepository ruleRepository;
    private ApprovalMatrixNodeRepository nodeRepository;
    private SysDeptRepository sysDeptRepository;
    private UserRepository userRepository;
    private MatrixApproverResolver resolver;

    @BeforeEach
    void setUp() {
        ruleRepository = mock(ApprovalMatrixRuleRepository.class);
        nodeRepository = mock(ApprovalMatrixNodeRepository.class);
        sysDeptRepository = mock(SysDeptRepository.class);
        userRepository = mock(UserRepository.class);
        resolver = new MatrixApproverResolver(ruleRepository, nodeRepository, sysDeptRepository, userRepository);
    }

    @Test
    void hitRuleReturnsOrderedApprovalChain() {
        ApprovalMatrixRule rule = rule(1L, "大额审批", "PURCHASE", null, null, null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(1L)).thenReturn(List.of(
                node("ROLE", "manager", 1),
                node("USER", "alice", 2)));

        ApproverResolution result = resolver.resolve(context("PURCHASE", null, null, null));

        assertThat(result.isEmpty()).isFalse();
        assertThat(result.getCandidateGroups()).containsExactly("manager");
        assertThat(result.getCandidateUsers()).containsExactly("alice");
        assertThat(result.getSource()).isEqualTo("matrix:大额审批");
    }

    @Test
    void picksHighestPriorityMatchingRule() {
        ApprovalMatrixRule high = rule(1L, "高优先", null, null, null, null, 5);
        ApprovalMatrixRule low = rule(2L, "低优先", null, null, null, null, 20);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(high, low));
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(1L)).thenReturn(List.of(node("USER", "highUser", 1)));
        lenient().when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(2L))
                .thenReturn(List.of(node("USER", "lowUser", 1)));

        ApproverResolution result = resolver.resolve(context(null, null, null, null));

        assertThat(result.getSource()).isEqualTo("matrix:高优先");
        assertThat(result.getCandidateUsers()).containsExactly("highUser");
    }

    @Test
    void skipsNonMatchingHigherPriorityRule() {
        ApprovalMatrixRule high = rule(1L, "高优先大额", null, new BigDecimal("1000"), null, null, 5);
        ApprovalMatrixRule low = rule(2L, "低优先兜底", null, null, null, null, 20);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(high, low));
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(2L)).thenReturn(List.of(node("USER", "lowUser", 1)));

        ApproverResolution result = resolver.resolve(context(null, new BigDecimal("500"), null, null));

        assertThat(result.getSource()).isEqualTo("matrix:低优先兜底");
        assertThat(result.getCandidateUsers()).containsExactly("lowUser");
    }

    @Test
    void returnsEmptyWhenNoRuleMatchesBizType() {
        ApprovalMatrixRule rule = rule(1L, "仅采购", "PURCHASE", null, null, null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));

        ApproverResolution result = resolver.resolve(context("SERVICE", null, null, null));

        assertThat(result.isEmpty()).isTrue();
    }

    @Test
    void returnsEmptyWhenAmountOutOfRange() {
        ApprovalMatrixRule rule = rule(1L, "小额", null, new BigDecimal("100"), new BigDecimal("1000"), null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));

        ApproverResolution tooLarge = resolver.resolve(context(null, new BigDecimal("2000"), null, null));
        ApproverResolution tooSmall = resolver.resolve(context(null, new BigDecimal("50"), null, null));
        ApproverResolution exactBoundary = null;
        // 边界值应命中
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(1L)).thenReturn(List.of(node("USER", "bob", 1)));
        exactBoundary = resolver.resolve(context(null, new BigDecimal("1000"), null, null));

        assertThat(tooLarge.isEmpty()).isTrue();
        assertThat(tooSmall.isEmpty()).isTrue();
        assertThat(exactBoundary.getCandidateUsers()).containsExactly("bob");
    }

    @Test
    void returnsEmptyWhenDeptMismatch() {
        ApprovalMatrixRule rule = rule(1L, "某部门", null, null, null, null, 10);
        rule.setDeptId(99L);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));

        ApproverResolution result = resolver.resolve(context(null, null, 10L, null));

        assertThat(result.isEmpty()).isTrue();
    }

    @Test
    void returnsEmptyWhenJurisdictionMismatch() {
        ApprovalMatrixRule rule = rule(1L, "欧盟辖区", null, null, null, "EU", 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));

        ApproverResolution result = resolver.resolve(context(null, null, null, "US"));

        assertThat(result.isEmpty()).isTrue();
    }

    @Test
    void deptLeaderNodeResolvesLeaderUsername() {
        ApprovalMatrixRule rule = rule(1L, "部门负责人", null, null, null, null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(1L)).thenReturn(List.of(node("DEPT_LEADER", null, 1)));

        SysDept dept = new SysDept();
        dept.setId(10L);
        dept.setLeaderUserId(7L);
        when(sysDeptRepository.findById(10L)).thenReturn(Optional.of(dept));
        SysUser leader = new SysUser();
        leader.setId(7L);
        leader.setUsername("boss");
        when(userRepository.findById(7L)).thenReturn(Optional.of(leader));

        ApproverResolution result = resolver.resolve(context(null, null, 10L, null));

        assertThat(result.getCandidateUsers()).containsExactly("boss");
    }

    @Test
    void deptLeaderSkippedWhenLeaderIsInitiator() {
        ApprovalMatrixRule rule = rule(1L, "部门负责人", null, null, null, null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));
        when(nodeRepository.findByRuleIdOrderBySeqAscIdAsc(1L)).thenReturn(List.of(node("DEPT_LEADER", null, 1)));

        SysDept dept = new SysDept();
        dept.setId(10L);
        dept.setLeaderUserId(7L);
        when(sysDeptRepository.findById(10L)).thenReturn(Optional.of(dept));

        ApproverContext context = context(null, null, 10L, null);
        context.setInitiatorUserId("7");

        ApproverResolution result = resolver.resolve(context);

        assertThat(result.isEmpty()).isTrue();
    }

    @Test
    void nullContextAndNonNumericAmountAreHandledSafely() {
        assertThat(resolver.resolve(null).isEmpty()).isTrue();
        assertThat(resolver.supports(null)).isFalse();
        assertThat(resolver.supports(context(null, null, null, null))).isTrue();

        ApprovalMatrixRule rule = rule(1L, "任意金额", null, new BigDecimal("100"), null, null, 10);
        when(ruleRepository.findByStatusOrderByPriorityAscIdAsc(1)).thenReturn(List.of(rule));
        // 非数值金额按“无法满足区间”处理 → 不命中
        ApproverResolution result = resolver.resolve(context(null, "abc", null, null));
        assertThat(result.isEmpty()).isTrue();
    }

    // ---------- helpers ----------

    private ApproverContext context(String bizType, Object amount, Long deptId, String jurisdiction) {
        ApproverContext context = new ApproverContext();
        if (bizType != null) {
            context.getVariables().put("bizType", bizType);
        }
        if (amount != null) {
            context.getVariables().put("amount", amount);
        }
        if (deptId != null) {
            context.getVariables().put("deptId", deptId);
        }
        if (jurisdiction != null) {
            context.getVariables().put("jurisdiction", jurisdiction);
        }
        return context;
    }

    private ApprovalMatrixRule rule(Long id, String name, String bizType, BigDecimal min, BigDecimal max,
                                    String jurisdiction, int priority) {
        ApprovalMatrixRule rule = new ApprovalMatrixRule();
        rule.setId(id);
        rule.setName(name);
        rule.setBizType(bizType);
        rule.setAmountMin(min);
        rule.setAmountMax(max);
        rule.setJurisdiction(jurisdiction);
        rule.setPriority(priority);
        rule.setStatus(1);
        return rule;
    }

    private ApprovalMatrixNode node(String type, String value, int seq) {
        ApprovalMatrixNode node = new ApprovalMatrixNode();
        node.setApproverType(type);
        node.setApproverValue(value);
        node.setSeq(seq);
        return node;
    }
}
