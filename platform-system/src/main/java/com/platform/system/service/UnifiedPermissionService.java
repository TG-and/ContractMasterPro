package com.platform.system.service;

import com.platform.system.entity.SysPermission;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysUser;

import java.util.List;
import java.util.Set;

/**
 * 统一权限服务接口
 */
public interface UnifiedPermissionService {

    boolean hasPermission(String userId, String permission);

    boolean hasAnyPermission(String userId, String... permissions);

    boolean hasAllPermissions(String userId, String... permissions);

    boolean hasRole(String userId, String roleCode);

    boolean hasAnyRole(String userId, String... roleCodes);

    boolean hasAllRoles(String userId, String... roleCodes);

    Set<String> getUserPermissions(String userId);

    Set<String> getUserRoles(String userId);

    List<SysPermission> getPermissionsByUserId(String userId);

    List<SysRole> getRolesByUserId(String userId);

    void assignRoles(String userId, List<String> roleIds);

    void revokeRoles(String userId, List<String> roleIds);

    void assignPermissions(String roleId, List<String> permissionIds);

    void revokePermissions(String roleId, List<String> permissionIds);

    boolean checkDataScope(String userId, String targetUserId);

    boolean checkDataScope(String userId, String deptId, String targetDeptId);

    Set<String> getAccessibleDeptIds(String userId);

    void refreshUserPermissionCache(String userId);

    void refreshAllPermissionCache();
}
