package com.platform.clause.dto;

import lombok.Data;

/**
 * 条款分类新增/修改请求（平台底座）。
 */
@Data
public class ClauseCategoryRequest {

    /** 分类名称（必填） */
    private String name;

    /** 分类编码（可空） */
    private String code;

    /** 父分类ID，顶级为 0 / 空 */
    private Long parentId;

    /** 排序值 */
    private Integer sortOrder;

    /** 是否启用 */
    private Boolean enabled;

    /** 备注 */
    private String remark;
}
