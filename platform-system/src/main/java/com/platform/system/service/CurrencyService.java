package com.platform.system.service;

import com.platform.common.exception.BusinessException;
import com.platform.common.i18n.MessageSourceHolder;
import com.platform.system.entity.SysCurrency;
import com.platform.system.repository.SysCurrencyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 币种主数据服务（平台通用能力）。
 */
@Service
@RequiredArgsConstructor
public class CurrencyService {

    private final SysCurrencyRepository currencyRepository;

    public List<SysCurrency> listAll() {
        return currencyRepository.findAllByOrderBySortOrderAscCodeAsc();
    }

    public List<SysCurrency> listEnabled() {
        return currencyRepository.findByEnabledTrueOrderBySortOrderAscCodeAsc();
    }

    public SysCurrency getByCode(String code) {
        if (code == null || code.isBlank()) {
            return null;
        }
        return currencyRepository.findByCode(code.trim().toUpperCase()).orElse(null);
    }

    @Transactional
    public SysCurrency create(SysCurrency currency) {
        if (currency.getCode() == null || currency.getCode().isBlank()) {
            throw new BusinessException(MessageSourceHolder.get("currency.code.required"));
        }
        String code = currency.getCode().trim().toUpperCase();
        if (currencyRepository.existsByCode(code)) {
            throw new BusinessException(MessageSourceHolder.get("currency.code.exists"));
        }
        currency.setCode(code);
        return currencyRepository.save(currency);
    }

    @Transactional
    public SysCurrency update(Long id, SysCurrency payload) {
        SysCurrency existing = currencyRepository.findById(id)
                .orElseThrow(() -> new BusinessException(MessageSourceHolder.get("currency.not.found")));
        if (payload.getName() != null) existing.setName(payload.getName());
        if (payload.getSymbol() != null) existing.setSymbol(payload.getSymbol());
        if (payload.getDecimals() != null) existing.setDecimals(payload.getDecimals());
        if (payload.getEnabled() != null) existing.setEnabled(payload.getEnabled());
        if (payload.getSortOrder() != null) existing.setSortOrder(payload.getSortOrder());
        return currencyRepository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        if (!currencyRepository.existsById(id)) {
            throw new BusinessException(MessageSourceHolder.get("currency.not.found"));
        }
        currencyRepository.deleteById(id);
    }

    @Transactional
    public void saveIfAbsent(SysCurrency currency) {
        String code = currency.getCode() != null ? currency.getCode().trim().toUpperCase() : null;
        if (code == null || currencyRepository.existsByCode(code)) {
            return;
        }
        currency.setCode(code);
        currencyRepository.save(currency);
    }
}
