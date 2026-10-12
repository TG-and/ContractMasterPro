package com.platform.security.controller;

import com.platform.common.dto.ApiResponse;
import com.platform.common.i18n.MessageSourceHolder;
import com.platform.security.jwt.JwtTokenProvider;
import com.platform.system.entity.SysUser;
import com.platform.system.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 用户本地化偏好接口（语言 / 时区 / 默认币种）。
 *
 * <p>属于平台能力，任何业务模块均可复用。路径 {@code /api/system/profile/preferences}。</p>
 */
@RestController
@RequestMapping("/api/system/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final JwtTokenProvider jwtTokenProvider;
    private final UserService userService;

    private SysUser resolveUser(String authHeader) {
        if (authHeader == null || authHeader.isBlank()) {
            return null;
        }
        try {
            String username = jwtTokenProvider.getUsernameFromToken(authHeader.replace("Bearer ", ""));
            return userService.getUserByUsername(username).orElse(null);
        } catch (Exception e) {
            return null;
        }
    }

    private Map<String, Object> toMap(SysUser user) {
        Map<String, Object> prefs = new LinkedHashMap<>();
        prefs.put("id", user.getId());
        prefs.put("username", user.getUsername());
        prefs.put("realName", user.getRealName());
        prefs.put("email", user.getEmail());
        prefs.put("mobile", user.getMobile());
        prefs.put("avatar", user.getAvatar());
        prefs.put("locale", user.getLocale());
        prefs.put("timezone", user.getTimezone());
        prefs.put("defaultCurrency", user.getDefaultCurrency());
        return prefs;
    }

    /** 读取当前用户偏好 */
    @GetMapping("/preferences")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPreferences(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        SysUser user = resolveUser(authHeader);
        if (user == null) {
            return ResponseEntity.status(401).body(ApiResponse.unauthorized(MessageSourceHolder.get("error.authentication")));
        }
        return ResponseEntity.ok(ApiResponse.success(toMap(user)));
    }

    /** 更新当前用户偏好 */
    @PutMapping("/preferences")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updatePreferences(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody Map<String, String> body) {
        SysUser user = resolveUser(authHeader);
        if (user == null) {
            return ResponseEntity.status(401).body(ApiResponse.unauthorized(MessageSourceHolder.get("error.authentication")));
        }
        SysUser updated = userService.updatePreferences(
                user.getId(),
                body.get("locale"),
                body.get("timezone"),
                body.get("defaultCurrency"));
        return ResponseEntity.ok(ApiResponse.success(
                MessageSourceHolder.get("user.preferences.updated"), toMap(updated)));
    }
}
