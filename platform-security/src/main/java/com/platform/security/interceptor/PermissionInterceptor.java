package com.platform.security.interceptor;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.common.i18n.MessageSourceHolder;
import com.platform.security.jwt.JwtTokenProvider;
import com.platform.system.entity.SysMenu;
import com.platform.system.entity.SysRoleMenu;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysMenuRepository;
import com.platform.system.service.SysRoleMenuService;
import com.platform.system.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

/**
 * 权限校验拦截器
 * 在请求处理前验证用户是否具有访问该API所需的权限
 */
@Component
@RequiredArgsConstructor
public class PermissionInterceptor implements HandlerInterceptor {

    private final JwtTokenProvider jwtTokenProvider;
    private final UserService userService;
    private final SysRoleMenuService sysRoleMenuService;
    private final SysMenuRepository sysMenuRepository;
    private final ObjectMapper objectMapper;

    private static final String AUTH_HEADER = "Authorization";
    private static final String TOKEN_PREFIX = "Bearer ";

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 如果不是Controller方法，直接放行
        if (!(handler instanceof HandlerMethod handlerMethod)) {
            return true;
        }

        // 获取方法上的@RequiresPermissions注解
        RequiresPermissions annotation = handlerMethod.getMethodAnnotation(RequiresPermissions.class);

        // 如果没有标注@RequiresPermissions注解，直接放行
        if (annotation == null) {
            return true;
        }

        // 获取所需的权限
        String[] requiredPermissions = annotation.value();
        if (requiredPermissions == null || requiredPermissions.length == 0) {
            return true;
        }

        // 从请求头中获取Token
        String token = extractToken(request);
        if (token == null) {
            sendForbiddenResponse(response, MessageSourceHolder.get("error.permission.token.missing"));
            return false;
        }

        // 验证Token
        if (!jwtTokenProvider.validateToken(token)) {
            sendForbiddenResponse(response, MessageSourceHolder.get("error.permission.token.invalid"));
            return false;
        }

        // 获取用户名
        String username = jwtTokenProvider.getUsernameFromToken(token);

        // 获取用户信息
        Optional<SysUser> userOpt = userService.getUserByUsername(username);
        if (userOpt.isEmpty()) {
            sendForbiddenResponse(response, MessageSourceHolder.get("error.permission.user.not.found"));
            return false;
        }

        SysUser user = userOpt.get();

        // 检查用户状态
        if (user.getStatus() != 1) {
            sendForbiddenResponse(response, MessageSourceHolder.get("error.permission.user.disabled"));
            return false;
        }

