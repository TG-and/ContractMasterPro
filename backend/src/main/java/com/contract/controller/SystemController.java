package com.contract.controller;

import com.contract.entity.SysUser;
import com.contract.service.UserService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * 系统管理控制器
 */
@RestController
@RequestMapping("/api/system")
@RequiredArgsConstructor
public class SystemController {

    private final UserService userService;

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
    public ResponseEntity<SysUser> createUser(@RequestBody UserRequest request) {
        SysUser user = new SysUser();
        user.setUsername(request.getUsername());
        user.setPasswordHash(request.getPassword());
        user.setRealName(request.getRealName());
        user.setEmail(request.getEmail());
        user.setMobile(request.getMobile());
        user.setStatus(request.getStatus() != null ? request.getStatus() : 1);
        user.setDeptId(request.getDepartmentId());
        user.setRoleId(request.getRoleId());
        return ResponseEntity.ok(userService.createUser(user));
    }

    /**
     * 更新用户
     */
    @PutMapping("/users/{id}")
    public ResponseEntity<SysUser> updateUser(@PathVariable Long id, @RequestBody UserRequest request) {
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
        return ResponseEntity.ok(userService.updateUser(id, user));
    }

    /**
     * 删除用户
     */
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().build();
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
