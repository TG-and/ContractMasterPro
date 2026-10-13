package com.platform.workflow.dto;

import lombok.Data;

import java.util.Date;

/**
 * 已部署流程定义视图（平台级浏览用）。
 */
@Data
public class ProcessDefinitionResponse {

    /** 流程定义 ID，形如 key:version:deploymentId */
    private String id;

    private String key;

    private String name;

    private Integer version;

    private String deploymentId;

    /** 部署时间 */
    private Date deploymentTime;

    /** 是否挂起 */
    private Boolean suspended;

    private String category;

    private String description;

    private String resourceName;
}
