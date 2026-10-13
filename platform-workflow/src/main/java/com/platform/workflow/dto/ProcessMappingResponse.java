package com.platform.workflow.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 业务流程映射响应，附带目标流程定义的实时部署状态（供 UI 展示）。
 */
@Data
public class ProcessMappingResponse {

    private Long id;

    private String bizType;

    private String name;

    private String processDefinitionKey;

    private String processDefinitionName;

    /** 已部署流程定义的最新版本；未部署时为 null */
    private Integer processDefinitionVersion;

    /** 目标流程定义当前是否已部署 */
    private Boolean processDefinitionDeployed;

    /** 目标流程定义当前是否处于挂起状态 */
    private Boolean processDefinitionSuspended;

    private String description;

    private Integer priority;

    private Boolean defaultFlag;

    private Integer status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
}
