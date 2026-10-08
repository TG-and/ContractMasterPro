package com.platform.system.service.impl;

import com.platform.system.entity.SysPermission;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysUser;
import com.platform.system.repository.SysPermissionRepository;
import com.platform.system.repository.SysRoleRepository;
import com.platform.system.repository.UserRepository;
import com.platform.system.service.UnifiedPermissionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class UnifiedPermissionServiceImpl implements UnifiedPermissionService {

    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;
    private final SysPermissionRepository permissionRepository;

    @Override
    @Cacheable(value = "userPermissions", key = "#userId")
    public boolean hasPermission(String userId, String permission) {
        Set<String> permissions = getUserPermissions(userId);
        return permissions.contains(permission) || permissions.contains("*");
    }

    @Override
    public boolean hasAnyPermission(String userId, String... permissions) {
        Set<String> userPermissions = getUserPermissions(userId);
        return Arrays.stream(permissions).anyMatch(p -> 
            userPermissions.contains(p) || userPermissions.contains("*"));
    }

    @Override
    public boolean hasAllPermissions(String userId, String... permissions) {
        Set<String> userPermissions = getUserPermissions(userId);
        return Arrays.stream(permissions).allMatch(p -> 
            userPermissions.contains(p) || userPermissions.contains("*"));
    }

    @Override
    @Cacheable(value = "userRoles", key = "#userId")
    public boolean hasRole(String userId, String roleCode) {
        Set<String> roles = getUserRoles(userId);
        return roles.contains(roleCode) || roles.contains("SUPER_ADMIN");
    }

    @Override
    public boolean hasAnyRole(String userId, String... roleCodes) {
        Set<String> userRoles = getUserRoles(userId);
        return Arrays.stream(roleCodes).anyMatch(r -> 
            userRoles.contains(r) || userRoles.contains("SUPER_ADMIN"));
    }

    @Override
    public boolean hasAllRoles(String userId, String... roleCodes) {
        Set<String> userRoles = getUserRoles(userId);
        if (userRoles.contains("SUPER_ADMIN")) {
            return true;
        }
        return Arrays.stream(roleCodes).allMatch(userRoles::contains);
    }

    @Override
    @Cacheable(value = "userPermissionSet", key = "#userId")
    public Set<String> getUserPermissions(String userId) {
        List<SysPermission> permissions = getPermissionsByUserId(userId);
        return permissions.stream()
                .map(SysPermission::getCode)
                .collect(Collectors.toSet());
    }

    @Override
    @Cacheable(value = "userRoleSet", key = "#userId")
    public Set<String> getUserRoles(String userId) {
        List<SysRole> roles = getRolesByUserId(userId);
        return roles.stream()
                .map(SysRole::getCode)
                .collect(Collectors.toSet());
    }

    @Override
    public List<SysPermission> getPermissionsByUserId(String userId) {
        Optional<SysUser> userOpt = userRepository.findById(Long.parseLong(userId));
        if (userOpt.isEmpty()) {
            return Collections.emptyList();
        }
        
        SysUser user = userOpt.get();
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            Long roleId = user.getRoleId();
            if (roleId != null) {
                roleIds = Collections.singletonList(roleId);
            } else {
                return Collections.emptyList();
            }
        }
        
        List<SysRole> roles = roleRepository.findAllById(roleIds);
        return roles.stream()
                .filter(role -> role.getPermissions() != null)
                .flatMap(role -> role.getPermissions().stream())
                .distinct()
                .collect(Collectors.toList());
    }

    @Override
    public List<SysRole> getRolesByUserId(String userId) {
        Optional<SysUser> userOpt = userRepository.findById(Long.parseLong(userId));
        if (userOpt.isEmpty()) {
            return Collections.emptyList();
        }
        
        SysUser user = userOpt.get();
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            Long roleId = user.getRoleId();
            if (roleId != null) {
                roleIds = Collections.singletonList(roleId);
            } else {
                return Collections.emptyList();
            }
        }
        
        return roleRepository.findAllById(roleIds);
    }

    @Override
    @Transactional
    @CacheEvict(value = {"userRoles", "userRoleSet", "userPermissions", "userPermissionSet"}, key = "#userId")
    public void assignRoles(String userId, List<String> roleIds) {
        Optional<SysUser> userOpt = userRepository.findById(Long.parseLong(userId));
        if (userOpt.isPresent()) {
            SysUser user = userOpt.get();
            List<Long> roleIdList = roleIds.stream()
                    .map(Long::parseLong)
                    .collect(Collectors.toList());
            user.setRoleIds(roleIdList);
            userRepository.save(user);
        }
    }

    @Override
    @Transactional
    @CacheEvict(value = {"userRoles", "userRoleSet", "userPermissions", "userPermissionSet"}, key = "#userId")
    public void revokeRoles(String userId, List<String> roleIds) {
        Optional<SysUser> userOpt = userRepository.findById(Long.parseLong(userId));
        if (userOpt.isPresent()) {
            SysUser user = userOpt.get();
            List<Long> currentRoleIds = user.getRoleIds();
            if (currentRoleIds != null) {
                Set<Long> toRemove = roleIds.stream()
                        .map(Long::parseLong)
                        .collect(Collectors.toSet());
                currentRoleIds.removeAll(toRemove);
                userRepository.save(user);
            }
        }
    }

    @Override
    @Transactional
    public void assignPermissions(String roleId, List<String> permissionIds) {
        Optional<SysRole> roleOpt = roleRepository.findById(Long.parseLong(roleId));
        if (roleOpt.isPresent()) {
            SysRole role = roleOpt.get();
            List<SysPermission> permissions = permissionRepository.findAllById(
                permissionIds.stream().map(Long::parseLong).collect(Collectors.toList()));
            role.setPermissions(new HashSet<>(permissions));
            roleRepository.save(role);
        }
    }

    @Override
    @Transactional
    public void revokePermissions(String roleId, List<String> permissionIds) {
        Optional<SysRole> roleOpt = roleRepository.findById(Long.parseLong(roleId));
        if (roleOpt.isPresent()) {
            SysRole role = roleOpt.get();
            Set<SysPermission> currentPermissions = role.getPermissions();
            if (currentPermissions != null) {
                Set<Long> toRemove = permissionIds.stream()
                        .map(Long::parseLong)
                        .collect(Collectors.toSet());
                currentPermissions.removeIf(p -> toRemove.contains(p.getId()));
                roleRepository.save(role);
            }
        }
    }

    @Override
    public boolean checkDataScope(String userId, String targetUserId) {
        if (hasRole(userId, "SUPER_ADMIN")) {
            return true;
        }
        return userId.equals(targetUserId);
    }

    @Override
    public boolean checkDataScope(String userId, String deptId, String targetDeptId) {
        if (hasRole(userId, "SUPER_ADMIN")) {
            return true;
        }
        return deptId.equals(targetDeptId);
    }

    @Override
    @Cacheable(value = "userAccessibleDepts", key = "#userId")
    public Set<String> getAccessibleDeptIds(String userId) {
        Set<String> deptIds = new HashSet<>();
        if (hasRole(userId, "SUPER_ADMIN")) {
            return deptIds;
        }
        Optional<SysUser> userOpt = userRepository.findById(Long.parseLong(userId));
        if (userOpt.isPresent()) {
            SysUser user = userOpt.get();
            if (user.getDeptId() != null) {
                deptIds.add(user.getDeptId().toString());
            }
        }
        return deptIds;
    }

    @Override
    @CacheEvict(value = {"userPermissions", "userPermissionSet", "userRoles", "userRoleSet", "userAccessibleDepts"}, key = "#userId")
    public void refreshUserPermissionCache(String userId) {
        log.info("Refreshing permission cache for user: {}", userId);
    }

    @Override
    @CacheEvict(value = {"userPermissions", "userPermissionSet", "userRoles", "userRoleSet", "userAccessibleDepts"}, allEntries = true)
    public void refreshAllPermissionCache() {
        log.info("Refreshing all permission cache");
    }
}
