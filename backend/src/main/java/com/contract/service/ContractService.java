package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import com.contract.service.DataScopeCalculator;
import jakarta.persistence.criteria.Predicate;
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
     * 根据关键词搜索合同
     */
    public List<Contract> search(String keyword) {
        return contractRepository.searchByKeyword(keyword);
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
     * 根据创建人查询合同列表
     */
    public List<Contract> findByCreatedBy(Long createdBy) {
        return contractRepository.findByCreatedBy(createdBy);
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
     */
    private Specification<Contract> buildDataScopeSpecification() {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            Map<String, Object> scope = dataScopeCalculator.getCurrentDataScope();
            int dataScope = (int) scope.getOrDefault("dataScope", DataScopeCalculator.SCOPE_ALL);

            if (dataScope == DataScopeCalculator.SCOPE_ALL) {
                // 全部数据权限，不添加过滤条件
                return cb.conjunction();
            }

            if (dataScope == DataScopeCalculator.SCOPE_SELF) {
                // 仅本人数据权限
                Object userId = scope.get("userId");
                if (userId != null) {
                    Long currentUserId;
                    if (userId instanceof Long) {
                        currentUserId = (Long) userId;
                    } else if (userId instanceof Integer) {
                        currentUserId = ((Integer) userId).longValue();
                    } else if (userId instanceof String) {
                        currentUserId = Long.parseLong((String) userId);
                    } else {
                        currentUserId = null;
                    }
                    if (currentUserId != null) {
                        predicates.add(cb.equal(root.get("createdBy"), currentUserId));
                    }
                }
            } else if (dataScope == DataScopeCalculator.SCOPE_DEPT
                    || dataScope == DataScopeCalculator.SCOPE_DEPT_AND_CHILD) {
                // 本部门或本部门及子部门数据权限
                Object deptIdsObj = scope.get("deptIds");
                if (deptIdsObj == null) {
                    // Fallback to dataDeptIds if deptIds is not set
                    deptIdsObj = scope.get("dataDeptIds");
                }
                if (deptIdsObj instanceof List && !((List<?>) deptIdsObj).isEmpty()) {
                    List<?> deptIdsList = (List<?>) deptIdsObj;
                    List<Long> deptIds = new ArrayList<>();
                    for (Object id : deptIdsList) {
                        if (id instanceof Long) {
                            deptIds.add((Long) id);
                        } else if (id instanceof Integer) {
                            deptIds.add(((Integer) id).longValue());
                        } else if (id instanceof String) {
                            deptIds.add(Long.parseLong((String) id));
                        }
                    }
                    if (!deptIds.isEmpty()) {
                        predicates.add(root.get("deptId").in(deptIds));
                    }
                } else if (deptIdsObj instanceof String && !((String) deptIdsObj).isEmpty()) {
                    // Handle JSON string case
                    try {
                        com.fasterxml.jackson.databind.ObjectMapper mapper =
                            new com.fasterxml.jackson.databind.ObjectMapper();
                        List<Long> deptIds = mapper.readValue(
                            (String) deptIdsObj,
                            mapper.getTypeFactory().constructCollectionType(List.class, Long.class)
                        );
                        if (!deptIds.isEmpty()) {
                            predicates.add(root.get("deptId").in(deptIds));
                        }
                    } catch (Exception e) {
                        // If parsing fails, fall back to single deptId
                        Object deptId = scope.get("deptId");
                        if (deptId != null) {
                            Long deptIdVal;
                            if (deptId instanceof Long) {
                                deptIdVal = (Long) deptId;
                            } else if (deptId instanceof Integer) {
                                deptIdVal = ((Integer) deptId).longValue();
                            } else if (deptId instanceof String) {
                                deptIdVal = Long.parseLong((String) deptId);
                            } else {
                                deptIdVal = null;
                            }
                            if (deptIdVal != null) {
                                predicates.add(cb.equal(root.get("deptId"), deptIdVal));
                            }
                        }
                    }
                } else {
                    // Fallback to user's own deptId
                    Object deptId = scope.get("deptId");
                    if (deptId != null) {
                        Long deptIdVal;
                        if (deptId instanceof Long) {
                            deptIdVal = (Long) deptId;
                        } else if (deptId instanceof Integer) {
                            deptIdVal = ((Integer) deptId).longValue();
                        } else if (deptId instanceof String) {
                            deptIdVal = Long.parseLong((String) deptId);
                        } else {
                            deptIdVal = null;
                        }
                        if (deptIdVal != null) {
                            predicates.add(cb.equal(root.get("deptId"), deptIdVal));
                        }
                    }
                }
            }

            // Fail-Closed：命中数据权限分支但未能解析出任何过滤条件时，
            // 不能返回 all()（等价于放开全量数据），应收窄为空结果集
            if (predicates.isEmpty()) {
                return cb.disjunction();
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
