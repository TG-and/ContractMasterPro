package com.contract.controller;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.contract.repository.WorkflowInstanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;

/**
 * 合同统计控制器
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractStatsController {

    private final ContractRepository contractRepository;
    private final WorkflowInstanceRepository workflowInstanceRepository;

    /**
     * 获取合同统计数据
     * 路径: /api/contracts/stats
     * 返回总合同数、各状态数量、即将到期数量等
     */
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        // 统计总合同数
        long totalCount = contractRepository.count();

        // 统计各状态数量
        List<Object[]> statusResults = contractRepository.countByStatus();
        Map<String, Long> statusCount = new LinkedHashMap<>();
        for (Object[] result : statusResults) {
            String status = (String) result[0];
            Long count = (Long) result[1];
            statusCount.put(status, count);
        }

        // 统计即将到期的合同数量（30天内）
        LocalDate now = LocalDate.now();
        LocalDate thirtyDaysLater = now.plusDays(30);
        List<Contract> expiringContracts = contractRepository.findExpiringContracts(now, thirtyDaysLater);
        long expiringCount = expiringContracts.size();

        // 统计已过期的合同数量
        long expiredCount = contractRepository.countExpiredContracts(now);

        // 金额按币种分组（不同币种不可直接相加）
        List<Map<String, Object>> amountByCurrency = groupByCurrency(contractRepository.findAll());

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalCount", totalCount);
        stats.put("statusCount", statusCount);
        stats.put("expiringCount", expiringCount);
        stats.put("expiredCount", expiredCount);
        stats.put("amountByCurrency", amountByCurrency);

        return ResponseEntity.ok(stats);
    }

    /**
     * 获取合同类型分布
     * 路径: /api/contracts/type-distribution
     * 返回各类型合同的数量和金额统计
     */
    @GetMapping("/type-distribution")
    public ResponseEntity<List<Map<String, Object>>> getTypeDistribution() {
        // 统计各类型的合同数量
        List<Object[]> typeResults = contractRepository.countByType();
        List<Contract> allContracts = contractRepository.findAll();

        // 按类型分组统计
        Map<String, List<Contract>> typeGroups = new LinkedHashMap<>();
        for (Contract contract : allContracts) {
            String type = contract.getType();
            if (type == null || type.isEmpty()) {
                type = "未分类";
            }
            typeGroups.computeIfAbsent(type, k -> new ArrayList<>()).add(contract);
        }

        List<Map<String, Object>> distribution = new ArrayList<>();
        for (Map.Entry<String, List<Contract>> entry : typeGroups.entrySet()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("type", entry.getKey());
            item.put("count", entry.getValue().size());

            // 该类型金额按币种分组，避免跨币种直接相加
            item.put("amountByCurrency", groupByCurrency(entry.getValue()));

            distribution.add(item);
        }

        return ResponseEntity.ok(distribution);
    }

    /**
     * 获取即将到期的合同
     * 路径: /api/contracts/expiring
     * 返回指定天数内即将到期的合同
     */
    @GetMapping("/expiring")
    public ResponseEntity<List<Contract>> getExpiringContracts(
            @RequestParam(defaultValue = "30") int days) {
        LocalDate now = LocalDate.now();
        LocalDate futureDate = now.plusDays(days);

        List<Contract> expiringContracts = contractRepository.findExpiringContracts(now, futureDate);

        return ResponseEntity.ok(expiringContracts);
    }

    /**
     * 获取金额统计
     * 路径: /api/contracts/amount-stats
     * 返回合同金额相关统计
     */
    @GetMapping("/amount-stats")
    public ResponseEntity<Map<String, Object>> getAmountStats() {
        List<Contract> contracts = contractRepository.findAll();

        // 合同数量（有金额的）
        long countWithAmount = contracts.stream()
                .filter(c -> c.getAmount() != null)
                .count();

        Map<String, Object> stats = new LinkedHashMap<>();
        // 金额按币种分组，不同币种不直接相加
        stats.put("byCurrency", groupByCurrency(contracts));
        stats.put("countWithAmount", countWithAmount);

        return ResponseEntity.ok(stats);
    }

    /**
     * 获取按月份的合同统计
     * 路径: /api/contracts/monthly-stats
     * 返回每月创建的合同数量和金额
     */
    @GetMapping("/monthly-stats")
    public ResponseEntity<List<Map<String, Object>>> getMonthlyStats(
            @RequestParam(defaultValue = "12") int months) {
        List<Contract> contracts = contractRepository.findAll();

        // 按月份分组
        Map<String, List<Contract>> monthlyGroups = new LinkedHashMap<>();
        for (Contract contract : contracts) {
            if (contract.getCreatedAt() != null) {
                String monthKey = contract.getCreatedAt().getYear() + "-" +
                        String.format("%02d", contract.getCreatedAt().getMonthValue());
                monthlyGroups.computeIfAbsent(monthKey, k -> new ArrayList<>()).add(contract);
            }
        }

        List<Map<String, Object>> monthlyStats = new ArrayList<>();
        for (Map.Entry<String, List<Contract>> entry : monthlyGroups.entrySet()) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("month", entry.getKey());
            item.put("count", entry.getValue().size());

            // 该月金额按币种分组
            item.put("amountByCurrency", groupByCurrency(entry.getValue()));

            monthlyStats.add(item);
        }

        return ResponseEntity.ok(monthlyStats);
    }

    /**
     * 获取审批时效统计
     * 路径: /api/contracts/approval-time-stats
     * 返回审批平均耗时等统计
     */
    @GetMapping("/approval-time-stats")
    public ResponseEntity<Map<String, Object>> getApprovalTimeStats() {
        List<com.contract.entity.WorkflowInstance> instances = workflowInstanceRepository.findAll();

        // 计算已完成审批的平均耗时
        List<Long> durations = new ArrayList<>();
        for (com.contract.entity.WorkflowInstance instance : instances) {
            if (instance.getStartTime() != null && instance.getEndTime() != null) {
                if ("completed".equals(instance.getStatus()) || "rejected".equals(instance.getStatus())) {
                    long hours = ChronoUnit.HOURS.between(instance.getStartTime(), instance.getEndTime());
                    durations.add(hours);
                }
            }
        }

        Map<String, Object> stats = new LinkedHashMap<>();
        if (!durations.isEmpty()) {
            double avgHours = durations.stream()
                    .mapToLong(Long::longValue)
                    .average()
                    .orElse(0);
            stats.put("averageHours", Math.round(avgHours * 100.0) / 100.0);
            stats.put("completedCount", durations.size());
            stats.put("minHours", durations.stream().mapToLong(Long::longValue).min().orElse(0));
            stats.put("maxHours", durations.stream().mapToLong(Long::longValue).max().orElse(0));
        } else {
            stats.put("averageHours", 0);
            stats.put("completedCount", 0);
            stats.put("minHours", 0);
            stats.put("maxHours", 0);
        }

        // 统计各状态的审批数量
        long runningCount = instances.stream()
                .filter(i -> "running".equals(i.getStatus()))
                .count();
        long completedCount = instances.stream()
                .filter(i -> "completed".equals(i.getStatus()))
                .count();
        long rejectedCount = instances.stream()
                .filter(i -> "rejected".equals(i.getStatus()))
                .count();
        long cancelledCount = instances.stream()
                .filter(i -> "cancelled".equals(i.getStatus()))
                .count();

        stats.put("runningCount", runningCount);
        stats.put("completedCount", completedCount + (Long) stats.getOrDefault("completedCount", 0L));
        stats.put("rejectedCount", rejectedCount);
        stats.put("cancelledCount", cancelledCount);
        stats.put("totalCount", instances.size());

        return ResponseEntity.ok(stats);
    }

    /**
     * 获取状态和类型交叉统计
     * 路径: /api/contracts/status-type-stats
     * 返回各状态各类型的合同数量
     */
    @GetMapping("/status-type-stats")
    public ResponseEntity<List<Map<String, Object>>> getStatusTypeStats() {
        List<Object[]> results = contractRepository.countByStatusAndType();
        List<Map<String, Object>> stats = new ArrayList<>();

        for (Object[] result : results) {
            Map<String, Object> item = new HashMap<>();
            item.put("status", result[0]);
            item.put("type", result[1]);
            item.put("count", result[2]);
            stats.add(item);
        }

        return ResponseEntity.ok(stats);
    }

    /**
     * 获取合同金额区间分布
     * 路径: /api/contracts/amount-range-distribution
     * 返回不同金额区间的合同数量
     */
    @GetMapping("/amount-range-distribution")
    public ResponseEntity<List<Map<String, Object>>> getAmountRangeDistribution() {
        List<Contract> contracts = contractRepository.findAll();

        // 定义金额区间 (min, max, label)
        List<Map<String, Object>> ranges = new ArrayList<>();
        ranges.add(Map.of("min", 0.0, "max", 100000.0, "label", "10万以下"));
        ranges.add(Map.of("min", 100000.0, "max", 500000.0, "label", "10-50万"));
        ranges.add(Map.of("min", 500000.0, "max", 1000000.0, "label", "50-100万"));
        ranges.add(Map.of("min", 1000000.0, "max", 5000000.0, "label", "100-500万"));
        ranges.add(Map.of("min", 5000000.0, "max", Double.MAX_VALUE, "label", "500万以上"));

        List<Map<String, Object>> distribution = new ArrayList<>();
        for (Map<String, Object> range : ranges) {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("range", range.get("label"));
            item.put("minAmount", range.get("min"));
            Object maxVal = range.get("max");
            item.put("maxAmount", maxVal.equals(Double.MAX_VALUE) ? "无限制" : maxVal);

            long count = contracts.stream()
                    .filter(c -> c.getAmount() != null)
                    .filter(c -> {
                        double amount = c.getAmount().doubleValue();
                        double minAmount = (double) range.get("min");
                        double maxAmount = (double) range.get("max");
                        if (maxAmount == Double.MAX_VALUE) {
                            return amount >= minAmount;
                        }
                        return amount >= minAmount && amount < maxAmount;
                    })
                    .count();

            item.put("count", count);
            distribution.add(item);
        }

        return ResponseEntity.ok(distribution);
    }

    /**
     * 获取仪表盘概览数据
     * 路径: /api/contracts/dashboard
     * 返回仪表盘所需的综合数据
     */
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        LocalDate now = LocalDate.now();

        // 总合同数
        long totalCount = contractRepository.count();

        // 待审批数量
        long pendingCount = contractRepository.countByStatus("pending");

        // 审批中数量
        long reviewingCount = contractRepository.countByStatus("reviewing");

        // 已通过数量
        long approvedCount = contractRepository.countByStatus("approved");

        // 已拒绝数量
        long rejectedCount = contractRepository.countByStatus("rejected");

        // 草稿数量
        long draftCount = contractRepository.countByStatus("draft");

        // 即将到期（30天内）
        LocalDate thirtyDaysLater = now.plusDays(30);
        long expiringCount = contractRepository.findExpiringContracts(now, thirtyDaysLater).size();

        // 已过期数量
        long expiredCount = contractRepository.countExpiredContracts(now);

        // 金额按币种分组（不跨币种相加）
        List<Contract> allContracts = contractRepository.findAll();
        List<Map<String, Object>> amountByCurrency = groupByCurrency(allContracts);

        // 本月新增合同
        LocalDateTime startOfMonth = now.withDayOfMonth(1).atStartOfDay();
        List<Contract> thisMonthContracts = allContracts.stream()
                .filter(c -> c.getCreatedAt() != null && c.getCreatedAt().isAfter(startOfMonth))
                .toList();
        long thisMonthCount = thisMonthContracts.size();

        // 本月新增金额（按币种分组）
        List<Map<String, Object>> thisMonthAmountByCurrency = groupByCurrency(thisMonthContracts);

        // 流程实例统计
        List<com.contract.entity.WorkflowInstance> instances = workflowInstanceRepository.findAll();
        long approvalRunning = instances.stream()
                .filter(i -> "running".equals(i.getStatus()))
                .count();
        long approvalCompleted = instances.stream()
                .filter(i -> "completed".equals(i.getStatus()))
                .count();

        Map<String, Object> dashboard = new LinkedHashMap<>();
        dashboard.put("totalCount", totalCount);
        dashboard.put("pendingCount", pendingCount + reviewingCount);
        dashboard.put("approvedCount", approvedCount);
        dashboard.put("rejectedCount", rejectedCount);
        dashboard.put("draftCount", draftCount);
        dashboard.put("expiringCount", expiringCount);
        dashboard.put("expiredCount", expiredCount);
        dashboard.put("amountByCurrency", amountByCurrency);
        dashboard.put("thisMonthCount", thisMonthCount);
        dashboard.put("thisMonthAmountByCurrency", thisMonthAmountByCurrency);
        dashboard.put("approvalRunning", approvalRunning);
        dashboard.put("approvalCompleted", approvalCompleted);

        return ResponseEntity.ok(dashboard);
    }

    /**
     * 按币种统计金额。
     * 路径: /api/contracts/stats-by-currency
     * 不同币种之间不做换算、不直接相加。
     */
    @GetMapping("/stats-by-currency")
    public ResponseEntity<List<Map<String, Object>>> getStatsByCurrency() {
        return ResponseEntity.ok(groupByCurrency(contractRepository.findAll()));
    }

    /**
     * 将合同金额按币种分组统计。
     *
     * @param contracts 合同集合
     * @return 每个币种一组：currency / count / totalAmount / averageAmount / maxAmount / minAmount
     */
    private List<Map<String, Object>> groupByCurrency(List<Contract> contracts) {
        Map<String, List<Contract>> groups = new LinkedHashMap<>();
        for (Contract contract : contracts) {
            String currency = contract.getCurrency();
            if (currency == null || currency.isBlank()) {
                currency = "CNY";
            }
            groups.computeIfAbsent(currency.toUpperCase(), k -> new ArrayList<>()).add(contract);
        }

        List<Map<String, Object>> result = new ArrayList<>();
        for (Map.Entry<String, List<Contract>> entry : groups.entrySet()) {
            List<Contract> items = entry.getValue();
            List<Contract> withAmount = items.stream()
                    .filter(c -> c.getAmount() != null)
                    .toList();

            double total = withAmount.stream().mapToDouble(c -> c.getAmount().doubleValue()).sum();
            double average = withAmount.isEmpty() ? 0.0
                    : withAmount.stream().mapToDouble(c -> c.getAmount().doubleValue()).average().orElse(0.0);
            double max = withAmount.stream().mapToDouble(c -> c.getAmount().doubleValue()).max().orElse(0.0);
            double min = withAmount.stream().mapToDouble(c -> c.getAmount().doubleValue()).min().orElse(0.0);

            Map<String, Object> item = new LinkedHashMap<>();
            item.put("currency", entry.getKey());
            item.put("count", items.size());
            item.put("amountCount", withAmount.size());
            item.put("totalAmount", Math.round(total * 100.0) / 100.0);
            item.put("averageAmount", Math.round(average * 100.0) / 100.0);
            item.put("maxAmount", max);
            item.put("minAmount", min);
            result.add(item);
        }
        return result;
    }
}
