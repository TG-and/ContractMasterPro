package com.platform.system.dto;

import lombok.Data;

import java.util.List;

/**
 * 模板渲染结果。
 */
@Data
public class TemplateRenderResponse {
    private String title;
    private String body;
    private List<String> placeholders;
}
