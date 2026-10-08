# UI设计规范实施计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development

**Goal:** 按照UI设计规范改造合同管理系统前端，实现主题系统和统一组件样式

**Architecture:**
- 基于 Tailwind CSS v4 的 @theme 系统管理CSS变量
- 统一的 Pinia theme store 管理多主题切换
- 全新 SidebarMenu 组件实现图标+浮窗交互
- 组件样式通过 Tailwind 工具类实现

**Tech Stack:** Vue 3, Tailwind CSS v4, Pinia, Element Plus, Arco Design Vue

---

## Chunk 1: 主题系统基础

### Task 1.1: 更新 Tailwind CSS 主题变量

**Files:**
- Modify: `frontend/src/assets/main.css`

- [ ] **Step 1: 读取当前 Tailwind 主题配置**

查看现有 @theme 配置，理解当前颜色系统

- [ ] **Step 2: 更新 main.css 为完整的UI规范主题**

```css
@import "tailwindcss";

/* UI设计规范主题系统 */
@theme {
  /* 主色 - 科技蓝(默认) */
  --color-primary: #135bec;
  --color-primary-light: rgba(19,91,236,0.1);

  /* 语义色 */
  --color-success: #67c23a;
  --color-warning: #e6a23c;
  --color-danger: #f56c6c;
  --color-info: #909399;

  /* 文字色 */
  --color-text-primary: #303133;
  --color-text-regular: #606266;
  --color-text-secondary: #909399;
  --color-text-placeholder: #c0c4cc;

  /* 边框色 */
  --color-border-base: #dcdfe6;
  --color-border-light: #e4e7ed;
  --color-border-lighter: #ebeef5;

  /* 背景色 */
  --color-bg-page: #f5f7fa;
  --color-bg-overlay: #ffffff;
  --color-bg-sidebar: #ffffff;

  /* 间距 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;
  --spacing-2xl: 32px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.15);
  --shadow-menu: 0 4px 16px rgba(0,0,0,0.12);

  /* 布局 */
  --sidebar-width-collapsed: 64px;
  --sidebar-width-expanded: 240px;
  --header-height: 60px;

  /* 字体 */
  --font-family: 'Inter', 'Chinese', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-xs: 12px;
  --font-size-sm: 13px;
  --font-size-base: 14px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
}
```

- [ ] **Step 3: 添加深色主题变量**

在 `themes/dark.css` 中定义深色主题覆盖

- [ ] **Step 4: 验证 Tailwind 编译正常**

```bash
cd frontend && npm run dev
# 验证无编译错误
```

- [ ] **Step 5: 提交**

```bash
git add frontend/src/assets/main.css
git commit -m "feat(ui): 添加UI设计规范CSS主题变量"
```

---

### Task 1.2: 重构 Theme Store

**Files:**
- Modify: `frontend/src/stores/theme.js`

- [ ] **Step 1: 读取当前 theme store**

- [ ] **Step 2: 重构 theme store 支持多主题**

```javascript
// 主题状态管理store
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// 预置主题配置
export const themes = {
  '科技蓝': {
    name: '科技蓝',
    primary: '#135bec',
    primaryLight: 'rgba(19,91,236,0.1)',
    bgPage: '#f5f7fa',
    bgSidebar: '#ffffff',
    bgCard: '#ffffff',
    textPrimary: '#303133',
    textRegular: '#606266',
    textSecondary: '#909399',
    border: '#dcdfe6',
    isDark: false
  },
  '深空暗色': {
    name: '深空暗色',
    primary: '#6366f1',
    primaryLight: 'rgba(99,102,241,0.1)',
    bgPage: '#0d1117',
    bgSidebar: '#161b22',
    bgCard: '#1c2128',
    textPrimary: '#f5f7fa',
    textRegular: '#c0c4cc',
    textSecondary: '#909399',
    border: '#30363d',
    isDark: true
  }
}

export const useThemeStore = defineStore('theme', () => {
  // 从localStorage获取保存的主题设置，默认为科技蓝
  const currentThemeName = ref(localStorage.getItem('theme-name') || '科技蓝')

  // 计算当前主题配置
  const currentTheme = computed(() => themes[currentThemeName.value] || themes['科技蓝'])

  // 计算是否是深色主题
  const isDark = computed(() => currentTheme.value.isDark)

  // 应用主题到CSS变量
  function applyTheme(theme) {
    const root = document.documentElement
    root.style.setProperty('--color-primary', theme.primary)
    root.style.setProperty('--color-primary-light', theme.primaryLight)
    root.style.setProperty('--color-bg-page', theme.bgPage)
    root.style.setProperty('--color-bg-sidebar', theme.bgSidebar)
    root.style.setProperty('--color-bg-card', theme.bgCard)
    root.style.setProperty('--color-text-primary', theme.textPrimary)
    root.style.setProperty('--color-text-regular', theme.textRegular)
    root.style.setProperty('--color-text-secondary', theme.textSecondary)
    root.style.setProperty('--color-border', theme.border)

    // 更新 Element Plus 主色
    document.body.classList.toggle('dark', theme.isDark)
  }

  // 设置主题
  function setTheme(themeName) {
    if (themes[themeName]) {
      currentThemeName.value = themeName
      localStorage.setItem('theme-name', themeName)
      applyTheme(themes[themeName])
    }
  }

  // 切换主题（仅用于演示）
  function toggleTheme() {
    const themeNames = Object.keys(themes)
    const currentIndex = themeNames.indexOf(currentThemeName.value)
    const nextIndex = (currentIndex + 1) % themeNames.length
    setTheme(themeNames[nextIndex])
  }

  // 初始化时应用保存的主题
  function initTheme() {
    applyTheme(currentTheme.value)
  }

  return {
    currentThemeName,
    currentTheme,
    isDark,
    setTheme,
    toggleTheme,
    initTheme,
    themes
  }
})
```

