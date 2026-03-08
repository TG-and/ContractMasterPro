package com.contract.controller;

import com.contract.entity.SysMenu;
import com.contract.service.SysMenuService;
import com.contract.service.SysRoleMenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * 系统菜单控制器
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
     * 分配角色菜单权限
     */
    @PostMapping("/roles/{roleId}/menus")
    public ResponseEntity<Map<String, Object>> assignRoleMenus(
            @PathVariable Long roleId,
            @RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Long> menuIds = request.get("menuIds") != null
                    ? (List<Long>) request.get("menuIds")
                    : Collections.emptyList();

            @SuppressWarnings("unchecked")
            List<String> permissions = request.get("permissions") != null
                    ? (List<String>) request.get("permissions")
                    : Collections.singletonList("view");

            sysRoleMenuService.saveRoleMenusSimple(roleId, menuIds, permissions);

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
    public ResponseEntity<Map<String, Object>> updateRoleMenus(
            @PathVariable Long roleId,
            @RequestBody Map<String, Object> request) {
        try {
            @SuppressWarnings("unchecked")
            List<Long> menuIds = request.get("menuIds") != null
                    ? (List<Long>) request.get("menuIds")
                    : Collections.emptyList();

            @SuppressWarnings("unchecked")
            List<List<String>> permissionsList = request.get("permissionsList") != null
                    ? (List<List<String>>) request.get("permissionsList")
                    : null;

            sysRoleMenuService.saveRoleMenus(roleId, menuIds, permissionsList);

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
}
