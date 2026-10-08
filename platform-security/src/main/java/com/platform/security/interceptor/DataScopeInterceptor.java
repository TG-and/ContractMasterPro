package com.platform.security.interceptor;

import com.platform.common.context.DataScopeContextHolder;
import com.platform.security.jwt.JwtAuthenticationFilter;
import com.platform.system.entity.SysDept;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysDeptRepository;
import com.platform.system.repository.UserRepository;
import com.platform.system.service.SysRoleService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.*;

/**
 * 数据权限拦截器
 * 在请求处理前计算当前用户的数据权限范围，并放入 ThreadLocal 供 Service 层查询过滤使用。
 *
 * data_scope 取值：
 * 1=全部、2=本部门、3=本部门及子部门、4=仅本人、5=自定义（data_dept_ids）
 */
@Component
@RequiredArgsConstructor
public class DataScopeInterceptor implements HandlerInterceptor {

    private final SysRoleService roleService;
    private final UserRepository userRepository;
    private final SysDeptRepository sysDeptRepository;

    // 数据范围常量（与SysRoleService保持一致）
    public static final int DATA_SCOPE_ALL = 1;
    public static final int DATA_SCOPE_DEPT = 2;
    public static final int DATA_SCOPE_DEPT_AND_CHILDREN = 3;
    public static final int DATA_SCOPE_SELF = 4;
    public static final int DATA_SCOPE_CUSTOM = 5;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        Long userId = resolveCurrentUserId(request);
        if (userId != null) {
            DataScopeContextHolder.set(calculateDataScope(userId));
        }
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        DataScopeContextHolder.clear();
    }

    /**
     * 从请求属性 / 安全上下文解析当前用户ID。
     * JwtAuthenticationFilter 会把 userId 写入请求属性（USER_ID_ATTRIBUTE）与认证信息的 details。
     */
    private Long resolveCurrentUserId(HttpServletRequest request) {
        Long userId = toLong(request.getAttribute(JwtAuthenticationFilter.USER_ID_ATTRIBUTE));
        if (userId != null) {
            return userId;
        }

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null) {
            userId = toLong(authentication.getDetails());
            if (userId != null) {
                return userId;
            }
        }

        // 兼容旧的网关头传递方式
        return toLong(request.getHeader("X-User-Id"));
    }

    private Map<String, Object> calculateDataScope(Long userId) {
        Map<String, Object> scope = new HashMap<>();
        scope.put("userId", userId);

        Optional<SysUser> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            // 用户不存在时按最小权限处理，避免越权
            scope.put("dataScope", DATA_SCOPE_SELF);
            scope.put("deptId", null);
            scope.put("deptIds", Collections.emptyList());
            return scope;
        }

        SysUser user = userOpt.get();
        Long userDeptId = user.getDeptId();
        List<Long> roleIds = resolveRoleIds(user);

        boolean hasAll = false;
        boolean hasDept = false;
        boolean hasDeptAndChildren = false;
        boolean hasSelf = false;
        boolean hasCustom = false;
        Set<Long> accessibleDeptIds = new LinkedHashSet<>();

        for (Long roleId : roleIds) {
            Optional<SysRole> roleOpt = roleService.getRoleById(roleId);
            if (roleOpt.isEmpty()) {
                continue;
            }
            SysRole role = roleOpt.get();
            int roleDataScope = role.getDataScope() != null ? role.getDataScope() : DATA_SCOPE_ALL;

            switch (roleDataScope) {
                case DATA_SCOPE_ALL -> hasAll = true;
                case DATA_SCOPE_DEPT -> {
                    hasDept = true;
                    if (userDeptId != null) {
                        accessibleDeptIds.add(userDeptId);
                    }
                }
                case DATA_SCOPE_DEPT_AND_CHILDREN -> {
                    hasDeptAndChildren = true;
                    if (userDeptId != null) {
                        accessibleDeptIds.add(userDeptId);
                        accessibleDeptIds.addAll(getChildDeptIds(userDeptId));
                    }
                }
                case DATA_SCOPE_CUSTOM -> {
                    hasCustom = true;
                    if (role.getDataDeptIds() != null && !role.getDataDeptIds().isBlank()) {
                        accessibleDeptIds.addAll(parseDeptIds(role.getDataDeptIds()));
                    }
                }
                case DATA_SCOPE_SELF -> hasSelf = true;
                default -> hasSelf = true;
            }
        }

        // 取权限最宽松的范围（1 > 3 > 2/5 > 4），无有效角色时按仅本人处理
        int effectiveScope;
        if (hasAll) {
            effectiveScope = DATA_SCOPE_ALL;
        } else if (hasDeptAndChildren) {
            effectiveScope = DATA_SCOPE_DEPT_AND_CHILDREN;
        } else if (hasDept) {
            effectiveScope = DATA_SCOPE_DEPT;
        } else if (hasCustom) {
            effectiveScope = DATA_SCOPE_CUSTOM;
        } else if (hasSelf) {
            effectiveScope = DATA_SCOPE_SELF;
        } else {
            effectiveScope = DATA_SCOPE_SELF;
        }

        scope.put("dataScope", effectiveScope);
        scope.put("deptId", userDeptId);
        scope.put("deptIds", new ArrayList<>(accessibleDeptIds));
        return scope;
    }

    private List<Long> resolveRoleIds(SysUser user) {
        List<Long> roleIds = user.getRoleIds();
        if (roleIds != null && !roleIds.isEmpty()) {
            return roleIds;
        }
        // 兼容旧版单角色
        if (user.getRoleId() != null) {
            return Collections.singletonList(user.getRoleId());
        }
        return Collections.emptyList();
    }

    /**
     * 递归获取子部门ID列表
     */
    private List<Long> getChildDeptIds(Long parentDeptId) {
        List<Long> childIds = new ArrayList<>();
        List<SysDept> children = sysDeptRepository.findByParentIdOrderBySortAsc(parentDeptId);
        for (SysDept child : children) {
            childIds.add(child.getId());
            childIds.addAll(getChildDeptIds(child.getId()));
        }
        return childIds;
    }

    /**
     * 解析部门ID字符串（支持JSON数组格式与逗号分隔格式）
     */
    private Set<Long> parseDeptIds(String deptIdsStr) {
        Set<Long> result = new HashSet<>();
        if (deptIdsStr == null || deptIdsStr.isBlank()) {
            return result;
        }
        String normalized = deptIdsStr.replace("[", "").replace("]", "").replace("\"", "");
        for (String part : normalized.split(",")) {
            try {
                result.add(Long.parseLong(part.trim()));
            } catch (NumberFormatException ignored) {
                // 忽略非法片段
            }
        }
        return result;
    }

    private Long toLong(Object value) {
        if (value instanceof Number) {
            return ((Number) value).longValue();
        }
        if (value instanceof String str && !str.isBlank()) {
            try {
                return Long.parseLong(str.trim());
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }

    public static Map<String, Object> getCurrentDataScope() {
        return DataScopeContextHolder.get();
    }
}
