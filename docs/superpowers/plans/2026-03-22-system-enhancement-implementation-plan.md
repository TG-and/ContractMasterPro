# 系统增强实施计划 - Phase 1

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan.

**Goal:** 完成系统设置菜单重构 + 完整RBAC权限体系（菜单+按钮+数据权限）

**Architecture:**
- 前端: Vue 3 + Element Plus + Pinia，实现菜单动态路由和按钮级权限控制
- 后端: Spring Boot + JPA，扩展SysConfig/SysPermission实体，实现数据权限拦截器
- 权限模型: 用户→角色→菜单权限+按钮权限+数据范围

**Tech Stack:** Vue 3, Element Plus, Pinia, Spring Boot 3.2, JPA, Flowable

---

## Chunk 1: 后端 - SysConfig 系统配置实体与Repository

**Files:**
- Create: `backend/src/main/java/com/contract/entity/SysConfig.java`
- Create: `backend/src/main/java/com/contract/repository/SysConfigRepository.java`
- Create: `backend/src/main/java/com/contract/service/SysConfigService.java`
- Create: `backend/src/main/java/com/contract/service/impl/SysConfigServiceImpl.java`
- Create: `backend/src/main/java/com/contract/controller/SysConfigController.java`

### 1.1 创建 SysConfig 实体

```java
// backend/src/main/java/com/contract/entity/SysConfig.java
package com.contract.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "sys_config")
public class SysConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "config_key", nullable = false, unique = true, length = 100)
    private String configKey;

    @Column(name = "config_name", nullable = false, length = 200)
    private String configName;

    @Column(name = "config_type", length = 50)
    private String configType; // text, number, boolean, json

    @Column(name = "config_value", columnDefinition = "TEXT")
    private String configValue;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private Integer status = 1; // 0禁用 1启用

    @Column(name = "sort")
    private Integer sort;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
```

### 1.2 创建 SysConfigRepository

```java
// backend/src/main/java/com/contract/repository/SysConfigRepository.java
package com.contract.repository;

import com.contract.entity.SysConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SysConfigRepository extends JpaRepository<SysConfig, Long> {
    Optional<SysConfig> findByConfigKey(String configKey);
    List<SysConfig> findByConfigType(String configType);
    List<SysConfig> findByStatus(Integer status);
    boolean existsByConfigKey(String configKey);
}
```

### 1.3 创建 SysConfigService 接口

```java
// backend/src/main/java/com/contract/service/SysConfigService.java
package com.contract.service;

import com.contract.entity.SysConfig;
import java.util.List;
import java.util.Map;

public interface SysConfigService {
    List<SysConfig> getAllConfigs();
    List<SysConfig> getConfigsByType(String type);
    SysConfig getConfigByKey(String key);
    String getValue(String key);
    String getValue(String key, String defaultValue);
    Integer getIntValue(String key, Integer defaultValue);
    Boolean getBooleanValue(String key, Boolean defaultValue);
    SysConfig createConfig(SysConfig config);
    SysConfig updateConfig(Long id, SysConfig config);
    void deleteConfig(Long id);
    void initDefaultConfigs();
}
```

### 1.4 创建 SysConfigServiceImpl

```java
// backend/src/main/java/com/contract/service/impl/SysConfigServiceImpl.java
package com.contract.service.impl;

import com.contract.entity.SysConfig;
import com.contract.repository.SysConfigRepository;
import com.contract.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SysConfigServiceImpl implements SysConfigService {

    private final SysConfigRepository repository;

    private static final Map<String, String> DEFAULT_CONFIGS = Map.of(
        "ai.api_url", "http://localhost:11434/v1/chat/completions",
        "ai.api_key", "",
        "ai.default_model", "qwen2.5",
        "ai.timeout", "30",
        "approval.timeout_hours", "72",
        "approval.reminder_interval", "24",
        "file.max_size", "50",
        "file.allowed_types", "doc,docx,pdf"
    );

    @Override
    public List<SysConfig> getAllConfigs() {
        return repository.findAll();
    }

    @Override
    public List<SysConfig> getConfigsByType(String type) {
        return repository.findByConfigType(type);
    }

    @Override
    public SysConfig getConfigByKey(String key) {
        return repository.findByConfigKey(key).orElse(null);
    }

    @Override
    public String getValue(String key) {
        return getValue(key, "");
    }

    @Override
    public String getValue(String key, String defaultValue) {
        return repository.findByConfigKey(key)
            .map(SysConfig::getConfigValue)
            .orElse(defaultValue);
    }

    @Override
    public Integer getIntValue(String key, Integer defaultValue) {
        return repository.findByConfigKey(key)
            .map(c -> {
                try { return Integer.parseInt(c.getConfigValue()); }
                catch (NumberFormatException e) { return defaultValue; }
            })
            .orElse(defaultValue);
    }

    @Override
    public Boolean getBooleanValue(String key, Boolean defaultValue) {
        return repository.findByConfigKey(key)
            .map(c -> "true".equalsIgnoreCase(c.getConfigValue()) || "1".equals(c.getConfigValue()))
            .orElse(defaultValue);
    }

    @Override
    @Transactional
    public SysConfig createConfig(SysConfig config) {
        if (repository.existsByConfigKey(config.getConfigKey())) {
            throw new IllegalArgumentException("配置项已存在: " + config.getConfigKey());
        }
        return repository.save(config);
    }

    @Override
    @Transactional
    public SysConfig updateConfig(Long id, SysConfig config) {
        SysConfig existing = repository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("配置项不存在"));
        existing.setConfigName(config.getConfigName());
        existing.setConfigType(config.getConfigType());
        existing.setConfigValue(config.getConfigValue());
        existing.setDescription(config.getDescription());
        existing.setStatus(config.getStatus());
        existing.setSort(config.getSort());
        return repository.save(existing);
    }

    @Override
    @Transactional
    public void deleteConfig(Long id) {
        repository.deleteById(id);
    }

    @Override
    @Transactional
    public void initDefaultConfigs() {
        DEFAULT_CONFIGS.forEach((key, value) -> {
            if (!repository.existsByConfigKey(key)) {
                SysConfig config = new SysConfig();
                config.setConfigKey(key);
                config.setConfigName(key);
                config.setConfigValue(value);
                config.setStatus(1);
                if (key.startsWith("ai.")) {
                    config.setConfigType("text");
                } else if (key.startsWith("approval.")) {
                    config.setConfigType("number");
                } else if (key.startsWith("file.")) {
                    config.setConfigType(key.contains("types") ? "text" : "number");
                }
                repository.save(config);
            }
        });
    }
}
```

