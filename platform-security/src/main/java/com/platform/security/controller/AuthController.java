package com.platform.security.controller;

import com.platform.security.jwt.JwtTokenProvider;
import com.platform.common.dto.ApiResponse;
import com.platform.security.dto.LoginRequest;
import com.platform.security.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 认证控制器 - 处理登录、登出、获取当前用户等请求
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final JwtTokenProvider jwtTokenProvider;

    /**
     * 用户登录
     * @param request 包含用户名和密码的请求体
     * @return 登录结果，包含token和用户信息
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> login(@Valid @RequestBody LoginRequest request) {
        Map<String, Object> result = authService.login(request.getUsername(), request.getPassword());
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    /**
     * 用户登出
     * @return 登出结果
     */
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout() {
        return ResponseEntity.ok(ApiResponse.success());
    }

    /**
     * 获取当前用户信息（简化版）
     * 从JWT Token中解析用户信息
     * @param authHeader Authorization请求头，格式为"Bearer {token}"
     * @return 当前用户信息
     */
    @GetMapping("/current")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCurrentUser(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        // 使用依赖注入的JwtTokenProvider而不是创建新实例
        String username = jwtTokenProvider.getUsernameFromToken(token);
        var user = authService.getCurrentUser(username);
        return ResponseEntity.ok(ApiResponse.success(Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "realName", user.getRealName() != null ? user.getRealName() : "",
                "avatar", user.getAvatar() != null ? user.getAvatar() : ""
        )));
    }

    /**
     * 获取当前用户完整信息（包含角色、菜单、权限）
     * @param authHeader Authorization请求头，格式为"Bearer {token}"
     * @return 当前用户完整信息
     */
    @GetMapping("/current/full")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCurrentUserFullInfo(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        String username = jwtTokenProvider.getUsernameFromToken(token);
        Map<String, Object> userInfo = authService.getCurrentUserFullInfo(username);
        return ResponseEntity.ok(ApiResponse.success(userInfo));
    }
}
