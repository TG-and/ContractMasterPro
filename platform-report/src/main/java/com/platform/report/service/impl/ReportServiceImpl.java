package com.platform.report.service.impl;

import com.platform.common.exception.BusinessException;
import com.platform.report.dto.ReportQuery;
import com.platform.report.dto.ReportResult;
import com.platform.report.service.ReportService;
import com.platform.report.spi.ReportProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * 报表服务实现：基于 {@link ReportProvider} SPI 做分发，不耦合任何业务。
 */
@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final List<ReportProvider> providers;

    @Override
    public List<String> listReportKeys() {
        if (providers == null || providers.isEmpty()) {
            return Collections.emptyList();
        }
        return providers.stream()
                .filter(Objects::nonNull)
                .map(ReportProvider::getReportKey)
                .filter(Objects::nonNull)
                .toList();
    }

    @Override
    public ReportResult query(ReportQuery query) {
        if (query == null || !StringUtils.hasText(query.getReportKey())) {
            throw BusinessException.badRequest("reportKey 不能为空");
        }
        if (providers == null || providers.isEmpty()) {
            return ReportResult.of(Collections.emptyList(), Collections.emptyList());
        }
        String reportKey = query.getReportKey();
        return providers.stream()
                .filter(Objects::nonNull)
                .filter(provider -> reportKey.equals(provider.getReportKey()))
                .findFirst()
                .orElseThrow(() -> BusinessException.notFound("未找到报表: " + reportKey))
                .query(query);
    }
}
