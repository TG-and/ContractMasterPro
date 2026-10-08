package com.platform.system.service;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.platform.system.entity.SysMenu;
import com.platform.system.entity.SysRoleMenu;
import com.platform.system.repository.SysMenuRepository;
import com.platform.system.repository.SysRoleMenuRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 角色菜单服务
 */
@Service
@RequiredArgsConstructor
public class SysRoleMenuService {

    private final SysRoleMenuRepository sysRoleMenuRepository;
    private final SysMenuRepository sysMenuRepository;
    private final ObjectMapper objectMapper;

    /**
     * 保存角色菜单权限
     * @param roleId 角色ID
     * @param menuIds 菜单ID列表
     * @param permissionsList 每个菜单对应的权限列表（与menuIds顺序对应）
     */
    @Transactional
    public void saveRoleMenus(Long roleId, List<Long> menuIds, List<List<String>> permissionsList) {
        if (roleId == null) {
            throw new IllegalArgumentException("角色ID不能为空");
        }
        if (menuIds == null || menuIds.isEmpty()) {
            throw new IllegalArgumentException("菜单ID列表不能为空");
        }

        // 删除原有的角色菜单关联
        sysRoleMenuRepository.deleteByRoleId(roleId);

        // 批量查询菜单以获取权限信息
        Map<Long, SysMenu> menuMap = sysMenuRepository.findAllById(menuIds).stream()
                .collect(Collectors.toMap(SysMenu::getId, m -> m));

        // 保存新的角色菜单关联
        for (int i = 0; i < menuIds.size(); i++) {
            Long menuId = menuIds.get(i);
            List<String> permissions = (permissionsList != null && i < permissionsList.size())
                    ? permissionsList.get(i)
                    : null;

            SysRoleMenu roleMenu = new SysRoleMenu();
            roleMenu.setRoleId(roleId);
            roleMenu.setMenuId(menuId);

            // 统一存储「资源:操作」权限码，避免历史遗留的 view/edit 通用动作
            roleMenu.setPermissions(serializePermissions(
                    resolvePermissionCodes(menuMap.get(menuId), permissions)));
            sysRoleMenuRepository.save(roleMenu);
        }
    }

    /**
     * 简化的保存角色菜单权限（每个菜单使用相同的权限列表）
     */
    @Transactional
    public void saveRoleMenusSimple(Long roleId, List<Long> menuIds, List<String> permissions) {
        if (roleId == null) {
            throw new IllegalArgumentException("角色ID不能为空");
        }
        if (menuIds == null || menuIds.isEmpty()) {
            throw new IllegalArgumentException("菜单ID列表不能为空");
        }

        // 删除原有的角色菜单关联
        sysRoleMenuRepository.deleteByRoleId(roleId);

        // 批量查询菜单以获取权限信息
        Map<Long, SysMenu> menuMap = sysMenuRepository.findAllById(menuIds).stream()
                .collect(Collectors.toMap(SysMenu::getId, m -> m));

        // 保存新的角色菜单关联
        for (Long menuId : menuIds) {
            SysRoleMenu roleMenu = new SysRoleMenu();
            roleMenu.setRoleId(roleId);
            roleMenu.setMenuId(menuId);

            // 统一存储「资源:操作」权限码，避免历史遗留的 view/edit 通用动作
            roleMenu.setPermissions(serializePermissions(
                    resolvePermissionCodes(menuMap.get(menuId), permissions)));
            sysRoleMenuRepository.save(roleMenu);
        }
    }

    /**
     * 计算单个菜单要存储的权限码：
     * 1) 菜单自身声明了 permission（如 system:role:create）时以其为准；
     * 2) 否则仅保留传入列表中符合「资源:操作」格式的权限码；
     * 3) 过滤掉 view/edit/add 等历史通用动作。
     */
    private List<String> resolvePermissionCodes(SysMenu menu, List<String> providedPermissions) {
        if (menu != null && menu.getPermission() != null && !menu.getPermission().isBlank()) {
            return Collections.singletonList(menu.getPermission().trim());
        }
        if (providedPermissions == null) {
            return Collections.emptyList();
        }
        return providedPermissions.stream()
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(code -> !code.isEmpty() && (code.contains(":") || "*".equals(code)))
                .distinct()
                .collect(Collectors.toList());
    }