### 1.5 创建 SysConfigController

```java
// backend/src/main/java/com/contract/controller/SysConfigController.java
package com.contract.controller;

import com.contract.annotation.RequiresPermissions;
import com.contract.entity.SysConfig;
import com.contract.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/system/config")
@RequiredArgsConstructor
public class SysConfigController {

    private final SysConfigService configService;

    @GetMapping
    public ResponseEntity<List<SysConfig>> getAllConfigs() {
        return ResponseEntity.ok(configService.getAllConfigs());
    }

    @GetMapping("/{key}")
    public ResponseEntity<SysConfig> getConfigByKey(@PathVariable String key) {
        SysConfig config = configService.getConfigByKey(key);
        if (config == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(config);
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<SysConfig>> getConfigsByType(@PathVariable String type) {
        return ResponseEntity.ok(configService.getConfigsByType(type));
    }

    @PostMapping
    @RequiresPermissions("system:config:create")
    public ResponseEntity<SysConfig> createConfig(@RequestBody SysConfig config) {
        return ResponseEntity.ok(configService.createConfig(config));
    }

    @PutMapping("/{id}")
    @RequiresPermissions("system:config:update")
    public ResponseEntity<SysConfig> updateConfig(@PathVariable Long id, @RequestBody SysConfig config) {
        return ResponseEntity.ok(configService.updateConfig(id, config));
    }

    @DeleteMapping("/{id}")
    @RequiresPermissions("system:config:delete")
    public ResponseEntity<Void> deleteConfig(@PathVariable Long id) {
        configService.deleteConfig(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/init")
    public ResponseEntity<Map<String, Object>> initDefaultConfigs() {
        configService.initDefaultConfigs();
        return ResponseEntity.ok(Map.of("success", true, "message", "默认配置初始化完成"));
    }
}
```

---

## Chunk 2: 后端 - 数据权限拦截器实现

**Files:**
- Create: `backend/src/main/java/com/contract/interceptor/DataScopeInterceptor.java`
- Create: `backend/src/main/java/com/contract/aspect/DataScopeAspect.java`
- Create: `backend/src/main/java/com/contract/repository/SysUserRepository.java`
- Modify: `backend/src/main/java/com/contract/service/SysRoleService.java`
- Modify: `backend/src/main/java/com/contract/service/impl/SysRoleServiceImpl.java`

### 2.1 创建 DataScopeInterceptor

```java
// backend/src/main/java/com/contract/interceptor/DataScopeInterceptor.java
package com.contract.interceptor;

import com.contract.entity.SysRole;
import com.contract.entity.SysUser;
import com.contract.repository.SysUserRepository;
import com.contract.service.SysRoleService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
import java.util.*;

@Component
@RequiredArgsConstructor
public class DataScopeInterceptor implements HandlerInterceptor {

    private final SysRoleService roleService;
    private final SysUserRepository userRepository;

    public static final ThreadLocal<Map<String, Object>> DATA_SCOPE_HOLDER = new ThreadLocal<>();

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        // 从请求头获取当前用户ID (由JWT过滤器设置)
        String userId = request.getHeader("X-User-Id");
        if (userId != null) {
            Map<String, Object> dataScope = calculateDataScope(Long.parseLong(userId));
            DATA_SCOPE_HOLDER.set(dataScope);
        }
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        DATA_SCOPE_HOLDER.remove();
    }

    private Map<String, Object> calculateDataScope(Long userId) {
        Map<String, Object> scope = new HashMap<>();

        Optional<SysUser> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            scope.put("dataScope", 1); // 默认全部数据
            return scope;
        }

        SysUser user = userOpt.get();
        if (user.getRoleId() == null) {
            scope.put("dataScope", 1);
            return scope;
        }

        Optional<SysRole> roleOpt = roleService.getRoleById(user.getRoleId());
        if (roleOpt.isEmpty()) {
            scope.put("dataScope", 1);
            return scope;
        }

        SysRole role = roleOpt.get();
        scope.put("dataScope", role.getDataScope());
        scope.put("dataDeptIds", role.getDataDeptIds());
        scope.put("userId", userId);
        scope.put("deptId", user.getDeptId());

        return scope;
    }

    public static Map<String, Object> getCurrentDataScope() {
        return DATA_SCOPE_HOLDER.get();
    }
}
```

### 2.2 创建 DataScopeAspect