- [ ] **Step 3: 更新 App.vue 初始化主题**

修改 `frontend/src/App.vue`:

```vue
<template>
  <div id="app" :class="{ dark: themeStore.isDark }">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.initTheme()
})
</script>
```

- [ ] **Step 4: 验证主题切换正常**

- [ ] **Step 5: 提交**

```bash
git add frontend/src/stores/theme.js frontend/src/App.vue
git commit -m "feat(ui): 重构主题store支持多主题切换"
```

---

## Chunk 2: 侧边栏菜单组件

### Task 2.1: 重建 SidebarMenu 组件（图标+浮窗模式）

**Files:**
- Modify: `frontend/src/views/layout/components/SidebarMenu.vue`

- [ ] **Step 1: 读取现有 SidebarMenu.vue 了解当前实现**

- [ ] **Step 2: 编写新的 SidebarMenu 组件**

```vue
<template>
  <nav class="sidebar-menu">
    <template v-for="item in menus" :key="item.icon">
      <!-- 一级菜单图标 -->
      <div
        class="menu-icon-item"
        :class="{ active: isActive(item) }"
        @click="handleIconClick(item)"
        @mouseenter="handleIconHover(item)"
      >
        <el-tooltip :content="item.title" placement="right" :show-after="300">
          <component :is="getIcon(item.icon)" class="icon" />
        </el-tooltip>
      </div>

      <!-- 浮窗子菜单 -->
      <Teleport to="body">
        <Transition name="popup">
          <div
            v-if="activePopup === item.icon"
            class="menu-popup"
            :style="popupStyle"
            @click.stop
          >
            <div class="popup-header">{{ item.title }}</div>
            <div class="popup-content">
              <template v-for="child in item.children" :key="child.path">
                <router-link
                  v-if="!child.children"
                  :to="child.path"
                  class="popup-item"
                  :class="{ active: isActivePath(child.path) }"
                  @click="closePopup"
                >
                  {{ child.title }}
                </router-link>
                <div v-else class="popup-group">
                  <div class="popup-group-title">{{ child.title }}</div>
                  <router-link
                    v-for="grandchild in child.children"
                    :key="grandchild.path"
                    :to="grandchild.path"
                    class="popup-item popup-item-child"
                    :class="{ active: isActivePath(grandchild.path) }"
                    @click="closePopup"
                  >
                    {{ grandchild.title }}
                  </router-link>
                </div>
              </template>
            </div>
          </div>
        </Transition>
      </Teleport>
    </template>

    <!-- 遮罩层 -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="activePopup"
          class="popup-overlay"
          @click="closePopup"
        />
      </Transition>
    </Teleport>
  </nav>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const route = useRoute()

// 菜单配置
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

// 激活的浮窗
const activePopup = ref(null)
const popupStyle = ref({})
const activeItemRect = ref(null)

// 获取图标组件
function getIcon(iconName) {
  return ElementPlusIconsVue[iconName] || ElementPlusIconsVue['Circle']
}

// 检查菜单是否激活
function isActive(item) {
  if (item.path) {
    return route.path.startsWith(item.path)
  }
  if (item.children) {
    return item.children.some(child => {
      if (child.children) {
        return child.children.some(gc => route.path.startsWith(gc.path))
      }
      return route.path.startsWith(child.path)
    })
  }
  return false
}

function isActivePath(path) {
  return route.path.startsWith(path)
}

// 处理图标点击
function handleIconClick(item) {
  if (item.children) {
    if (activePopup.value === item.icon) {
      closePopup()
    } else {
      showPopup(item)
    }
  } else {
    // 导航到页面
    closePopup()
  }
}

// 处理图标悬停（可选：hover展开）
function handleIconHover(item) {
  // 如果需要hover展开，取消注释
  // if (item.children && !activePopup.value) {
  //   showPopup(item)
  // }
}

// 显示浮窗
function showPopup(item) {
  activePopup.value = item.icon

  // 计算浮窗位置
  const iconElements = document.querySelectorAll('.menu-icon-item')
  let targetIcon = null
  iconElements.forEach(el => {
    const iconComponent = el.querySelector('.icon')
    if (iconComponent && el.__vueParentComponent?.props?.icon === item.icon) {
      targetIcon = el
    }
  })

  // 使用图标元素的位置计算
  const menuIconItem = document.querySelector(`.menu-icon-item[title="${item.title}"]`)
  if (menuIconItem) {
    const rect = menuIconItem.getBoundingClientRect()
    popupStyle.value = {
      position: 'fixed',
      top: `${rect.bottom + 8}px`,
      left: `${rect.left}px`,
      zIndex: 9999
    }
    activeItemRect.value = rect
  }
}

// 关闭浮窗
function closePopup() {
  activePopup.value = null
}

// ESC 键关闭
function handleKeydown(e) {
  if (e.key === 'Escape') {
    closePopup()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.sidebar-menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 4px;
  background: var(--color-bg-sidebar);
}

.menu-icon-item {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.menu-icon-item:hover {
  background: var(--color-primary-light);
}

.menu-icon-item.active {
  background: var(--color-primary-light);
}

.menu-icon-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 24px;
  background: var(--color-primary);
  border-radius: 0 3px 3px 0;
}

.icon {
  width: 22px;
  height: 22px;
  color: var(--color-text-regular);
  transition: color 0.2s ease;
}

.menu-icon-item:hover .icon,
.menu-icon-item.active .icon {
  color: var(--color-primary);
}

/* 浮窗样式 */
.menu-popup {
  min-width: 200px;
  background: var(--color-bg-card);
  border-radius: 12px;
  box-shadow: var(--shadow-menu);
  padding: 8px;
  border: 1px solid var(--color-border);
}

.popup-header {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-primary);
  padding: 8px 12px 12px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 8px;
}

.popup-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.popup-item {
  display: block;
  padding: 10px 12px;
  font-size: 14px;
  color: var(--color-text-regular);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.popup-item:hover {
  background: var(--color-primary-light);
  color: var(--color-primary);
}

.popup-item.active {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 500;
}

.popup-group-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-secondary);
  padding: 12px 12px 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.popup-item-child {
  padding-left: 24px;
  font-size: 13px;
}

/* 遮罩层 */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.1);
  z-index: 9998;
}

/* 动画 */
.popup-enter-active,
.popup-leave-active {
  transition: all 0.2s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```

