<template>
  <div class="app-layout" :class="{ 'sidebar-collapsed': sidebarCollapsed, 'mobile-open': mobileMenuOpen }">
    <!-- 移动端遮罩层 -->
    <div v-if="mobileMenuOpen" class="sidebar-overlay" @click="closeMobileMenu"></div>
    
    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed, 'mobile-open': mobileMenuOpen }">
      <!-- Logo区域 -->
      <div class="sidebar-header">
        <div class="logo" :class="{ 'logo-hidden': sidebarCollapsed }">
          <div class="logo-icon">
            <img src="/logo.png" alt="logo" />
          </div>
          <div class="logo-text">
            <h1 class="logo-title">{{ $t('nav.appName') }}</h1>
            <p class="logo-subtitle">{{ $t('auth.brandName') }}</p>
          </div>
        </div>
        <!-- 收起按钮 -->
        <button class="collapse-btn" @click="toggleSidebar" :title="sidebarCollapsed ? $t('common.expand') : $t('common.collapse')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline v-if="sidebarCollapsed" points="9,18 15,12 9,6"/>
            <polyline v-else points="15,18 9,12 15,6"/>
          </svg>
        </button>
      </div>

      <!-- 导航菜单 -->
      <SidebarMenu :collapsed="sidebarCollapsed" @menu-click="closeMobileMenu" />

    </aside>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 头部 -->
      <header class="main-header sticky-header">
        <div class="header-left">
          <!-- 移动端菜单按钮 -->
          <button class="mobile-menu-btn" @click="toggleMobileMenu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <h2 class="page-title">{{ pageTitle }}</h2>
          <span class="header-divider"></span>
          <nav class="breadcrumb">
            <a class="breadcrumb-link" href="#">{{ $t('nav.home') }}</a>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-current">{{ pageTitle }}</span>
          </nav>
        </div>

        <div class="header-right">
          <!-- 搜索按钮 -->
          <button class="header-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>

          <!-- 通知按钮 -->
          <el-popover placement="bottom" :width="320" trigger="click">
            <template #reference>
              <button class="header-btn relative">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                <span v-if="unreadCount > 0" class="notification-dot">{{ unreadCount > 9 ? '9+' : unreadCount }}</span>
              </button>
            </template>
            <div class="notification-panel">
              <div class="notification-header">
                <span class="notification-title">{{ $t('nav.notificationsTitle') }}</span>
                <span v-if="unreadCount > 0" class="notification-mark-read" @click="markAllRead">{{ $t('nav.markAllRead') }}</span>
              </div>
              <div class="notification-list">
                <div v-if="notifications.length === 0" class="notification-empty">
                  {{ $t('nav.noNewMessages') }}
                </div>
                <div
                  v-for="item in notifications"
                  :key="item.id"
                  class="notification-item"
                  :class="{ unread: !item.read }"
                  @click="handleNotificationClick(item)"
                >
                  <div class="notification-item-title">{{ item.title }}</div>
                  <div class="notification-item-content">{{ item.content }}</div>
                  <div class="notification-item-time">{{ item.time }}</div>
                </div>
              </div>
              <div class="notification-footer">
                <router-link to="/messages">{{ $t('nav.viewAllMessages') }}</router-link>
              </div>
            </div>
          </el-popover>

          <!-- 应用按钮 -->
          <button class="header-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
          </button>

          <!-- 语言切换下拉菜单（全站） -->
          <el-dropdown @command="handleLocaleChange" trigger="click">
            <div class="lang-switcher" data-testid="language-switcher">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <span class="lang-name">{{ currentLocaleLabel }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  v-for="item in localeStore.availableLocales"
                  :key="item.value"
                  :command="item.value"
                  :class="{ 'active-lang': localeStore.locale === item.value }"
                >
                  <span class="lang-option" :data-testid="'language-option-' + item.value">
                    <span class="lang-flag">{{ item.shortLabel }}</span>
                    <span>{{ item.label }}</span>
                    <el-icon v-if="localeStore.locale === item.value" class="lang-check"><Check /></el-icon>
                  </span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <!-- 主题切换下拉菜单 -->
          <el-dropdown @command="handleThemeChange" trigger="click">
            <div class="theme-switcher">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
              <span class="theme-name">{{ themeStore.currentThemeName }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  v-for="(theme, name) in themeStore.themes"
                  :key="name"
                  :command="name"
                  :class="{ 'active-theme': themeStore.currentThemeName === name }"
                >
                  <span class="theme-dot" :style="{ background: theme.primary }"></span>
                  <span>{{ theme.name }}</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <!-- 用户信息 - 右上角 -->
          <el-dropdown trigger="click" @command="handleCommand">
            <div class="header-user">
              <div class="user-avatar-top" :class="{ 'has-avatar': userInfo.avatar }">
                <img v-if="userInfo.avatar" :src="userInfo.avatar" alt="avatar" />
                <span v-else>{{ userInitial }}</span>
              </div>
              <span class="user-name-top">{{ userInfo.realName || userInfo.username || $t('nav.administrator') }}</span>
              <el-icon class="user-dropdown-arrow"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">{{ $t('nav.profile') }}</el-dropdown-item>
                <el-dropdown-item divided command="logout">{{ $t('nav.logout') }}</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <!-- 页面内容 -->
      <div class="page-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { ArrowDown, Check } from '@element-plus/icons-vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import SidebarMenu from './components/SidebarMenu.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const localeStore = useLocaleStore()

/** 当前语言显示名（如 English / 简体中文），顶部语言切换器使用 */
const currentLocaleLabel = computed(() => {
  const item = localeStore.availableLocales.find((l) => l.value === localeStore.locale)
  return item ? item.label : localeStore.locale
})

/** 切换全站语言（即时生效 + 持久化 + 同步用户偏好） */
function handleLocaleChange(localeValue) {
  if (localeValue === localeStore.locale) return
  localeStore.setLocale(localeValue)
  const item = localeStore.availableLocales.find((l) => l.value === localeValue)
  ElMessage.success(t('nav.languageChanged', { name: item ? item.label : localeValue }))
}

const sidebarCollapsed = ref(false)
const mobileMenuOpen = ref(false)
const isMobile = ref(false)

function checkMobile() {
  isMobile.value = window.innerWidth <= 768
  if (!isMobile.value) {
    mobileMenuOpen.value = false
  }
}

function toggleSidebar() {
  if (isMobile.value) {
    mobileMenuOpen.value = !mobileMenuOpen.value
  } else {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

const userInfo = computed(() => authStore.userInfo)
const userInitial = computed(() => {
  const name = userInfo.value.realName || userInfo.value.username || 'A'
  return name.charAt(0).toUpperCase()
})

// 通知消息
const notifications = ref([
  { id: 1, title: t('nav.notificationApprovalTitle'), content: t('nav.notificationApprovalContent'), time: t('nav.minutesAgo', { count: 10 }), read: false, link: '/approval/todo' },
  { id: 2, title: t('nav.notificationExpiryTitle'), content: t('nav.notificationExpiryContent'), time: t('nav.hoursAgo', { count: 1 }), read: false, link: '/contracts?status=expiring' },
  { id: 3, title: t('nav.notificationSystemTitle'), content: t('nav.notificationSystemContent'), time: t('nav.yesterday'), read: true, link: '/system' }
])

const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
}

const handleNotificationClick = (item) => {
  item.read = true
  if (item.link) {
    router.push(item.link)
  }
}

const pageTitle = computed(() => {
  const path = route.path
  if (path.startsWith('/contracts')) return t('menu.contracts')
  if (path.startsWith('/dashboard')) return t('menu.dashboard')
  if (path.startsWith('/reports')) return t('menu.reports')
  if (path.startsWith('/templates')) return t('menu.templates')
  if (path.startsWith('/system')) return t('menu.system')
  if (path.startsWith('/approval')) return t('menu.approval')
  if (path.startsWith('/ai')) return t('menu.aiAssistant')
  if (path.startsWith('/workflow')) return t('menu.workflow')
  return t('menu.dashboard')
})

// 菜单项配置
const menuItems = computed(() => [
  {
    path: '/dashboard',
    label: t('menu.dashboard'),
    iconType: 'dashboard'
  },
  {
    path: '/contracts',
    label: t('menu.contracts'),
    iconType: 'document'
  },
  {
    path: '/approval/todo',
    label: t('menu.approval'),
    iconType: 'approval'
  },
  {
    path: '/reports',
    label: t('menu.reports'),
    iconType: 'chart'
  },
  {
    path: '/templates',
    label: t('menu.templates'),
    iconType: 'template'
  },
  {
    path: '/workflow',
    label: t('menu.workflow'),
    iconType: 'workflow'
  },
  {
    path: '/system',
    label: t('menu.system'),
    iconType: 'setting',
    expanded: false,
    children: [
      { path: '/system/users', label: t('menu.users') },
      {
        path: '/system/roles',
        label: t('nav.rolePermissions'),
        expanded: false,
        children: [
          { path: '/system/roles', label: t('menu.roles'), expanded: false },
          { path: '/system/roles/permissions', label: t('nav.permissionAssign'), expanded: false }
        ]
      },
      {
        path: '/system/org',
        label: t('nav.organization'),
        expanded: false,
        children: [
          { path: '/system/departments', label: t('menu.departments'), expanded: false },
          { path: '/system/posts', label: t('menu.posts'), expanded: false }
        ]
      },
      {
        path: '/system/config',
        label: t('nav.systemConfig'),
        expanded: false,
        children: [
          { path: '/system/config/ai', label: t('nav.aiServiceConfig'), expanded: false },
          { path: '/system/config/approval', label: t('nav.approvalRuleConfig'), expanded: false },
          { path: '/system/config/file', label: t('nav.fileStorageConfig'), expanded: false }
        ]
      }
    ]
  },
  {
    path: '/ai/review',
    label: t('menu.aiAssistant'),
    iconType: 'ai'
  }
])

function isActive(path) {
  return route.path.startsWith(path)
}

function isInPopupPath(path) {
  return route.path.startsWith(path)
}

function toggleGroup(item) {
  item.expanded = !item.expanded
}

function getIcon(iconType) {
  const icons = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    document: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>',
    approval: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    template: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    workflow: '<circle cx="5" cy="6" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="7.5" y1="8" x2="10" y2="15"/><line x1="16.5" y1="8" x2="14" y2="15"/>',
    setting: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    ai: '<path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/><circle cx="8" cy="14" r="2"/><circle cx="16" cy="14" r="2"/>'
  }
  return icons[iconType] || icons.dashboard
}

// 退出登录
async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}

// 点击用户头像
function handleUserClick() {
  router.push('/profile')
}

// 下拉菜单命令
function handleCommand(command) {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'logout':
      handleLogout()
      break
  }
}