```java
// backend/src/main/java/com/contract/aspect/DataScopeAspect.java
package com.contract.aspect;

import com.contract.interceptor.DataScopeInterceptor;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import java.util.Map;

@Aspect
@Component
@RequiredArgsConstructor
public class DataScopeAspect {

    /**
     * 拦截所有带有@DataScope注解的方法，自动注入数据范围条件
     */
    @Around("@annotation(DataScope)")
    public Object around(ProceedingJoinPoint point) throws Throwable {
        Map<String, Object> scope = DataScopeInterceptor.getCurrentDataScope();
        if (scope == null) {
            scope = Map.of("dataScope", 1); // 默认全部
        }

        // 将数据范围作为参数传递给方法
        Object[] args = point.getArgs();
        Object[] newArgs = new Object[args.length + 1];
        System.arraycopy(args, 0, newArgs, 0, args.length);
        newArgs[args.length] = scope;

        return point.proceed(newArgs);
    }
}
```

### 2.3 创建 @DataScope 注解

```java
// backend/src/main/java/com/contract/annotation/DataScope.java
package com.contract.annotation;

import java.lang.annotation.*;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface DataScope {
}
```

### 2.4 修改 SysRoleService 添加数据范围管理

```java
// 在 SysRoleService 接口添加方法
SysRole updateDataScope(Long id, Integer dataScope, String dataDeptIds);
```

### 2.5 修改 SysRoleServiceImpl 实现

```java
// 在 SysRoleServiceImpl 添加实现
@Override
@Transactional
public SysRole updateDataScope(Long id, Integer dataScope, String dataDeptIds) {
    SysRole role = repository.findById(id)
        .orElseThrow(() -> new RuntimeException("角色不存在"));
    role.setDataScope(dataScope);
    role.setDataDeptIds(dataDeptIds);
    return repository.save(role);
}
```

### 2.6 添加 SysUserRepository 方法

```java
// 在 SysUserRepository 添加
Optional<SysUser> findById(Long id);
List<SysUser> findByDeptId(Long deptId);
List<SysUser> findByDeptIdIn(List<Long> deptIds);
```

---

## Chunk 3: 后端 - 按钮权限实体与Service完善

**Files:**
- Modify: `backend/src/main/java/com/contract/entity/SysRoleMenu.java` - 添加buttonPermissions字段
- Modify: `backend/src/main/java/com/contract/entity/SysPermission.java`
- Create: `backend/src/main/java/com/contract/repository/SysPermissionRepository.java`
- Create: `backend/src/main/java/com/contract/service/SysPermissionService.java`
- Create: `backend/src/main/java/com/contract/service/impl/SysPermissionServiceImpl.java`

### 3.1 修改 SysRoleMenu 实体

```java
// backend/src/main/java/com/contract/entity/SysRoleMenu.java
@Data
@Entity
@Table(name = "sys_role_menu")
public class SysRoleMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "role_id", nullable = false)
    private Long roleId;

    @Column(name = "menu_id", nullable = false)
    private Long menuId;

    // JSON数组格式: {"menuId": 1, "permissions": ["view", "add", "edit"]}
    @Column(name = "permissions", columnDefinition = "TEXT")
    private String permissions;

    // 新增：按钮权限JSON，格式: ["contract:add", "contract:edit", "contract:delete"]
    @Column(name = "button_permissions", columnDefinition = "TEXT")
    private String buttonPermissions;
}
```

### 3.2 创建按钮权限相关类

```java
// backend/src/main/java/com/contract/entity/SysPermission.java (修改)
@Data
@Entity
@Table(name = "sys_permission")
public class SysPermission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "menu_id")
    private Long menuId;

    @Column(nullable = false, length = 100)
    private String name;

    // 权限编码，如: contract:add, contract:edit
    @Column(nullable = false, unique = true, length = 50)
    private String code;

    @Column(length = 20)
    private String type; // menu, button

    @Column(name = "sort")
    private Integer sort;
}
```

### 3.3 创建 SysPermissionRepository

```java
// backend/src/main/java/com/contract/repository/SysPermissionRepository.java
package com.contract.repository;

import com.contract.entity.SysPermission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SysPermissionRepository extends JpaRepository<SysPermission, Long> {
    List<SysPermission> findByMenuId(Long menuId);
    Optional<SysPermission> findByCode(String code);
    List<SysPermission> findByType(String type);
    List<SysPermission> findByMenuIdIn(List<Long> menuIds);
}
```

### 3.4 创建 SysPermissionService

```java
// backend/src/main/java/com/contract/service/SysPermissionService.java
package com.contract.service;

import com.contract.entity.SysPermission;
import java.util.List;

public interface SysPermissionService {
    List<SysPermission> getAllPermissions();
    List<SysPermission> getPermissionsByMenu(Long menuId);
    List<SysPermission> getButtonPermissions();
    List<String> getPermissionCodesByRole(Long roleId);
    SysPermission createPermission(SysPermission permission);
    void deletePermission(Long id);
    void initDefaultPermissions();
}
```

### 3.5 创建 SysPermissionServiceImpl

