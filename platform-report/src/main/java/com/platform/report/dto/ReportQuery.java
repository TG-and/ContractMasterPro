package com.platform.report.dto;

import lombok.Data;

import java.util.HashMap;
import java.util.Map;

/**
 * 报表查询参数（平台底座，泛化抽象，不耦合任何业务）。
 */
@Data
public class ReportQuery {

    /**
     * 报表标识，用于定位具体的 {@code ReportProvider}。
     */
    private String reportKey;

    /**
     * 开始日期（字符串，格式由具体报表提供方约定）。
     */
    private String startDate;

    /**
     * 结束日期（字符串，格式由具体报表提供方约定）。
     */
    private String endDate;

    /**
     * 分组维度（如 day / week / month，由具体报表提供方约定）。
     */
    private String groupBy;

    /**
     * 扩展查询参数。
     */
    private Map<String, Object> params = new HashMap<>();
}