// 处理主题切换
function handleThemeChange(themeName) {
  themeStore.setTheme(themeName)
  ElMessage.success(t('nav.themeSwitched', { name: themeName }))
}
</script>

<style scoped>
/* ========== CSS变量定义 ========== */
:root {
  --primary: #135bec;
  --primary-light: rgba(19, 91, 236, 0.1);
  --bg-light: #f6f6f8;
  --bg-dark: #101622;
  --sidebar-bg: #ffffff;
  --header-bg: #ffffff;
  --content-bg: #f6f6f8;
  --border-color: #e2e8f0;
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
}

/* 布局容器 */
.app-layout {
  display: flex;
  min-height: 100vh;
  background: var(--content-bg);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* ========== 侧边栏 ========== */
.sidebar {
  width: 256px;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 100;
  transition: width 0.3s ease;
}

.sidebar.collapsed {
  width: 64px;
}

.sidebar.collapsed .nav-label,
.sidebar.collapsed .logo-text,
.sidebar.collapsed .user-info {
  display: none;
}

.sidebar.collapsed .sidebar-footer {
  justify-content: center;
}

.sidebar.collapsed .user-card {
  justify-content: center;
  padding: 10px 8px;
}

.sidebar-header {
  padding: 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 88px;
  position: relative;
}

.collapse-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--bg-light);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.collapse-btn svg {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
}

