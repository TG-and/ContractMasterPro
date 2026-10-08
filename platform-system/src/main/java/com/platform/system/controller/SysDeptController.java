package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.system.entity.SysDept;
import com.platform.system.service.SysDeptService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * 系统部门控制器
 */
@RestController
@RequestMapping("/api/depts")
@RequiredArgsConstructor
public class SysDeptController {

    private final SysDeptService sysDeptService;

    /**
     * 获取部门列表（树形）
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllDepts(
            @RequestParam(required = false, defaultValue = "false") Boolean flat) {
        try {
            List<SysDept> depts;
            if (flat) {
                depts = sysDeptService.getAllDeptsFlat();
            } else {
                depts = sysDeptService.getAllDepts();
            }
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", depts
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取部门列表失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取部门树
     */
    @GetMapping("/tree")
    public ResponseEntity<Map<String, Object>> getDeptTree() {
        try {
            List<SysDept> depts = sysDeptService.getDeptTree();
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", depts
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取部门树失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 根据ID获取部门
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getDeptById(@PathVariable Long id) {
        try {
            return sysDeptService.getDeptById(id)
                    .map(dept -> ResponseEntity.ok(Map.of(
                            "success", true,
                            "data", dept
                    )))
                    .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                            "success", false,
                            "message", "部门不存在"
                    )));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 创建部门
     */
    @PostMapping
    @RequiresPermissions("system:dept:create")
    public ResponseEntity<Map<String, Object>> createDept(@RequestBody SysDept dept) {
        try {
            SysDept created = sysDeptService.createDept(dept);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "success", true,
                    "message", "部门创建成功",
                    "data", created
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "创建部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 更新部门
     */
    @PutMapping("/{id}")
    @RequiresPermissions("system:dept:update")
    public ResponseEntity<Map<String, Object>> updateDept(@PathVariable Long id, @RequestBody SysDept dept) {
        try {
            SysDept updated = sysDeptService.updateDept(id, dept);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "部门更新成功",
                    "data", updated
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("部门不存在")) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                        "success", false,
                        "message", e.getMessage()
                ));
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 删除部门
     */
    @DeleteMapping("/{id}")
    @RequiresPermissions("system:dept:delete")
    public ResponseEntity<Map<String, Object>> deleteDept(@PathVariable Long id) {
        try {
            sysDeptService.deleteDept(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "部门删除成功"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("部门不存在") || e.getMessage().contains("请先删除子部门")) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                        "success", false,
                        "message", e.getMessage()
                ));
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "删除部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取启用的部门列表
     */
    @GetMapping("/enabled")
    public ResponseEntity<Map<String, Object>> getEnabledDepts() {
        try {
            List<SysDept> depts = sysDeptService.getEnabledDepts();
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", depts
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取启用部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取部门及其子部门ID列表
     */
    @GetMapping("/{id}/children")
    public ResponseEntity<Map<String, Object>> getDeptAndChildren(@PathVariable Long id) {
        try {
            List<Long> ids = sysDeptService.getDeptAndChildrenIds(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", ids
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取子部门失败: " + e.getMessage()
            ));
        }
    }
}