```java
// backend/src/main/java/com/contract/service/impl/SysPermissionServiceImpl.java
package com.contract.service.impl;

import com.contract.entity.SysPermission;
import com.contract.repository.SysPermissionRepository;
import com.contract.service.SysPermissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SysPermissionServiceImpl implements SysPermissionService {

    private final SysPermissionRepository repository;

    private static final List<SysPermission> DEFAULT_PERMISSIONS = List.of(
        // 合同模块按钮权限
        createIfNotExists("contract:view", "查看合同", "button", 1),
        createIfNotExists("contract:add", "新增合同", "button", 2),
        createIfNotExists("contract:edit", "编辑合同", "button", 3),
        createIfNotExists("contract:delete", "删除合同", "button", 4),
        createIfNotExists("contract:export", "导出合同", "button", 5),
        createIfNotExists("contract:submit", "提交审批", "button", 6),
        createIfNotExists("contract:approve", "审批合同", "button", 7),
        createIfNotExists("contract:reject", "驳回合同", "button", 8),
        // 系统模块按钮权限
        createIfNotExists("system:user:create", "新增用户", "button", 10),
        createIfNotExists("system:user:edit", "编辑用户", "button", 11),
        createIfNotExists("system:user:delete", "删除用户", "button", 12),
        createIfNotExists("system:role:create", "新增角色", "button", 20),
        createIfNotExists("system:role:update", "更新角色", "button", 21),
        createIfNotExists("system:role:delete", "删除角色", "button", 22),
        createIfNotExists("system:menu:create", "新增菜单", "button", 30),
        createIfNotExists("system:menu:update", "更新菜单", "button", 31),
        createIfNotExists("system:menu:delete", "删除菜单", "button", 32),
        createIfNotExists("system:config:create", "新增配置", "button", 40),
        createIfNotExists("system:config:update", "更新配置", "button", 41),
        createIfNotExists("system:config:delete", "删除配置", "button", 42)
    );

    private static SysPermission createIfNotExists(String code, String name, String type, Integer sort) {
        SysPermission p = new SysPermission();
        p.setCode(code);
        p.setName(name);
        p.setType(type);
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
        // 从SysRoleMenu中获取该角色的所有按钮权限
        // 这里需要调用 SysRoleMenuService
        return Collections.emptyList();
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
```

---

## Chunk 4: 后端 - 修改 SysRoleMenuService 支持按钮权限

**Files:**
- Modify: `backend/src/main/java/com/contract/service/SysRoleMenuService.java`
- Modify: `backend/src/main/java/com/contract/service/impl/SysRoleMenuServiceImpl.java`

### 4.1 修改 SysRoleMenuService 添加方法

```java
// 添加方法声明
List<String> getButtonPermissionsByRole(Long roleId);
void saveRoleButtonPermissions(Long roleId, List<String> permissions);
```

### 4.2 修改 SysRoleMenuServiceImpl

```java
// 添加实现
@Override
public List<String> getButtonPermissionsByRole(Long roleId) {
    List<SysRoleMenu> roleMenus = repository.findByRoleId(roleId);
    List<String> allPermissions = new ArrayList<>();
    for (SysRoleMenu rm : roleMenus) {
        if (rm.getButtonPermissions() != null && !rm.getButtonPermissions().isEmpty()) {
            // JSON解析按钮权限
            JSONArray arr = JSON.parseArray(rm.getButtonPermissions());
            for (int i = 0; i < arr.size(); i++) {
                allPermissions.add(arr.getString(i));
            }
        }
    }
    return allPermissions;
}

@Override
@Transactional
public void saveRoleButtonPermissions(Long roleId, List<String> permissions) {
    // 获取该角色分配的所有菜单
    List<SysRoleMenu> roleMenus = repository.findByRoleId(roleId);

    // 更新每个菜单关联的按钮权限
    for (SysRoleMenu rm : roleMenus) {
        // 找出该菜单下所有按钮权限
        List<String> menuPerms = permissions.stream()
            .filter(p -> p.startsWith(getMenuPrefix(rm.getMenuId())))
            .collect(Collectors.toList());

        if (!menuPerms.isEmpty()) {
            rm.setButtonPermissions(JSON.toJSONString(menuPerms));
        }
    }
    repository.saveAll(roleMenus);
}
```

---

## Chunk 5: 前端 - 侧边栏菜单重构

**Files:**
- Modify: `frontend/src/views/layout/components/Sidebar.vue`

### 5.1 重构侧边栏菜单结构

```vue
<!-- 在 el-menu 中替换系统管理部分 -->
<el-sub-menu index="system">
  <template #title>
    <el-icon><Setting /></el-icon>
    <span>{{ $t('menu.system') }}</span>
  </template>

  <!-- 用户管理 -->
  <el-menu-item index="/system/users">
    <el-icon><User /></el-icon>
    <span>用户管理</span>
  </el-menu-item>

  <!-- 角色权限 (带子菜单浮层) -->
  <el-sub-menu index="system-roles">
    <template #title>
      <el-icon><Key /></el-icon>
      <span>角色权限</span>
    </template>
    <el-menu-item index="/system/roles">角色管理</el-menu-item>
    <el-menu-item index="/system/roles/permissions">权限分配</el-menu-item>
  </el-sub-menu>

  <!-- 组织架构 -->
  <el-sub-menu index="system-org">
    <template #title>
      <el-icon><Office /></el-icon>
      <span>组织架构</span>
    </template>
    <el-menu-item index="/system/departments">部门管理</el-menu-item>
    <el-menu-item index="/system/posts">岗位管理</el-menu-item>
  </el-sub-menu>

  <!-- 菜单管理 -->
  <el-menu-item index="/system/menus">
    <el-icon><Menu /></el-icon>
    <span>菜单管理</span>
  </el-menu-item>

  <el-divider />

  <!-- 系统配置 (带子菜单浮层) -->
  <el-sub-menu index="system-config">
    <template #title>
      <el-icon><Setting /></el-icon>
      <span>系统配置</span>
    </template>
    <el-menu-item index="/system/config/ai">AI服务配置</el-menu-item>
    <el-menu-item index="/system/config/approval">审批规则配置</el-menu-item>
    <el-menu-item index="/system/config/file">文件存储配置</el-menu-item>
    <el-menu-item index="/system/config/notification">通知配置</el-menu-item>
    <el-menu-item index="/system/config">基础配置</el-menu-item>
  </el-sub-menu>

  <!-- 操作日志 -->
  <el-menu-item index="/system/logs">
    <el-icon><Document /></el-icon>
    <span>操作日志</span>
  </el-menu-item>
</el-sub-menu>
```