.collapse-btn:hover {
  background: var(--primary-light);
}

.collapse-btn:hover svg {
  color: var(--primary);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.logo.logo-hidden {
  opacity: 0;
  transform: translateX(-20px);
  pointer-events: none;
  position: absolute;
}

.logo-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.logo-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
  margin: 0;
}

.logo-subtitle {
  font-size: 11px;
  color: var(--text-muted);
  margin: 0;
}

/* 导航 */
.sidebar-nav {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.15s ease;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.nav-item:hover {
  background: #f1f5f9;
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--primary-light);
  color: var(--primary);
}

.nav-divider {
  padding: 16px 12px 8px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

/* 分组菜单 */
.nav-group {
  margin-bottom: 4px;
}

.nav-group-title {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.15s ease;
}

.nav-group-title:hover {
  background: #f1f5f9;
  color: var(--text-primary);
}

.nav-group-title.expanded {
  color: var(--primary);
}

.expand-icon {
  width: 16px;
  height: 16px;
  margin-left: auto;
  transition: transform 0.2s ease;
}

.nav-group-title.expanded .expand-icon {
  transform: rotate(90deg);
}

.nav-children {
  padding-left: 32px;
  margin-top: 2px;
}

.nav-child-item {
  padding: 8px 12px;
  font-size: 13px;
}

.nav-child-item::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-muted);
  margin-right: 8px;
}

