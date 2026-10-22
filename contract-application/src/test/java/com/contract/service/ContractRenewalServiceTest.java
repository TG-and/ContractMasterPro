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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/**
 * {@link ContractRenewalService} 单测：必填校验、默认值、即将到期窗口、
 * 执行续约写入历史并更新续约后到期日、统计。
 */
@SuppressWarnings({"unchecked", "rawtypes"})
class ContractRenewalServiceTest {

    private ContractRenewalRepository renewalRepository;
    private ContractRenewalHistoryRepository historyRepository;
    private ContractService contractService;
    private ContractRenewalService service;

    @BeforeEach
    void setUp() {
        renewalRepository = mock(ContractRenewalRepository.class);
        historyRepository = mock(ContractRenewalHistoryRepository.class);
        contractService = mock(ContractService.class);
        service = new ContractRenewalService(renewalRepository, historyRepository, contractService);
        when(contractService.canAccessContract(anyLong())).thenReturn(true);
        when(contractService.accessibleContractIds()).thenReturn(null);
        when(renewalRepository.save(any(ContractRenewal.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        when(historyRepository.save(any(ContractRenewalHistory.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    void createRejectsMissingRenewalType() {
        ContractRenewalRequest request = request(null, LocalDate.now().plusMonths(6));
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("续约方式不能为空");
        verify(renewalRepository, never()).save(any(ContractRenewal.class));
    }

    @Test
    void createRejectsMissingExpiryDate() {
        ContractRenewalRequest request = request(RenewalType.MANUAL, null);
        assertThatThrownBy(() -> service.create(10L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("合同到期日不能为空");
    }

    @Test
    void createRejectsInaccessibleContract() {
        when(contractService.canAccessContract(99L)).thenReturn(false);
        assertThatThrownBy(() -> service.create(99L, request(RenewalType.AUTO, LocalDate.now().plusMonths(3))))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("无权访问");
    }

    @Test
    void createAppliesDefaults() {
        ContractRenewalRequest request = request(RenewalType.AUTO, LocalDate.of(2027, 1, 1));

        ContractRenewal saved = service.create(10L, request);

        assertThat(saved.getContractId()).isEqualTo(10L);
        assertThat(saved.getStatus()).isEqualTo(RenewalStatus.PENDING);
        assertThat(saved.getRemindDaysBefore()).isEqualTo(90);
        assertThat(saved.getDeleted()).isFalse();
    }

    @Test
    void updateRejectsWhenNotFound() {
        when(renewalRepository.findByIdAndDeletedFalse(404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.update(404L, request(RenewalType.MANUAL, LocalDate.now())))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("续约记录不存在");
    }

    @Test
    void deletePerformsLogicalDelete() {
        ContractRenewal existing = existing(5L, RenewalStatus.PENDING, LocalDate.of(2027, 1, 1), 90);
        when(renewalRepository.findByIdAndDeletedFalse(5L)).thenReturn(Optional.of(existing));

        service.delete(5L);

        assertThat(existing.getDeleted()).isTrue();
        verify(renewalRepository).save(existing);
        verify(renewalRepository, never()).deleteById(anyLong());
    }

    @Test
    void executeRenewalRejectsMissingNewExpiryDate() {
        assertThatThrownBy(() -> service.executeRenewal(1L, new RenewalExecuteRequest()))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("续约后到期日不能为空");
    }

    @Test
    void executeRenewalRejectsNewExpiryNotAfterCurrent() {
        ContractRenewal existing = existing(1L, RenewalStatus.PENDING, LocalDate.of(2026, 1, 1), 90);
        when(renewalRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(existing));
        RenewalExecuteRequest request = new RenewalExecuteRequest();
        request.setNewExpiryDate(LocalDate.of(2025, 12, 31));

        assertThatThrownBy(() -> service.executeRenewal(1L, request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("必须晚于当前到期日");
        verify(historyRepository, never()).save(any(ContractRenewalHistory.class));
    }

    @Test
    void executeRenewalUpdatesStatusExpiryAndWritesHistory() {
        ContractRenewal existing = existing(1L, RenewalStatus.PENDING, LocalDate.of(2026, 1, 1), 90);
        when(renewalRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(existing));
        RenewalExecuteRequest request = new RenewalExecuteRequest();
        request.setNewExpiryDate(LocalDate.of(2027, 1, 1));
        request.setRemark("续签一年");

        ContractRenewal result = service.executeRenewal(1L, request);

        assertThat(result.getStatus()).isEqualTo(RenewalStatus.RENEWED);
        assertThat(result.getNewExpiryDate()).isEqualTo(LocalDate.of(2027, 1, 1));
        verify(historyRepository).save(argThat(history ->
                "RENEW".equals(history.getAction())
                        && LocalDate.of(2026, 1, 1).equals(history.getOldExpiryDate())
                        && LocalDate.of(2027, 1, 1).equals(history.getNewExpiryDate())
                        && existing.getContractId().equals(history.getContractId())
                        && "续签一年".equals(history.getRemark())));
    }

    @Test
    void executeRenewalUsesPreviousNewExpiryAsOldExpiry() {
        ContractRenewal existing = existing(2L, RenewalStatus.RENEWED, LocalDate.of(2026, 1, 1), 90);
        existing.setNewExpiryDate(LocalDate.of(2026, 6, 1));
        when(renewalRepository.findByIdAndDeletedFalse(2L)).thenReturn(Optional.of(existing));
        RenewalExecuteRequest request = new RenewalExecuteRequest();
        request.setNewExpiryDate(LocalDate.of(2027, 1, 1));

        service.executeRenewal(2L, request);

        verify(historyRepository).save(argThat(history ->
                LocalDate.of(2026, 6, 1).equals(history.getOldExpiryDate())
                        && LocalDate.of(2027, 1, 1).equals(history.getNewExpiryDate())));
    }

    @Test
    void findUpcomingFiltersByReminderWindow() {
        ContractRenewal within = existing(1L, RenewalStatus.PENDING, LocalDate.now().plusDays(10), 90);
        ContractRenewal outside = existing(2L, RenewalStatus.PENDING, LocalDate.now().plusDays(200), 90);
        when(renewalRepository.findAll(any(Specification.class), any(Sort.class)))
                .thenReturn(List.of(within, outside));

        List<ContractRenewal> result = service.findUpcoming();

        assertThat(result).containsExactly(within);
    }

    @Test
    void statsAggregatesCountsAndUpcoming() {
        ContractRenewal within = existing(1L, RenewalStatus.PENDING, LocalDate.now().plusDays(10), 90);
        when(renewalRepository.count(any(Specification.class))).thenReturn(1L, 2L, 3L, 4L, 5L);
        when(renewalRepository.findAll(any(Specification.class), any(Sort.class)))
                .thenReturn(List.of(within));

        Map<String, Object> stats = service.stats();

        assertThat(stats.get("total")).isEqualTo(1L);
        assertThat(stats.get("pending")).isEqualTo(2L);
        assertThat(stats.get("renewed")).isEqualTo(3L);
        assertThat(stats.get("expired")).isEqualTo(4L);
        assertThat(stats.get("notRenewing")).isEqualTo(5L);
        assertThat(stats.get("upcoming")).isEqualTo(1);
    }

    // ==================== helpers ====================

    private ContractRenewalRequest request(RenewalType type, LocalDate expiryDate) {
        ContractRenewalRequest request = new ContractRenewalRequest();
        request.setRenewalType(type);
        request.setExpiryDate(expiryDate);
        return request;
    }

    private ContractRenewal existing(Long id, RenewalStatus status, LocalDate expiryDate, Integer remindDays) {
        ContractRenewal renewal = new ContractRenewal();
        renewal.setId(id);
        renewal.setContractId(10L);
        renewal.setRenewalType(RenewalType.MANUAL);
        renewal.setStatus(status);
        renewal.setExpiryDate(expiryDate);
        renewal.setRemindDaysBefore(remindDays);
        return renewal;
    }
}
