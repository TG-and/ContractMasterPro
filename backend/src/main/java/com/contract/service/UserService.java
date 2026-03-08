package com.contract.service;

import com.contract.entity.SysUser;
import com.contract.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * 系统用户服务
 */
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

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
        user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        return userRepository.save(user);
    }

    /**
     * 更新用户
     */
    @Transactional
    public SysUser updateUser(Long id, SysUser user) {
        SysUser existing = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        existing.setRealName(user.getRealName());
        existing.setEmail(user.getEmail());
        existing.setMobile(user.getMobile());
        existing.setStatus(user.getStatus());
        existing.setDeptId(user.getDeptId());
        existing.setRoleId(user.getRoleId());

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
        userRepository.deleteById(id);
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
}
