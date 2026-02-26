package com.contract.service;

import com.contract.entity.Contract;
import com.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 合同管理服务
 */
@Service
@RequiredArgsConstructor
public class ContractService {

    private final ContractRepository contractRepository;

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
     * 提交合同审批
     */
    @Transactional
    public Contract submit(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("合同不存在"));

        contract.setStatus("pending");
        return contractRepository.save(contract);
    }
}
