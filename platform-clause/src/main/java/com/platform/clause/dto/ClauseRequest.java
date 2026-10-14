package com.platform.clause.dto;

import lombok.Data;

/**
 * 条款新增/修改请求（平台底座）。
 */
@Data
public class ClauseRequest {

    /** 条款编号（必填，全局唯一） */
    private String clauseNo;

    /** 标题（必填） */
    private String title;

    /** 正文（必填） */
    private String content;

    /** 所属分类ID（可空） */
    private Long categoryId;

    /** 语言（必填，如 zh-CN / en-US） */
    private String locale;

    /** 辖区（可空，如 CN / SG / US / DE / AE） */
    private String jurisdiction;

    /** 状态：1-启用，0-停用 */
    private Integer status;

    /** 标签（逗号分隔） */
    private String tags;

    /** 适用类型标签（逗号分隔，自由文本，平台不硬依赖具体业务） */
    private String applicableTypes;

    /** 备注 */
    private String remark;
}
