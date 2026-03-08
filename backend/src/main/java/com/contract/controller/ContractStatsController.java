package com.contract.controller;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

/**
 * 合同统计控制器
 */
@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractStatsController {

    private final ContractRepository contractRepository;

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

        // 统计总金额
        BigDecimal totalAmount = contractRepository.sumTotalAmount();

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalCount", totalCount);
        stats.put("statusCount", statusCount);
        stats.put("expiringCount", expiringCount);
        stats.put("expiredCount", expiredCount);
        stats.put("totalAmount", totalAmount != null ? totalAmount.doubleValue() : 0.0);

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

            // 统计该类型的总金额
            double typeAmount = entry.getValue().stream()
                    .filter(c -> c.getAmount() != null)
                    .mapToDouble(c -> c.getAmount().doubleValue())
                    .sum();
            item.put("totalAmount", typeAmount);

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
}
