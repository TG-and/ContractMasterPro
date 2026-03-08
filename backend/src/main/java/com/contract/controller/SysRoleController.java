package com.contract.controller;

import com.contract.entity.SysRole;
import com.contract.service.SysRoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 系统角色控制器
 */
@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class SysRoleController {

    private final SysRoleService sysRoleService;

    /**
     * 获取角色列表
     */
    @GetMapping
    public ResponseEntity<List<SysRole>> getAllRoles() {
        List<SysRole> roles = sysRoleService.getAllRoles();
        return ResponseEntity.ok(roles);
    }

    /**
     * 根据ID获取角色
     */
    @GetMapping("/{id}")
    public ResponseEntity<SysRole> getRoleById(@PathVariable Long id) {
        return sysRoleService.getRoleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建角色
     */
    @PostMapping
    public ResponseEntity<Map<String, Object>> createRole(@RequestBody SysRole role) {
        try {
            SysRole created = sysRoleService.createRole(role);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "message", "角色创建成功",
                    "data", created
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "message", "创建角色失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 更新角色
     */
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateRole(@PathVariable Long id, @RequestBody SysRole role) {
        try {
            SysRole updated = sysRoleService.updateRole(id, role);
            return ResponseEntity.ok(Map.of(
                    "message", "角色更新成功",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage() != null && e.getMessage().equals("角色不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.badRequest().body(Map.of(
                    "message", e.getMessage()
            ));
        }
    }

    /**
     * 删除角色
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteRole(@PathVariable Long id) {
        try {
            sysRoleService.deleteRole(id);
            return ResponseEntity.ok(Map.of(
                    "message", "角色删除成功"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("角色不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "message", e.getMessage()
            ));
        }
    }
}
