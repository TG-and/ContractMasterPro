package com.contract.interceptor;

import com.contract.entity.SysDept;
import com.contract.entity.SysRole;
import com.contract.entity.SysUser;
import com.contract.repository.SysDeptRepository;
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
    private final SysDeptRepository sysDeptRepository;

    public static final ThreadLocal<Map<String, Object>> DATA_SCOPE_HOLDER = new ThreadLocal<>();

    // 数据范围常量（与SysRoleService保持一致）
    public static final int DATA_SCOPE_ALL = 1;
    public static final int DATA_SCOPE_DEPT = 2;
    public static final int DATA_SCOPE_DEPT_AND_CHILDREN = 3;
    public static final int DATA_SCOPE_SELF = 4;
    public static final int DATA_SCOPE_CUSTOM = 5;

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
            scope.put("dataScope", DATA_SCOPE_ALL); // 默认全部数据
            return scope;
        }

        SysUser user = userOpt.get();
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            // 兼容旧版单角色
            if (user.getRoleId() != null) {
                roleIds = Collections.singletonList(user.getRoleId());
            } else {
                scope.put("dataScope", DATA_SCOPE_ALL);
                return scope;
            }
        }

        // 聚合所有角色的数据权限范围
        int maxDataScope = DATA_SCOPE_ALL; // 默认为最大权限
        Set<Long> allDeptIds = new HashSet<>();
        Long userDeptId = user.getDeptId();

        for (Long roleId : roleIds) {
            Optional<SysRole> roleOpt = roleService.getRoleById(roleId);
            if (roleOpt.isPresent()) {
                SysRole role = roleOpt.get();
                int roleDataScope = role.getDataScope() != null ? role.getDataScope() : DATA_SCOPE_ALL;

                // 取最大权限范围
                if (roleDataScope > maxDataScope) {
                    maxDataScope = roleDataScope;
                }

                // 聚合自定义部门ID
                if (role.getDataDeptIds() != null && !role.getDataDeptIds().isEmpty()) {
                    allDeptIds.addAll(parseDeptIds(role.getDataDeptIds()));
                }
            }
        }

        scope.put("dataScope", maxDataScope);
        scope.put("userId", userId);
        scope.put("deptId", userDeptId);

        // 根据数据范围处理部门ID
        if (maxDataScope == DATA_SCOPE_DEPT_AND_CHILDREN && userDeptId != null) {
            // 递归获取子部门
            List<Long> childDeptIds = getChildDeptIds(userDeptId);
            allDeptIds.addAll(childDeptIds);
        }

        if (!allDeptIds.isEmpty()) {
            scope.put("deptIds", new ArrayList<>(allDeptIds));
        }

        return scope;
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
     * 解析部门ID字符串（支持JSON数组格式）
     */
    private Set<Long> parseDeptIds(String deptIdsStr) {
        Set<Long> result = new HashSet<>();
        if (deptIdsStr == null || deptIdsStr.isEmpty()) {
            return result;
        }
        // 尝试JSON数组格式 [1,2,3]
        if (deptIdsStr.trim().startsWith("[")) {
            try {
                com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
                List<Long> ids = mapper.readValue(deptIdsStr, List.class);
                for (Object id : ids) {
                    if (id instanceof Integer) {
                        result.add(((Integer) id).longValue());
                    } else if (id instanceof Long) {
                        result.add((Long) id);
                    } else if (id instanceof String) {
                        result.add(Long.parseLong((String) id));
                    }
                }
            } catch (Exception e) {
                // 解析失败，尝试逗号分隔格式
                String[] parts = deptIdsStr.replace("[", "").replace("]", "").split(",");
                for (String part : parts) {
                    try {
                        result.add(Long.parseLong(part.trim()));
                    } catch (NumberFormatException ignored) {
                    }
                }
            }
        } else {
            // 逗号分隔格式
            String[] parts = deptIdsStr.split(",");
            for (String part : parts) {
                try {
                    result.add(Long.parseLong(part.trim()));
                } catch (NumberFormatException ignored) {
                }
            }
        }
        return result;
    }

    public static Map<String, Object> getCurrentDataScope() {
        return DATA_SCOPE_HOLDER.get();
    }
}
