package com.contract.service;

import com.contract.entity.SysPermission;
import java.util.List;

public interface SysPermissionService {
    List<SysPermission> getAllPermissions();
    List<SysPermission> getPermissionsByMenu(Long menuId);
    List<SysPermission> getButtonPermissions();
    List<String> getPermissionCodesByRole(Long roleId);
    SysPermission createPermission(SysPermission permission);
    void deletePermission(Long id);
    void initDefaultPermissions();
}
