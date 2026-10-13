package com.platform.workflow.dto;

import lombok.Data;

/**
 * 业务流程映射请求（新增/修改）。
 */
@Data
public class ProcessMappingRequest {

    /** 业务类型键（必填） */
    private String bizType;

    /** 映射名称（必填） */
    private String name;

    /** 目标流程定义 Key（必填，须为已部署的流程定义） */
    private String processDefinitionKey;

    /** 描述 */
    private String description;

    /** 优先级，数值越小越优先 */
    private Integer priority;

    /** 是否默认映射 */
    private Boolean defaultFlag;

    /** 状态：1-启用，0-停用 */
    private Integer status;
}
