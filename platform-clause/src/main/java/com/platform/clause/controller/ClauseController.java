package com.platform.clause.controller;

import com.platform.clause.dto.ClauseRequest;
import com.platform.clause.entity.Clause;
import com.platform.clause.service.ClauseService;
import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import com.platform.common.dto.PageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 可复用条款接口（平台底座，通用）。
 *
 * <p>路径 {@code /api/platform/clauses}，供合同/模板等上层业务引用条款资产。
 * 不感知任何具体业务模块。变更类操作需 {@code platform:clause:*} 权限。</p>
 */
@RestController
@RequestMapping("/api/platform/clauses")
@RequiredArgsConstructor
public class ClauseController {

    private final ClauseService clauseService;

    /** 分页查询（关键字/分类/语言/辖区/状态过滤） */
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<Clause>>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String locale,
            @RequestParam(required = false) String jurisdiction,
            @RequestParam(required = false) Integer status) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Pageable pageable = org.springframework.data.domain.PageRequest.of(
                safePage, safeSize, Sort.by(Sort.Direction.DESC, "id"));
        Page<Clause> result = clauseService.search(keyword, categoryId, locale, jurisdiction, status, pageable);
        return ResponseEntity.ok(ApiResponse.success(PageResponse.of(result)));
    }

    /** 条款详情 */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Clause>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(clauseService.get(id)));
    }

    /** 新增条款 */
    @PostMapping
    @RequiresPermissions("platform:clause:create")
    public ResponseEntity<ApiResponse<Clause>> create(@RequestBody ClauseRequest request) {
        Clause created = clauseService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改条款 */
    @PutMapping("/{id}")
    @RequiresPermissions("platform:clause:update")
    public ResponseEntity<ApiResponse<Clause>> update(@PathVariable Long id, @RequestBody ClauseRequest request) {
        return ResponseEntity.ok(ApiResponse.success(clauseService.update(id, request)));
    }

    /** 启用/停用 */
    @PutMapping("/{id}/status")
    @RequiresPermissions("platform:clause:update")
    public ResponseEntity<ApiResponse<Clause>> updateStatus(@PathVariable Long id,
                                                            @RequestBody Map<String, Integer> body) {
        Integer status = body == null ? null : body.get("status");
        return ResponseEntity.ok(ApiResponse.success(clauseService.updateStatus(id, status)));
    }

    /** 复制为新版本 */
    @PostMapping("/{id}/copy")
    @RequiresPermissions("platform:clause:copy")
    public ResponseEntity<ApiResponse<Clause>> copy(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(clauseService.copyAsNewVersion(id)));
    }

    /** 逻辑删除 */
    @DeleteMapping("/{id}")
    @RequiresPermissions("platform:clause:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        clauseService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
