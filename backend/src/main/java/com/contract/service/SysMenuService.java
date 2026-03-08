package com.contract.service;

import com.contract.entity.SysMenu;
import com.contract.entity.SysRoleMenu;
import com.contract.repository.SysMenuRepository;
import com.contract.repository.SysRoleMenuRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 系统菜单服务
 */
@Service
@RequiredArgsConstructor
public class SysMenuService {

    private final SysMenuRepository sysMenuRepository;
    private final SysRoleMenuRepository sysRoleMenuRepository;
    private final ObjectMapper objectMapper;

    /**
     * 获取所有菜单（树形结构）
     */
    public List<SysMenu> getAllMenus() {
        List<SysMenu> menus = sysMenuRepository.findAllByOrderBySortAsc();
        return buildMenuTree(menus);
    }

    /**
     * 获取菜单树
     */
    public List<SysMenu> getMenuTree() {
        return getAllMenus();
    }

    /**
     * 获取所有菜单（扁平列表）
     */
    public List<SysMenu> getAllMenusFlat() {
        return sysMenuRepository.findAllByOrderBySortAsc();
    }

    /**
     * 根据ID获取菜单
     */
    public Optional<SysMenu> getMenuById(Long id) {
        return sysMenuRepository.findById(id);
    }

    /**
     * 创建菜单
     */
    @Transactional
    public SysMenu createMenu(SysMenu menu) {
        // 校验名称不能为空
        if (menu.getName() == null || menu.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("菜单名称不能为空");
        }
        // 校验类型
        if (menu.getType() == null || menu.getType().trim().isEmpty()) {
            throw new IllegalArgumentException("菜单类型不能为空");
        }
        // 校验类型只能是 page 或 button
        if (!"page".equals(menu.getType()) && !"button".equals(menu.getType())) {
            throw new IllegalArgumentException("菜单类型只能是 page 或 button");
        }
        // 校验父菜单是否存在（如果指定了父菜单ID）
        if (menu.getParentId() != null && menu.getParentId() > 0) {
            if (!sysMenuRepository.existsById(menu.getParentId())) {
                throw new IllegalArgumentException("父菜单不存在");
            }
        }
        // 设置默认排序
        if (menu.getSort() == null) {
            menu.setSort(0);
        }
        return sysMenuRepository.save(menu);
    }

    /**
     * 更新菜单
     */
    @Transactional
    public SysMenu updateMenu(Long id, SysMenu menu) {
        SysMenu existing = sysMenuRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("菜单不存在"));

        // 校验名称
        if (menu.getName() != null) {
            if (menu.getName().trim().isEmpty()) {
                throw new IllegalArgumentException("菜单名称不能为空");
            }
            existing.setName(menu.getName());
        }

        // 校验类型
        if (menu.getType() != null) {
            if (menu.getType().trim().isEmpty()) {
                throw new IllegalArgumentException("菜单类型不能为空");
            }
            if (!"page".equals(menu.getType()) && !"button".equals(menu.getType())) {
                throw new IllegalArgumentException("菜单类型只能是 page 或 button");
            }
            existing.setType(menu.getType());
        }

        // 更新其他字段
        if (menu.getParentId() != null) {
            // 校验不能设置自己为父菜单
            if (menu.getParentId().equals(id)) {
                throw new IllegalArgumentException("不能设置自己为父菜单");
            }
            // 校验父菜单是否存在
            if (menu.getParentId() > 0 && !sysMenuRepository.existsById(menu.getParentId())) {
                throw new IllegalArgumentException("父菜单不存在");
            }
            existing.setParentId(menu.getParentId());
        }

        if (menu.getPath() != null) {
            existing.setPath(menu.getPath());
        }

        if (menu.getIcon() != null) {
            existing.setIcon(menu.getIcon());
        }

        if (menu.getSort() != null) {
            existing.setSort(menu.getSort());
        }

