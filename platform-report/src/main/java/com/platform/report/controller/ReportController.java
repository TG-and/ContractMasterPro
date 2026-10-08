package com.platform.report.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.report.dto.ReportQuery;
import com.platform.report.dto.ReportResult;
import com.platform.report.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 平台报表通用接口。
 */
@RestController
@RequestMapping("/api/platform/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    /**
     * 列出所有已注册报表。
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<String>>> listReportKeys() {
        return ResponseEntity.ok(ApiResponse.success(reportService.listReportKeys()));
    }

    /**
     * 通用报表查询（POST，复杂条件走 body）。
     */
    @PostMapping("/query")
    public ResponseEntity<ApiResponse<ReportResult>> query(@RequestBody ReportQuery query) {
        return ResponseEntity.ok(ApiResponse.success(reportService.query(query)));
    }

    /**
     * 通用报表查询（GET 便捷形式，如 ?reportKey=xxx&startDate=2026-01-01）。
     */
    @GetMapping("/query")
    public ResponseEntity<ApiResponse<ReportResult>> queryByGet(
            @RequestParam String reportKey,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            @RequestParam(required = false) String groupBy) {
        ReportQuery query = new ReportQuery();
        query.setReportKey(reportKey);
        query.setStartDate(startDate);
        query.setEndDate(endDate);
        query.setGroupBy(groupBy);
        return ResponseEntity.ok(ApiResponse.success(reportService.query(query)));
    }
}
