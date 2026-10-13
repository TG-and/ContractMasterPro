package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import com.platform.workflow.dto.ProcessMappingRequest;
import com.platform.workflow.dto.ProcessMappingResponse;
import com.platform.workflow.entity.ProcessMapping;
import com.platform.workflow.repository.ProcessMappingRepository;
import org.flowable.engine.repository.ProcessDefinition;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ProcessMappingService} 单测：
 * 解析（命中默认 / 按优先级 / 未命中 / 已停用）与「同 bizType 默认唯一」冲突。
 */
class ProcessMappingServiceTest {

    private ProcessMappingRepository repository;
    private FlowableWorkflowService flowableWorkflowService;
    private ProcessMappingService service;

    @BeforeEach
    void setUp() {
        repository = mock(ProcessMappingRepository.class);
        flowableWorkflowService = mock(FlowableWorkflowService.class);
        service = new ProcessMappingService(repository, flowableWorkflowService);
    }

    @Test
    void resolvePrefersEnabledDefaultMapping() {
        ProcessMapping byPriority = mapping(1L, "PURCHASE", "purchaseApproval", false, 10, 1);
        ProcessMapping byDefault = mapping(2L, "PURCHASE", "purchaseApproval3Level", true, 90, 1);
        when(repository.findByBizTypeAndStatusOrderByPriorityAscIdAsc("PURCHASE", 1))
                .thenReturn(List.of(byPriority, byDefault));

        Optional<String> resolved = service.resolveProcessDefinitionKey("PURCHASE");

        assertThat(resolved).contains("purchaseApproval3Level");
    }

    @Test
    void resolveFallsBackToSmallestPriorityWhenNoDefault() {
        ProcessMapping first = mapping(1L, "PURCHASE", "purchaseSmall", false, 10, 1);
        ProcessMapping second = mapping(2L, "PURCHASE", "purchaseLarge", false, 20, 1);
        when(repository.findByBizTypeAndStatusOrderByPriorityAscIdAsc("PURCHASE", 1))
                .thenReturn(List.of(first, second));

        assertThat(service.resolveProcessDefinitionKey("PURCHASE")).contains("purchaseSmall");
    }

    @Test
    void resolveReturnsEmptyWhenNothingConfigured() {
        when(repository.findByBizTypeAndStatusOrderByPriorityAscIdAsc("UNKNOWN", 1))
                .thenReturn(List.of());

        assertThat(service.resolveProcessDefinitionKey("UNKNOWN")).isEmpty();
        assertThat(service.resolveProcessDefinitionKey(" ")).isEmpty();
    }

    @Test
    void resolveOnlyQueriesEnabledMappings() {
        // 已停用映射不会被查询返回（repository 语义 status=1），因此解析为空
        when(repository.findByBizTypeAndStatusOrderByPriorityAscIdAsc("PURCHASE", 1))
                .thenReturn(List.of());

        assertThat(service.resolveProcessDefinitionKey("PURCHASE")).isEmpty();
        verify(repository).findByBizTypeAndStatusOrderByPriorityAscIdAsc("PURCHASE", 1);
    }

    @Test
    void createRejectsSecondDefaultForSameBizType() {
        ProcessDefinition definition = definition("purchaseApproval");
        when(flowableWorkflowService.getProcessDefinitionByKey("purchaseApproval")).thenReturn(definition);
        when(repository.existsByBizTypeAndDefaultFlag("PURCHASE", true)).thenReturn(true);

        ProcessMappingRequest request = request("PURCHASE", "采购审批", "purchaseApproval", true, 1);

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("只允许一个默认映射");
        verify(repository, never()).save(any(ProcessMapping.class));
    }

    @Test
    void createPersistsResolvedProcessDefinitionName() {
        ProcessDefinition definition = definition("purchaseApproval");
        when(flowableWorkflowService.getProcessDefinitionByKey("purchaseApproval")).thenReturn(definition);
        when(repository.existsByBizTypeAndDefaultFlag("PURCHASE", true)).thenReturn(false);
        when(repository.save(any(ProcessMapping.class))).thenAnswer(invocation -> invocation.getArgument(0));

        ProcessMappingResponse created = service.create(request("PURCHASE", "采购审批", "purchaseApproval", false, 1));

        assertThat(created.getBizType()).isEqualTo("PURCHASE");
        assertThat(created.getProcessDefinitionKey()).isEqualTo("purchaseApproval");
        assertThat(created.getProcessDefinitionName()).isEqualTo("purchaseApproval-name");
        assertThat(created.getProcessDefinitionDeployed()).isTrue();
        assertThat(created.getDefaultFlag()).isFalse();
    }

