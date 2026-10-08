package com.platform.system.controller;

import com.platform.common.annotation.RequiresPermissions;
import com.platform.system.entity.SysMenu;
import com.platform.system.service.SysMenuService;
import com.platform.system.service.SysRoleMenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * 系统菜单控制器
 * 菜单类型：0-目录 1-菜单 2-按钮
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class SysMenuController {

    private final SysMenuService sysMenuService;
    private final SysRoleMenuService sysRoleMenuService;

    /**
     * 获取菜单列表（树形）
     */
    @GetMapping("/menus")
    public ResponseEntity<Map<String, Object>> getAllMenus(
            @RequestParam(required = false, defaultValue = "false") Boolean flat) {
        try {
            List<SysMenu> menus;
            if (flat) {
                menus = sysMenuService.getAllMenusFlat();
            } else {
                menus = sysMenuService.getAllMenus();
            }
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", menus
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取菜单列表失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取菜单树
     */
    @GetMapping("/menus/tree")
    public ResponseEntity<Map<String, Object>> getMenuTree() {
        try {
            List<SysMenu> menus = sysMenuService.getMenuTree();
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", menus
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取菜单树失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 根据ID获取菜单
     */
    @GetMapping("/menus/{id}")
    public ResponseEntity<Map<String, Object>> getMenuById(@PathVariable Long id) {
        try {
            return sysMenuService.getMenuById(id)
                    .map(menu -> ResponseEntity.ok(Map.of(
                            "success", true,
                            "data", menu
                    )))
                    .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                            "success", false,
                            "message", "菜单不存在"
                    )));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取菜单失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 创建菜单
     */
    @PostMapping("/menus")
    @RequiresPermissions("system:menu:create")
    public ResponseEntity<Map<String, Object>> createMenu(@RequestBody SysMenu menu) {
        try {
            SysMenu created = sysMenuService.createMenu(menu);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "success", true,
                    "message", "菜单创建成功",
                    "data", created
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "创建菜单失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 更新菜单
     */
    @PutMapping("/menus/{id}")
    @RequiresPermissions("system:menu:update")
    public ResponseEntity<Map<String, Object>> updateMenu(@PathVariable Long id, @RequestBody SysMenu menu) {
        try {
            SysMenu updated = sysMenuService.updateMenu(id, menu);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "菜单更新成功",
                    "data", updated
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("菜单不存在")) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
                        "success", false,
                        "message", e.getMessage()
                ));
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新菜单失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 删除菜单
     */
    @DeleteMapping("/menus/{id}")
    @RequiresPermissions("system:menu:delete")
    public ResponseEntity<Map<String, Object>> deleteMenu(@PathVariable Long id) {
        try {
            sysMenuService.deleteMenu(id);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "菜单删除成功"
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("菜单不存在") || e.getMessage().contains("请先删除子菜单")) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                        "success", false,
                        "message", e.getMessage()
                ));
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "删除菜单失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 启用/禁用菜单
     */
    @PutMapping("/menus/{id}/status")
    @RequiresPermissions("system:menu:update")
    public ResponseEntity<Map<String, Object>> updateMenuStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> request) {
        try {
            Integer status = request.get("status");
            if (status == null || (status != 0 && status != 1)) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "状态值必须是0(禁用)或1(启用)"
                ));
            }
            SysMenu updated = sysMenuService.updateMenuStatus(id, status);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", status == 1 ? "菜单已启用" : "菜单已禁用",
                    "data", updated
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().equals("菜单不存在")) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新菜单状态失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取角色菜单权限
     */
    @GetMapping("/roles/{roleId}/menus")
    public ResponseEntity<Map<String, Object>> getRoleMenus(@PathVariable Long roleId) {
        try {
            List<Map<String, Object>> roleMenus = sysRoleMenuService.getRoleMenus(roleId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", roleMenus
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取角色菜单权限失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取角色菜单（树形结构）
     */
    @GetMapping("/roles/{roleId}/menus/tree")
    public ResponseEntity<Map<String, Object>> getRoleMenusTree(@PathVariable Long roleId) {
        try {
            List<SysMenu> menus = sysMenuService.getMenusByRole(roleId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", menus
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取角色菜单失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 获取角色按钮权限
     */
    @GetMapping("/roles/{roleId}/permissions")
    public ResponseEntity<Map<String, Object>> getRolePermissions(@PathVariable Long roleId) {
        try {
            List<String> permissions = sysMenuService.getPermissionsByRole(roleId);
            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "data", permissions
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "获取角色权限失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 分配角色菜单权限
     */
    @PostMapping("/roles/{roleId}/menus")
    @RequiresPermissions("system:role:update")
    public ResponseEntity<Map<String, Object>> assignRoleMenus(
            @PathVariable Long roleId,
            @RequestBody Map<String, Object> request) {
        try {
            RoleMenuPayload payload = parseRoleMenuPayload(request);
            sysRoleMenuService.saveRoleMenusSimple(roleId, payload.menuIds(), payload.permissions());

            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "角色菜单权限分配成功"
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "分配角色菜单权限失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 批量分配角色菜单权限（每个菜单不同权限）
     */
    @PutMapping("/roles/{roleId}/menus")
    @RequiresPermissions("system:role:update")
    public ResponseEntity<Map<String, Object>> updateRoleMenus(
            @PathVariable Long roleId,
            @RequestBody Map<String, Object> request) {
        try {
            RoleMenuPayload payload = parseRoleMenuPayload(request);
            sysRoleMenuService.saveRoleMenus(roleId, payload.menuIds(),
                    payload.permissionsList().isEmpty() ? null : payload.permissionsList());

            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "角色菜单权限更新成功"
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                    "success", false,
                    "message", "更新角色菜单权限失败: " + e.getMessage()
            ));
        }
    }

    /**
     * 解析角色菜单请求，兼容两种前端格式：
     * 1) { menus: [{ menuId, permissions: [...] }] }
     * 2) { menuIds: [...], permissions: [...], permissionsList: [[...]] }
     */
    private RoleMenuPayload parseRoleMenuPayload(Map<String, Object> request) {
        List<Long> menuIds = new ArrayList<>();
        List<String> permissions = new ArrayList<>();
        List<List<String>> permissionsList = new ArrayList<>();

        Object menusObj = request.get("menus");
        if (menusObj instanceof List<?> menus && !menus.isEmpty()) {
            for (Object item : menus) {
                if (!(item instanceof Map<?, ?> entry)) {
                    continue;
                }
                Long menuId = toLong(entry.get("menuId"));
                if (menuId == null) {
                    continue;
                }
                menuIds.add(menuId);
                List<String> menuPermissions = toStringList(entry.get("permissions"));
                permissions.addAll(menuPermissions);
                permissionsList.add(menuPermissions);
            }
            return new RoleMenuPayload(menuIds, permissions, permissionsList);
        }

        if (request.get("menuIds") instanceof List<?> ids) {
            for (Object id : ids) {
                Long menuId = toLong(id);
                if (menuId != null) {
                    menuIds.add(menuId);
                }
            }
        }

        Object permissionsObj = request.get("permissions");
        if (permissionsObj instanceof List<?> perms) {
            permissions.addAll(toStringList(perms));
        }

        Object permissionsListObj = request.get("permissionsList");
        if (permissionsListObj instanceof List<?> list) {
            for (Object item : list) {
                permissionsList.add(toStringList(item));
            }
        }

        return new RoleMenuPayload(menuIds, permissions, permissionsList);
    }

    private Long toLong(Object value) {
        if (value instanceof Number number) {
            return number.longValue();
        }
        if (value instanceof String str && !str.isBlank()) {
            try {
                return Long.parseLong(str.trim());
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }

    private List<String> toStringList(Object value) {
        List<String> result = new ArrayList<>();
        if (value instanceof List<?> list) {
            for (Object item : list) {
                if (item != null) {
                    result.add(item.toString());
                }
            }
        }
        return result;
    }

    private record RoleMenuPayload(List<Long> menuIds, List<String> permissions,
                                   List<List<String>> permissionsList) {
    }

    /**
     * 获取菜单类型选项
     */
    @GetMapping("/menus/type/options")
    public ResponseEntity<Map<String, Object>> getMenuTypeOptions() {
        List<Map<String, Object>> options = List.of(
                Map.of("value", 0, "label", "目录"),
                Map.of("value", 1, "label", "菜单"),
                Map.of("value", 2, "label", "按钮")
        );
        return ResponseEntity.ok(Map.of(
                "success", true,
                "data", options
        ));
    }
}
