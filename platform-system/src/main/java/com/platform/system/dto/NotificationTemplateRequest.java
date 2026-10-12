package com.platform.system.dto;

import lombok.Data;

/**
 * 通知模板新增/编辑请求。
 */
@Data
public class NotificationTemplateRequest {
    private String templateKey;
    private String locale;
    private String titleTemplate;
    private String bodyTemplate;
    private String description;
    private Integer status;
}
