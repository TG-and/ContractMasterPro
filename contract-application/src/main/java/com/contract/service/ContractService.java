package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.platform.system.service.DataScopeCalculator;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * 合同管理服务
 */
@Service
@RequiredArgsConstructor
public class ContractService {

    private final ContractRepository contractRepository;
    private final ContractApprovalService contractApprovalService;
    private final DataScopeCalculator dataScopeCalculator;

    /**
     * 分页查询所有合同（带数据权限过滤）
     */
    public Page<Contract> findAll(Pageable pageable) {
        Specification<Contract> spec = buildDataScopeSpecification();
        return contractRepository.findAll(spec, pageable);
    }

    /**
     * 根据关键词搜索合同（带数据权限过滤）
     */
    public List<Contract> search(String keyword) {
        Specification<Contract> spec = buildDataScopeSpecification();
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.or(
                cb.like(root.get("title"), "%" + keyword + "%"),
                cb.like(root.get("contractNo"), "%" + keyword + "%"),
                cb.like(root.get("partyA"), "%" + keyword + "%"),
                cb.like(root.get("partyB"), "%" + keyword + "%")
            ));
        }
        return contractRepository.findAll(spec);
    }

    /**
     * 高级搜索（分页，带数据权限过滤）
     */
    public Page<Contract> advancedSearch(
            String keyword,
            String status,
            String type,
            String partyA,
            String partyB,
            BigDecimal minAmount,
            BigDecimal maxAmount,
            LocalDate startDateFrom,
            LocalDate startDateTo,
            LocalDate endDateFrom,
            LocalDate endDateTo,
            Pageable pageable) {
        Specification<Contract> spec = buildDataScopeSpecification();

        // Add keyword filter
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.or(
                cb.like(root.get("title"), "%" + keyword + "%"),
                cb.like(root.get("contractNo"), "%" + keyword + "%"),
                cb.like(root.get("partyA"), "%" + keyword + "%"),
                cb.like(root.get("partyB"), "%" + keyword + "%")
            ));
        }

        // Add status filter
        if (status != null && !status.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        }

        // Add type filter
        if (type != null && !type.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("type"), type));
        }

        // Add partyA filter
        if (partyA != null && !partyA.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.like(root.get("partyA"), "%" + partyA + "%"));
        }

        // Add partyB filter
        if (partyB != null && !partyB.isEmpty()) {
            spec = spec.and((root, query, cb) -> cb.like(root.get("partyB"), "%" + partyB + "%"));
        }

        // Add amount range filters
        if (minAmount != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("amount"), minAmount));
        }
        if (maxAmount != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("amount"), maxAmount));
        }

        // Add date range filters
        if (startDateFrom != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("startDate"), startDateFrom));
        }
        if (startDateTo != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("startDate"), startDateTo));
        }
        if (endDateFrom != null) {
            spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("endDate"), endDateFrom));
        }
        if (endDateTo != null) {
            spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("endDate"), endDateTo));
        }

        return contractRepository.findAll(spec, pageable);
    }

    /**
     * 根据ID查询合同
     */
    public Optional<Contract> findById(Long id) {
        return contractRepository.findById(id);
    }

    /**
     * 创建合同
     */
    @Transactional
    public Contract create(Contract contract) {
        return contractRepository.save(contract);
    }

    /**
     * 更新合同
     */
    @Transactional
    public Contract update(Long id, Contract contract) {
        Contract existing = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));

        existing.setTitle(contract.getTitle());
        existing.setType(contract.getType());
        existing.setPartyA(contract.getPartyA());
        existing.setPartyB(contract.getPartyB());
        existing.setAmount(contract.getAmount());
        existing.setCurrency(contract.getCurrency());
        existing.setStartDate(contract.getStartDate());
        existing.setEndDate(contract.getEndDate());
        existing.setContent(contract.getContent());

        return contractRepository.save(existing);
    }

    /**
     * 删除合同
     */
    @Transactional
    public void delete(Long id) {
        contractRepository.deleteById(id);
    }

    /**
     * 提交合同审批（集成Flowable工作流）
     */
    @Transactional
    public Contract submit(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));

        // 集成Flowable工作流
        try {
            Map<String, Object> result = contractApprovalService.submitForApproval(id, 1L);
            // 更新合同状态为pending（由Flowable回调更新）
            contract.setStatus("pending");
            return contractRepository.save(contract);
        } catch (Exception e) {
            // 如果Flowable调用失败，至少更新状态
            contract.setStatus("pending");
            return contractRepository.save(contract);
        }
    }

    /**
     * 提交合同审批并返回流程信息
     */
    @Transactional
    public Map<String, Object> submitWithApproval(Long id, Long userId) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));

        // 集成Flowable工作流
        Map<String, Object> result = contractApprovalService.submitForApproval(id, userId);

        // 更新合同状态
        contract.setStatus("pending");
        contract.setUpdatedAt(LocalDateTime.now());
        contractRepository.save(contract);

        result.put("success", true);
        return result;
    }

    /**
     * 根据状态查询合同列表（带数据权限过滤）
     */
    public List<Contract> findByStatus(String status) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        return contractRepository.findAll(spec);
    }

    /**
     * 根据状态分页查询合同（带数据权限过滤）
     */
    public Page<Contract> findByStatus(String status, Pageable pageable) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        return contractRepository.findAll(spec, pageable);
    }

    /**
     * 根据类型查询合同列表（带数据权限过滤）
     */
    public List<Contract> findByType(String type) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.equal(root.get("type"), type));
        return contractRepository.findAll(spec);
    }

    /**
     * 根据类型分页查询合同（带数据权限过滤）
     */
    public Page<Contract> findByType(String type, Pageable pageable) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.equal(root.get("type"), type));
        return contractRepository.findAll(spec, pageable);
    }

    /**
     * 根据创建人查询合同列表（带数据权限过滤）
     */
    public List<Contract> findByCreatedBy(Long createdBy) {
        Specification<Contract> spec = buildDataScopeSpecification();
        if (createdBy != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("createdBy"), createdBy));
        }
        return contractRepository.findAll(spec);
    }

    /**
     * 统计指定状态的合同数量
     */
    public long countByStatus(String status) {
        return contractRepository.countByStatus(status);
    }

    /**
     * 统计指定类型的合同数量
     */
    public long countByType(String type) {
        return contractRepository.countByType(type);
    }

    /**
     * 根据日期范围查询合同（带数据权限过滤）
     */
    public List<Contract> findByDateRange(java.time.LocalDate startDate, java.time.LocalDate endDate) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("startDate"), startDate));
        spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("startDate"), endDate));
        return contractRepository.findAll(spec);
    }

    /**
     * 根据状态和日期范围查询合同（带数据权限过滤）
     */
    public List<Contract> findByStatusAndDateRange(String status, java.time.LocalDate startDate, java.time.LocalDate endDate) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        spec = spec.and((root, query, cb) -> cb.greaterThanOrEqualTo(root.get("startDate"), startDate));
        spec = spec.and((root, query, cb) -> cb.lessThanOrEqualTo(root.get("startDate"), endDate));
        return contractRepository.findAll(spec);
    }

    /**
     * 根据状态列表查询合同（带数据权限过滤）
     */
    public List<Contract> findByStatusIn(List<String> statuses) {
        Specification<Contract> spec = buildDataScopeSpecification();
        spec = spec.and((root, query, cb) -> root.get("status").in(statuses));
        return contractRepository.findAll(spec);
    }

    /**
     * 获取所有合同（不分页，带数据权限过滤）
     */
    public List<Contract> findAll() {
        Specification<Contract> spec = buildDataScopeSpecification();
        return contractRepository.findAll(spec);
    }

    /**
     * 生成合同编号
     * 格式: CTR-{日期}-{序号}
     * 序号每日从001开始递增
     */
    public String generateContractNo() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime startOfDay = now.toLocalDate().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);

        long countToday = contractRepository.countByCreatedAtBetween(startOfDay, endOfDay);
        int sequence = (int) (countToday + 1);

        String dateStr = now.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        return String.format("CTR-%s-%03d", dateStr, sequence);
    }

    /**
     * 构建数据权限过滤规格
     * - type=1 (全部): 无过滤
     * - type=4 (仅本人): 过滤 createdBy == userId
     * - type=2/3 (本部门/本部门及子部门): 过滤 deptId IN (deptIds)
     *
     * <p>public 以供业务侧其他统计/报表复用，保证统计同样受数据权限约束。</p>
     */
    public Specification<Contract> buildDataScopeSpecification() {
        return (root, query, cb) -> {
            Map<String, Object> scope = dataScopeCalculator.getCurrentDataScope();
            int dataScope = scope.get("dataScope") instanceof Number number
                    ? number.intValue()
                    : DataScopeCalculator.SCOPE_ALL;

            if (dataScope == DataScopeCalculator.SCOPE_ALL) {
                // 全部数据权限，不添加过滤条件
                return cb.conjunction();
            }

            Long currentUserId = extractLong(scope.get("userId"));

            if (dataScope == DataScopeCalculator.SCOPE_SELF) {
                // 仅本人数据权限
                return currentUserId != null
                        ? cb.equal(root.get("createdBy"), currentUserId)
                        : cb.disjunction();
            }

            if (dataScope == DataScopeCalculator.SCOPE_DEPT
                    || dataScope == DataScopeCalculator.SCOPE_DEPT_AND_CHILD
                    || dataScope == DataScopeCalculator.SCOPE_CUSTOM) {
                // 本部门 / 本部门及子部门 / 自定义部门：过滤 deptId IN (deptIds)
                List<Long> deptIds = extractLongList(scope.get("deptIds"));
                if (deptIds.isEmpty()) {
                    // 兼容仅提供 deptId 的场景
                    Long singleDeptId = extractLong(scope.get("deptId"));
                    if (singleDeptId != null) {
                        deptIds = List.of(singleDeptId);
                    }
                }
                if (!deptIds.isEmpty()) {
                    return root.get("deptId").in(deptIds);
                }
                // 没有可用部门时退化为仅本人，避免放行全量数据
                return currentUserId != null
                        ? cb.equal(root.get("createdBy"), currentUserId)
                        : cb.disjunction();
            }

            // 未知范围按最小权限处理
            return currentUserId != null
                    ? cb.equal(root.get("createdBy"), currentUserId)
                    : cb.disjunction();
        };
    }

    /**
     * 当前用户可访问的合同ID集合，供合同子资源（义务 / 续约）做数据权限过滤。
     *
     * @return {@code null} 表示数据权限为「全部」，无需限定；否则返回可访问合同ID列表
     *         （可能为空列表，表示无任何可见合同）
     */
    public List<Long> accessibleContractIds() {
        if (dataScopeCalculator.isAllDataScope()) {
            return null;
        }
        return contractRepository.findAll(buildDataScopeSpecification())
                .stream()
                .map(Contract::getId)
                .toList();
    }

    /**
     * 当前用户是否有权访问指定合同。
     */
    public boolean canAccessContract(Long contractId) {
        if (contractId == null) {
            return false;
        }
        if (!contractRepository.existsById(contractId)) {
            return false;
        }
        if (dataScopeCalculator.isAllDataScope()) {
            return true;
        }
        return contractRepository.exists(buildDataScopeSpecification()
                .and((root, query, cb) -> cb.equal(root.get("id"), contractId)));
    }

    private Long extractLong(Object value) {
        if (value instanceof Number number) {
            return number.longValue();
        }
        if (value instanceof String str && !str.isBlank()) {
            try {
                return Long.parseLong(str.trim());
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }

    private List<Long> extractLongList(Object value) {
        List<Long> result = new ArrayList<>();
        if (value == null) {
            return result;
        }
        if (value instanceof List<?> list) {
            for (Object item : list) {
                Long id = extractLong(item);
                if (id != null) {
                    result.add(id);
                }
            }
        } else if (value instanceof String str && !str.isBlank()) {
            String normalized = str.replace("[", "").replace("]", "").replace("\"", "");
            for (String part : normalized.split(",")) {
                Long id = extractLong(part);
                if (id != null) {
                    result.add(id);
                }
            }
        }
        return result;
    }
}