        if (menu.getPermission() != null) {
            existing.setPermission(menu.getPermission());
        }

        return sysMenuRepository.save(existing);
    }

    /**
     * 删除菜单
     */
    @Transactional
    public void deleteMenu(Long id) {
        if (!sysMenuRepository.existsById(id)) {
            throw new RuntimeException("菜单不存在");
        }
        // 检查是否有子菜单
        List<SysMenu> children = sysMenuRepository.findByParentIdOrderBySortAsc(id);
        if (!children.isEmpty()) {
            throw new RuntimeException("请先删除子菜单");
        }
        // 删除角色菜单关联
        sysRoleMenuRepository.deleteByMenuId(id);
        sysMenuRepository.deleteById(id);
    }

    /**
     * 获取角色关联的菜单
     */
    public List<SysMenu> getMenusByRole(Long roleId) {
        List<SysMenu> menus = sysMenuRepository.findMenusByRoleId(roleId);
        return buildMenuTree(menus);
    }

    /**
     * 构建菜单树
     */
    private List<SysMenu> buildMenuTree(List<SysMenu> menus) {
        Map<Long, List<SysMenu>> menuMap = menus.stream()
                .filter(m -> m.getParentId() != null && m.getParentId() > 0)
                .collect(Collectors.groupingBy(SysMenu::getParentId));

        List<SysMenu> rootMenus = menus.stream()
                .filter(m -> m.getParentId() == null || m.getParentId() == 0)
                .collect(Collectors.toList());

        // 按sort排序
        rootMenus.sort(Comparator.comparingInt(m -> m.getSort() != null ? m.getSort() : 0));

        // 递归设置子菜单
        for (SysMenu menu : rootMenus) {
            List<SysMenu> children = menuMap.get(menu.getId());
            if (children != null && !children.isEmpty()) {
                children.sort(Comparator.comparingInt(m -> m.getSort() != null ? m.getSort() : 0));
                menu.setChildren(children);
                // 递归设置子菜单的children
                buildMenuChildren(menu, menuMap);
            }
        }

        return rootMenus;
    }

    /**
     * 递归构建子菜单树
     */
    private void buildMenuChildren(SysMenu parent, Map<Long, List<SysMenu>> menuMap) {
        List<SysMenu> children = menuMap.get(parent.getId());
        if (children != null && !children.isEmpty()) {
            for (SysMenu child : children) {
                List<SysMenu> grandChildren = menuMap.get(child.getId());
                if (grandChildren != null && !grandChildren.isEmpty()) {
                    grandChildren.sort(Comparator.comparingInt(m -> m.getSort() != null ? m.getSort() : 0));
                    child.setChildren(grandChildren);
                    buildMenuChildren(child, menuMap);
                }
            }
        }
    }

    /**
     * 获取扁平化的角色菜单列表（带权限信息）
     */
    public List<Map<String, Object>> getRoleMenusWithPermissions(Long roleId) {
        List<SysRoleMenu> roleMenus = sysRoleMenuRepository.findByRoleId(roleId);
        List<Map<String, Object>> result = new ArrayList<>();

        for (SysRoleMenu roleMenu : roleMenus) {
            Optional<SysMenu> menuOpt = sysMenuRepository.findById(roleMenu.getMenuId());
            if (menuOpt.isPresent()) {
                Map<String, Object> item = new HashMap<>();
                item.put("menu", menuOpt.get());
                item.put("permissions", parsePermissions(roleMenu.getPermissions()));
                result.add(item);
            }
        }

        return result;
    }

    /**
     * 解析权限JSON
     */
    private List<String> parsePermissions(String permissionsJson) {
        if (permissionsJson == null || permissionsJson.trim().isEmpty()) {
            return Collections.emptyList();
        }
        try {
            return objectMapper.readValue(permissionsJson, new TypeReference<List<String>>() {});
        } catch (JsonProcessingException e) {
            return Collections.emptyList();
        }
    }
}
