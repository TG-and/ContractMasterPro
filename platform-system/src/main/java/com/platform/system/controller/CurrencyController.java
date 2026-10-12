package com.platform.system.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.common.exception.BusinessException;
import com.platform.system.entity.SysCurrency;
import com.platform.system.service.CurrencyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 币种主数据接口（平台通用）。
 *
 * <p>路径 {@code /api/system/currencies}，供前端币种下拉、金额本地化与统计分组使用。</p>
 */
@RestController
@RequestMapping("/api/system/currencies")
@RequiredArgsConstructor
public class CurrencyController {

    private final CurrencyService currencyService;

    /** 全部币种 */
    @GetMapping
    public ResponseEntity<List<SysCurrency>> list() {
        return ResponseEntity.ok(currencyService.listAll());
    }

    /** 启用中的币种 */
    @GetMapping("/enabled")
    public ResponseEntity<List<SysCurrency>> enabled() {
        return ResponseEntity.ok(currencyService.listEnabled());
    }

    /** 币种详情 */
    @GetMapping("/{id}")
    public ResponseEntity<SysCurrency> getById(@PathVariable Long id) {
        return currencyService.listAll().stream()
                .filter(c -> c.getId().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** 新增币种 */
    @PostMapping
    public ResponseEntity<ApiResponse<SysCurrency>> create(@RequestBody SysCurrency currency) {
        try {
            SysCurrency created = currencyService.create(currency);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success(com.platform.common.i18n.MessageSourceHolder.get("currency.created"), created));
        } catch (BusinessException e) {
            return ResponseEntity.badRequest().body(ApiResponse.badRequest(e.getMessage()));
        }
    }

    /** 更新币种 */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<SysCurrency>> update(@PathVariable Long id, @RequestBody SysCurrency currency) {
        try {
            SysCurrency updated = currencyService.update(id, currency);
            return ResponseEntity.ok(
                    ApiResponse.success(com.platform.common.i18n.MessageSourceHolder.get("currency.updated"), updated));
        } catch (BusinessException e) {
            return ResponseEntity.badRequest().body(ApiResponse.badRequest(e.getMessage()));
        }
    }

    /** 删除币种 */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        try {
            currencyService.delete(id);
            return ResponseEntity.ok(ApiResponse.success(
                    com.platform.common.i18n.MessageSourceHolder.get("currency.deleted"), null));
        } catch (BusinessException e) {
            return ResponseEntity.badRequest().body(ApiResponse.badRequest(e.getMessage()));
        }
    }
}
