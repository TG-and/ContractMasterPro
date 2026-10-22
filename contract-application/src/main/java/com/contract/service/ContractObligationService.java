package com.contract.service;

import com.contract.dto.ContractObligationRequest;
import com.contract.dto.ObligationCompletionResult;
import com.contract.entity.ContractObligation;
import com.contract.enums.ObligationStatus;
import com.contract.enums.ObligationType;
import com.contract.enums.RecurrenceType;
import com.contract.repository.ContractObligationRepository;
import com.platform.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 合同义务台账服务（合同业务模块）。
 *
 * <p>职责：义务 CRUD、状态流转（完成/取消/重开）、周期性义务自动续期、
 * 到期/逾期查询与统计。逾期采用「查询时动态判定」而非定时任务写库，
 * 并额外提供幂等的 {@link #refreshOverdueStatuses()} 按需回写。</p>
 *
 * <p>时间窗口（今天 / 第 N 天 / N+1 天）在 Java 侧统一判定，避免依赖各数据库
 * 的日期加法语义；数据权限则沿用 {@link ContractService} 的 DataScope 计算，
 * 先把当前用户可访问的合同ID取出来，再在义务查询上做 {@code contractId IN (...)} 过滤。</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ContractObligationService {

    /** 视为「未完成」的状态集合 */
    private static final Set<ObligationStatus> OPEN_STATUSES =
            EnumSet.of(ObligationStatus.PENDING, ObligationStatus.IN_PROGRESS);

    /** 视为「仍可逾期」的状态集合（含已回写的 OVERDUE） */
    private static final Set<ObligationStatus> OVERDUE_CANDIDATES =
            EnumSet.of(ObligationStatus.PENDING, ObligationStatus.IN_PROGRESS, ObligationStatus.OVERDUE);

    private static final int DEFAULT_REMIND_DAYS = 7;
    private static final int DEFAULT_STATS_DAYS = 30;

    private final ContractObligationRepository obligationRepository;
    private final ContractService contractService;

    // ==================== 查询 ====================

    /** 某合同下的义务列表（可按状态/类型/是否逾期过滤） */
    @Transactional(readOnly = true)
    public List<ContractObligation> listByContract(Long contractId, ObligationStatus status,
                                                   ObligationType type, Boolean overdue) {
        Specification<ContractObligation> spec = notDeleted()
                .and(contractId(contractId))
                .and(dataScopeSpecification())
                .and(statusEqual(status))
                .and(typeEqual(type));
        List<ContractObligation> list = obligationRepository.findAll(spec, sortByDueDate());
        if (overdue != null) {
            list = list.stream().filter(o -> o.isOverdue() == overdue).toList();
        }
        return list;
    }

    /** 义务详情 */
    @Transactional(readOnly = true)
    public ContractObligation get(Long id) {
        return getEntity(id);
    }

    /**
     * 即将到期义务：未完成且 dueDate 落在 [今天, 今天+N] 内。
     *
     * <p>边界：今天计入、刚好第 N 天计入、第 N+1 天不计入。</p>
     */
    @Transactional(readOnly = true)
    public List<ContractObligation> findUpcoming(int days) {
        LocalDate today = LocalDate.now();
        int window = Math.max(0, days);
        Specification<ContractObligation> spec = notDeleted()
                .and(dataScopeSpecification())
                .and(statusIn(OPEN_STATUSES));
        return obligationRepository.findAll(spec, sortByDueDate()).stream()
                .filter(o -> isWithinUpcomingWindow(o.getDueDate(), today, window))
                .toList();
    }

    /** 已逾期义务：未完成且 dueDate < 今天（动态判定，不依赖已回写状态） */
    @Transactional(readOnly = true)
    public List<ContractObligation> findOverdue() {
        Specification<ContractObligation> spec = notDeleted()
                .and(dataScopeSpecification())
                .and(statusIn(OVERDUE_CANDIDATES));
        return obligationRepository.findAll(spec, sortByDueDate()).stream()
                .filter(ContractObligation::isOverdue)
                .toList();
    }

    /** 待办统计：待办（未逾期未完成）/ 逾期 / 即将到期 / 已完成 / 总数 */
    @Transactional(readOnly = true)
    public Map<String, Object> stats(int days) {
        int window = days > 0 ? days : DEFAULT_STATS_DAYS;
        LocalDate today = LocalDate.now();
        List<ContractObligation> all = obligationRepository.findAll(
                notDeleted().and(dataScopeSpecification()));

        long pending = all.stream()
                .filter(o -> OPEN_STATUSES.contains(o.getStatus()) && !o.isOverdue())
                .count();
        long overdue = all.stream().filter(ContractObligation::isOverdue).count();
        long upcoming = all.stream()
                .filter(o -> OPEN_STATUSES.contains(o.getStatus())
                        && isWithinUpcomingWindow(o.getDueDate(), today, window))
                .count();
        long completed = all.stream()
                .filter(o -> o.getStatus() == ObligationStatus.DONE)
                .count();

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("total", (long) all.size());
        result.put("pending", pending);
        result.put("overdue", overdue);
        result.put("upcoming", upcoming);
        result.put("completed", completed);
        result.put("days", window);
        return result;
    }

    // ==================== 增删改 ====================

    /** 新增义务 */
    @Transactional
    public ContractObligation create(Long contractId, ContractObligationRequest request) {
        if (contractId == null) {
            throw BusinessException.badRequest("合同ID不能为空");
        }
        if (!contractService.canAccessContract(contractId)) {
            throw BusinessException.notFound("合同不存在或无权访问");
        }
        validate(request);
        ContractObligation obligation = new ContractObligation();
        obligation.setContractId(contractId);
        obligation.setOccurrenceNo(1);
        obligation.setStatus(ObligationStatus.PENDING);
        apply(obligation, request);
        ContractObligation saved = obligationRepository.save(obligation);
        log.info("合同义务已创建: id={}, contractId={}, type={}", saved.getId(), contractId, saved.getType());
        return saved;
    }

    /** 修改义务（不改变完成状态；状态通过完成/取消/重开流转） */
    @Transactional
    public ContractObligation update(Long id, ContractObligationRequest request) {
        ContractObligation obligation = getEntity(id);
        validate(request);
        apply(obligation, request);
        ContractObligation saved = obligationRepository.save(obligation);
        log.info("合同义务已更新: id={}", id);
        return saved;
    }

    /** 逻辑删除 */
    @Transactional
    public void delete(Long id) {
        ContractObligation obligation = getEntity(id);
        obligation.setDeleted(true);
        obligationRepository.save(obligation);
        log.info("合同义务已逻辑删除: id={}", id);
    }

    // ==================== 状态流转 ====================

    /**
     * 标记完成。若为周期性义务，追加生成下一期记录（不覆盖历史）。
     *
     * @return 完成结果（含是否生成下一期及下一期义务）
     */
    @Transactional
    public ObligationCompletionResult markDone(Long id, String completionNote) {
        ContractObligation obligation = getEntity(id);
        if (obligation.getStatus() == ObligationStatus.DONE) {
            throw BusinessException.badRequest("义务已完成，请勿重复操作");
        }
        if (obligation.getStatus() == ObligationStatus.CANCELLED) {
            throw BusinessException.badRequest("已取消的义务不能标记完成");
        }
        obligation.setStatus(ObligationStatus.DONE);
        obligation.setCompletedAt(LocalDateTime.now());
        obligation.setCompletionNote(trimToNull(completionNote));
        ContractObligation saved = obligationRepository.save(obligation);
        log.info("合同义务已完成: id={}", id);

        ContractObligation next = null;
        RecurrenceType recurrence = saved.getRecurrence();
        if (recurrence != null && recurrence != RecurrenceType.NONE) {
            next = generateNextPeriod(saved);
            if (next != null) {
                log.info("已生成下一期周期义务: prevId={}, nextId={}, dueDate={}",
                        id, next.getId(), next.getDueDate());
            }
        }
        return new ObligationCompletionResult(saved, next != null, next);
    }

    /** 取消义务（幂等） */
    @Transactional
    public ContractObligation cancel(Long id) {
        ContractObligation obligation = getEntity(id);
        if (obligation.getStatus() == ObligationStatus.DONE) {
            throw BusinessException.badRequest("已完成的义务不能取消");
        }
        if (obligation.getStatus() != ObligationStatus.CANCELLED) {
            obligation.setStatus(ObligationStatus.CANCELLED);
            obligationRepository.save(obligation);
            log.info("合同义务已取消: id={}", id);
        }
        return obligation;
    }

    /** 重新打开义务：回到进行中，清除完成信息（不删除已生成的下一期） */
    @Transactional
    public ContractObligation reopen(Long id) {
        ContractObligation obligation = getEntity(id);
        obligation.setStatus(ObligationStatus.IN_PROGRESS);
        obligation.setCompletedAt(null);
        obligation.setCompletionNote(null);
        ContractObligation saved = obligationRepository.save(obligation);
        log.info("合同义务已重新打开: id={}", id);
        return saved;
    }

    /**
     * 按需刷新逾期状态（幂等）：把「未完成且 dueDate &lt; 今天」的义务状态回写为 OVERDUE。
     *
     * <p>查询接口本身已动态判定逾期，此方法仅用于需要落库的场景；
     * 已为 OVERDUE 的记录不会被重复处理，因此可安全重复调用。</p>
     *
     * @return 本次被标记为逾期的记录数
     */
    @Transactional
    public int refreshOverdueStatuses() {
        List<ContractObligation> candidates = obligationRepository.findAll(
                        notDeleted().and(dataScopeSpecification()).and(statusIn(OPEN_STATUSES)))
                .stream()
                .filter(ContractObligation::isOverdue)
                .toList();
        if (candidates.isEmpty()) {
            return 0;
        }
        candidates.forEach(o -> o.setStatus(ObligationStatus.OVERDUE));
        obligationRepository.saveAll(candidates);
        log.info("逾期义务状态已刷新: {}", candidates.size());
        return candidates.size();
    }

    // ==================== 周期义务 ====================

    /**
     * 生成下一期义务：下一期 dueDate = 上一期 dueDate + 周期。
     *
     * <p>月末边界使用 {@link LocalDate#plusMonths(int)} / {@link LocalDate#plusYears(long)}
     * 的自动回退语义：1/31 + 1 月 = 2/28（闰年 2/29），1/31 + 3 月 = 4/30。
     * 若设置了周期总期数 {@code recurrenceCount}，超过总期数时不再生成。</p>
     */
    private ContractObligation generateNextPeriod(ContractObligation previous) {
        int nextNo = (previous.getOccurrenceNo() == null ? 1 : previous.getOccurrenceNo()) + 1;
        if (previous.getRecurrenceCount() != null && nextNo > previous.getRecurrenceCount()) {
            return null;
        }
        ContractObligation next = new ContractObligation();
        next.setContractId(previous.getContractId());
        next.setType(previous.getType());
        next.setTitle(previous.getTitle());
        next.setDescription(previous.getDescription());
        next.setResponsibleParty(previous.getResponsibleParty());
        next.setResponsibleUserId(previous.getResponsibleUserId());
        next.setResponsibleName(previous.getResponsibleName());
        next.setStartDate(previous.getDueDate());
        next.setDueDate(nextDueDate(previous.getDueDate(), previous.getRecurrence()));
        next.setRecurrence(previous.getRecurrence());
        next.setRecurrenceCount(previous.getRecurrenceCount());
        next.setOccurrenceNo(nextNo);
        next.setStatus(ObligationStatus.PENDING);
        next.setRemindDaysBefore(previous.getRemindDaysBefore());
        return obligationRepository.save(next);
    }

    /** 计算下一期截止日（月末自动回退） */
    static LocalDate nextDueDate(LocalDate dueDate, RecurrenceType recurrence) {
        if (dueDate == null || recurrence == null) {
            return dueDate;
        }
        return switch (recurrence) {
            case MONTHLY -> dueDate.plusMonths(1);
            case QUARTERLY -> dueDate.plusMonths(3);
            case YEARLY -> dueDate.plusYears(1);
            case NONE -> dueDate;
        };
    }

    /**
     * 是否落在「即将到期」窗口：dueDate ∈ [today, today + days]。
     *
     * <p>今天计入、第 N 天计入、第 N+1 天不计入。包可见以便单测边界。</p>
     */
    static boolean isWithinUpcomingWindow(LocalDate dueDate, LocalDate today, int days) {
        if (dueDate == null) {
            return false;
        }
        LocalDate end = today.plusDays(Math.max(0, days));
        return !dueDate.isBefore(today) && !dueDate.isAfter(end);
    }

    // ==================== 校验 / 赋值 ====================

    private void validate(ContractObligationRequest request) {
        if (request == null) {
            throw BusinessException.badRequest("请求体不能为空");
        }
        if (request.getType() == null) {
            throw BusinessException.badRequest("义务类型不能为空");
        }
        if (isBlank(request.getTitle())) {
            throw BusinessException.badRequest("义务标题不能为空");
        }
        if (request.getDueDate() == null) {
            throw BusinessException.badRequest("截止日不能为空");
        }
        if (request.getStartDate() != null && request.getStartDate().isAfter(request.getDueDate())) {
            throw BusinessException.badRequest("起算日不能晚于截止日");
        }
        if (request.getRemindDaysBefore() != null && request.getRemindDaysBefore() < 0) {
            throw BusinessException.badRequest("提醒天数不能为负数");
        }
        if (request.getRecurrenceCount() != null && request.getRecurrenceCount() < 1) {
            throw BusinessException.badRequest("周期数必须大于 0");
        }
    }

    private void apply(ContractObligation obligation, ContractObligationRequest request) {
        obligation.setType(request.getType());
        obligation.setTitle(request.getTitle().trim());
        obligation.setDescription(trimToNull(request.getDescription()));
        obligation.setResponsibleParty(request.getResponsibleParty());
        obligation.setResponsibleUserId(request.getResponsibleUserId());
        obligation.setResponsibleName(trimToNull(request.getResponsibleName()));
        obligation.setStartDate(request.getStartDate());
        obligation.setDueDate(request.getDueDate());
        obligation.setRecurrence(request.getRecurrence() == null ? RecurrenceType.NONE : request.getRecurrence());
        obligation.setRecurrenceCount(request.getRecurrenceCount());
        obligation.setRemindDaysBefore(request.getRemindDaysBefore() == null
                ? DEFAULT_REMIND_DAYS : request.getRemindDaysBefore());
    }

    // ==================== 查询规格 ====================

    private ContractObligation getEntity(Long id) {
        if (id == null) {
            throw BusinessException.badRequest("义务ID不能为空");
        }
        ContractObligation obligation = obligationRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> BusinessException.notFound("义务不存在"));
        if (!contractService.canAccessContract(obligation.getContractId())) {
            throw BusinessException.notFound("义务不存在");
        }
        return obligation;
    }

    private Sort sortByDueDate() {
        return Sort.by(Sort.Direction.ASC, "dueDate");
    }

    private Specification<ContractObligation> notDeleted() {
        return (root, query, cb) -> cb.or(
                cb.isNull(root.get("deleted")),
                cb.isFalse(root.get("deleted")));
    }

    private Specification<ContractObligation> contractId(Long contractId) {
        return (root, query, cb) -> contractId == null
                ? cb.conjunction()
                : cb.equal(root.get("contractId"), contractId);
    }

    private Specification<ContractObligation> statusEqual(ObligationStatus status) {
        return (root, query, cb) -> status == null
                ? cb.conjunction()
                : cb.equal(root.get("status"), status);
    }

    private Specification<ContractObligation> typeEqual(ObligationType type) {
        return (root, query, cb) -> type == null
                ? cb.conjunction()
                : cb.equal(root.get("type"), type);
    }

    private Specification<ContractObligation> statusIn(Set<ObligationStatus> statuses) {
        return (root, query, cb) -> root.get("status").in(statuses);
    }

    /** 数据权限：仅返回当前用户可访问合同下的义务 */
    private Specification<ContractObligation> dataScopeSpecification() {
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

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