### 5.2 添加新的图标引入

```javascript
import {
  Odometer,
  Document,
  DocumentCopy,
  Check,
  MagicStick,
  Setting,
  DArrowLeft,
  DArrowRight,
  DataAnalysis,
  Operation,
  User,    // 新增
  Key,     // 新增
  Office,  // 新增
  Menu     // 新增
} from '@element-plus/icons-vue'
```

---

## Chunk 6: 前端 - 权限指令与工具函数

**Files:**
- Create: `frontend/src/directives/permission.js`
- Create: `frontend/src/utils/permission.js`
- Modify: `frontend/src/stores/auth.js` - 添加按钮权限检查

### 6.1 创建权限指令

```javascript
// frontend/src/directives/permission.js
import { useAuthStore } from '@/stores/auth'

export const hasPermission = (el, binding) => {
  const authStore = useAuthStore()
  const { permissions } = authStore.userInfo || {}

  // 支持单个权限或权限数组
  const requiredPermissions = Array.isArray(binding.value)
    ? binding.value
    : [binding.value]

  const hasAny = requiredPermissions.some(perm =>
    permissions?.includes(perm) || permissions?.includes('*')
  )

  if (!hasAny && el.parentNode) {
    el.parentNode.removeChild(el)
  }
}

export const vPermission = {
  mounted(el, binding) {
    hasPermission(el, binding)
  },
  updated(el, binding) {
    hasPermission(el, binding)
  }
}
```

### 6.2 创建权限工具函数

```javascript
// frontend/src/utils/permission.js
import { useAuthStore } from '@/stores/auth'

/**
 * 检查用户是否有指定权限
 * @param {string|string[]} permission - 权限码或权限码数组
 * @returns {boolean}
 */
export function hasPermission(permission) {
  const authStore = useAuthStore()
  const { permissions } = authStore.userInfo || {}

  if (!permissions || permissions.length === 0) {
    return false
  }

  // 超级管理员权限
  if (permissions.includes('*')) {
    return true
  }

  const requiredPermissions = Array.isArray(permission)
    ? permission
    : [permission]

  return requiredPermissions.some(perm => permissions.includes(perm))
}

/**
 * 检查用户是否有指定角色
 * @param {string|string[]} role - 角色码或角色码数组
 * @returns {boolean}
 */
export function hasRole(role) {
  const authStore = useAuthStore()
  const { role: userRole, roleId } = authStore.userInfo || {}

  if (!userRole && !roleId) {
    return false
  }

  // admin角色拥有所有权限
  if (userRole === 'admin' || userRole === '管理员' || roleId === 1) {
    return true
  }

  const requiredRoles = Array.isArray(role) ? role : [role]
  return requiredRoles.some(r => r === userRole || r === roleId)
}

/**
 * 获取用户数据范围
 * @returns {object} { dataScope: number, deptIds: number[] }
 */
export function getDataScope() {
  const authStore = useAuthStore()
  const { dataScope, dataDeptIds, deptId } = authStore.userInfo || {}

  return {
    dataScope: dataScope || 1,
    deptIds: dataDeptIds ? JSON.parse(dataDeptIds) : [],
    deptId: deptId || null
  }
}
```

### 6.3 修改 auth store 添加按钮权限

```javascript
// 在 auth store 中添加
const userInfo = ref({
  // ... existing fields
  permissions: [], // 按钮权限数组
  dataScope: 1,     // 数据范围类型
  dataDeptIds: [],  // 指定部门ID列表
  deptId: null      // 用户部门ID
})

// 添加方法
function setPermissions(permissions) {
  userInfo.value.permissions = permissions
}
```

---

## Chunk 7: 前端 - 系统配置管理页面

**Files:**
- Create: `frontend/src/modules/system/views/config/index.vue` - 配置首页
- Create: `frontend/src/modules/system/views/config/ai.vue` - AI配置页
- Create: `frontend/src/modules/system/views/config/approval.vue` - 审批配置页
- Create: `frontend/src/modules/system/views/config/file.vue` - 文件配置页

### 7.1 配置首页

```vue
<!-- frontend/src/modules/system/views/config/index.vue -->
<template>
  <div class="config-page">
    <div class="page-header">
      <h1 class="page-title">系统配置</h1>
      <p class="page-desc">管理系统全局配置和参数设置</p>
    </div>

    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane label="基础配置" name="basic">
        <el-form :model="basicConfig" label-width="120px">
          <el-form-item label="公司名称">
            <el-input v-model="basicConfig.companyName" />
          </el-form-item>
          <el-form-item label="系统Logo">
            <el-input v-model="basicConfig.logo" />
          </el-form-item>
        </el-form>
      </el-tab-pane>

      <el-tab-pane label="AI服务" name="ai">
        <AIConfig />
      </el-tab-pane>

      <el-tab-pane label="审批规则" name="approval">
        <ApprovalConfig />
      </el-tab-pane>

      <el-tab-pane label="文件存储" name="file">
        <FileConfig />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import AIConfig from './ai.vue'
import ApprovalConfig from './approval.vue'
import FileConfig from './file.vue'
import { getConfig, updateConfig } from '@/api/system'

const activeTab = ref('basic')
const basicConfig = reactive({
  companyName: '',
  logo: ''
})

const loadConfig = async () => {
  const res = await getConfig()
  // 处理配置数据
}
</script>
```

### 7.2 AI配置页

