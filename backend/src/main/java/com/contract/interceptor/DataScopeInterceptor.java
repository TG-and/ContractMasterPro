package com.contract.interceptor;

import com.contract.entity.SysRole;
import com.contract.entity.SysUser;
import com.contract.repository.UserRepository;
import com.contract.service.SysRoleService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.*;

/**
 * 数据权限拦截器
 * 在请求处理前计算当前用户的数据权限范围
 */
@Component
@RequiredArgsConstructor
public class DataScopeInterceptor implements HandlerInterceptor {

    private final SysRoleService roleService;
    private final UserRepository userRepository;

    public static final ThreadLocal<Map<String, Object>> DATA_SCOPE_HOLDER = new ThreadLocal<>();

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        // 从请求头获取当前用户ID (由JWT过滤器设置)
        String userId = request.getHeader("X-User-Id");
        if (userId != null) {
            Map<String, Object> dataScope = calculateDataScope(Long.parseLong(userId));
            DATA_SCOPE_HOLDER.set(dataScope);
        }
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        DATA_SCOPE_HOLDER.remove();
    }

    private Map<String, Object> calculateDataScope(Long userId) {
        Map<String, Object> scope = new HashMap<>();

        Optional<SysUser> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            scope.put("dataScope", 1); // 默认全部数据
            return scope;
        }

        SysUser user = userOpt.get();
        if (user.getRoleId() == null) {
            scope.put("dataScope", 1);
            return scope;
        }

        Optional<SysRole> roleOpt = roleService.getRoleById(user.getRoleId());
        if (roleOpt.isEmpty()) {
            scope.put("dataScope", 1);
            return scope;
        }

        SysRole role = roleOpt.get();
        scope.put("dataScope", role.getDataScope());
        scope.put("dataDeptIds", role.getDataDeptIds());
        scope.put("userId", userId);
        scope.put("deptId", user.getDeptId());

        return scope;
    }

    public static Map<String, Object> getCurrentDataScope() {
        return DATA_SCOPE_HOLDER.get();
    }
}
