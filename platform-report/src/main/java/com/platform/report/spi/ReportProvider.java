package com.platform.report.spi;

import com.platform.report.dto.ReportQuery;
import com.platform.report.dto.ReportResult;

/**
 * 报表提供方 SPI。
 *
 * <p>平台底座只定义协议，业务模块实现本接口并注册为 Spring Bean，
 * 即可向平台暴露自身报表，底座不感知任何具体业务。</p>
 */
public interface ReportProvider {

    /**
     * 报表唯一标识，需与 {@link ReportQuery#getReportKey()} 对应。
     */
    String getReportKey();

    /**
     * 执行报表查询。
     */
    ReportResult query(ReportQuery query);

    /**
     * 报表描述，默认与 reportKey 一致。
     */
    default String getDescription() {
        return getReportKey();
    }
}