    /**
     * 获取角色菜单权限
     * @param roleId 角色ID
     * @return 角色菜单权限列表
     */
    public List<Map<String, Object>> getRoleMenus(Long roleId) {
        List<SysRoleMenu> roleMenus = sysRoleMenuRepository.findByRoleId(roleId);
        List<Map<String, Object>> result = new ArrayList<>();

        for (SysRoleMenu roleMenu : roleMenus) {
            Map<String, Object> item = new HashMap<>();
            item.put("menuId", roleMenu.getMenuId());
            item.put("permissions", parsePermissions(roleMenu.getPermissions()));
            result.add(item);
        }

        return result;
    }

    /**
     * 获取角色菜单关联实体列表
     */
    public List<SysRoleMenu> getRoleMenuEntities(Long roleId) {
        return sysRoleMenuRepository.findByRoleId(roleId);
    }

    /**
     * 根据角色ID和菜单ID获取角色菜单关联
     */
    public Optional<SysRoleMenu> getRoleMenu(Long roleId, Long menuId) {
        return Optional.ofNullable(sysRoleMenuRepository.findByRoleIdAndMenuId(roleId, menuId));
    }

    /**
     * 删除角色所有菜单关联
     */
    @Transactional
    public void deleteByRoleId(Long roleId) {
        sysRoleMenuRepository.deleteByRoleId(roleId);
    }

    /**
     * 删除菜单的所有角色关联
     */
    @Transactional
    public void deleteByMenuId(Long menuId) {
        sysRoleMenuRepository.deleteByMenuId(menuId);
    }

    /**
     * 序列化权限为JSON
     */
    private String serializePermissions(List<String> permissions) {
        if (permissions == null || permissions.isEmpty()) {
            return "[]";
        }
        try {
            return objectMapper.writeValueAsString(permissions);
        } catch (JsonProcessingException e) {
            return "[]";
        }
    }

    /**
     * 解析JSON为权限列表（历史遗留的 view/edit 等通用动作不再作为默认值返回）
     */
    private List<String> parsePermissions(String permissionsJson) {
        if (permissionsJson == null || permissionsJson.trim().isEmpty()) {
            return Collections.emptyList();
        }
        try {
            List<String> permissions = objectMapper.readValue(permissionsJson, new TypeReference<List<String>>() {});
            return permissions != null ? permissions : Collections.emptyList();
        } catch (JsonProcessingException e) {
            return Collections.emptyList();
        }
    }

    /**
     * 获取角色按钮权限
     * @param roleId 角色ID
     * @return 按钮权限列表
     */
    public List<String> getButtonPermissionsByRole(Long roleId) {
        List<SysRoleMenu> roleMenus = sysRoleMenuRepository.findByRoleId(roleId);
        List<String> allPermissions = new ArrayList<>();
        for (SysRoleMenu rm : roleMenus) {
            if (rm.getButtonPermissions() != null && !rm.getButtonPermissions().isEmpty()) {
                try {
                    JSONArray arr = JSON.parseArray(rm.getButtonPermissions());
                    for (int i = 0; i < arr.size(); i++) {
                        allPermissions.add(arr.getString(i));
                    }
                } catch (Exception e) {
                    // Ignore parse errors
                }
            }
        }
        return allPermissions;
    }

    /**
     * 保存角色按钮权限
     * @param roleId 角色ID
     * @param permissions 按钮权限列表
     */
    @Transactional
    public void saveRoleButtonPermissions(Long roleId, List<String> permissions) {
        List<SysRoleMenu> roleMenus = sysRoleMenuRepository.findByRoleId(roleId);

        for (SysRoleMenu rm : roleMenus) {
            // 通用规则：只接受「资源:操作」格式的权限码，底座不绑定任何业务前缀
            List<String> menuPerms = permissions.stream()
                .filter(p -> p != null && p.contains(":"))
                .collect(Collectors.toList());

            if (!menuPerms.isEmpty()) {
                rm.setButtonPermissions(JSON.toJSONString(menuPerms));
            }
        }
        sysRoleMenuRepository.saveAll(roleMenus);
    }
}
