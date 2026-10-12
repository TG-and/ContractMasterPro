package com.platform.system.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 通知模板响应（含模板中用到的占位符列表）。
 */
@Data
public class NotificationTemplateResponse {
    private Long id;
    private String templateKey;
    private String locale;
    private String titleTemplate;
    private String bodyTemplate;
    private String description;
    private Integer status;
    private List<String> placeholders;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
