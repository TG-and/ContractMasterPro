package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.system.entity.SysRole;
import com.platform.system.service.SysRoleService;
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
     * 获取所有启用的角色
     */
    @GetMapping("/enabled")
    public ResponseEntity<Map<String, Object>> getEnabledRoles() {
        List<SysRole> roles = sysRoleService.getEnabledRoles();
        return ResponseEntity.ok(Map.of(
                "success", true,
                "data", roles
        ));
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
    @RequiresPermissions("system:role:create")
    public ResponseEntity<Map<String, Object>> createRole(@RequestBody SysRole role) {
        try {
            SysRole created = sysRoleService.createRole(role);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "success", true,
                    "message", "角色创建成功",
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
                    "message", "创建角色失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 更新角色
     */
    @PutMapping("/{id}")
    @RequiresPermissions("system:role:update")
    public ResponseEntity<Map<String, Object>> updateRole(@PathVariable Long id, @RequestBody SysRole role) {
        try {
            SysRole updated = sysRoleService.updateRole(id, role);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "角色更新成功",
                    "data", updated
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (RuntimeException e) {
            if (e.getMessage() != null && e.getMessage().equals("角色不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新角色失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 删除角色
     */
    @DeleteMapping("/{id}")
    @RequiresPermissions("system:role:delete")
    public ResponseEntity<Map<String, Object>> deleteRole(@PathVariable Long id) {
        try {
            sysRoleService.deleteRole(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "角色删除成功"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("角色不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "删除角色失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 启用/禁用角色
     */
    @PutMapping("/{id}/status")
    @RequiresPermissions("system:role:update")
    public ResponseEntity<Map<String, Object>> updateRoleStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> request) {
        try {
            Integer status = request.get("status");
            if (status == null || (status != 0 && status != 1)) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "状态值必须是0(禁用)或1(启用)"
                ));
            }
            SysRole updated = sysRoleService.updateRoleStatus(id, status);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", status == 1 ? "角色已启用" : "角色已禁用",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("角色不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新角色状态失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取数据范围选项
     */
    @GetMapping("/data-scope/options")
    public ResponseEntity<Map<String, Object>> getDataScopeOptions() {
        List<Map<String, Object>> options = List.of(
                Map.of("value", 1, "label", "全部数据"),
                Map.of("value", 2, "label", "本部门数据"),
                Map.of("value", 3, "label", "本部门及子部门"),
                Map.of("value", 4, "label", "仅本人数据"),
                Map.of("value", 5, "label", "自定义数据")
        );
        return ResponseEntity.ok(Map.of(
                "success", true,
                "data", options
        ));
    }
}