```vue
<!-- frontend/src/modules/system/views/config/ai.vue -->
<template>
  <div class="ai-config">
    <el-form :model="aiConfig" label-width="140px">
      <el-form-item label="AI服务地址">
        <el-input v-model="aiConfig['ai.api_url']" placeholder="http://localhost:11434/v1/chat/completions" />
        <div class="form-tip">Ollama或其他兼容OpenAI格式的AI服务地址</div>
      </el-form-item>

      <el-form-item label="API密钥">
        <el-input v-model="aiConfig['ai.api_key']" type="password" show-password />
      </el-form-item>

      <el-form-item label="默认模型">
        <el-select v-model="aiConfig['ai.default_model']" style="width: 100%">
          <el-option label="qwen2.5" value="qwen2.5" />
          <el-option label="llama2" value="llama2" />
          <el-option label="deepseek-r1" value="deepseek-r1" />
        </el-select>
      </el-form-item>

      <el-form-item label="超时时间(秒)">
        <el-input-number v-model="aiConfig['ai.timeout']" :min="5" :max="300" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave" :loading="saving">保存配置</el-button>
        <el-button @click="handleTest">测试连接</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

const aiConfig = reactive({
  'ai.api_url': '',
  'ai.api_key': '',
  'ai.default_model': 'qwen2.5',
  'ai.timeout': 30
})

const saving = ref(false)

const loadConfig = async () => {
  const res = await getConfig()
  const configs = res.data || []
  configs.forEach(c => {
    if (aiConfig.hasOwnProperty(c.configKey)) {
      aiConfig[c.configKey] = c.configValue
    }
  })
}

const handleSave = async () => {
  saving.value = true
  try {
    for (const [key, value] of Object.entries(aiConfig)) {
      await updateConfig(key, { configKey: key, configValue: String(value) })
    }
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

const handleTest = async () => {
  ElMessage.info('测试AI连接...')
}

onMounted(() => {
  loadConfig()
})
</script>

<style scoped>
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
```

### 7.3 审批配置页

```vue
<!-- frontend/src/modules/system/views/config/approval.vue -->
<template>
  <div class="approval-config">
    <el-form :model="approvalConfig" label-width="140px">
      <el-form-item label="审批超时时间(小时)">
        <el-input-number v-model="approvalConfig['approval.timeout_hours']" :min="1" :max="720" />
        <div class="form-tip">超过此时间未处理将发送催办通知</div>
      </el-form-item>

      <el-form-item label="自动催办间隔(小时)">
        <el-input-number v-model="approvalConfig['approval.reminder_interval']" :min="1" :max="168" />
        <div class="form-tip">催办通知的发送间隔</div>
      </el-form-item>

      <el-form-item label="允许驳回次数">
        <el-input-number v-model="approvalConfig['approval.max_reject_count']" :min="1" :max="10" />
      </el-form-item>

      <el-form-item label="驳回后处理">
        <el-select v-model="approvalConfig['approval.reject_action']">
          <el-option label="退回至草稿" value="back_to_draft" />
          <el-option label="退回至申请人" value="back_to_applicant" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave">保存配置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

const approvalConfig = reactive({
  'approval.timeout_hours': 72,
  'approval.reminder_interval': 24,
  'approval.max_reject_count': 3,
  'approval.reject_action': 'back_to_draft'
})

const handleSave = async () => {
  try {
    for (const [key, value] of Object.entries(approvalConfig)) {
      await updateConfig(key, { configKey: key, configValue: String(value) })
    }
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

onMounted(() => {
  getConfig().then(res => {
    const configs = res.data || []
    configs.forEach(c => {
      if (approvalConfig.hasOwnProperty(c.configKey)) {
        if (c.configKey === 'approval.timeout_hours' || c.configKey === 'approval.max_reject_count') {
          approvalConfig[c.configKey] = parseInt(c.configValue)
        } else {
          approvalConfig[c.configKey] = c.configValue
        }
      }
    })
  })
})
</script>

<style scoped>
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
```

### 7.4 文件配置页

```vue
<!-- frontend/src/modules/system/views/config/file.vue -->
<template>
  <div class="file-config">
    <el-form :model="fileConfig" label-width="140px">
      <el-form-item label="最大文件大小(MB)">
        <el-input-number v-model="fileConfig['file.max_size']" :min="1" :max="500" />
      </el-form-item>

      <el-form-item label="允许的文件类型">
        <el-input v-model="fileConfig['file.allowed_types']" />
        <div class="form-tip">多个类型用逗号分隔，如: doc,docx,pdf,jpg,png</div>
      </el-form-item>

      <el-form-item label="存储路径">
        <el-input v-model="fileConfig['file.storage_path']" />
        <div class="form-tip">文件存储的服务器路径</div>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave">保存配置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

const fileConfig = reactive({
  'file.max_size': 50,
  'file.allowed_types': 'doc,docx,pdf',
  'file.storage_path': '/data/contracts'
})

const handleSave = async () => {
  try {
    for (const [key, value] of Object.entries(fileConfig)) {
      await updateConfig(key, { configKey: key, configValue: String(value) })
    }
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

onMounted(() => {
  getConfig().then(res => {
    const configs = res.data || []
    configs.forEach(c => {
      if (fileConfig.hasOwnProperty(c.configKey)) {
        if (c.configKey === 'file.max_size') {
          fileConfig[c.configKey] = parseInt(c.configValue)
        } else {
          fileConfig[c.configKey] = c.configValue
        }
      }
    })
  })
})
</script>

<style scoped>
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
```

---

## Chunk 8: 前端 - 权限分配页面

**Files:**
- Create: `frontend/src/modules/system/views/roles/permissions.vue` - 权限分配页
- Modify: `frontend/src/modules/system/views/roles.vue` - 添加权限分配入口

