<template>
  <div class="app-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <!-- Logo区域 -->
      <div class="sidebar-header">
        <div class="logo">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <div class="logo-text">
            <h1 class="logo-title">合同管理</h1>
            <p class="logo-subtitle">企业合同管理系统</p>
          </div>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav class="sidebar-nav">
        <template v-for="item in menuItems" :key="item.path">
          <div v-if="item.divider" class="nav-divider">{{ t('menu.settings') }}</div>
          <router-link :to="item.path" class="nav-item" :class="{ active: isActive(item.path) }">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect v-if="item.iconType === 'dashboard'" x="3" y="3" width="7" height="7" rx="1"/>
              <rect v-if="item.iconType === 'dashboard'" x="14" y="3" width="7" height="7" rx="1"/>
              <rect v-if="item.iconType === 'dashboard'" x="14" y="14" width="7" height="7" rx="1"/>
              <rect v-if="item.iconType === 'dashboard'" x="3" y="14" width="7" height="7" rx="1"/>

              <path v-if="item.iconType === 'document'" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline v-if="item.iconType === 'document'" points="14,2 14,8 20,8"/>

              <path v-if="item.iconType === 'user'" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle v-if="item.iconType === 'user'" cx="9" cy="7" r="4"/>
              <path v-if="item.iconType === 'user'" d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path v-if="item.iconType === 'user'" d="M16 3.13a4 4 0 0 1 0 7.75"/>

              <line v-if="item.iconType === 'chart'" x1="18" y1="20" x2="18" y2="10"/>
              <line v-if="item.iconType === 'chart'" x1="12" y1="20" x2="12" y2="4"/>
              <line v-if="item.iconType === 'chart'" x1="6" y1="20" x2="6" y2="14"/>

              <circle v-if="item.iconType === 'setting'" cx="12" cy="12" r="3"/>
              <path v-if="item.iconType === 'setting'" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>

              <circle v-if="item.iconType === 'question'" cx="12" cy="12" r="10"/>
              <path v-if="item.iconType === 'question'" d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line v-if="item.iconType === 'question'" x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span class="nav-label">{{ item.label }}</span>
          </router-link>
        </template>
      </nav>

      <!-- 用户信息 -->
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar">{{ userInitial }}</div>
          <div class="user-info">
            <span class="user-name">{{ userInfo.realName || userInfo.username || '管理员' }}</span>
            <span class="user-role">{{ userInfo.role === 'admin' ? '系统管理员' : '普通用户' }}</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 头部 -->
      <header class="main-header">
        <div class="header-left">
          <h2 class="page-title">{{ pageTitle }}</h2>
          <span class="header-divider"></span>
          <nav class="breadcrumb">
            <a class="breadcrumb-link" href="#">首页</a>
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
          <button class="header-btn relative">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span class="notification-dot"></span>
          </button>

          <!-- 应用按钮 -->
          <button class="header-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
          </button>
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
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const userInfo = computed(() => authStore.userInfo)
const userInitial = computed(() => {
  const name = userInfo.value.realName || userInfo.value.username || 'A'
  return name.charAt(0).toUpperCase()
})

const pageTitle = computed(() => {
  const path = route.path
  if (path.startsWith('/contracts')) return t('menu.contracts')
  if (path.startsWith('/dashboard')) return t('menu.dashboard')
  if (path.startsWith('/parties')) return t('menu.parties')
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
    path: '/parties',
    label: t('menu.parties'),
    iconType: 'user'
  },
  {
    path: '/reports',
    label: t('menu.reports'),
    iconType: 'chart'
  },
  {
    path: '/system/config',
    label: t('menu.config'),
    iconType: 'setting',
    divider: true
  },
  {
    path: '/support',
    label: t('menu.support'),
    iconType: 'question'
  }
])

function isActive(path) {
  return route.path.startsWith(path)
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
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
}

.sidebar-header {
  padding: 24px;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: var(--primary);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo-icon svg {
  width: 20px;
  height: 20px;
  color: white;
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
}

/* 头部 */
.main-header {
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 50;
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
  top: 10px;
  right: 10px;
  width: 8px;
  height: 8px;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid white;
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
@media (max-width: 1024px) {
  .sidebar {
    width: 72px;
  }

  .main-content {
    margin-left: 72px;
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
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    width: 256px;
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .main-content {
    margin-left: 0;
  }

  .page-content {
    padding: 20px;
  }
}
</style>
