package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import com.platform.workflow.dto.ProcessDefinitionResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.common.engine.api.FlowableException;
import org.flowable.common.engine.api.FlowableObjectNotFoundException;
import org.flowable.engine.RepositoryService;
import org.flowable.engine.repository.Deployment;
import org.flowable.engine.repository.ProcessDefinition;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 已部署流程定义的浏览与部署能力（平台底座，通用）。
 *
 * <p>只依赖 Flowable 的 {@link RepositoryService}，不感知任何业务。列表带部署时间与挂起状态；
 * 部署前统一经 {@link BpmnXmlValidator} 做 XML 合法性校验，非法 XML 返回可读的 400 而非 500。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ProcessDefinitionService {

    private final RepositoryService repositoryService;
    private final FlowableWorkflowService flowableWorkflowService;
    private final BpmnXmlValidator bpmnXmlValidator;

    /** 列出全部已部署流程定义（按 key 升序、版本降序），附部署时间。 */
    public List<ProcessDefinitionResponse> listProcessDefinitions() {
        List<ProcessDefinition> definitions = repositoryService.createProcessDefinitionQuery()
                .orderByProcessDefinitionKey().asc()
                .orderByProcessDefinitionVersion().desc()
                .list();

        Map<String, Date> deploymentTimes = repositoryService.createDeploymentQuery().list().stream()
                .collect(Collectors.toMap(Deployment::getId, Deployment::getDeploymentTime, (a, b) -> a));

        return definitions.stream()
                .map(definition -> toResponse(definition, deploymentTimes.get(definition.getDeploymentId())))
                .collect(Collectors.toList());
    }

    /** 按流程定义 ID 读取 BPMN XML。 */
    public String getBpmnXml(String processDefinitionId) {
        String xml = flowableWorkflowService.getProcessDefinitionBpmnXml(processDefinitionId);
        if (xml == null) {
            throw BusinessException.notFound("流程定义不存在: " + processDefinitionId);
        }
        return xml;
    }

    /** 按流程定义 Key 读取最新版本的 BPMN XML。 */
    public String getBpmnXmlByKey(String processDefinitionKey) {
        String xml = flowableWorkflowService.getProcessDefinitionBpmnXmlByKey(processDefinitionKey);
        if (xml == null) {
            throw BusinessException.notFound("流程定义不存在: " + processDefinitionKey);
        }
        return xml;
    }

    /**
     * 部署 BPMN XML。
     *
     * <p>先做 XML 合法性校验；{@code key} 缺省时取 XML 中第一个 {@code <process id>}。
     * Flowable 解析/部署失败时统一转为可读的 400。</p>
     */
    public Map<String, Object> deploy(String name, String key, String bpmnXml) {
        String processId = bpmnXmlValidator.validate(bpmnXml);
        String resolvedKey = (key == null || key.isBlank()) ? processId : key.trim();
        String resolvedName = (name == null || name.isBlank()) ? resolvedKey : name.trim();

        Deployment deployment;
        try {
            deployment = flowableWorkflowService.deployProcess(resolvedName, resolvedKey, bpmnXml);
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            throw BusinessException.badRequest("流程部署失败: " + rootCauseMessage(e));
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("deploymentId", deployment.getId());
        result.put("name", deployment.getName());
        result.put("key", deployment.getKey());
        result.put("deploymentTime", deployment.getDeploymentTime());
        result.put("processDefinitionKey", resolvedKey);
        result.put("processId", processId);
        log.info("流程定义部署成功: deploymentId={}, key={}", deployment.getId(), resolvedKey);
        return result;
    }

    /** 挂起流程定义。 */
    public void suspend(String processDefinitionId) {
        try {
            flowableWorkflowService.suspendProcessDefinition(processDefinitionId);
        } catch (FlowableObjectNotFoundException e) {
            throw BusinessException.notFound("流程定义不存在: " + processDefinitionId);
        } catch (FlowableException e) {
            throw BusinessException.badRequest("挂起流程定义失败: " + e.getMessage());
        }
    }

    /** 激活流程定义。 */
    public void activate(String processDefinitionId) {
        try {
            flowableWorkflowService.activateProcessDefinition(processDefinitionId);
        } catch (FlowableObjectNotFoundException e) {
            throw BusinessException.notFound("流程定义不存在: " + processDefinitionId);
        } catch (FlowableException e) {
            throw BusinessException.badRequest("激活流程定义失败: " + e.getMessage());
        }
    }

    private ProcessDefinitionResponse toResponse(ProcessDefinition definition, Date deploymentTime) {
        ProcessDefinitionResponse response = new ProcessDefinitionResponse();
        response.setId(definition.getId());
        response.setKey(definition.getKey());
        response.setName(definition.getName());
        response.setVersion(definition.getVersion());
        response.setDeploymentId(definition.getDeploymentId());
        response.setDeploymentTime(deploymentTime);
        response.setSuspended(definition.isSuspended());
        response.setCategory(definition.getCategory());
        response.setDescription(definition.getDescription());
        response.setResourceName(definition.getResourceName());
        return response;
    }

    private String rootCauseMessage(Throwable throwable) {
        Throwable cursor = throwable;
        while (cursor.getCause() != null && cursor.getCause() != cursor) {
            cursor = cursor.getCause();
        }
        return cursor.getMessage() == null ? cursor.getClass().getSimpleName() : cursor.getMessage();
    }
}
