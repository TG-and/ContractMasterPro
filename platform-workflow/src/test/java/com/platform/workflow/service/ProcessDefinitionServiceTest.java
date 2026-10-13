package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import com.platform.workflow.dto.ProcessDefinitionResponse;
import org.flowable.engine.RepositoryService;
import org.flowable.engine.repository.Deployment;
import org.flowable.engine.repository.DeploymentQuery;
import org.flowable.engine.repository.ProcessDefinition;
import org.flowable.engine.repository.ProcessDefinitionQuery;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Date;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ProcessDefinitionService} 单测：已部署列表映射（含部署时间/挂起状态）与部署校验包装。
 * 使用 mock，不依赖真实部署顺序。
 */
class ProcessDefinitionServiceTest {

    private RepositoryService repositoryService;
    private FlowableWorkflowService flowableWorkflowService;
    private BpmnXmlValidator bpmnXmlValidator;
    private ProcessDefinitionService service;

    @BeforeEach
    void setUp() {
        repositoryService = mock(RepositoryService.class);
        flowableWorkflowService = mock(FlowableWorkflowService.class);
        bpmnXmlValidator = mock(BpmnXmlValidator.class);
        service = new ProcessDefinitionService(repositoryService, flowableWorkflowService, bpmnXmlValidator);
    }

    @Test
    void listMapsDefinitionsWithDeploymentTimeAndSuspendedFlag() {
        ProcessDefinitionQuery query = stubDefinitionQuery();
        ProcessDefinition definition = mock(ProcessDefinition.class);
        when(definition.getId()).thenReturn("purchaseApproval:2:1001");
        when(definition.getKey()).thenReturn("purchaseApproval");
        when(definition.getName()).thenReturn("采购审批流程");
        when(definition.getVersion()).thenReturn(2);
        when(definition.getDeploymentId()).thenReturn("1001");
        when(definition.isSuspended()).thenReturn(true);
        when(definition.getResourceName()).thenReturn("purchase-approval.bpmn20.xml");
        when(query.list()).thenReturn(List.of(definition));

        Date deploymentTime = new Date();
        DeploymentQuery deploymentQuery = mock(DeploymentQuery.class);
        Deployment deployment = mock(Deployment.class);
        when(deployment.getId()).thenReturn("1001");
        when(deployment.getDeploymentTime()).thenReturn(deploymentTime);
        when(deploymentQuery.list()).thenReturn(List.of(deployment));
        when(repositoryService.createDeploymentQuery()).thenReturn(deploymentQuery);

        List<ProcessDefinitionResponse> result = service.listProcessDefinitions();

        assertThat(result).hasSize(1);
        ProcessDefinitionResponse response = result.get(0);
        assertThat(response.getKey()).isEqualTo("purchaseApproval");
        assertThat(response.getVersion()).isEqualTo(2);
        assertThat(response.getDeploymentId()).isEqualTo("1001");
        assertThat(response.getDeploymentTime()).isEqualTo(deploymentTime);
        assertThat(response.getSuspended()).isTrue();
        assertThat(response.getResourceName()).isEqualTo("purchase-approval.bpmn20.xml");
    }

    @Test
    void deployValidatesXmlAndFallsBackToProcessIdAsKey() {
        when(bpmnXmlValidator.validate("<xml/>")).thenReturn("procA");
        Deployment deployment = mock(Deployment.class);
        when(deployment.getId()).thenReturn("d1");
        when(deployment.getName()).thenReturn("procA");
        when(deployment.getKey()).thenReturn("procA");
        when(deployment.getDeploymentTime()).thenReturn(new Date());
        when(flowableWorkflowService.deployProcess("procA", "procA", "<xml/>")).thenReturn(deployment);

        Map<String, Object> result = service.deploy(null, "  ", "<xml/>");

        assertThat(result.get("processDefinitionKey")).isEqualTo("procA");
        assertThat(result.get("processId")).isEqualTo("procA");
        assertThat(result.get("deploymentId")).isEqualTo("d1");
        verify(bpmnXmlValidator).validate("<xml/>");
    }

    @Test
    void deployWrapsFlowableFailureAsReadableBusinessException() {
        when(bpmnXmlValidator.validate(anyString())).thenReturn("procA");
        when(flowableWorkflowService.deployProcess(any(), any(), any()))
                .thenThrow(new RuntimeException("unknown property used"));

        assertThatThrownBy(() -> service.deploy("n", "procA", "<xml/>"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("流程部署失败")
                .hasMessageContaining("unknown property used");
    }

    @Test
    void getBpmnXmlThrowsNotFoundWhenEngineHasNoDefinition() {
        when(flowableWorkflowService.getProcessDefinitionBpmnXml("missing")).thenReturn(null);

        assertThatThrownBy(() -> service.getBpmnXml("missing"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("流程定义不存在");
    }

    @Test
    void suspendWrapsMissingDefinitionAsNotFound() {
        org.flowable.common.engine.api.FlowableObjectNotFoundException notFound =
                new org.flowable.common.engine.api.FlowableObjectNotFoundException("nope", String.class);
        org.mockito.Mockito.doThrow(notFound)
                .when(flowableWorkflowService).suspendProcessDefinition("missing");

        assertThatThrownBy(() -> service.suspend("missing"))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("流程定义不存在");
    }

    private ProcessDefinitionQuery stubDefinitionQuery() {
        ProcessDefinitionQuery query = mock(ProcessDefinitionQuery.class);
        when(repositoryService.createProcessDefinitionQuery()).thenReturn(query);
        when(query.orderByProcessDefinitionKey()).thenReturn(query);
        when(query.asc()).thenReturn(query);
        when(query.orderByProcessDefinitionVersion()).thenReturn(query);
        when(query.desc()).thenReturn(query);
        return query;
    }
}