- [ ] **Step 3: 安装 Element Plus Icons（如果未安装）**

```bash
npm install @element-plus/icons-vue
```

- [ ] **Step 4: 验证菜单组件正常显示**

- [ ] **Step 5: 提交**

```bash
git add frontend/src/views/layout/components/SidebarMenu.vue
git commit -m "feat(ui): 重构侧边栏菜单为图标+浮窗模式"
```

---

## Chunk 3: 头部组件

### Task 3.1: 更新头部组件支持主题切换

**Files:**
- Modify: `frontend/src/views/layout/components/Header.vue`

- [ ] **Step 1: 读取当前 Header.vue**

- [ ] **Step 2: 更新头部支持主题切换器**

添加主题选择下拉菜单

```vue
<!-- 在用户下拉菜单中添加主题切换 -->
<el-dropdown @command="handleThemeChange">
  <span class="theme-switcher">
    <el-icon><Sunny /></el-icon>
    <span>切换主题</span>
  </span>
  <template #dropdown>
    <el-dropdown-menu>
      <el-dropdown-item
        v-for="(theme, name) in themeStore.themes"
        :key="name"
        :command="name"
        :class="{ active: themeStore.currentThemeName === name }"
      >
        <span class="theme-dot" :style="{ background: theme.primary }"></span>
        {{ theme.name }}
      </el-dropdown-item>
    </el-dropdown-menu>
  </template>
</el-dropdown>
```