        // 获取用户角色ID列表（支持多角色）
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            // 兼容旧版单角色
            if (user.getRoleId() != null) {
                roleIds = Collections.singletonList(user.getRoleId());
            } else {
                sendForbiddenResponse(response, MessageSourceHolder.get("error.permission.no.role"));
                return false;
            }
        }

        // 获取用户的权限列表（聚合所有角色）
        List<String> userPermissions = getUserPermissions(roleIds);

        // 验证用户是否拥有所有所需的权限
        for (String requiredPermission : requiredPermissions) {
            if (!hasPermission(userPermissions, requiredPermission)) {
                sendForbiddenResponse(response,
                        MessageSourceHolder.get("error.permission.denied") + ": " + requiredPermission);
                return false;
            }
        }

        // 将用户信息存入请求属性，供后续使用
        request.setAttribute("currentUser", user);
        request.setAttribute("currentUsername", username);

        return true;
    }

    /**
     * 从请求头中提取Token
     */
    private String extractToken(HttpServletRequest request) {
        String bearerToken = request.getHeader(AUTH_HEADER);
        if (bearerToken != null && bearerToken.startsWith(TOKEN_PREFIX)) {
            return bearerToken.substring(TOKEN_PREFIX.length());
        }
        return null;
    }

    /**
     * 获取用户的权限列表
     * 以菜单上声明的 permission（资源:操作）为准，并兼容角色-菜单行上存储的权限；聚合所有角色。
     */
    private List<String> getUserPermissions(List<Long> roleIds) {
        Set<String> allPermissions = new HashSet<>();

        // 遍历所有角色，聚合权限
        for (Long roleId : roleIds) {
            // 获取角色关联的所有菜单和权限
            List<SysRoleMenu> roleMenus = sysRoleMenuService.getRoleMenuEntities(roleId);

            for (SysRoleMenu roleMenu : roleMenus) {
                // 1) 菜单上声明的权限码是权威来源（如 system:role:create）
                sysMenuRepository.findById(roleMenu.getMenuId())
                        .map(SysMenu::getPermission)
                        .ifPresent(permission -> addPermission(allPermissions, permission));

                // 2) 兼容角色-菜单行上存储的权限与按钮权限，仅接受 资源:操作 格式
                addPermissions(allPermissions, parsePermissions(roleMenu.getPermissions()));
                addPermissions(allPermissions, parsePermissions(roleMenu.getButtonPermissions()));
            }
        }

        // 去重
        return new ArrayList<>(allPermissions);
    }

    /**
     * 解析权限JSON数组
     */
    private List<String> parsePermissions(String permissionsJson) {
        if (permissionsJson == null || permissionsJson.trim().isEmpty()) {
            return Collections.emptyList();
        }
        try {
            return objectMapper.readValue(
                permissionsJson,
                objectMapper.getTypeFactory().constructCollectionType(List.class, String.class)
            );
        } catch (IOException e) {
            // 解析失败，忽略该权限列表
            return Collections.emptyList();
        }
    }

    private void addPermissions(Set<String> target, List<String> permissions) {
        if (permissions == null) {
            return;
        }
        for (String permission : permissions) {
            addPermission(target, permission);
        }
    }

    /**
     * 统一权限代码格式为「资源:操作」，过滤历史遗留的 view/edit/add 等通用动作。
     */
    private void addPermission(Set<String> target, String permission) {
        if (permission == null) {
            return;
        }
        String trimmed = permission.trim();
        if (trimmed.isEmpty()) {
            return;
        }
        if ("*".equals(trimmed) || trimmed.contains(":")) {
            target.add(trimmed);
        }
    }

    /**
     * 判断用户是否拥有某个权限，支持 * 与 资源:* 通配。
     */
    private boolean hasPermission(List<String> userPermissions, String requiredPermission) {
        if (requiredPermission == null || requiredPermission.isBlank()) {
            return true;
        }
        if (userPermissions.contains("*") || userPermissions.contains(requiredPermission)) {
            return true;
        }
        int lastColon = requiredPermission.lastIndexOf(':');
        if (lastColon > 0 && userPermissions.contains(requiredPermission.substring(0, lastColon) + ":*")) {
            return true;
        }
        int firstColon = requiredPermission.indexOf(':');
        if (firstColon > 0 && firstColon != lastColon
                && userPermissions.contains(requiredPermission.substring(0, firstColon) + ":*")) {
            return true;
        }
        return false;
    }

    /**
     * 发送禁止访问响应
     */
    private void sendForbiddenResponse(HttpServletResponse response, String message) throws IOException {
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType("application/json;charset=UTF-8");

        ApiResponse<Void> apiResponse = ApiResponse.error(message);
        response.getWriter().write(objectMapper.writeValueAsString(apiResponse));
    }

    /**
     * 统一响应对象
     */
    public static class ApiResponse<T> {
        private int code;
        private String message;
        private T data;

        public static <T> ApiResponse<T> error(String message) {
            ApiResponse<T> response = new ApiResponse<>();
            response.setCode(403);
            response.setMessage(message);
            return response;
        }

        public int getCode() {
            return code;
        }

        public void setCode(int code) {
            this.code = code;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public T getData() {
            return data;
        }

        public void setData(T data) {
            this.data = data;
        }
    }
}
