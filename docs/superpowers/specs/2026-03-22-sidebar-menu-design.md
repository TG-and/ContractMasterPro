# 侧边栏菜单UI优化设计方案

> **日期**: 2026-03-22
> **状态**: 已批准
> **目标**: 优化侧边栏菜单UI，统一设计规范，固化菜单组件

---

## 1. 背景与目标

当前侧边栏菜单存在以下问题：
- 多级菜单交互不够顺畅
- UI样式与整体规范不一致
- 菜单结构不够扁平，层级过深

**目标**：
- 建立统一的菜单组件规范
- 优化交互体验（侧边栏收起式）
- 菜单最多支持2级，第三级用页面内Tab实现

---

## 2. 设计决策

### 2.1 交互模式：侧边栏收起式

- 一级菜单图标化（hover显示tooltip）
- 点击图标展开浮窗子菜单
- 点击空白处或选择菜单后浮窗关闭

### 2.2 菜单层级：最多2级

```
一级图标 → 浮窗子菜单（二级）
```

**原三级菜单处理方式**：
- 提升为二级菜单
- 页面内部用 Tab 聚合相关功能

**示例**：
```
系统管理
├── 用户管理          → /system/users
├── 角色管理          → /system/roles
├── 权限分配          → /system/roles/permissions (Tab: 角色管理/权限分配/数据权限)
├── 部门管理          → /system/departments
├── 岗位管理          → /system/posts
├── AI服务配置        → /system/config/ai
├── 审批规则配置      → /system/config/approval
└── 文件存储配置      → /system/config/file
```

### 2.3 图标规范

**统一使用 Element Plus 图标库**
- 无需额外依赖
- 与现有技术栈一致
- 图标名称直接引用

**Element Plus 图标对照**：
| 菜单 | 图标名 |
|------|--------|
| 工作台 | Odometer |
| 合同库 | Document |
| 审批中心 | CircleCheck |
| 报表中心 | DataAnalysis |
| 合同模板 | CopyDocument |
| 工作流 | Connection |
| 系统管理 | Setting |
| AI助手 | MagicStick |

### 2.4 浮窗样式

**简洁轻量风格**：
- 背景：白色 #ffffff
- 圆角：8px
- 阴影：0 4px 12px rgba(0,0,0,0.1)
- 宽度：最小 180px，自适应
- 内边距：8px
- 子菜单项：
  - hover：背景色 #f1f5f9
  - active：背景色 rgba(19,91,236,0.1)，文字色 #135bec

---

## 3. 组件设计

### 3.1 组件结构

```
SidebarMenu.vue          # 主组件
├── SidebarIcon.vue      # 图标菜单项（可选抽象）
└── MenuPopup.vue        # 浮窗子菜单（可选抽象）
```

### 3.2 SidebarMenu 组件接口

```typescript
interface MenuItem {
  icon: string           // Element Plus 图标名
  title: string          // 菜单标题
  path?: string          // 路由路径（无子菜单时）
  children?: MenuItem[] // 子菜单（二级）
}

// 使用示例
const menus = ref<MenuItem[]>([
  { icon: 'Odometer', title: '工作台', path: '/dashboard' },
  { icon: 'Setting', title: '系统管理', children: [...] }
])
```

### 3.3 状态管理

```typescript
// 当前展开的浮窗
const activeMenu = ref<string | null>(null)

// 方法
function showPopup(icon: string)
function hidePopup()
function togglePopup(icon: string)
```

---

## 4. 技术实现

### 4.1 文件结构

```
frontend/src/
├── views/layout/
│   ├── index.vue                    # 引用 SidebarMenu
│   └── components/
│       └── SidebarMenu.vue          # 新建：统一菜单组件
```

### 4.2 关键技术点

- **Teleport**: 浮窗渲染到 body，避免 overflow 裁剪
- **watch**: 监听路由变化，自动关闭浮窗
- **Element Plus Icons**: 按需引入，减少 bundle 大小

### 4.3 路由配置

现有路由保持不变，菜单负责展示和导航。

---

## 5. 菜单配置

```javascript
const menus = ref([
  {
    icon: 'Odometer',
    title: '工作台',
    path: '/dashboard'
  },
  {
    icon: 'Document',
    title: '合同库',
    path: '/contracts'
  },
  {
    icon: 'CircleCheck',
    title: '审批中心',
    path: '/approval/todo'
  },
  {
    icon: 'DataAnalysis',
    title: '报表中心',
    path: '/reports'
  },
  {
    icon: 'CopyDocument',
    title: '合同模板',
    path: '/templates'
  },
  {
    icon: 'Connection',
    title: '工作流',
    path: '/workflow'
  },
  {
    icon: 'Setting',
    title: '系统管理',
    children: [
      { title: '用户管理', path: '/system/users' },
      { title: '角色管理', path: '/system/roles' },
      { title: '权限分配', path: '/system/roles/permissions' },
      { title: '部门管理', path: '/system/departments' },
      { title: '岗位管理', path: '/system/posts' },
      { title: '菜单管理', path: '/system/menus' },
      { title: 'AI服务配置', path: '/system/config/ai' },
      { title: '审批规则配置', path: '/system/config/approval' },
      { title: '文件存储配置', path: '/system/config/file' }
    ]
  },
  {
    icon: 'MagicStick',
    title: 'AI助手',
    path: '/ai/review'
  }
])
```

---

## 6. 第三级菜单的Tab实现

对于"权限分配"等有多个子功能的页面，在页面内部使用 Tab 展示：

```vue
<!-- /system/roles/permissions.vue -->
<template>
  <div class="permission-page">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="角色管理" name="roles">
        <!-- 角色管理内容 -->
      </el-tab-pane>
      <el-tab-pane label="权限分配" name="permissions">
        <!-- 权限分配内容 -->
      </el-tab-pane>
      <el-tab-pane label="数据权限" name="dataScope">
        <!-- 数据权限内容 -->
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
```

---

## 7. 验证清单

- [ ] 侧边栏图标正常显示
- [ ] Hover 图标显示 tooltip
- [ ] 点击图标展开浮窗
- [ ] 点击菜单项正常跳转
- [ ] 点击空白处关闭浮窗
- [ ] 二级菜单 hover 效果正常
- [ ] 路由变化时浮窗自动关闭
- [ ] 移动端友好（可收起）

---

## 8. 影响范围

**需要修改的文件**：
- `frontend/src/views/layout/components/SidebarMenu.vue` - 重写
- `frontend/src/views/layout/index.vue` - 调整引入

**不受影响的功能**：
- 路由配置（保持不变）
- 其他页面组件
- 后端API

---

## 9. 后续扩展

- 未来可抽象为通用菜单组件发布为 npm 包
- 支持动态菜单配置（从后端获取）
- 支持菜单分组、快捷方式等功能
