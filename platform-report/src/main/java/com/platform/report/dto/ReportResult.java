package com.platform.report.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * 报表查询结果（平台底座，泛化抽象，不耦合任何业务）。
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportResult {

    /**
     * 列定义（列名 / 列标识）。
     */
    private List<String> columns;

    /**
     * 数据行，每行为「列 -> 值」的映射。
     */
    private List<Map<String, Object>> rows;

    /**
     * 总记录数。
     */
    private long total;

    /**
     * 静态工厂：以行数作为 total。
     */
    public static ReportResult of(List<String> columns, List<Map<String, Object>> rows) {
        long total = rows == null ? 0L : rows.size();
        return new ReportResult(columns, rows, total);
    }
}
