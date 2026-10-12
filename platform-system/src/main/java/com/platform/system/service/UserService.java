package com.platform.system.service;

import com.platform.system.entity.SysUser;
import com.platform.system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 系统用户服务
 */
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // 默认密码
    private static final String DEFAULT_PASSWORD = "123456";

    /**
     * 获取用户列表（分页）
     */
    public Page<SysUser> getUserList(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return userRepository.findAll(pageable);
    }

    /**
     * 根据ID获取用户
     */
    public Optional<SysUser> getUserById(Long id) {
        return userRepository.findById(id);
    }

    /**
     * 创建用户
     */
    @Transactional
    public SysUser createUser(SysUser user) {
        // 校验用户名不能为空
        if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
            throw new IllegalArgumentException("用户名不能为空");
        }
        // 校验用户名唯一性
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new IllegalArgumentException("用户名已存在");
        }
        // 设置默认密码
        if (user.getPasswordHash() == null || user.getPasswordHash().isEmpty()) {
            user.setPasswordHash(DEFAULT_PASSWORD);
        }
        user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        // 设置默认状态
        if (user.getStatus() == null) {
            user.setStatus(1);
        }
        return userRepository.save(user);
    }

    /**
     * 更新用户
     */
    @Transactional
    public SysUser updateUser(Long id, SysUser user) {
        SysUser existing = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 更新真实姓名
        if (user.getRealName() != null) {
            existing.setRealName(user.getRealName());
        }
        // 更新邮箱
        if (user.getEmail() != null) {
            // 校验邮箱唯一性（排除自身）
            if (user.getEmail().isEmpty() || !userRepository.existsByEmailAndIdNot(user.getEmail(), id)) {
                existing.setEmail(user.getEmail());
            } else {
                throw new IllegalArgumentException("邮箱已被使用");
            }
        }
        // 更新手机号
        if (user.getMobile() != null) {
            existing.setMobile(user.getMobile());
        }
        // 更新状态
        if (user.getStatus() != null) {
            existing.setStatus(user.getStatus());
        }
        // 更新部门
        if (user.getDeptId() != null) {
            existing.setDeptId(user.getDeptId());
        }
        // 更新角色
        if (user.getRoleId() != null) {
            existing.setRoleId(user.getRoleId());
        }
        // 如果提供了新密码，则更新密码
        if (user.getPasswordHash() != null && !user.getPasswordHash().isEmpty()) {
            existing.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        }

        return userRepository.save(existing);
    }

    /**
     * 删除用户
     */
    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("用户不存在");
        }
        userRepository.deleteById(id);
    }

    /**
     * 启用/禁用用户
     */
    @Transactional
    public SysUser updateUserStatus(Long id, Integer status) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        user.setStatus(status);
        return userRepository.save(user);
    }

    /**
     * 重置用户密码
     */
    @Transactional
    public void resetPassword(Long id) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        user.setPasswordHash(passwordEncoder.encode(DEFAULT_PASSWORD));
        userRepository.save(user);
    }

    /**
     * 修改用户密码
     */
    @Transactional
    public void changePassword(Long id, String oldPassword, String newPassword) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        // 验证旧密码
        if (!passwordEncoder.matches(oldPassword, user.getPasswordHash())) {
            throw new IllegalArgumentException("原密码错误");
        }
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    /**
     * 分配用户角色
     */
    @Transactional
    public SysUser assignRole(Long id, Long roleId) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        user.setRoleId(roleId);
        return userRepository.save(user);
    }

    /**
     * 分配用户部门
     */
    @Transactional
    public SysUser assignDept(Long id, Long deptId) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        user.setDeptId(deptId);
        return userRepository.save(user);
    }

    /**
     * 更新用户本地化偏好（语言 / 时区 / 默认币种）。
     */
    @Transactional
    public SysUser updatePreferences(Long id, String locale, String timezone, String defaultCurrency) {
        SysUser user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
        if (locale != null && !locale.isBlank()) {
            user.setLocale(locale);
        }
        if (timezone != null && !timezone.isBlank()) {
            user.setTimezone(timezone);
        }
        if (defaultCurrency != null && !defaultCurrency.isBlank()) {
            user.setDefaultCurrency(defaultCurrency.trim().toUpperCase());
        }
        return userRepository.save(user);
    }

    /**
     * 统计用户数量
     */
    public long countUsers() {
        return userRepository.count();
    }

    /**
     * 统计启用用户数量
     */
    public long countActiveUsers() {
        return userRepository.countByStatus(1);
    }

    /**
     * 统计禁用用户数量
     */
    public long countInactiveUsers() {
        return userRepository.countByStatus(0);
    }

    /**
     * 根据用户名查询用户
     */
    public Optional<SysUser> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    /**
     * 根据部门ID查询用户列表
     */
    public List<SysUser> getUsersByDeptId(Long deptId) {
        return userRepository.findByDeptId(deptId);
    }

    /**
     * 根据角色ID查询用户列表
     */
    public List<SysUser> getUsersByRoleId(Long roleId) {
        return userRepository.findByRoleId(roleId);
    }
}