    @Test
    void createRejectsUndepolyedProcessDefinition() {
        when(flowableWorkflowService.getProcessDefinitionByKey("ghost")).thenReturn(null);

        ProcessMappingRequest request = request("PURCHASE", "幽灵流程", "ghost", false, 1);

        assertThatThrownBy(() -> service.create(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("未部署");
        verify(repository, never()).save(any(ProcessMapping.class));
    }

    @Test
    void updateRejectsDefaultConflictExcludingSelf() {
        ProcessMapping existing = mapping(5L, "PURCHASE", "purchaseApproval", false, 100, 1);
        when(repository.findById(5L)).thenReturn(Optional.of(existing));
        ProcessDefinition definition = definition("purchaseApproval");
        when(flowableWorkflowService.getProcessDefinitionByKey("purchaseApproval")).thenReturn(definition);
        when(repository.existsByBizTypeAndDefaultFlagAndIdNot("PURCHASE", true, 5L)).thenReturn(true);

        ProcessMappingRequest request = request("PURCHASE", "采购审批", "purchaseApproval", true, 1);

        assertThatThrownBy(() -> service.update(5L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("只允许一个默认映射");
    }

    @Test
    void setDefaultRejectsWhenAnotherDefaultExists() {
        ProcessMapping existing = mapping(7L, "PURCHASE", "purchaseApproval", false, 100, 1);
        when(repository.findById(7L)).thenReturn(Optional.of(existing));
        when(repository.existsByBizTypeAndDefaultFlagAndIdNot("PURCHASE", true, 7L)).thenReturn(true);

        assertThatThrownBy(() -> service.setDefault(7L))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("只允许一个默认映射");
    }

    @Test
    void listEnrichesDeploymentStatus() {
        ProcessMapping mapping = mapping(1L, "PURCHASE", "purchaseApproval", true, 100, 1);
        when(repository.findAllByOrderByBizTypeAscPriorityAscIdAsc()).thenReturn(List.of(mapping));
        ProcessDefinition definition = definition("purchaseApproval");
        when(flowableWorkflowService.getProcessDefinitionByKey("purchaseApproval")).thenReturn(definition);

        List<ProcessMappingResponse> list = service.list();

        assertThat(list).hasSize(1);
        assertThat(list.get(0).getProcessDefinitionDeployed()).isTrue();
        assertThat(list.get(0).getProcessDefinitionVersion()).isEqualTo(2);
    }

    // ---------- helpers ----------

    private ProcessDefinition definition(String key) {
        ProcessDefinition definition = mock(ProcessDefinition.class);
        when(definition.getKey()).thenReturn(key);
        when(definition.getName()).thenReturn(key + "-name");
        when(definition.getVersion()).thenReturn(2);
        when(definition.isSuspended()).thenReturn(false);
        return definition;
    }

    private ProcessMapping mapping(Long id, String bizType, String key, boolean defaultFlag,
                                   int priority, int status) {
        ProcessMapping mapping = new ProcessMapping();
        mapping.setId(id);
        mapping.setBizType(bizType);
        mapping.setName(bizType + "-" + key);
        mapping.setProcessDefinitionKey(key);
        mapping.setDefaultFlag(defaultFlag);
        mapping.setPriority(priority);
        mapping.setStatus(status);
        return mapping;
    }

    private ProcessMappingRequest request(String bizType, String name, String key, boolean defaultFlag, int status) {
        ProcessMappingRequest request = new ProcessMappingRequest();
        request.setBizType(bizType);
        request.setName(name);
        request.setProcessDefinitionKey(key);
        request.setDefaultFlag(defaultFlag);
        request.setStatus(status);
        return request;
    }
}
