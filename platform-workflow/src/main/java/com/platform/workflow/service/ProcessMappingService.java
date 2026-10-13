package com.platform.workflow.service;

import com.platform.common.exception.BusinessException;
import com.platform.workflow.dto.ProcessMappingRequest;
import com.platform.workflow.dto.ProcessMappingResponse;
import com.platform.workflow.entity.ProcessMapping;
import com.platform.workflow.repository.ProcessMappingRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.repository.ProcessDefinition;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * 业务流程映射配置服务（平台底座，通用）。
 *
 * <p>管理员在 UI 上维护「业务类型（{@code bizType}）→ 已部署流程定义 Key」的映射：
 * 同一业务类型可有多条，至多一条默认映射；解析时优先启用中的默认映射，否则取优先级最小者。
 * 底座不感知任何具体业务。</p>
 *
 * <p>业务侧接入点：{@link #resolveProcessDefinitionKey(String)}，传入业务类型即得到应使用的
 * 流程定义 Key（无启用的映射时返回空）。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ProcessMappingService {

    private static final int DEFAULT_PRIORITY = 100;
    private static final int STATUS_ENABLED = 1;

    private final ProcessMappingRepository repository;
    private final FlowableWorkflowService flowableWorkflowService;

    /** 全部映射（按业务类型、优先级、ID 排序），附目标流程定义实时部署状态。 */
    public List<ProcessMappingResponse> list() {
        return repository.findAllByOrderByBizTypeAscPriorityAscIdAsc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /** 映射详情。 */
    public ProcessMappingResponse get(Long id) {
        return toResponse(findById(id));
    }

    /** 新增映射（校验：字段必填、流程定义已部署、同 bizType 默认唯一）。 */
    @Transactional
    public ProcessMappingResponse create(ProcessMappingRequest request) {
        validate(request);
        String bizType = request.getBizType().trim();
        ProcessDefinition definition = requireDeployed(request.getProcessDefinitionKey());

        boolean asDefault = Boolean.TRUE.equals(request.getDefaultFlag());
        if (asDefault && repository.existsByBizTypeAndDefaultFlag(bizType, true)) {
            throw defaultConflict(bizType);
        }

        ProcessMapping mapping = new ProcessMapping();
        applyRequest(mapping, request, bizType, definition);
        mapping = repository.save(mapping);
        log.info("流程映射已创建: id={}, bizType={}, processDefinitionKey={}",
                mapping.getId(), bizType, mapping.getProcessDefinitionKey());
        return toResponse(mapping);
    }

    /** 修改映射（同一 bizType 默认唯一，排除自身）。 */
    @Transactional
    public ProcessMappingResponse update(Long id, ProcessMappingRequest request) {
        ProcessMapping mapping = findById(id);
        validate(request);
        String bizType = request.getBizType().trim();
        ProcessDefinition definition = requireDeployed(request.getProcessDefinitionKey());

        boolean asDefault = request.getDefaultFlag() != null
                ? request.getDefaultFlag()
                : Boolean.TRUE.equals(mapping.getDefaultFlag());
        if (asDefault && repository.existsByBizTypeAndDefaultFlagAndIdNot(bizType, true, id)) {
            throw defaultConflict(bizType);
        }

        applyRequest(mapping, request, bizType, definition);
        mapping = repository.save(mapping);
        log.info("流程映射已更新: id={}, bizType={}, processDefinitionKey={}",
                id, bizType, mapping.getProcessDefinitionKey());
        return toResponse(mapping);
    }

    /** 删除映射。 */
    @Transactional
    public void delete(Long id) {
        ProcessMapping mapping = findById(id);
        repository.delete(mapping);
        log.info("流程映射已删除: id={}, bizType={}", id, mapping.getBizType());
    }

    /** 启用/停用。 */
    @Transactional
    public ProcessMappingResponse updateStatus(Long id, Integer status) {
        if (status == null || (status != 0 && status != STATUS_ENABLED)) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
        ProcessMapping mapping = findById(id);
        mapping.setStatus(status);
        mapping = repository.save(mapping);
        return toResponse(mapping);
    }

    /** 设为该 bizType 的默认映射（同 bizType 已有默认映射时明确报错）。 */
    @Transactional
    public ProcessMappingResponse setDefault(Long id) {
        ProcessMapping mapping = findById(id);
        if (Boolean.TRUE.equals(mapping.getDefaultFlag())) {
            return toResponse(mapping);
        }
        if (repository.existsByBizTypeAndDefaultFlagAndIdNot(mapping.getBizType(), true, id)) {
            throw defaultConflict(mapping.getBizType());
        }
        mapping.setDefaultFlag(true);
        mapping = repository.save(mapping);
        return toResponse(mapping);
    }

    /** 取消默认标记。 */
    @Transactional
    public ProcessMappingResponse clearDefault(Long id) {
        ProcessMapping mapping = findById(id);
        if (Boolean.FALSE.equals(mapping.getDefaultFlag())) {
            return toResponse(mapping);
        }
        mapping.setDefaultFlag(false);
        mapping = repository.save(mapping);
        return toResponse(mapping);
    }

    // ==================== 业务侧接入点 ====================

    /**
     * 按业务类型解析应使用的流程定义 Key。
     *
     * <p>语义：仅取启用中的映射；优先默认映射，否则优先级数值最小者（同优先级按 ID 升序）。
     * 无启用的映射时返回 {@link Optional#empty()}，由业务侧决定兜底。</p>
     */
    public Optional<String> resolveProcessDefinitionKey(String bizType) {
        return selectEnabled(bizType)
                .map(ProcessMapping::getProcessDefinitionKey)
                .filter(key -> key != null && !key.isBlank());
    }

    /** 按业务类型解析命中的映射（含部署状态），供展示/调试。 */
    public Optional<ProcessMappingResponse> resolve(String bizType) {
        return selectEnabled(bizType).map(this::toResponse);
    }

    private Optional<ProcessMapping> selectEnabled(String bizType) {
        if (bizType == null || bizType.isBlank()) {
            return Optional.empty();
        }
        List<ProcessMapping> enabled =
                repository.findByBizTypeAndStatusOrderByPriorityAscIdAsc(bizType.trim(), STATUS_ENABLED);
        return enabled.stream()
                .filter(m -> Boolean.TRUE.equals(m.getDefaultFlag()))
                .findFirst()
                .or(() -> enabled.stream().findFirst());
    }

    // ==================== 内部方法 ====================

    private ProcessMapping findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("流程映射不存在: " + id));
    }

    private ProcessDefinition requireDeployed(String processDefinitionKey) {
        String key = processDefinitionKey == null ? null : processDefinitionKey.trim();
        if (key == null || key.isEmpty()) {
            throw BusinessException.badRequest("流程定义 Key 不能为空");
        }
        ProcessDefinition definition = flowableWorkflowService.getProcessDefinitionByKey(key);
        if (definition == null) {
            throw BusinessException.badRequest("流程定义未部署，无法建立映射: " + key);
        }
        return definition;
    }

    private void validate(ProcessMappingRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (request.getBizType() == null || request.getBizType().isBlank()) {
            throw BusinessException.badRequest("业务类型不能为空");
        }
        if (request.getName() == null || request.getName().isBlank()) {
            throw BusinessException.badRequest("映射名称不能为空");
        }
        if (request.getProcessDefinitionKey() == null || request.getProcessDefinitionKey().isBlank()) {
            throw BusinessException.badRequest("流程定义不能为空");
        }
        if (request.getStatus() != null && request.getStatus() != 0 && request.getStatus() != STATUS_ENABLED) {
            throw BusinessException.badRequest("状态值非法，仅支持 0（停用）/ 1（启用）");
        }
    }

    private void applyRequest(ProcessMapping mapping, ProcessMappingRequest request,
                              String bizType, ProcessDefinition definition) {
        mapping.setBizType(bizType);
        mapping.setName(request.getName().trim());
        mapping.setProcessDefinitionKey(definition.getKey());
        mapping.setProcessDefinitionName(definition.getName());
        mapping.setDescription(trimToNull(request.getDescription()));
        if (request.getPriority() != null) {
            mapping.setPriority(request.getPriority());
        } else if (mapping.getPriority() == null) {
            mapping.setPriority(DEFAULT_PRIORITY);
        }
        if (request.getDefaultFlag() != null) {
            mapping.setDefaultFlag(request.getDefaultFlag());
        } else if (mapping.getDefaultFlag() == null) {
            mapping.setDefaultFlag(false);
        }
        if (request.getStatus() != null) {
            mapping.setStatus(request.getStatus());
        } else if (mapping.getStatus() == null) {
            mapping.setStatus(STATUS_ENABLED);
        }
    }

    private ProcessMappingResponse toResponse(ProcessMapping mapping) {
        ProcessMappingResponse response = new ProcessMappingResponse();
        response.setId(mapping.getId());
        response.setBizType(mapping.getBizType());
        response.setName(mapping.getName());
        response.setProcessDefinitionKey(mapping.getProcessDefinitionKey());
        response.setProcessDefinitionName(mapping.getProcessDefinitionName());
        response.setDescription(mapping.getDescription());
        response.setPriority(mapping.getPriority());
        response.setDefaultFlag(Boolean.TRUE.equals(mapping.getDefaultFlag()));
        response.setStatus(mapping.getStatus());
        response.setCreateTime(mapping.getCreateTime());
        response.setUpdateTime(mapping.getUpdateTime());

        ProcessDefinition definition = flowableWorkflowService.getProcessDefinitionByKey(mapping.getProcessDefinitionKey());
        if (definition != null) {
            response.setProcessDefinitionDeployed(true);
            response.setProcessDefinitionVersion(definition.getVersion());
            response.setProcessDefinitionSuspended(definition.isSuspended());
            if (response.getProcessDefinitionName() == null || response.getProcessDefinitionName().isBlank()) {
                response.setProcessDefinitionName(definition.getName());
            }
        } else {
            response.setProcessDefinitionDeployed(false);
        }
        return response;
    }

    private BusinessException defaultConflict(String bizType) {
        return BusinessException.badRequest(
                "业务类型「" + bizType + "」已存在默认映射，同一业务类型下只允许一个默认映射");
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
