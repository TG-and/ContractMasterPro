package com.contract.interceptor;

import com.contract.annotation.RequiresPermissions;
import com.contract.config.JwtTokenProvider;
import com.contract.entity.SysRoleMenu;
import com.contract.entity.SysUser;
import com.contract.service.SysRoleMenuService;
import com.contract.service.UserService;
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
            sendForbiddenResponse(response, "未提供认证令牌");
            return false;
        }

        // 验证Token
        if (!jwtTokenProvider.validateToken(token)) {
            sendForbiddenResponse(response, "令牌无效或已过期");
            return false;
        }

        // 获取用户名
        String username = jwtTokenProvider.getUsernameFromToken(token);

        // 获取用户信息
        Optional<SysUser> userOpt = userService.getUserByUsername(username);
        if (userOpt.isEmpty()) {
            sendForbiddenResponse(response, "用户不存在");
            return false;
        }

        SysUser user = userOpt.get();

        // 检查用户状态
        if (user.getStatus() != 1) {
            sendForbiddenResponse(response, "用户已被禁用");
            return false;
        }

        // 获取用户角色ID列表（支持多角色）
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            // 兼容旧版单角色
            if (user.getRoleId() != null) {
                roleIds = Collections.singletonList(user.getRoleId());
            } else {
                sendForbiddenResponse(response, "用户没有分配角色");
                return false;
            }
        }

        // 获取用户的权限列表（聚合所有角色）
        List<String> userPermissions = getUserPermissions(roleIds);

        // 验证用户是否拥有所有所需的权限
        for (String requiredPermission : requiredPermissions) {
            if (!userPermissions.contains(requiredPermission)) {
                sendForbiddenResponse(response, "权限不足: 需要权限 " + requiredPermission);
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
     * 根据用户角色获取所有菜单的权限（聚合所有角色）
     */
    private List<String> getUserPermissions(List<Long> roleIds) {
        List<String> allPermissions = new ArrayList<>();

        // 遍历所有角色，聚合权限
        for (Long roleId : roleIds) {
            // 获取角色关联的所有菜单和权限
            List<SysRoleMenu> roleMenus = sysRoleMenuService.getRoleMenuEntities(roleId);

            for (SysRoleMenu roleMenu : roleMenus) {
                // 解析菜单权限
                String permissionsJson = roleMenu.getPermissions();
                if (permissionsJson != null && !permissionsJson.trim().isEmpty()) {
                    try {
                        List<String> menuPermissions = objectMapper.readValue(
                            permissionsJson,
                            objectMapper.getTypeFactory().constructCollectionType(List.class, String.class)
                        );
                        if (menuPermissions != null) {
                            allPermissions.addAll(menuPermissions);
                        }
                    } catch (IOException e) {
                        // 解析失败，忽略该菜单的权限
                    }
                }

                // 解析按钮权限
                String buttonPermissionsJson = roleMenu.getButtonPermissions();
                if (buttonPermissionsJson != null && !buttonPermissionsJson.trim().isEmpty()) {
                    try {
                        List<String> buttonPerms = objectMapper.readValue(
                            buttonPermissionsJson,
                            objectMapper.getTypeFactory().constructCollectionType(List.class, String.class)
                        );
                        if (buttonPerms != null) {
                            allPermissions.addAll(buttonPerms);
                        }
                    } catch (IOException e) {
                        // 解析失败，忽略该菜单的按钮权限
                    }
                }
            }
        }

        // 去重
        return new ArrayList<>(new HashSet<>(allPermissions));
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