.nav-child-item.active {
  color: var(--primary);
}

.nav-child-item.active::before {
  background: var(--primary);
}

/* 二级子菜单组 */
.nav-child-group {
  margin-bottom: 2px;
}

.nav-child-group-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.nav-child-group-title:hover {
  background: #f1f5f9;
  color: var(--text-primary);
}

.nav-child-group-title.expanded {
  color: var(--primary);
}

.nav-sub-children {
  padding-left: 20px;
}

.nav-sub-child-item {
  padding: 6px 12px;
  font-size: 12px;
}

.nav-sub-child-item::before {
  content: '';
  display: inline-block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-muted);
  margin-right: 8px;
}

.nav-sub-child-item.active {
  color: var(--primary);
}

.nav-sub-child-item.active::before {
  background: var(--primary);
}

/* 侧边栏底部 */
.sidebar-footer {
  padding: 16px;
  border-top: 1px solid var(--border-color);
}

.user-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: #f8fafc;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
}

.user-card:hover {
  background: #f0f4f8;
}

.logout-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border: none;
  background: #fee2e2;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.2s;
}

.logout-btn svg {
  width: 14px;
  height: 14px;
  color: #dc2626;
}

.user-card:hover .logout-btn {
  opacity: 1;
}

.logout-btn:hover {
  background: #fecaca;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 11px;
  color: var(--text-muted);
}

/* ========== 主内容区 ========== */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin-left: 256px;
  margin-top: 64px;
  transition: margin-left 0.3s ease;
}

/* 侧边栏收起时主内容区调整 */
.app-layout.sidebar-collapsed .main-content {
  margin-left: 64px;
}

.app-layout.sidebar-collapsed .main-header {
  left: 64px;
}

/* 头部 */
.main-header {
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff !important;
  border-bottom: 1px solid var(--border-color);
  position: fixed;
  top: 0;
  right: 0;
  left: 256px;
  z-index: 100;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.header-divider {
  width: 1px;
  height: 24px;
  background: var(--border-color);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.breadcrumb-link {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.15s;
}

.breadcrumb-link:hover {
  color: var(--primary);
}

.breadcrumb-sep {
  color: var(--text-muted);
}

.breadcrumb-current {
  color: var(--text-primary);
  font-weight: 500;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Header user display */
.header-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  margin-left: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.header-user:hover {
  background: rgba(0, 0, 0, 0.04);
}

.user-avatar-top {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  overflow: hidden;
}

.user-avatar-top.has-avatar {
  background: none;
}

.user-avatar-top img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Header notification */
.notification-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #f56c6c;
  color: #fff;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
  border-radius: 8px;
  font-weight: 600;
}

.notification-panel {
  margin: -12px;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
}

.notification-title {
  font-weight: 600;
  font-size: 14px;
}

.notification-mark-read {
  font-size: 12px;
  color: #409eff;
  cursor: pointer;
}

.notification-list {
  max-height: 300px;
  overflow-y: auto;
}

.notification-empty {
  padding: 32px;
  text-align: center;
  color: #999;
  font-size: 13px;
}

.notification-item {
  padding: 12px 16px;
  cursor: pointer;
  transition: background 0.2s;
  border-bottom: 1px solid #f5f5f5;
}

.notification-item:hover {
  background: #f5f7fa;
}

.notification-item.unread {
  background: #ecf5ff;
}

.notification-item.unread:hover {
  background: #d9ecff;
}

.notification-item-title {
  font-weight: 500;
  font-size: 13px;
  margin-bottom: 4px;
}

.notification-item-content {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notification-item-time {
  font-size: 11px;
  color: #999;
}

.notification-footer {
  padding: 12px 16px;
  text-align: center;
  border-top: 1px solid #eee;
}

.notification-footer a {
  color: #409eff;
  font-size: 13px;
}

.user-name-top {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.user-dropdown-arrow {
  margin-left: 4px;
  font-size: 12px;
  color: #666;
}

.el-dropdown-link {
  cursor: pointer;
  color: #475569;
  display: flex;
  align-items: center;
}

/* 主题切换器 */
.theme-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.2s;
  font-size: 13px;
  margin-left: 8px;
}

/* 语言切换器（全站） */
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.2s;
  font-size: 13px;
  margin-left: 8px;
}

.lang-switcher:hover {
  background: rgba(0, 0, 0, 0.04);
  color: var(--text-primary);
}

.lang-option {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lang-flag {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  min-width: 26px;
}

.lang-check {
  margin-left: 4px;
  color: #635bff;
}

.active-lang {
  color: #635bff;
  font-weight: 600;
}

.theme-switcher:hover {
  background: rgba(0, 0, 0, 0.04);
  color: var(--color-primary);
}

.theme-name {
  font-weight: 500;
}

.theme-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}

.active-theme {
  color: var(--color-primary) !important;
  font-weight: 500;
  background: var(--color-primary-light) !important;
}

.header-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
}

.header-btn svg {
  width: 20px;
  height: 20px;
  color: var(--text-muted);
}

.header-btn:hover {
  background: #f1f5f9;
}

.header-btn:hover svg {
  color: var(--text-primary);
}

.notification-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #f56c6c;
  color: #fff;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
  border-radius: 8px;
  font-weight: 600;
  border: none;
}