```javascript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

function handleThemeChange(themeName) {
  themeStore.setTheme(themeName)
}
```

- [ ] **Step 3: 验证主题切换功能**

- [ ] **Step 4: 提交**

```bash
git add frontend/src/views/layout/components/Header.vue
git commit -m "feat(ui): 头部添加主题切换功能"
```

---

## Chunk 4: 组件样式标准化

### Task 4.1: 创建通用按钮样式类

**Files:**
- Modify: `frontend/src/assets/main.css`

- [ ] **Step 1: 添加按钮统一样式**

```css
@layer components {
  /* 主要按钮 */
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2;
    @apply px-4 py-2 rounded-lg font-medium;
    @apply bg-primary text-white;
    @apply hover:opacity-90 active:opacity-80;
    @apply transition-all duration-200;
    @apply disabled:opacity-50 disabled:cursor-not-allowed;
  }

  /* 默认按钮 */
  .btn-default {
    @apply inline-flex items-center justify-center gap-2;
    @apply px-4 py-2 rounded-lg font-medium;
    @apply bg-white text-gray-700 border border-gray-300;
    @apply hover:bg-gray-50 active:bg-gray-100;
    @apply transition-all duration-200;
  }

  /* 危险按钮 */
  .btn-danger {
    @apply inline-flex items-center justify-center gap-2;
    @apply px-4 py-2 rounded-lg font-medium;
    @apply bg-danger text-white;
    @apply hover:opacity-90 active:opacity-80;
    @apply transition-all duration-200;
  }

  /* 文字按钮 */
  .btn-text {
    @apply inline-flex items-center justify-center gap-2;
    @apply px-4 py-2 rounded-lg font-medium;
    @apply text-primary bg-transparent;
    @apply hover:bg-primary-light active:bg-primary-light;
    @apply transition-all duration-200;
  }

  /* 按钮尺寸 */
  .btn-sm {
    @apply px-3 py-1.5 text-xs;
  }

  .btn-lg {
    @apply px-6 py-3 text-base;
  }

  /* 卡片 */
  .card {
    @apply bg-white rounded-xl border border-gray-100;
    box-shadow: var(--shadow-md);
  }

  .card-hover {
    @apply transition-all duration-200;
    @apply hover:-translate-y-0.5 hover:shadow-lg;
  }

  /* 输入框 */
  .input {
    @apply w-full px-3 py-2 rounded-lg border border-gray-300;
    @apply text-gray-900 placeholder-gray-400;
    @apply focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent;
    @apply transition-all duration-200;
  }

  .input-error {
    @apply border-danger bg-danger-light;
  }

  /* 标签页 */
  .tabs {
    @apply border-b border-gray-200;
  }

  .tab-item {
    @apply px-4 py-3 text-gray-600 font-medium border-b-2 border-transparent;
    @apply hover:text-primary hover:border-primary-light;
    @apply transition-all duration-200;
  }

  .tab-item-active {
    @apply text-primary border-primary;
  }
}
```

- [ ] **Step 2: 验证样式编译正常**

- [ ] **Step 3: 提交**

```bash
git add frontend/src/assets/main.css
git commit -m "feat(ui): 添加通用组件样式类"
```

---

## 实施检查清单

- [ ] Tailwind CSS 主题变量配置完成
- [ ] Theme Store 支持 5 种主题切换
- [ ] 侧边栏菜单图标+浮窗模式正常
- [ ] 主题切换器在头部可用
- [ ] 通用按钮/卡片/输入框样式可用
- [ ] 所有页面无样式冲突
- [ ] 主题切换动画流畅

---

## 影响范围

**需要修改的文件:**
- `frontend/src/assets/main.css` - Tailwind 主题配置
- `frontend/src/stores/theme.js` - 主题状态管理
- `frontend/src/App.vue` - 应用入口
- `frontend/src/views/layout/components/SidebarMenu.vue` - 菜单组件
- `frontend/src/views/layout/components/Header.vue` - 头部组件

**不受影响:**
- 所有业务模块页面（views）
- 路由配置
- API 调用
- 后端服务

---

## 验证命令

```bash
# 1. 启动开发服务器
cd frontend && npm run dev

# 2. 验证页面可访问
curl -s http://localhost:3005 | head -10

# 3. 验证无编译错误
# 观察 dev server 输出

# 4. 浏览器验证
# - 打开 http://localhost:3005
# - 侧边栏图标正常显示
# - 点击图标浮窗正常弹出
# - 主题切换器工作正常
# - 切换主题后颜色变化
```
