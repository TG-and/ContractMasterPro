package com.contract.report;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.contract.service.ContractService;
import com.platform.report.dto.ReportQuery;
import com.platform.report.dto.ReportResult;
import com.platform.report.spi.ReportProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * 合同金额报表提供方（业务侧）。
 *
 * <p>按「状态 + 类型」统计合同数量与金额合计，数据经 {@link ContractService#buildDataScopeSpecification()}
 * 做数据权限过滤，避免越权统计全量数据。</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ContractAmountReportProvider implements ReportProvider {

    public static final String REPORT_KEY = "contract-amount-by-status-type";

    private final ContractRepository contractRepository;
    private final ContractService contractService;

    @Override
    public String getReportKey() {
        return REPORT_KEY;
    }

    @Override
    public String getDescription() {
        return "合同金额按状态/类型统计";
    }

    @Override
    public ReportResult query(ReportQuery query) {
        Specification<Contract> spec = contractService.buildDataScopeSpecification();

        // 可选时间范围过滤（按合同开始日期）
        if (query != null) {
            LocalDate start = parseDate(query.getStartDate());
            LocalDate end = parseDate(query.getEndDate());
            if (start != null) {
                spec = spec.and((root, cq, cb) -> cb.greaterThanOrEqualTo(root.get("startDate"), start));
            }
            if (end != null) {
                spec = spec.and((root, cq, cb) -> cb.lessThanOrEqualTo(root.get("startDate"), end));
            }
        }

        List<Contract> contracts = contractRepository.findAll(spec);

        // key = status|type，value = [count, amount]
        Map<String, long[]> counts = new TreeMap<>();
        Map<String, BigDecimal> amounts = new TreeMap<>();
        for (Contract contract : contracts) {
            String status = StringUtils.hasText(contract.getStatus()) ? contract.getStatus() : "unknown";
            String type = StringUtils.hasText(contract.getType()) ? contract.getType() : "unknown";
            String key = status + "|" + type;
            counts.computeIfAbsent(key, k -> new long[1])[0]++;
            BigDecimal amount = contract.getAmount() == null ? BigDecimal.ZERO : contract.getAmount();
            amounts.merge(key, amount, BigDecimal::add);
        }

        List<Map<String, Object>> rows = new ArrayList<>();
        for (Map.Entry<String, long[]> entry : counts.entrySet()) {
            String[] parts = entry.getKey().split("\\|", 2);
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("status", parts[0]);
            row.put("type", parts.length > 1 ? parts[1] : "unknown");
            row.put("count", entry.getValue()[0]);
            row.put("amount", amounts.getOrDefault(entry.getKey(), BigDecimal.ZERO));
            rows.add(row);
        }

        log.info("合同金额报表查询完成: reportKey={}, groupCount={}, totalContracts={}",
                REPORT_KEY, rows.size(), contracts.size());

        return new ReportResult(
                List.of("status", "type", "count", "amount"),
                rows,
                contracts.size());
    }

    private LocalDate parseDate(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        try {
            return LocalDate.parse(value.trim());
        } catch (Exception e) {
            log.warn("报表日期参数非法，已忽略: value={}", value);
            return null;
        }
    }
}
