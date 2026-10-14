package com.platform.template.dto;

import lombok.Data;

/**
 * 主模板新增/修改请求（平台底座）。
 */
@Data
public class TemplateMasterRequest {

    /** 模板编码（必填，未删除记录中唯一） */
    private String code;

    /** 模板名称（必填） */
    private String name;

    /** 业务分类（自由文本标签，可空） */
    private String category;

    /** 基线标题（可空） */
    private String baselineTitle;

    /** 基线正文（可空） */
    private String baselineContent;

    /** 状态：1-启用，0-停用 */
    private Integer status;

    /** 备注 */
    private String remark;
}
