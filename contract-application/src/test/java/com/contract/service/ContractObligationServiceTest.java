package com.contract.service;

import com.contract.dto.ContractObligationRequest;
import com.contract.dto.ObligationCompletionResult;
import com.contract.entity.ContractObligation;
import com.contract.enums.ObligationStatus;
import com.contract.enums.ObligationType;
import com.contract.enums.RecurrenceType;
import com.contract.repository.ContractObligationRepository;
import com.platform.common.exception.BusinessException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ContractObligationService} 单测：CRUD 与必填校验、状态流转、周期义务生成
 * （含月末/闰年边界）、动态逾期判定、upcoming/overdue 时间窗口与统计。
 */
@SuppressWarnings({"unchecked", "rawtypes"})
class ContractObligationServiceTest {

    private ContractObligationRepository obligationRepository;
    private ContractService contractService;
    private ContractObligationService service;

    @BeforeEach
    void setUp() {
        obligationRepository = mock(ContractObligationRepository.class);
        contractService = mock(ContractService.class);
        service = new ContractObligationService(obligationRepository, contractService);
        when(contractService.canAccessContract(anyLong())).thenReturn(true);
        when(contractService.accessibleContractIds()).thenReturn(null);
        when(obligationRepository.save(any(ContractObligation.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        when(obligationRepository.saveAll(any()))
                .thenAnswer(invocation -> invocation.getArgument(0));
    }

    // ==================== 新增校验 ====================

    @Test
    void createRejectsMissingType() {
        ContractObligationRequest request = request(null, "标题", LocalDate.now().plusDays(1));
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("义务类型不能为空");
        verify(obligationRepository, never()).save(any(ContractObligation.class));
    }

    @Test
    void createRejectsMissingTitle() {
        ContractObligationRequest request = request(ObligationType.PAYMENT, "  ", LocalDate.now().plusDays(1));
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("义务标题不能为空");
    }

    @Test
    void createRejectsMissingDueDate() {
        ContractObligationRequest request = request(ObligationType.PAYMENT, "标题", null);
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("截止日不能为空");
    }

    @Test
    void createRejectsStartDateAfterDueDate() {
        ContractObligationRequest request = request(ObligationType.PAYMENT, "标题", LocalDate.of(2026, 5, 1));
        request.setStartDate(LocalDate.of(2026, 6, 1));
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("起算日不能晚于截止日");
    }

    @Test
    void createRejectsInaccessibleContract() {
        when(contractService.canAccessContract(99L)).thenReturn(false);
        assertThatThrownBy(() -> service.create(99L, request(ObligationType.PAYMENT, "标题", LocalDate.now())))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("无权访问");
        verify(obligationRepository, never()).save(any(ContractObligation.class));
    }

    @Test
    void createAppliesDefaultsAndSaves() {
        ContractObligationRequest request = request(ObligationType.REPORT, "  月度报告  ", LocalDate.now().plusDays(10));

        ContractObligation saved = service.create(10L, request);

        assertThat(saved.getContractId()).isEqualTo(10L);
        assertThat(saved.getTitle()).isEqualTo("月度报告");
        assertThat(saved.getStatus()).isEqualTo(ObligationStatus.PENDING);
        assertThat(saved.getRecurrence()).isEqualTo(RecurrenceType.NONE);
        assertThat(saved.getOccurrenceNo()).isEqualTo(1);
        assertThat(saved.getRemindDaysBefore()).isEqualTo(7);
        assertThat(saved.getDeleted()).isFalse();
        verify(obligationRepository).save(saved);
    }

    @Test
    void updateRejectsWhenNotFound() {
        when(obligationRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.update(404L, request(ObligationType.OTHER, "x", LocalDate.now())))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("义务不存在");
    }

    @Test
    void deletePerformsLogicalDelete() {
        ContractObligation existing = existing(7L, ObligationStatus.PENDING, LocalDate.now().plusDays(2),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(7L)).thenReturn(Optional.of(existing));

        service.delete(7L);

        assertThat(existing.getDeleted()).isTrue();
        verify(obligationRepository).save(existing);
        verify(obligationRepository, never()).deleteById(anyLong());
    }

    // ==================== 状态流转 ====================

    @Test
    void markDoneRejectsAlreadyDone() {
        ContractObligation done = existing(1L, ObligationStatus.DONE, LocalDate.now(), RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(done));

        assertThatThrownBy(() -> service.markDone(1L, null))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("已完成");
    }

    @Test
    void markDoneRejectsCancelled() {
        ContractObligation cancelled = existing(1L, ObligationStatus.CANCELLED, LocalDate.now(),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(cancelled));

        assertThatThrownBy(() -> service.markDone(1L, null))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("已取消");
    }

    @Test
    void markDoneSetsCompletionFieldsAndDoesNotGenerateWhenNotRecurring() {
        ContractObligation existing = existing(1L, ObligationStatus.IN_PROGRESS, LocalDate.now().plusDays(3),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(existing));

        ObligationCompletionResult result = service.markDone(1L, "  已完成付款  ");

        assertThat(result.getObligation().getStatus()).isEqualTo(ObligationStatus.DONE);
        assertThat(result.getObligation().getCompletedAt()).isNotNull();
        assertThat(result.getObligation().getCompletionNote()).isEqualTo("已完成付款");
        assertThat(result.isGeneratedNext()).isFalse();
        assertThat(result.getNextObligation()).isNull();
    }

    @Test
    void markDoneGeneratesNextMonthlyPeriodAtMonthEnd() {
        ContractObligation existing = existing(5L, ObligationStatus.IN_PROGRESS, LocalDate.of(2026, 1, 31),
                RecurrenceType.MONTHLY, 1, null);
        existing.setType(ObligationType.DELIVERY);
        existing.setTitle("月付");
        when(obligationRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));

        ObligationCompletionResult result = service.markDone(5L, null);

        ContractObligation next = result.getNextObligation();
        assertThat(result.isGeneratedNext()).isTrue();
        assertThat(next).isNotNull();
        assertThat(next.getDueDate()).isEqualTo(LocalDate.of(2026, 2, 28));
        assertThat(next.getStartDate()).isEqualTo(LocalDate.of(2026, 1, 31));
        assertThat(next.getContractId()).isEqualTo(existing.getContractId());
        assertThat(next.getType()).isEqualTo(ObligationType.DELIVERY);
        assertThat(next.getStatus()).isEqualTo(ObligationStatus.PENDING);
        assertThat(next.getOccurrenceNo()).isEqualTo(2);
        assertThat(next.getRecurrence()).isEqualTo(RecurrenceType.MONTHLY);
    }

    @Test
    void markDoneGeneratesNextMonthlyPeriodOnLeapYear() {
        ContractObligation existing = existing(6L, ObligationStatus.PENDING, LocalDate.of(2024, 1, 31),
                RecurrenceType.MONTHLY, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(6L)).thenReturn(Optional.of(existing));

        ObligationCompletionResult result = service.markDone(6L, null);

        assertThat(result.getNextObligation().getDueDate()).isEqualTo(LocalDate.of(2024, 2, 29));
    }

    @Test
    void markDoneStopsWhenRecurrenceCountReached() {
        ContractObligation existing = existing(8L, ObligationStatus.PENDING, LocalDate.of(2026, 3, 1),
                RecurrenceType.MONTHLY, 2, 2);
        when(obligationRepository.findByIdAndDeletedFalse(8L)).thenReturn(Optional.of(existing));

        ObligationCompletionResult result = service.markDone(8L, null);

        assertThat(result.isGeneratedNext()).isFalse();
        assertThat(result.getNextObligation()).isNull();
    }

    @Test
    void cancelMarksCancelled() {
        ContractObligation existing = existing(3L, ObligationStatus.PENDING, LocalDate.now().plusDays(4),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(existing));

        ContractObligation cancelled = service.cancel(3L);

        assertThat(cancelled.getStatus()).isEqualTo(ObligationStatus.CANCELLED);
    }

    @Test
    void cancelIsIdempotentWhenAlreadyCancelled() {
        ContractObligation existing = existing(3L, ObligationStatus.CANCELLED, LocalDate.now().plusDays(4),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findByIdAndDeletedFalse(3L)).thenReturn(Optional.of(existing));

        ContractObligation result = service.cancel(3L);

        assertThat(result.getStatus()).isEqualTo(ObligationStatus.CANCELLED);
        verify(obligationRepository, never()).save(any(ContractObligation.class));
    }

    @Test
    void reopenClearsCompletionInfo() {
        ContractObligation existing = existing(4L, ObligationStatus.DONE, LocalDate.now(),
                RecurrenceType.NONE, 1, null);
        existing.setCompletedAt(java.time.LocalDateTime.now());
        existing.setCompletionNote("done");
        when(obligationRepository.findByIdAndDeletedFalse(4L)).thenReturn(Optional.of(existing));

        ContractObligation reopened = service.reopen(4L);

        assertThat(reopened.getStatus()).isEqualTo(ObligationStatus.IN_PROGRESS);
        assertThat(reopened.getCompletedAt()).isNull();
        assertThat(reopened.getCompletionNote()).isNull();
    }

    // ==================== 逾期 ====================

    @Test
    void dynamicOverdueJudgementRespectsStatusAndDate() {
        ContractObligation past = existing(1L, ObligationStatus.PENDING, LocalDate.now().minusDays(1),
                RecurrenceType.NONE, 1, null);
        ContractObligation today = existing(2L, ObligationStatus.PENDING, LocalDate.now(),
                RecurrenceType.NONE, 1, null);
        ContractObligation done = existing(3L, ObligationStatus.DONE, LocalDate.now().minusDays(5),
                RecurrenceType.NONE, 1, null);

        assertThat(past.isOverdue()).isTrue();
        assertThat(today.isOverdue()).isFalse();
        assertThat(done.isOverdue()).isFalse();
    }

    @Test
    void refreshOverdueMarksPastDueAndIsIdempotent() {
        ContractObligation past = existing(1L, ObligationStatus.PENDING, LocalDate.now().minusDays(1),
                RecurrenceType.NONE, 1, null);
        ContractObligation future = existing(2L, ObligationStatus.PENDING, LocalDate.now().plusDays(1),
                RecurrenceType.NONE, 1, null);
        when(obligationRepository.findAll(any(Specification.class)))
                .thenReturn(new ArrayList<>(List.of(past, future)));

        int refreshed = service.refreshOverdueStatuses();

        assertThat(refreshed).isEqualTo(1);
        assertThat(past.getStatus()).isEqualTo(ObligationStatus.OVERDUE);
        assertThat(future.getStatus()).isEqualTo(ObligationStatus.PENDING);

        // 已经回写为 OVERDUE 后再刷新不应重复处理
        when(obligationRepository.findAll(any(Specification.class))).thenReturn(new ArrayList<>(List.of()));
        assertThat(service.refreshOverdueStatuses()).isZero();
    }

    // ==================== 时间窗口 ====================

    @Test
    void upcomingWindowIncludesTodayAndDayNAndExcludesDayNPlusOne() {
        LocalDate today = LocalDate.of(2026, 6, 1);
        assertThat(ContractObligationService.isWithinUpcomingWindow(today, today, 30)).isTrue();
        assertThat(ContractObligationService.isWithinUpcomingWindow(today.plusDays(30), today, 30)).isTrue();
        assertThat(ContractObligationService.isWithinUpcomingWindow(today.plusDays(31), today, 30)).isFalse();
        assertThat(ContractObligationService.isWithinUpcomingWindow(today.minusDays(1), today, 30)).isFalse();
        assertThat(ContractObligationService.isWithinUpcomingWindow(null, today, 30)).isFalse();
    }

    @Test
    void findUpcomingFiltersByWindow() {
        LocalDate today = LocalDate.now();
        ContractObligation todayObj = existing(1L, ObligationStatus.PENDING, today, RecurrenceType.NONE, 1, null);
        ContractObligation dayN = existing(2L, ObligationStatus.PENDING, today.plusDays(5), RecurrenceType.NONE, 1, null);
        ContractObligation dayNPlusOne = existing(3L, ObligationStatus.PENDING, today.plusDays(6), RecurrenceType.NONE, 1, null);
        when(obligationRepository.findAll(any(Specification.class), any(Sort.class)))
                .thenReturn(new ArrayList<>(List.of(todayObj, dayN, dayNPlusOne)));

        List<ContractObligation> result = service.findUpcoming(5);

        assertThat(result).containsExactly(todayObj, dayN);
    }

    @Test
    void findOverdueFiltersPastDueOpenObligations() {
        LocalDate today = LocalDate.now();
        ContractObligation overdue = existing(1L, ObligationStatus.PENDING, today.minusDays(1), RecurrenceType.NONE, 1, null);
        ContractObligation future = existing(2L, ObligationStatus.PENDING, today.plusDays(1), RecurrenceType.NONE, 1, null);
        ContractObligation done = existing(3L, ObligationStatus.DONE, today.minusDays(3), RecurrenceType.NONE, 1, null);
        when(obligationRepository.findAll(any(Specification.class), any(Sort.class)))
                .thenReturn(new ArrayList<>(List.of(overdue, future, done)));

        List<ContractObligation> result = service.findOverdue();

        assertThat(result).containsExactly(overdue);
    }

    // ==================== 统计 ====================

    @Test
    void statsAggregatesDynamically() {
        LocalDate today = LocalDate.now();
        ContractObligation pendingFuture = existing(1L, ObligationStatus.PENDING, today.plusDays(3), RecurrenceType.NONE, 1, null);
        ContractObligation pendingPast = existing(2L, ObligationStatus.PENDING, today.minusDays(1), RecurrenceType.NONE, 1, null);
        ContractObligation done = existing(3L, ObligationStatus.DONE, today.minusDays(10), RecurrenceType.NONE, 1, null);
        ContractObligation cancelled = existing(4L, ObligationStatus.CANCELLED, today.minusDays(5), RecurrenceType.NONE, 1, null);
        when(obligationRepository.findAll(any(Specification.class)))
                .thenReturn(new ArrayList<>(List.of(pendingFuture, pendingPast, done, cancelled)));

        Map<String, Object> stats = service.stats(30);

        assertThat(stats.get("total")).isEqualTo(4L);
        assertThat(stats.get("pending")).isEqualTo(1L);
        assertThat(stats.get("overdue")).isEqualTo(1L);
        assertThat(stats.get("upcoming")).isEqualTo(1L);
        assertThat(stats.get("completed")).isEqualTo(1L);
        assertThat(stats.get("days")).isEqualTo(30);
    }

    @Test
    void nextDueDateHandlesQuarterlyAndYearly() {
        assertThat(ContractObligationService.nextDueDate(LocalDate.of(2026, 1, 31), RecurrenceType.QUARTERLY))
                .isEqualTo(LocalDate.of(2026, 4, 30));
        assertThat(ContractObligationService.nextDueDate(LocalDate.of(2024, 2, 29), RecurrenceType.YEARLY))
                .isEqualTo(LocalDate.of(2025, 2, 28));
    }

    // ==================== helpers ====================

    private ContractObligationRequest request(ObligationType type, String title, LocalDate dueDate) {
        ContractObligationRequest request = new ContractObligationRequest();
        request.setType(type);
        request.setTitle(title);
        request.setDueDate(dueDate);
        return request;
    }

    private ContractObligation existing(Long id, ObligationStatus status, LocalDate dueDate,
                                        RecurrenceType recurrence, Integer occurrenceNo, Integer recurrenceCount) {
        ContractObligation obligation = new ContractObligation();
        obligation.setId(id);
        obligation.setContractId(10L);
        obligation.setType(ObligationType.PAYMENT);
        obligation.setTitle("付款义务");
        obligation.setStatus(status);
        obligation.setDueDate(dueDate);
        obligation.setRecurrence(recurrence);
        obligation.setOccurrenceNo(occurrenceNo);
        obligation.setRecurrenceCount(recurrenceCount);
        obligation.setRemindDaysBefore(7);
        return obligation;
    }
}
