package com.contract.service;

import com.contract.entity.Contract;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.UserRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * 业务侧流程变量装配（审批矩阵接入）单元测试。
 *
 * <p>覆盖边界：金额为 null、部门为 null、辖区缺省、发起人用户查询失败等，
 * 任何边界下变量装配都不得抛异常。</p>
 */
class ContractApprovalVariableTest {

    private ContractApprovalService newService(UserRepository userRepository) {
        // 只有 buildVariables / resolveInitiatorDeptId 会用到 userRepository，其余依赖可为 null
        return new ContractApprovalService(null, null, null, null, null, userRepository);
    }

    private Contract contract(Long id) {
        Contract contract = new Contract();
        contract.setId(id);
        contract.setTitle("审批矩阵变量测试合同");
        return contract;
    }

    @Test
    void 金额与部门为空_且辖区缺省_装配不抛异常且写入合同业务类型() {
        UserRepository userRepository = mock(UserRepository.class);
        when(userRepository.findById(9L)).thenReturn(Optional.empty());
        ContractApprovalService service = newService(userRepository);

        Map<String, Object> variables = service.buildVariables(contract(100L), 9L);

        // 金额为 null 时仍写入数值型兜底金额，供矩阵金额区间解析使用
        assertThat(variables.get("amount")).isEqualTo(BigDecimal.ZERO);
        assertThat(variables.get("amount")).isInstanceOf(BigDecimal.class);
        // 业务类型固定为 CONTRACT，矩阵 bizType=CONTRACT 规则才能命中
        assertThat(variables.get("bizType")).isEqualTo("CONTRACT");
        // 部门为 null -> 不写 deptId（矩阵视为「不限」）
        assertThat(variables).doesNotContainKey("deptId");
        // 合同无辖区字段 -> 不写 jurisdiction（不为此新建字段）
        assertThat(variables).doesNotContainKey("jurisdiction");
    }

    @Test
    void 合同自带部门时_优先使用合同部门且不查询用户() {
        UserRepository userRepository = mock(UserRepository.class);
        ContractApprovalService service = newService(userRepository);
        Contract contract = contract(101L);
        contract.setDeptId(88L);

        Map<String, Object> variables = service.buildVariables(contract, 9L);

        assertThat(variables.get("deptId")).isEqualTo(88L);
        verify(userRepository, never()).findById(9L);
    }

    @Test
    void 合同无部门时_回退为发起人所属部门() {
        UserRepository userRepository = mock(UserRepository.class);
        SysUser initiator = new SysUser();
        initiator.setId(9L);
        initiator.setDeptId(66L);
        when(userRepository.findById(9L)).thenReturn(Optional.of(initiator));
        ContractApprovalService service = newService(userRepository);

        Map<String, Object> variables = service.buildVariables(contract(102L), 9L);

        assertThat(variables.get("deptId")).isEqualTo(66L);
    }

    @Test
    void 发起人用户查询异常时_不抛异常且忽略deptId() {
        UserRepository userRepository = mock(UserRepository.class);
        when(userRepository.findById(9L)).thenThrow(new RuntimeException("模拟数据库异常"));
        ContractApprovalService service = newService(userRepository);

        assertThatCode(() -> service.buildVariables(contract(103L), 9L))
                .doesNotThrowAnyException();

        Map<String, Object> variables = service.buildVariables(contract(103L), 9L);
        assertThat(variables).doesNotContainKey("deptId");
        assertThat(variables.get("bizType")).isEqualTo("CONTRACT");
    }

    @Test
    void 发起人为空时_不查询用户且不写initiator() {
        UserRepository userRepository = mock(UserRepository.class);
        ContractApprovalService service = newService(userRepository);

        Map<String, Object> variables = service.buildVariables(contract(104L), null);

        assertThat(variables).doesNotContainKey("deptId");
        assertThat(variables).doesNotContainKey("initiator");
        verify(userRepository, never()).findById(org.mockito.ArgumentMatchers.anyLong());
    }

    @Test
    void 金额非空时_以数值类型写入且契约金额保留两位小数字符串() {
        UserRepository userRepository = mock(UserRepository.class);
        ContractApprovalService service = newService(userRepository);
        Contract contract = contract(105L);
        contract.setAmount(new BigDecimal("150000.00"));

        Map<String, Object> variables = service.buildVariables(contract, null);

        assertThat(variables.get("amount")).isInstanceOf(BigDecimal.class);
        assertThat(variables.get("amount")).isEqualTo(new BigDecimal("150000.00"));
        assertThat(variables.get("contractAmount")).isEqualTo("150000.00");
    }
}
