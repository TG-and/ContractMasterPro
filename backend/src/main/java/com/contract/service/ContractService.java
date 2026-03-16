package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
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

    /**
     * 分页查询所有合同
     */
    public Page<Contract> findAll(Pageable pageable) {
        return contractRepository.findAll(pageable);
    }

    /**
     * 根据关键词搜索合同
     */
    public List<Contract> search(String keyword) {
        return contractRepository.searchByKeyword(keyword);
    }

    /**
     * 高级搜索（分页）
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
        return contractRepository.advancedSearch(
                keyword, status, type, partyA, partyB,
                minAmount, maxAmount,
                startDateFrom, startDateTo,
                endDateFrom, endDateTo,
                pageable);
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
     * 根据状态查询合同列表
     */
    public List<Contract> findByStatus(String status) {
        return contractRepository.findByStatus(status);
    }

    /**
     * 根据状态分页查询合同
     */
    public Page<Contract> findByStatus(String status, Pageable pageable) {
        return contractRepository.findByStatus(status, pageable);
    }

    /**
     * 根据类型查询合同列表
     */
    public List<Contract> findByType(String type) {
        return contractRepository.findByType(type);
    }

    /**
     * 根据类型分页查询合同
     */
    public Page<Contract> findByType(String type, Pageable pageable) {
        return contractRepository.findByType(type, pageable);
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
     * 根据日期范围查询合同
     */
    public List<Contract> findByDateRange(java.time.LocalDate startDate, java.time.LocalDate endDate) {
        return contractRepository.findByDateRange(startDate, endDate);
    }

    /**
     * 根据状态和日期范围查询合同
     */
    public List<Contract> findByStatusAndDateRange(String status, java.time.LocalDate startDate, java.time.LocalDate endDate) {
        return contractRepository.findByStatusAndDateRange(status, startDate, endDate);
    }

    /**
     * 根据状态列表查询合同
     */
    public List<Contract> findByStatusIn(List<String> statuses) {
        return contractRepository.findAll().stream()
                .filter(c -> statuses.contains(c.getStatus()))
                .toList();
    }

    /**
     * 获取所有合同（不分页）
     */
    public List<Contract> findAll() {
        return contractRepository.findAll();
    }
}
