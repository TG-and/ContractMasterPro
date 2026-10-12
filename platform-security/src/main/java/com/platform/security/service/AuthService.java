package com.platform.security.service;

import com.platform.security.jwt.JwtTokenProvider;
import com.platform.system.entity.SysMenu;
import com.platform.system.entity.SysRole;
import com.platform.system.entity.SysUser;
import com.platform.common.exception.BusinessException;
import com.platform.system.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;
import com.platform.system.service.SysLogService;
import com.platform.system.service.SysMenuService;
import com.platform.system.service.SysRoleService;

/**
 * 认证服务 - 处理用户登录、登出等认证逻辑
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;
    private final SysRoleService sysRoleService;
    private final SysMenuService sysMenuService;
    private final SysLogService sysLogService;
    private final HttpServletRequest httpRequest;

    /**
     * 用户登录
     */
    public Map<String, Object> login(String username, String password) {
        SysUser user;
        try {
            user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("用户名或密码错误"));
        } catch (RuntimeException e) {
            // 记录登录失败日志（用户不存在）
            sysLogService.logLogin(null, username, null, "unknown", false, e.getMessage());
            throw e;
        }

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            // 记录登录失败日志（密码错误）
            sysLogService.logLogin(user.getId(), username, user.getRealName(), "unknown", false, "密码错误");
            throw new RuntimeException("用户名或密码错误");
        }

        if (user.getStatus() != 1) {
            // 记录登录失败日志（账号禁用）
            sysLogService.logLogin(user.getId(), username, user.getRealName(), "unknown", false, "账号已被禁用");
            throw new RuntimeException("账号已被禁用");
        }

        // 记录登录成功日志
        sysLogService.logLogin(user.getId(), username, user.getRealName(), "unknown", true, null);

        String token = jwtTokenProvider.generateToken(username, user.getId());

        // 获取用户角色ID列表（支持多角色）
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            if (user.getRoleId() != null) {
                roleIds = Collections.singletonList(user.getRoleId());
            } else {
                roleIds = Collections.emptyList();
            }
        }

        // 获取用户角色信息（聚合所有角色）
        List<Map<String, Object>> rolesInfo = new ArrayList<>();
        Set<String> allPermissions = new HashSet<>();
        List<SysMenu> allMenus = new ArrayList<>();

        for (Long roleId : roleIds) {
            Optional<SysRole> roleOpt = sysRoleService.getRoleById(roleId);
            if (roleOpt.isPresent()) {
                SysRole role = roleOpt.get();
                Map<String, Object> roleInfo = new HashMap<>();
                roleInfo.put("id", role.getId());
                roleInfo.put("name", role.getName());
                roleInfo.put("code", role.getCode());
                roleInfo.put("dataScope", role.getDataScope());
                rolesInfo.add(roleInfo);

                // 聚合菜单和权限
                List<SysMenu> menus = sysMenuService.getMenusByRole(roleId);
                allMenus.addAll(menus);
                List<String> perms = sysMenuService.getPermissionsByRole(roleId);
                allPermissions.addAll(perms);
            }
        }

        // 去重菜单
        List<SysMenu> distinctMenus = new ArrayList<>();
        Set<Long> seenMenuIds = new HashSet<>();
        for (SysMenu menu : allMenus) {
            if (seenMenuIds.add(menu.getId())) {
                distinctMenus.add(menu);
            }
        }

        // 构建用户信息
        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", user.getId());
        userInfo.put("username", user.getUsername());
        userInfo.put("realName", user.getRealName());
        userInfo.put("email", user.getEmail());
        userInfo.put("mobile", user.getMobile());
        userInfo.put("deptId", user.getDeptId());
        userInfo.put("roleIds", roleIds);
        userInfo.put("avatar", user.getAvatar());
        userInfo.put("locale", user.getLocale());
        userInfo.put("timezone", user.getTimezone());
        userInfo.put("defaultCurrency", user.getDefaultCurrency());
        userInfo.put("roles", rolesInfo);
        userInfo.put("menus", distinctMenus);
        userInfo.put("permissions", new ArrayList<>(allPermissions));

        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", userInfo);
        return result;
    }

    /**
     * 获取当前登录用户信息
     */
    public SysUser getCurrentUser(String username) {
        return userRepository.findByUsername(username).orElse(null);
    }

    /**
     * 获取当前用户完整信息（包含角色、菜单、权限）
     */
    public Map<String, Object> getCurrentUserFullInfo(String username) {
        SysUser user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 获取用户角色ID列表（支持多角色）
        List<Long> roleIds = user.getRoleIds();
        if (roleIds == null || roleIds.isEmpty()) {
            if (user.getRoleId() != null) {
                roleIds = Collections.singletonList(user.getRoleId());
            } else {
                roleIds = Collections.emptyList();
            }
        }

        // 获取用户角色信息（聚合所有角色）
        List<Map<String, Object>> rolesInfo = new ArrayList<>();
        Set<String> allPermissions = new HashSet<>();
        List<SysMenu> allMenus = new ArrayList<>();

        for (Long roleId : roleIds) {
            Optional<SysRole> roleOpt = sysRoleService.getRoleById(roleId);
            if (roleOpt.isPresent()) {
                SysRole role = roleOpt.get();
                Map<String, Object> roleInfo = new HashMap<>();
                roleInfo.put("id", role.getId());
                roleInfo.put("name", role.getName());
                roleInfo.put("code", role.getCode());
                roleInfo.put("dataScope", role.getDataScope());
                rolesInfo.add(roleInfo);

                // 聚合菜单和权限
                List<SysMenu> menus = sysMenuService.getMenusByRole(roleId);
                allMenus.addAll(menus);

                List<String> perms = sysMenuService.getPermissionsByRole(roleId);
                allPermissions.addAll(perms);
            }
        }

        // 去重菜单（基于menuId）
        List<SysMenu> distinctMenus = new ArrayList<>();
        Set<Long> seenMenuIds = new HashSet<>();
        for (SysMenu menu : allMenus) {
            if (seenMenuIds.add(menu.getId())) {
                distinctMenus.add(menu);
            }
        }

        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", user.getId());
        userInfo.put("username", user.getUsername());
        userInfo.put("realName", user.getRealName());
        userInfo.put("email", user.getEmail());
        userInfo.put("mobile", user.getMobile());
        userInfo.put("deptId", user.getDeptId());
        userInfo.put("roleIds", roleIds);
        userInfo.put("avatar", user.getAvatar());
        userInfo.put("locale", user.getLocale());
        userInfo.put("timezone", user.getTimezone());
        userInfo.put("defaultCurrency", user.getDefaultCurrency());
        userInfo.put("roles", rolesInfo);
        userInfo.put("menus", distinctMenus);
        userInfo.put("permissions", new ArrayList<>(allPermissions));

        return userInfo;
    }
}
