package com.platform.common.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.common.dto.PageRequest;
import com.platform.common.dto.PageResponse;
import com.platform.common.service.BaseService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 基础控制器
 * 提供标准CRUD操作接口
 */
public abstract class BaseController<T, ID, S extends BaseService<T, ID>> {

    protected abstract S getService();

    @PostMapping
    public ResponseEntity<ApiResponse<T>> create(@Valid @RequestBody T entity) {
        T saved = getService().save(entity);
        return ResponseEntity.ok(ApiResponse.success("创建成功", saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<T>> update(@PathVariable ID id, @Valid @RequestBody T entity) {
        T saved = getService().save(entity);
        return ResponseEntity.ok(ApiResponse.success("更新成功", saved));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<T>> getById(@PathVariable ID id) {
        T entity = getService().getById(id);
        return ResponseEntity.ok(ApiResponse.success(entity));
    }

    @GetMapping("/page")
    public ResponseEntity<ApiResponse<PageResponse<T>>> getPage(PageRequest request) {
        Page<T> page = getService().findAll(request.toPageable());
        return ResponseEntity.ok(ApiResponse.success(PageResponse.of(page)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<T>>> getAll() {
        List<T> list = getService().findAll();
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable ID id) {
        getService().deleteById(id);
        return ResponseEntity.ok(ApiResponse.success("删除成功", null));
    }

    @DeleteMapping("/batch")
    public ResponseEntity<ApiResponse<Void>> deleteBatch(@RequestBody List<ID> ids) {
        ids.forEach(id -> getService().deleteById(id));
        return ResponseEntity.ok(ApiResponse.success("批量删除成功", null));
    }

    @GetMapping("/{id}/exists")
    public ResponseEntity<ApiResponse<Boolean>> exists(@PathVariable ID id) {
        boolean exists = getService().existsById(id);
        return ResponseEntity.ok(ApiResponse.success(exists));
    }

    @GetMapping("/count")
    public ResponseEntity<ApiResponse<Long>> count() {
        long count = getService().count();
        return ResponseEntity.ok(ApiResponse.success(count));
    }
}