### 8.1 权限分配页面

```vue
<!-- frontend/src/modules/system/views/roles/permissions.vue -->
<template>
  <div class="role-permissions-page">
    <div class="page-header">
      <h1>权限分配 - {{ roleName }}</h1>
    </div>

    <el-row :gutter="20">
      <!-- 左侧：菜单树 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>菜单权限</span>
          </template>
          <el-tree
            ref="menuTreeRef"
            :data="menuTree"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            show-checkbox
            @check="handleMenuCheck"
          />
        </el-card>
      </el-col>

      <!-- 右侧：按钮权限 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>按钮权限</span>
          </template>
          <el-checkbox-group v-model="selectedButtonPermissions">
            <el-checkbox
              v-for="perm in availablePermissions"
              :key="perm.code"
              :label="perm.code"
              :disabled="!isMenuSelected(perm.menuId)"
            >
              {{ perm.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-card>

        <el-card style="margin-top: 20px">
          <template #header>
            <span>数据范围</span>
          </template>
          <el-form label-width="120px">
            <el-form-item label="数据范围">
              <el-select v-model="dataScope">
                <el-option :value="1" label="全部数据" />
                <el-option :value="2" label="本部门数据" />
                <el-option :value="3" label="本部门及子部门" />
                <el-option :value="4" label="仅本人数据" />
                <el-option :value="5" label="指定部门" />
              </el-select>
            </el-form-item>

            <el-form-item v-if="dataScope === 5" label="指定部门">
              <el-select v-model="selectedDeptIds" multiple>
                <el-option
                  v-for="dept in departments"
                  :key="dept.id"
                  :label="dept.name"
                  :value="dept.id"
                />
              </el-select>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>

    <div class="actions">
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleSave" :loading="saving">保存</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getRoleMenus, getMenuTree, getButtonPermissions, assignRoleMenus } from '@/api/system'

const route = useRoute()
const router = useRouter()
const roleId = route.params.id
const roleName = ref('')

const menuTree = ref([])
const selectedMenuIds = ref([])
const availablePermissions = ref([])
const selectedButtonPermissions = ref([])
const dataScope = ref(1)
const selectedDeptIds = ref([])
const departments = ref([])
const saving = ref(false)
const menuTreeRef = ref(null)

const handleMenuCheck = () => {
  selectedMenuIds.value = menuTreeRef.value.getCheckedKeys()
}

const isMenuSelected = (menuId) => {
  return selectedMenuIds.value.includes(menuId)
}

const loadData = async () => {
  // 加载菜单树
  const menuRes = await getMenuTree()
  menuTree.value = menuRes.data || []

  // 加载角色已有权限
  const permRes = await getRoleMenus(roleId)
  if (permRes.data) {
    selectedMenuIds.value = permRes.data.menuIds || []
    selectedButtonPermissions.value = permRes.data.permissions || []
    dataScope.value = permRes.data.dataScope || 1
  }

  // 加载可用按钮权限
  const btnRes = await getButtonPermissions()
  availablePermissions.value = btnRes.data || []
}

const handleSave = async () => {
  saving.value = true
  try {
    await assignRoleMenus(roleId, {
      menuIds: selectedMenuIds.value,
      permissions: selectedButtonPermissions.value,
      dataScope: dataScope.value,
      dataDeptIds: JSON.stringify(selectedDeptIds.value)
    })
    ElMessage.success('权限分配成功')
    router.push('/system/roles')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

const handleCancel = () => {
  router.push('/system/roles')
}

onMounted(() => {
  roleName.value = route.query.name || ''
  loadData()
})
</script>

<style scoped>
.actions {
  margin-top: 20px;
  text-align: right;
}
</style>
```

---

## Chunk 9: 前端 - API 封装

**Files:**
- Create: `frontend/src/api/system.js` - 系统模块API

### 9.1 系统模块API

```javascript
// frontend/src/api/system.js
import request from '@/utils/request'

// 配置相关
export const getConfig = () => request.get('/api/system/config')
export const getConfigByKey = (key) => request.get(`/api/system/config/${key}`)
export const updateConfig = (key, data) => request.put(`/api/system/config/${key}`, data)
export const createConfig = (data) => request.post('/api/system/config', data)
export const deleteConfig = (id) => request.delete(`/api/system/config/${id}`)

// 权限相关
export const getMenuTree = () => request.get('/api/menus/tree')
export const getAllMenus = () => request.get('/api/menus')
export const getRoleMenus = (roleId) => request.get(`/api/roles/${roleId}/menus/tree`)
export const getButtonPermissions = () => request.get('/api/system/permissions/button')
export const assignRoleMenus = (roleId, data) => request.post(`/api/roles/${roleId}/menus`, data)

// 角色相关
export const getRoles = () => request.get('/api/roles')
export const getRole = (id) => request.get(`/api/roles/${id}`)
export const createRole = (data) => request.post('/api/roles', data)
export const updateRole = (id, data) => request.put(`/api/roles/${id}`, data)
export const deleteRole = (id) => request.delete(`/api/roles/${id}`)

// 用户相关
export const getUsers = (params) => request.get('/api/users', { params })
export const getUser = (id) => request.get(`/api/users/${id}`)
export const createUser = (data) => request.post('/api/users', data)
export const updateUser = (id, data) => request.put(`/api/users/${id}`, data)
export const deleteUser = (id) => request.delete(`/api/users/${id}`)
```

---

## Chunk 10: 数据库初始化脚本

**Files:**
- Create: `backend/src/main/resources/db/migration/V2__init_system_config.sql`

### 10.1 初始化配置数据

