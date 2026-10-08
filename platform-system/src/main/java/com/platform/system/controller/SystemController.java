package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.dto.ApiResponse;
import com.platform.system.entity.SysUser;
import com.platform.system.service.SysMenuService;
import com.platform.system.service.UserService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 系统管理控制器
 */
@RestController
@RequestMapping("/api/system")
@RequiredArgsConstructor
public class SystemController {

    private final UserService userService;
    private final SysMenuService sysMenuService;

    /**
     * 获取用户列表
     */
    @GetMapping("/users")
    public ResponseEntity<Page<SysUser>> getUserList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(userService.getUserList(page, size));
    }

    /**
     * 获取用户详情
     */
    @GetMapping("/users/{id}")
    public ResponseEntity<SysUser> getUserById(@PathVariable Long id) {
        return userService.getUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * 创建用户
     */
    @PostMapping("/users")
    @RequiresPermissions("system:user:create")
    public ResponseEntity<Map<String, Object>> createUser(@RequestBody UserRequest request) {
        try {
            SysUser user = new SysUser();
            user.setUsername(request.getUsername());
            user.setPasswordHash(request.getPassword());
            user.setRealName(request.getRealName());
            user.setEmail(request.getEmail());
            user.setMobile(request.getMobile());
            user.setStatus(request.getStatus() != null ? request.getStatus() : 1);
            user.setDeptId(request.getDepartmentId());
            user.setRoleId(request.getRoleId());
            SysUser created = userService.createUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "success", true,
                    "message", "用户创建成功",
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
                    "message", "创建用户失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 更新用户
     */
    @PutMapping("/users/{id}")
    @RequiresPermissions("system:user:update")
    public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Long id, @RequestBody UserRequest request) {
        try {
            SysUser user = new SysUser();
            user.setRealName(request.getRealName());
            user.setEmail(request.getEmail());
            user.setMobile(request.getMobile());
            user.setStatus(request.getStatus());
            user.setDeptId(request.getDepartmentId());
            user.setRoleId(request.getRoleId());
            if (request.getPassword() != null && !request.getPassword().isEmpty()) {
                user.setPasswordHash(request.getPassword());
            }
            SysUser updated = userService.updateUser(id, user);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "用户更新成功",
                    "data", updated
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新用户失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 删除用户
     */
    @DeleteMapping("/users/{id}")
    @RequiresPermissions("system:user:delete")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "用户删除成功"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "删除用户失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 启用/禁用用户
     */
    @PutMapping("/users/{id}/status")
    @RequiresPermissions("system:user:update")
    public ResponseEntity<Map<String, Object>> updateUserStatus(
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
            SysUser updated = userService.updateUserStatus(id, status);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", status == 1 ? "用户已启用" : "用户已禁用",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新用户状态失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 重置用户密码
     */
    @PostMapping("/users/{id}/reset-password")
    @RequiresPermissions("system:user:resetPassword")
    public ResponseEntity<Map<String, Object>> resetPassword(@PathVariable Long id) {
        try {
            userService.resetPassword(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "密码重置成功，新密码为: 123456"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "重置密码失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 分配用户角色
     */
    @PostMapping("/users/{id}/role")
    @RequiresPermissions("system:user:update")
    public ResponseEntity<Map<String, Object>> assignRole(
            @PathVariable Long id,
            @RequestBody Map<String, Long> request) {
        try {
            Long roleId = request.get("roleId");
            if (roleId == null) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "角色ID不能为空"
                ));
            }
            SysUser updated = userService.assignRole(id, roleId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "角色分配成功",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "分配角色失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 分配用户部门
     */
    @PostMapping("/users/{id}/dept")
    @RequiresPermissions("system:user:update")
    public ResponseEntity<Map<String, Object>> assignDept(
            @PathVariable Long id,
            @RequestBody Map<String, Long> request) {
        try {
            Long deptId = request.get("deptId");
            SysUser updated = userService.assignDept(id, deptId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "部门分配成功",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("用户不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "分配部门失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取用户统计数据
     */
    @GetMapping("/users/stats")
    public ResponseEntity<Map<String, Object>> getUserStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", userService.countUsers());
        stats.put("active", userService.countActiveUsers());
        stats.put("inactive", userService.countInactiveUsers());
        return ResponseEntity.ok(stats);
    }

    /**
     * 获取全部按钮级权限（只读，以 sys_menu.permission 为权威来源）
     */
    @GetMapping("/permissions/button")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getButtonPermissions() {
        List<Map<String, Object>> permissions = sysMenuService.getButtonMenus().stream()
                .map(menu -> {
                    Map<String, Object> item = new HashMap<>();
                    item.put("code", menu.getPermission());
                    item.put("name", menu.getName());
                    item.put("sort", menu.getSort());
                    return item;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success(permissions));
    }

    @Data
    public static class UserRequest {
        private String username;
        private String password;
        private String realName;
        private String email;
        private String mobile;
        private Integer status;
        private Long departmentId;
        private Long roleId;
    }
}
