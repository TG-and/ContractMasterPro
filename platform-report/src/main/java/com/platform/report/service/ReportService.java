package com.platform.report.service;

import com.platform.report.dto.ReportQuery;
import com.platform.report.dto.ReportResult;

import java.util.List;

/**
 * 报表服务（平台底座）。
 */
public interface ReportService {

    /**
     * 列出所有已注册报表的 reportKey。
     */
    List<String> listReportKeys();

    /**
     * 按查询条件执行报表查询。
     */
    ReportResult query(ReportQuery query);
}
