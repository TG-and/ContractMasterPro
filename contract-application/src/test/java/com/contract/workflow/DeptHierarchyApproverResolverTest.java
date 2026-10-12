package com.contract.workflow;

import com.platform.system.entity.SysDept;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysDeptRepository;
import com.platform.system.repository.UserRepository;
import com.platform.workflow.spi.ApproverContext;
import com.platform.workflow.spi.ApproverResolution;
import org.junit.jupiter.api.Test;

import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/**
 * 部门上溯兜底策略回归测试。
 *
 * <p>审批矩阵（order=100）未命中时，必须仍由本策略（order=1000）兜底：
 * 优先部门负责人，找不到则退化为兜底角色组。本测试保证接入矩阵后该行为不被破坏。</p>
 */
class DeptHierarchyApproverResolverTest {

    private DeptHierarchyApproverResolver resolver(SysDeptRepository deptRepository, UserRepository userRepository) {
        return new DeptHierarchyApproverResolver(deptRepository, userRepository);
    }

    private SysDept dept(Long id, Long parentId, Long leaderUserId) {
        SysDept dept = new SysDept();
        dept.setId(id);
        dept.setParentId(parentId);
        dept.setLeaderUserId(leaderUserId);
        dept.setName("部门-" + id);
        return dept;
    }

    @Test
    void 矩阵未命中时_返回本部门负责人() {
        SysDeptRepository deptRepository = mock(SysDeptRepository.class);
        UserRepository userRepository = mock(UserRepository.class);
        when(deptRepository.findById(5L)).thenReturn(Optional.of(dept(5L, 1L, 20L)));
        SysUser leader = new SysUser();
        leader.setId(20L);
        leader.setUsername("manager");
        when(userRepository.findById(20L)).thenReturn(Optional.of(leader));

        ApproverContext context = ApproverContext.builder()
                .initiatorUserId("10")
                .variables(Map.of("deptId", 5L))
                .build();

        ApproverResolution resolution = resolver(deptRepository, userRepository).resolve(context);

        assertThat(resolution.isEmpty()).isFalse();
        assertThat(resolution.getCandidateUsers()).containsExactly("manager");
    }

    @Test
    void 部门无负责人时_逐级上溯到上级负责人() {
        SysDeptRepository deptRepository = mock(SysDeptRepository.class);
        UserRepository userRepository = mock(UserRepository.class);
        when(deptRepository.findById(5L)).thenReturn(Optional.of(dept(5L, 6L, null)));
        when(deptRepository.findById(6L)).thenReturn(Optional.of(dept(6L, null, 30L)));
        SysUser leader = new SysUser();
        leader.setId(30L);
        leader.setUsername("business");
        when(userRepository.findById(30L)).thenReturn(Optional.of(leader));

        ApproverContext context = ApproverContext.builder()
                .initiatorUserId("10")
                .variables(Map.of("deptId", 5L))
                .build();

        ApproverResolution resolution = resolver(deptRepository, userRepository).resolve(context);

        assertThat(resolution.getCandidateUsers()).containsExactly("business");
    }

    @Test
    void 全链路无负责人时_退化为兜底角色组() {
        SysDeptRepository deptRepository = mock(SysDeptRepository.class);
        UserRepository userRepository = mock(UserRepository.class);
        when(deptRepository.findById(5L)).thenReturn(Optional.of(dept(5L, null, null)));

        ApproverContext context = ApproverContext.builder()
                .initiatorUserId("10")
                .variables(Map.of("deptId", 5L))
                .build();

        ApproverResolution resolution = resolver(deptRepository, userRepository).resolve(context);

        assertThat(resolution.isEmpty()).isFalse();
        assertThat(resolution.getCandidateGroups()).containsExactly("manager");
        assertThat(resolution.getSource()).contains("fallback-role");
    }
}
