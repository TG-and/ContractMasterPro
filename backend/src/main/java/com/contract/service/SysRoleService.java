package com.contract.service;

import com.contract.entity.SysRole;
import com.contract.repository.SysRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 系统角色服务
 */
@Service
@RequiredArgsConstructor
public class SysRoleService {

    private final SysRoleRepository sysRoleRepository;

    /**
     * 获取所有角色
     */
    public List<SysRole> getAllRoles() {
        return sysRoleRepository.findAll();
    }

    /**
     * 根据ID获取角色
     */
    public Optional<SysRole> getRoleById(Long id) {
        return sysRoleRepository.findById(id);
    }

    /**
     * 创建角色
     */
    @Transactional
    public SysRole createRole(SysRole role) {
        // 校验名称不能为空
        if (role.getName() == null || role.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("角色名称不能为空");
        }
        // 校验编码不能为空
        if (role.getCode() == null || role.getCode().trim().isEmpty()) {
            throw new IllegalArgumentException("角色编码不能为空");
        }
        // 校验编码唯一性
        if (sysRoleRepository.existsByCode(role.getCode())) {
            throw new IllegalArgumentException("角色编码已存在");
        }
        // 设置默认状态
        if (role.getStatus() == null) {
            role.setStatus(1);
        }
        return sysRoleRepository.save(role);
    }

    /**
     * 更新角色
     */
    @Transactional
    public SysRole updateRole(Long id, SysRole role) {
        SysRole existing = sysRoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("角色不存在"));

        // 如果更新了名称，校验名称不能为空
        if (role.getName() != null) {
            if (role.getName().trim().isEmpty()) {
                throw new IllegalArgumentException("角色名称不能为空");
            }
            existing.setName(role.getName());
        }

        // 如果更新了编码，校验编码
        if (role.getCode() != null) {
            if (role.getCode().trim().isEmpty()) {
                throw new IllegalArgumentException("角色编码不能为空");
            }
            // 校验编码唯一性（排除自身）
            if (sysRoleRepository.existsByCodeAndIdNot(role.getCode(), id)) {
                throw new IllegalArgumentException("角色编码已存在");
            }
            existing.setCode(role.getCode());
        }

        // 更新描述
        if (role.getDescription() != null) {
            existing.setDescription(role.getDescription());
        }

        // 更新状态
        if (role.getStatus() != null) {
            existing.setStatus(role.getStatus());
        }

        return sysRoleRepository.save(existing);
    }

    /**
     * 删除角色
     */
    @Transactional
    public void deleteRole(Long id) {
        if (!sysRoleRepository.existsById(id)) {
            throw new RuntimeException("角色不存在");
        }
        sysRoleRepository.deleteById(id);
    }

    /**
     * 根据编码查询角色
     */
    public Optional<SysRole> getRoleByCode(String code) {
        return sysRoleRepository.findByCode(code);
    }
}