```sql
-- 系统配置表
CREATE TABLE IF NOT EXISTS sys_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_name VARCHAR(200) NOT NULL,
    config_type VARCHAR(50),
    config_value TEXT,
    description VARCHAR(500),
    status INT DEFAULT 1,
    sort INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 按钮权限表
CREATE TABLE IF NOT EXISTS sys_permission (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    menu_id BIGINT,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    type VARCHAR(20),
    sort INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 修改sys_role_menu表添加按钮权限字段
ALTER TABLE sys_role_menu ADD COLUMN IF NOT EXISTS button_permissions TEXT COMMENT '按钮权限JSON';

-- 初始化默认配置
INSERT INTO sys_config (config_key, config_name, config_type, config_value, description, sort) VALUES
('ai.api_url', 'AI服务地址', 'text', 'http://localhost:11434/v1/chat/completions', 'AI服务API地址', 1),
('ai.api_key', 'AI服务密钥', 'text', '', 'AI服务密钥', 2),
('ai.default_model', '默认模型', 'text', 'qwen2.5', '默认使用的AI模型', 3),
('ai.timeout', '超时时间(秒)', 'number', '30', 'AI请求超时时间', 4),
('approval.timeout_hours', '审批超时时间', 'number', '72', '审批超时时间（小时）', 10),
('approval.reminder_interval', '催办间隔', 'number', '24', '自动催办间隔（小时）', 11),
('approval.max_reject_count', '允许驳回次数', 'number', '3', '最大驳回次数', 12),
('approval.reject_action', '驳回后处理', 'text', 'back_to_draft', '驳回后动作', 13),
('file.max_size', '文件大小限制', 'number', '50', '最大上传文件大小（MB）', 20),
('file.allowed_types', '允许文件类型', 'text', 'doc,docx,pdf', '允许上传的文件类型', 21),
('file.storage_path', '存储路径', 'text', '/data/contracts', '文件存储路径', 22)
ON DUPLICATE KEY UPDATE config_value=VALUES(config_value);

-- 初始化按钮权限
INSERT INTO sys_permission (code, name, type, sort) VALUES
('contract:view', '查看合同', 'button', 1),
('contract:add', '新增合同', 'button', 2),
('contract:edit', '编辑合同', 'button', 3),
('contract:delete', '删除合同', 'button', 4),
('contract:export', '导出合同', 'button', 5),
('contract:submit', '提交审批', 'button', 6),
('contract:approve', '审批合同', 'button', 7),
('contract:reject', '驳回合同', 'button', 8),
('system:user:create', '新增用户', 'button', 10),
('system:user:edit', '编辑用户', 'button', 11),
('system:user:delete', '删除用户', 'button', 12),
('system:role:create', '新增角色', 'button', 20),
('system:role:update', '更新角色', 'button', 21),
('system:role:delete', '删除角色', 'button', 22),
('system:menu:create', '新增菜单', 'button', 30),
('system:menu:update', '更新菜单', 'button', 31),
('system:menu:delete', '删除菜单', 'button', 32),
('system:config:create', '新增配置', 'button', 40),
('system:config:update', '更新配置', 'button', 41),
('system:config:delete', '删除配置', 'button', 42)
ON DUPLICATE KEY UPDATE name=VALUES(name);
```

---

## Chunk 11: 集成测试与验证

### 11.1 后端测试

**Test: SysConfigService**
```java
@Test
void testGetConfigValue() {
    configService.initDefaultConfigs();
    assertEquals("qwen2.5", configService.getValue("ai.default_model"));
    assertEquals(72, configService.getIntValue("approval.timeout_hours", 0));
}

@Test
void testCreateConfig() {
    SysConfig config = new SysConfig();
    config.setConfigKey("test.key");
    config.setConfigName("测试配置");
    config.setConfigValue("testvalue");
    config.setConfigType("text");

    SysConfig created = configService.createConfig(config);
    assertNotNull(created.getId());
    assertEquals("testvalue", configService.getValue("test.key"));
}
```

### 11.2 前端测试

**Test: Permission Utils**
```javascript
import { hasPermission } from '@/utils/permission'

// Mock auth store
jest.mock('@/stores/auth', () => ({
  useAuthStore: () => ({
    userInfo: {
      permissions: ['contract:add', 'contract:edit', '*'],
      role: 'admin'
    }
  })
}))

test('hasPermission should return true for existing permission', () => {
  expect(hasPermission('contract:add')).toBe(true)
  expect(hasPermission('contract:delete')).toBe(true) // wildcard
})

test('hasPermission should return false for non-existing permission', () => {
  expect(hasPermission('contract:approve')).toBe(false)
})
```

### 11.3 手动验证清单

- [ ] 系统设置菜单正确显示所有子菜单
- [ ] 点击子菜单能正确跳转
- [ ] AI配置页面能保存和加载配置
- [ ] 审批规则配置能保存和加载
- [ ] 角色权限分配页面能正确分配菜单和按钮权限
- [ ] 数据范围配置生效（用户只能看到授权范围内的数据）
- [ ] 权限指令 v-permission 正确控制按钮显示

---

## Chunk 12: 代码提交

```bash
# 提交所有更改
git add .
git commit -m "feat: Phase 1 - 系统设置重构与RBAC权限体系

- 新增SysConfig系统配置实体与API
- 新增数据权限拦截器DataScopeInterceptor
- 新增按钮权限SysPermission实体
- 重构侧边栏菜单结构，系统设置作为顶level
- 新增权限指令v-permission和权限工具函数
- 新增系统配置管理页面(AI/审批/文件配置)
- 新增权限分配页面
- 添加数据库初始化脚本"
```
