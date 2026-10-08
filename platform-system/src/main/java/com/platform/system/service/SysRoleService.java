package com.platform.system.service;

import com.platform.system.entity.SysRole;
import com.platform.system.repository.SysRoleRepository;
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
     * 数据范围常量
     */
    public static final int DATA_SCOPE_ALL = 1;           // 全部数据
    public static final int DATA_SCOPE_DEPT = 2;           // 本部门数据
    public static final int DATA_SCOPE_DEPT_AND_CHILDREN = 3; // 本部门及子部门
    public static final int DATA_SCOPE_SELF = 4;           // 仅本人数据
    public static final int DATA_SCOPE_CUSTOM = 5;         // 自定义数据范围

    /**
     * 获取所有角色
     */
    public List<SysRole> getAllRoles() {
        return sysRoleRepository.findAll();
    }

    /**
     * 获取所有启用的角色
     */
    public List<SysRole> getEnabledRoles() {
        return sysRoleRepository.findByStatus(1);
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
        // 设置默认数据范围
        if (role.getDataScope() == null) {
            role.setDataScope(DATA_SCOPE_ALL);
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

        // 更新数据范围
        if (role.getDataScope() != null) {
            // 校验数据范围值
            if (role.getDataScope() < 1 || role.getDataScope() > 5) {
                throw new IllegalArgumentException("数据范围值无效");
            }
            existing.setDataScope(role.getDataScope());
        }

        // 更新自定义部门ID
        if (role.getDataDeptIds() != null) {
            existing.setDataDeptIds(role.getDataDeptIds());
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
     * 启用/禁用角色
     */
    @Transactional
    public SysRole updateRoleStatus(Long id, Integer status) {
        SysRole role = sysRoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("角色不存在"));
        role.setStatus(status);
        return sysRoleRepository.save(role);
    }

    /**
     * 根据编码查询角色
     */
    public Optional<SysRole> getRoleByCode(String code) {
        return sysRoleRepository.findByCode(code);
    }

    /**
     * 获取数据范围名称
     */
    public String getDataScopeName(Integer dataScope) {
        if (dataScope == null) {
            return "未知";
        }
        return switch (dataScope) {
            case DATA_SCOPE_ALL -> "全部数据";
            case DATA_SCOPE_DEPT -> "本部门数据";
            case DATA_SCOPE_DEPT_AND_CHILDREN -> "本部门及子部门";
            case DATA_SCOPE_SELF -> "仅本人数据";
            case DATA_SCOPE_CUSTOM -> "自定义数据";
            default -> "未知";
        };
    }

    /**
     * 更新角色数据范围
     */
    @Transactional
    public SysRole updateDataScope(Long id, Integer dataScope, String dataDeptIds) {
        SysRole role = sysRoleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("角色不存在"));
        role.setDataScope(dataScope);
        role.setDataDeptIds(dataDeptIds);
        return sysRoleRepository.save(role);
    }
}