/* 页面内容 */
.page-content {
  flex: 1;
  padding: 32px;
  overflow-y: auto;
}

/* 过渡效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ========== 响应式设计 ========== */
/* 移动端遮罩层 */
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  transition: opacity 0.3s ease;
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.mobile-menu-btn svg {
  width: 20px;
  height: 20px;
  color: var(--text-secondary);
}

.mobile-menu-btn:hover {
  background: #f1f5f9;
}

.mobile-menu-btn:hover svg {
  color: var(--text-primary);
}

@media (max-width: 1024px) {
  .sidebar {
    width: 72px;
  }

  .main-content {
    margin-left: 72px;
  }

  .main-header {
    left: 72px;
  }

  .logo-text,
  .nav-label,
  .nav-divider,
  .user-info {
    display: none;
  }

  .sidebar-header {
    padding: 16px;
    display: flex;
    justify-content: center;
  }

  .logo {
    justify-content: center;
  }

  .nav-item {
    justify-content: center;
    padding: 12px;
  }

  .user-card {
    justify-content: center;
    padding: 8px;
  }

  .page-title {
    font-size: 16px;
  }

  .breadcrumb {
    display: none;
  }

  .header-divider {
    display: none;
  }
  
  .theme-name {
    display: none;
  }
  
  .user-name-top {
    display: none;
  }
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: flex;
  }
  
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    width: 280px;
    z-index: 100;
  }
  
  .sidebar.mobile-open {
    transform: translateX(0);
  }
  
  .sidebar.collapsed {
    width: 280px;
  }

  .main-content {
    margin-left: 0;
  }

  .main-header {
    left: 0;
    padding: 0 16px;
  }

  .page-content {
    padding: 16px;
  }
  
  .logo-text {
    display: flex;
  }
  
  .sidebar-header {
    justify-content: space-between;
    padding: 16px 20px;
  }
  
  .header-divider {
    display: none;
  }
  
  .breadcrumb {
    display: none;
  }
  
  .theme-switcher {
    display: none;
  }
  
  .header-btn:nth-child(1),
  .header-btn:nth-child(3) {
    display: none;
  }
  
  .user-name-top {
    display: none;
  }
  
  .user-dropdown-arrow {
    display: none;
  }
  
  .header-user {
    padding: 4px;
    margin-left: 8px;
  }
}

@media (max-width: 480px) {
  .sidebar {
    width: 100%;
  }
  
  .sidebar.collapsed {
    width: 100%;
  }
  
  .main-header {
    padding: 0 12px;
  }
  
  .page-title {
    font-size: 15px;
  }
  
  .page-content {
    padding: 12px;
  }
  
  .header-right {
    gap: 4px;
  }
  
  .header-btn {
    width: 36px;
    height: 36px;
  }
}
</style>
