package com.platform.system.dto;

import lombok.Data;

import java.util.Map;

/**
 * 模板渲染请求：既支持对未保存的模板做预览（传 title/body），
 * 也支持对已保存模板按 id 渲染（见 service）。
 */
@Data
public class TemplateRenderRequest {
    private String titleTemplate;
    private String bodyTemplate;
    private Map<String, Object> variables;
}
