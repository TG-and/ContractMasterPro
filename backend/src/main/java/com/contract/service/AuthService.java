package com.contract.service;

import com.contract.config.JwtTokenProvider;
import com.contract.entity.SysMenu;
import com.contract.entity.SysRole;
import com.contract.entity.SysUser;
import com.contract.exception.BusinessException;
import com.contract.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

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

        String token = jwtTokenProvider.generateToken(username);

        // 获取用户角色信息
        Map<String, Object> roleInfo = new HashMap<>();
        if (user.getRoleId() != null) {
            Optional<SysRole> roleOpt = sysRoleService.getRoleById(user.getRoleId());
            if (roleOpt.isPresent()) {
                SysRole role = roleOpt.get();
                roleInfo.put("id", role.getId());
                roleInfo.put("name", role.getName());
                roleInfo.put("code", role.getCode());
                roleInfo.put("dataScope", role.getDataScope());
            }
        }

        // 获取用户菜单
        List<SysMenu> menus = new ArrayList<>();
        List<String> permissions = new ArrayList<>();
        if (user.getRoleId() != null) {
            menus = sysMenuService.getMenusByRole(user.getRoleId());
            permissions = sysMenuService.getPermissionsByRole(user.getRoleId());
        }

        // 构建用户信息
        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", user.getId());
        userInfo.put("username", user.getUsername());
        userInfo.put("realName", user.getRealName());
        userInfo.put("email", user.getEmail());
        userInfo.put("mobile", user.getMobile());
        userInfo.put("deptId", user.getDeptId());
        userInfo.put("roleId", user.getRoleId());
        userInfo.put("avatar", user.getAvatar());
        userInfo.put("role", roleInfo);
        userInfo.put("menus", menus);
        userInfo.put("permissions", permissions);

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

        // 获取用户角色信息
        Map<String, Object> roleInfo = new HashMap<>();
        if (user.getRoleId() != null) {
            Optional<SysRole> roleOpt = sysRoleService.getRoleById(user.getRoleId());
            if (roleOpt.isPresent()) {
                SysRole role = roleOpt.get();
                roleInfo.put("id", role.getId());
                roleInfo.put("name", role.getName());
                roleInfo.put("code", role.getCode());
                roleInfo.put("dataScope", role.getDataScope());
            }
        }

        // 获取用户菜单
        List<SysMenu> menus = new ArrayList<>();
        List<String> permissions = new ArrayList<>();
        if (user.getRoleId() != null) {
            menus = sysMenuService.getMenusByRole(user.getRoleId());
            permissions = sysMenuService.getPermissionsByRole(user.getRoleId());
        }

        Map<String, Object> userInfo = new HashMap<>();
        userInfo.put("id", user.getId());
        userInfo.put("username", user.getUsername());
        userInfo.put("realName", user.getRealName());
        userInfo.put("email", user.getEmail());
        userInfo.put("mobile", user.getMobile());
        userInfo.put("deptId", user.getDeptId());
        userInfo.put("roleId", user.getRoleId());
        userInfo.put("avatar", user.getAvatar());
        userInfo.put("role", roleInfo);
        userInfo.put("menus", menus);
        userInfo.put("permissions", permissions);

        return userInfo;
    }
}
