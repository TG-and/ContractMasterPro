package com.platform.clause.controller;

import com.platform.clause.dto.ClauseCategoryRequest;
import com.platform.clause.entity.ClauseCategory;
import com.platform.clause.service.ClauseCategoryService;
import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 条款分类接口（平台底座，通用）。
 *
 * <p>路径 {@code /api/platform/clause-categories}，返回扁平列表，前端按 parentId 组装树。
 * 删除前会校验是否被条款或子分类引用。</p>
 */
@RestController
@RequestMapping("/api/platform/clause-categories")
@RequiredArgsConstructor
public class ClauseCategoryController {

    private final ClauseCategoryService categoryService;

    /** 全部分类（未删除，按排序值升序） */
    @GetMapping
    public ResponseEntity<ApiResponse<List<ClauseCategory>>> list() {
        return ResponseEntity.ok(ApiResponse.success(categoryService.list()));
    }

    /** 分类详情 */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ClauseCategory>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(categoryService.get(id)));
    }

    /** 新增分类 */
    @PostMapping
    @RequiresPermissions("platform:clause:category:create")
    public ResponseEntity<ApiResponse<ClauseCategory>> create(@RequestBody ClauseCategoryRequest request) {
        ClauseCategory created = categoryService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(created));
    }

    /** 修改分类 */
    @PutMapping("/{id}")
    @RequiresPermissions("platform:clause:category:update")
    public ResponseEntity<ApiResponse<ClauseCategory>> update(@PathVariable Long id,
                                                              @RequestBody ClauseCategoryRequest request) {
        return ResponseEntity.ok(ApiResponse.success(categoryService.update(id, request)));
    }

    /** 逻辑删除（被引用时拒绝） */
    @DeleteMapping("/{id}")
    @RequiresPermissions("platform:clause:category:delete")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        categoryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
