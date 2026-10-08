package com.contract.service.impl;

import com.contract.entity.SysPermission;
import com.contract.entity.SysRoleMenu;
import com.contract.repository.SysPermissionRepository;
import com.contract.repository.SysRoleMenuRepository;
import com.contract.service.SysPermissionService;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SysPermissionServiceImpl implements SysPermissionService {

    private final SysPermissionRepository repository;
    private final SysRoleMenuRepository sysRoleMenuRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    private static final List<SysPermission> DEFAULT_PERMISSIONS = List.of(
        createIfNotExists("contract:view", "查看合同", 1),
        createIfNotExists("contract:add", "新增合同", 2),
        createIfNotExists("contract:edit", "编辑合同", 3),
        createIfNotExists("contract:delete", "删除合同", 4),
        createIfNotExists("contract:export", "导出合同", 5),
        createIfNotExists("contract:submit", "提交审批", 6),
        createIfNotExists("contract:approve", "审批合同", 7),
        createIfNotExists("contract:reject", "驳回合同", 8),
        createIfNotExists("system:user:create", "新增用户", 10),
        createIfNotExists("system:user:edit", "编辑用户", 11),
        createIfNotExists("system:user:delete", "删除用户", 12),
        createIfNotExists("system:role:create", "新增角色", 20),
        createIfNotExists("system:role:update", "更新角色", 21),
        createIfNotExists("system:role:delete", "删除角色", 22),
        createIfNotExists("system:menu:create", "新增菜单", 30),
        createIfNotExists("system:menu:update", "更新菜单", 31),
        createIfNotExists("system:menu:delete", "删除菜单", 32),
        createIfNotExists("system:config:create", "新增配置", 40),
        createIfNotExists("system:config:update", "更新配置", 41),
        createIfNotExists("system:config:delete", "删除配置", 42)
    );

    private static SysPermission createIfNotExists(String code, String name, Integer sort) {
        SysPermission p = new SysPermission();
        p.setCode(code);
        p.setName(name);
        p.setType("button");
        p.setSort(sort);
        return p;
    }

    @Override
    public List<SysPermission> getAllPermissions() {
        return repository.findAll();
    }

    @Override
    public List<SysPermission> getPermissionsByMenu(Long menuId) {
        return repository.findByMenuId(menuId);
    }

    @Override
    public List<SysPermission> getButtonPermissions() {
        return repository.findByType("button");
    }

    @Override
    public List<String> getPermissionCodesByRole(Long roleId) {
        Set<String> allPermissions = new HashSet<>();

        // 从SysRoleMenu读取permissions和buttonPermissions
        List<SysRoleMenu> roleMenus = sysRoleMenuRepository.findByRoleId(roleId);

        for (SysRoleMenu roleMenu : roleMenus) {
            // 解析permissions JSON列
            String permissionsJson = roleMenu.getPermissions();
            if (permissionsJson != null && !permissionsJson.trim().isEmpty()) {
                try {
                    List<String> perms = objectMapper.readValue(
                        permissionsJson,
                        new TypeReference<List<String>>() {}
                    );
                    if (perms != null) {
                        allPermissions.addAll(perms);
                    }
                } catch (Exception e) {
                    // 解析失败，忽略
                }
            }

            // 解析buttonPermissions JSON列
            String buttonPermsJson = roleMenu.getButtonPermissions();
            if (buttonPermsJson != null && !buttonPermsJson.trim().isEmpty()) {
                try {
                    List<String> buttonPerms = objectMapper.readValue(
                        buttonPermsJson,
                        new TypeReference<List<String>>() {}
                    );
                    if (buttonPerms != null) {
                        allPermissions.addAll(buttonPerms);
                    }
                } catch (Exception e) {
                    // 解析失败，忽略
                }
            }
        }

        return new ArrayList<>(allPermissions);
    }

    @Override
    @Transactional
    public SysPermission createPermission(SysPermission permission) {
        return repository.save(permission);
    }

    @Override
    @Transactional
    public void deletePermission(Long id) {
        repository.deleteById(id);
    }

    @Override
    @Transactional
    public void initDefaultPermissions() {
        for (SysPermission p : DEFAULT_PERMISSIONS) {
            if (repository.findByCode(p.getCode()).isEmpty()) {
                repository.save(p);
            }
        }
    }
}
