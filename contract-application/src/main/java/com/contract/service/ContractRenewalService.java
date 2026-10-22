package com.contract.service;

import com.contract.dto.ContractRenewalRequest;
import com.contract.dto.RenewalExecuteRequest;
import com.contract.entity.ContractRenewal;
import com.contract.entity.ContractRenewalHistory;
import com.contract.enums.RenewalStatus;
import com.contract.enums.RenewalType;
import com.contract.repository.ContractRenewalHistoryRepository;
import com.contract.repository.ContractRenewalRepository;
import com.platform.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.EnumSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 合同续约管理服务（合同业务模块）。
 *
 * <p>职责：续约配置 CRUD、即将到期提醒查询、执行续约并写入历史。
 * 到期提醒窗口按「expiryDate - remindDaysBefore <= 今天」在内存中判定（与数据库方言解耦）。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ContractRenewalService {

    /** 仍处于「需要处理」的续约状态 */
    private static final Set<RenewalStatus> OPEN_STATUSES =
            EnumSet.of(RenewalStatus.PENDING, RenewalStatus.IN_PROGRESS);

    private static final int DEFAULT_REMIND_DAYS = 90;

    private final ContractRenewalRepository renewalRepository;
    private final ContractRenewalHistoryRepository historyRepository;
    private final ContractService contractService;

    // ==================== 查询 ====================

    /** 某合同下的续约记录 */
    @Transactional(readOnly = true)
    public List<ContractRenewal> listByContract(Long contractId, RenewalStatus status) {
        Specification<ContractRenewal> spec = notDeleted()
                .and(contractId(contractId))
                .and(dataScopeSpecification())
                .and(statusEqual(status));
        return renewalRepository.findAll(spec, Sort.by(Sort.Direction.ASC, "expiryDate"));
    }

    /** 续约详情 */
    @Transactional(readOnly = true)
    public ContractRenewal get(Long id) {
        return getEntity(id);
    }

    /** 续约历史（新→旧） */
    @Transactional(readOnly = true)
    public List<ContractRenewalHistory> getHistory(Long renewalId) {
        ContractRenewal renewal = getEntity(renewalId);
        return historyRepository.findByRenewalIdOrderByCreateTimeDesc(renewal.getId());
    }

    /**
     * 即将到期合同：仍待处理的续约记录中，已进入提醒窗口
     * （expiryDate - remindDaysBefore &lt;= 今天）的记录，按到期日升序。
     */
    @Transactional(readOnly = true)
    public List<ContractRenewal> findUpcoming() {
        Specification<ContractRenewal> spec = notDeleted()
                .and(dataScopeSpecification())
                .and(statusIn(OPEN_STATUSES));
        return renewalRepository.findAll(spec, Sort.by(Sort.Direction.ASC, "expiryDate"))
                .stream()
                .filter(ContractRenewal::isReminderDue)
                .toList();
    }

    /** 续约统计：待处理 / 即将到期 / 已续约 / 已过期 / 不续约 / 总数 */
    @Transactional(readOnly = true)
    public Map<String, Object> stats() {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("total", count(notDeleted().and(dataScopeSpecification())));
        result.put("pending", count(notDeleted().and(dataScopeSpecification())
                .and(statusIn(OPEN_STATUSES))));
        result.put("renewed", count(notDeleted().and(dataScopeSpecification())
                .and(statusEqual(RenewalStatus.RENEWED))));
        result.put("expired", count(notDeleted().and(dataScopeSpecification())
                .and(statusEqual(RenewalStatus.EXPIRED))));
        result.put("notRenewing", count(notDeleted().and(dataScopeSpecification())
                .and(statusEqual(RenewalStatus.NOT_RENEWING))));
        // 即将到期需按提醒窗口逐条判定，使用与查询一致的动态口径
        result.put("upcoming", findUpcoming().size());
        return result;
    }

    // ==================== 增删改 ====================

    /** 新增续约配置 */
    @Transactional
    public ContractRenewal create(Long contractId, ContractRenewalRequest request) {
        if (contractId == null) {
            throw BusinessException.badRequest("合同ID不能为空");
        }
        if (!contractService.canAccessContract(contractId)) {
            throw BusinessException.notFound("合同不存在或无权访问");
        }
        validate(request);
        ContractRenewal renewal = new ContractRenewal();
        renewal.setContractId(contractId);
        renewal.setStatus(RenewalStatus.PENDING);
        apply(renewal, request);
        ContractRenewal saved = renewalRepository.save(renewal);
        log.info("续约配置已创建: id={}, contractId={}, expiryDate={}",
                saved.getId(), contractId, saved.getExpiryDate());
        return saved;
    }

    /** 修改续约配置 */
    @Transactional
    public ContractRenewal update(Long id, ContractRenewalRequest request) {
        ContractRenewal renewal = getEntity(id);
        validate(request);
        apply(renewal, request);
        if (request.getStatus() != null) {
            renewal.setStatus(request.getStatus());
        }
        ContractRenewal saved = renewalRepository.save(renewal);
        log.info("续约配置已更新: id={}", id);
        return saved;
    }

    /** 逻辑删除 */
    @Transactional
    public void delete(Long id) {
        ContractRenewal renewal = getEntity(id);
        renewal.setDeleted(true);
        renewalRepository.save(renewal);
        log.info("续约配置已逻辑删除: id={}", id);
    }

    // ==================== 执行续约 ====================

    /**
     * 执行续约：写入续约历史（保留旧/新到期日），更新续约后到期日与状态。
     *
     * @return 更新后的续约记录（含新的 newExpiryDate）
     */
    @Transactional
    public ContractRenewal executeRenewal(Long id, RenewalExecuteRequest request) {
        if (request == null || request.getNewExpiryDate() == null) {
            throw BusinessException.badRequest("续约后到期日不能为空");
        }
        ContractRenewal renewal = getEntity(id);
        LocalDate oldExpiry = effectiveExpiry(renewal);
        if (!request.getNewExpiryDate().isAfter(oldExpiry)) {
            throw BusinessException.badRequest("续约后到期日必须晚于当前到期日");
        }

        ContractRenewalHistory history = new ContractRenewalHistory();
        history.setRenewalId(renewal.getId());
        history.setContractId(renewal.getContractId());
        history.setAction("RENEW");
        history.setOldExpiryDate(oldExpiry);
        history.setNewExpiryDate(request.getNewExpiryDate());
        history.setRemark(trimToNull(request.getRemark()));
        historyRepository.save(history);

        renewal.setNewExpiryDate(request.getNewExpiryDate());
        renewal.setStatus(RenewalStatus.RENEWED);
        ContractRenewal saved = renewalRepository.save(renewal);
        log.info("合同已续约: renewalId={}, oldExpiry={}, newExpiry={}",
                id, oldExpiry, request.getNewExpiryDate());
        return saved;
    }

    /** 当前有效到期日：优先取续约后到期日，否则取合同到期日 */
    private LocalDate effectiveExpiry(ContractRenewal renewal) {
        return renewal.getNewExpiryDate() != null ? renewal.getNewExpiryDate() : renewal.getExpiryDate();
    }

    // ==================== 校验 / 赋值 ====================

    private void validate(ContractRenewalRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (request.getRenewalType() == null) {
            throw BusinessException.badRequest("续约方式不能为空");
        }
        if (request.getExpiryDate() == null) {
            throw BusinessException.badRequest("合同到期日不能为空");
        }
        if (request.getRemindDaysBefore() != null && request.getRemindDaysBefore() < 0) {
            throw BusinessException.badRequest("提醒天数不能为负数");
        }
    }

    private void apply(ContractRenewal renewal, ContractRenewalRequest request) {
        renewal.setRenewalType(request.getRenewalType());
        renewal.setExpiryDate(request.getExpiryDate());
        renewal.setRemindDaysBefore(request.getRemindDaysBefore() == null
                ? DEFAULT_REMIND_DAYS : request.getRemindDaysBefore());
        renewal.setNewExpiryDate(request.getNewExpiryDate());
        renewal.setRemark(trimToNull(request.getRemark()));
    }

    // ==================== 查询规格 ====================

    private ContractRenewal getEntity(Long id) {
        if (id == null) {
            throw BusinessException.badRequest("续约ID不能为空");
        }
        ContractRenewal renewal = renewalRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("续约记录不存在"));
        if (!contractService.canAccessContract(renewal.getContractId())) {
            throw BusinessException.notFound("续约记录不存在");
        }
        return renewal;
    }

    private long count(Specification<ContractRenewal> spec) {
        return renewalRepository.count(spec);
    }

    private Specification<ContractRenewal> notDeleted() {
        return (root, query, cb) -> cb.or(
                cb.isNull(root.get("deleted")),
                cb.isFalse(root.get("deleted")));
    }

    private Specification<ContractRenewal> contractId(Long contractId) {
        return (root, query, cb) -> contractId == null
                ? cb.conjunction()
                : cb.equal(root.get("contractId"), contractId);
    }

    private Specification<ContractRenewal> statusEqual(RenewalStatus status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    private Specification<ContractRenewal> statusIn(Set<RenewalStatus> statuses) {
        return (root, query, cb) -> root.get("status").in(statuses);
    }

    /** 数据权限：仅返回当前用户可访问合同下的续约记录 */
    private Specification<ContractRenewal> dataScopeSpecification() {
        List<Long> accessible = contractService.accessibleContractIds();
        if (accessible == null) {
            return (root, query, cb) -> cb.conjunction();
        }
        return (root, query, cb) -> accessible.isEmpty()
                ? cb.disjunction()
                : root.get("contractId").in(accessible);
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
