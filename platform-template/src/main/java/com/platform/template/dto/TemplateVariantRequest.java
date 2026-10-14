package com.platform.template.dto;

import lombok.Data;

/**
 * 模板 locale 变体新增/修改请求（平台底座）。
 */
@Data
public class TemplateVariantRequest {

    /** 语言/地区，如 zh-CN / en-US / de-DE（必填） */
    private String locale;

    /** 变体标题（必填） */
    private String title;

    /** 变体正文（必填） */
    private String content;

    /** 状态：1-启用，0-停用，2-草稿（可空，默认草稿） */
    private Integer status;

    /** 变更说明（可空） */
    private String changeNote;
}
