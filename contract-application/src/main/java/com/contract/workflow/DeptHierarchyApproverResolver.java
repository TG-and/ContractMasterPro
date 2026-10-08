package com.contract.workflow;

import com.platform.system.entity.SysDept;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysDeptRepository;
import com.platform.system.repository.UserRepository;
import com.platform.workflow.spi.ApproverContext;
import com.platform.workflow.spi.ApproverResolution;
import com.platform.workflow.spi.ApproverResolver;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * 默认动态审批人策略（业务侧）。
 *
 * <p>按「本部门负责人 → 上级部门负责人 → … → 兜底角色」逐级上溯确定审批人：</p>
 * <ol>
 *     <li>取发起人所在部门；</li>
 *     <li>部门存在负责人且负责人不是发起人本人，则作为候选审批人；</li>
 *     <li>否则沿 {@code parentId} 向上找，直到找到第一个有效负责人；</li>
 *     <li>全链路都找不到时，退化为候选角色组（默认 {@code manager}，
 *     可由流程变量 {@code approverFallbackRole} 覆盖）。</li>
 * </ol>
 *
 * <p>本策略作为兜底策略永远返回非空结果，且任何异常都被吞掉，保证不会中断流程。</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DeptHierarchyApproverResolver implements ApproverResolver {

    /**
     * 兜底角色组，可通过流程变量覆盖。
     */
    private static final String DEFAULT_FALLBACK_ROLE = "manager";

    /**
     * 发起人流程变量候选名（平台约定 initiator 优先，兼容业务字段）。
     */
    private static final List<String> INITIATOR_VARIABLE_KEYS =
            List.of("initiator", "contract_applicant", "userId", "applicant");

    private final SysDeptRepository sysDeptRepository;
    private final UserRepository userRepository;

    @Override
    public boolean supports(ApproverContext context) {
        // 作为默认兜底策略，任何上下文都参与；优先级由 getOrder 控制
        return context != null;
    }

    @Override
    public int getOrder() {
        // 比其他专用策略靠后，只有专用策略都无结果时才由本策略兜底
        return 1000;
    }

    @Override
    public ApproverResolution resolve(ApproverContext context) {
        String fallbackRole = resolveFallbackRole(context);
        try {
            Long initiatorUserId = resolveInitiatorUserId(context);
            Long deptId = resolveDeptId(context, initiatorUserId);

            Set<Long> visited = new HashSet<>();
            Long currentDeptId = deptId;
            while (currentDeptId != null && visited.add(currentDeptId)) {
                SysDept dept = sysDeptRepository.findById(currentDeptId).orElse(null);
                if (dept == null) {
                    break;
                }
                Long leaderUserId = dept.getLeaderUserId();
                if (leaderUserId != null && !leaderUserId.equals(initiatorUserId)) {
                    SysUser leader = userRepository.findById(leaderUserId).orElse(null);
                    if (leader != null && leader.getUsername() != null && !leader.getUsername().isBlank()) {
                        log.info("动态审批人命中部门负责人: deptId={}, deptName={}, leader={}",
                                dept.getId(), dept.getName(), leader.getUsername());
                        return ApproverResolution.ofUsers(List.of(leader.getUsername()),
                                "dept-leader:" + dept.getName());
                    }
                }
                currentDeptId = dept.getParentId();
            }

            log.info("动态审批人未找到部门负责人，使用兜底角色: initiatorUserId={}, deptId={}, fallbackRole={}",
                    initiatorUserId, deptId, fallbackRole);
            return ApproverResolution.ofGroups(List.of(fallbackRole), "fallback-role:" + fallbackRole);
        } catch (Exception e) {
            // 兜底策略失败也必须返回可用结果，绝不抛出
            log.warn("动态审批人解析异常，使用兜底角色: fallbackRole={}, error={}", fallbackRole, e.getMessage());
            return ApproverResolution.ofGroups(List.of(fallbackRole), "fallback-role:" + fallbackRole);
        }
    }

    private String resolveFallbackRole(ApproverContext context) {
        Object configured = context == null ? null : context.getVariable("approverFallbackRole");
        if (configured instanceof String str && !str.isBlank()) {
            return str.trim();
        }
        return DEFAULT_FALLBACK_ROLE;
    }

    private Long resolveInitiatorUserId(ApproverContext context) {
        if (context == null) {
            return null;
        }
        if (context.getInitiatorUserId() != null && !context.getInitiatorUserId().isBlank()) {
            Long id = parseLong(context.getInitiatorUserId());
            if (id != null) {
                return id;
            }
        }
        for (String key : INITIATOR_VARIABLE_KEYS) {
            Long id = parseLong(context.getVariable(key));
            if (id != null) {
                return id;
            }
        }
        return null;
    }

    private Long resolveDeptId(ApproverContext context, Long initiatorUserId) {
        // 1. 流程变量显式指定部门优先
        if (context != null) {
            Long explicit = parseLong(context.getVariable("deptId"));
            if (explicit != null) {
                return explicit;
            }
        }
        // 2. 通过发起人所属部门
        if (initiatorUserId != null) {
            SysUser initiator = userRepository.findById(initiatorUserId).orElse(null);
            if (initiator != null) {
                return initiator.getDeptId();
            }
        }
        return null;
    }

    private Long parseLong(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number number) {
            return number.longValue();
        }
        String str = String.valueOf(value).trim();
        if (str.isEmpty()) {
            return null;
        }
        try {
            return Long.parseLong(str);
        } catch (NumberFormatException ignored) {
            return null;
        }
    }
}
