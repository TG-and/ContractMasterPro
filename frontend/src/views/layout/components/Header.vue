<template>
  <div class="header">
    <!-- 左侧 - 面包屑 -->
    <div class="header-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item>{{ currentModule }}</el-breadcrumb-item>
        <el-breadcrumb-item v-if="currentPage">{{ currentPage }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 右侧 - 用户操作区 -->
    <div class="header-right">
      <!-- 全屏按钮 -->
      <el-tooltip :content="t('nav.fullscreen')" placement="bottom">
        <div class="header-icon" @click="toggleFullscreen">
          <el-icon><FullScreen /></el-icon>
        </div>
      </el-tooltip>

      <!-- 消息通知 - 点击进入消息列表 -->
      <el-tooltip :content="t('nav.messages')" placement="bottom">
        <div class="header-icon" @click="goToMessages">
          <el-badge :value="3" :max="99" class="badge">
            <el-icon><Bell /></el-icon>
          </el-badge>
        </div>
      </el-tooltip>

      <!-- 语言切换 -->
      <el-dropdown
        trigger="click"
        class="language-switcher"
        data-testid="language-switcher"
        @command="handleLocaleChange"
      >
        <div class="lang-switcher">
          <el-icon><Connection /></el-icon>
          <span class="lang-name">{{ currentLocaleLabel }}</span>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="item in localeStore.availableLocales"
              :key="item.value"
              :command="item.value"
              :class="{ 'active-lang': localeStore.locale === item.value }"
              :data-testid="'language-option-' + item.value"
            >
              <span class="lang-flag">{{ item.shortLabel }}</span>
              <span>{{ item.label }}</span>
              <el-icon v-if="localeStore.locale === item.value" class="lang-check"><Check /></el-icon>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 主题切换下拉菜单 -->
      <el-dropdown @command="handleThemeChange" trigger="click">
        <div class="theme-switcher">
          <el-icon><Sunny /></el-icon>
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

      <!-- 用户区域 - 点击头像进入个人中心 -->
      <div class="user-area">
        <!-- 点击头像直接进入个人中心 -->
        <div class="user-avatar-wrapper" @click="goToProfile">
          <el-avatar v-if="hasAvatar && userAvatarUrl" :size="36" class="user-avatar-img" :src="userAvatarUrl">
            <img :src="userAvatarUrl" alt="头像" />
          </el-avatar>
          <el-avatar v-else :size="36" class="user-avatar">
            {{ userAvatarText }}
          </el-avatar>
        </div>
        <span class="user-name">{{ userInfo.realName || userInfo.username }}</span>

        <!-- 下拉菜单 -->
        <el-dropdown @command="handleCommand" trigger="click">
          <el-icon class="user-arrow"><ArrowDown /></el-icon>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                {{ t('nav.profile') }}
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                {{ $t('auth.logout') }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'
import { ElMessage } from 'element-plus'
import {
  FullScreen,
  Bell,
  ArrowDown,
  User,
  SwitchButton,
  Sunny,
  Connection,
  Check
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const localeStore = useLocaleStore()

// 当前语言显示名
const currentLocaleLabel = computed(() => {
  const item = localeStore.availableLocales.find((l) => l.value === localeStore.locale)
  return item ? item.label : localeStore.locale
})

// 用户信息
const userInfo = computed(() => authStore.userInfo)

// 用户头像URL
const userAvatarUrl = computed(() => {
  const avatar = userInfo.value.avatar
  // 如果有头像URL且有效则返回，否则返回空字符串
  if (avatar && typeof avatar === 'string' && avatar.trim() !== '') {
    return avatar
  }
  return ''
})

// 用户头像文字（当没有头像URL时显示）
const userAvatarText = computed(() => {
  const name = userInfo.value.realName || userInfo.value.username || 'U'
  return name.charAt(0).toUpperCase()
})

// 是否有头像
const hasAvatar = computed(() => !!userAvatarUrl.value)

// 当前模块
const currentModule = computed(() => {
  const path = route.path
  if (path.startsWith('/contracts')) return t('menu.contracts')
  if (path.startsWith('/templates')) return t('menu.templates')
  if (path.startsWith('/approval')) return t('menu.approval')
  if (path.startsWith('/ai')) return t('menu.aiAssistant')
  if (path.startsWith('/reports')) return t('menu.reports')
  if (path.startsWith('/workflow')) return t('menu.workflow')
  if (path.startsWith('/system')) return t('menu.system')
  if (path.startsWith('/platform')) return t('menu.platform')
  return t('menu.dashboard')
})

// 当前页面
const currentPage = computed(() => {
  const path = route.path
  if (path.includes('/create')) return t('nav.create')
  if (path.includes('/edit')) return t('nav.edit')
  if (path.includes('/todo')) return t('approval.todo')
  if (path.includes('/done')) return t('approval.done')
  if (path.includes('/review')) return t('ai.review')
  if (path.includes('/history')) return t('nav.history')
  if (path.includes('/users')) return t('system.user')
  if (path.includes('/roles')) return t('system.role')
  if (path.includes('/departments')) return t('system.department')
  if (path.includes('/config')) return t('menu.config')
  if (path.includes('/logs')) return t('menu.logs')
  return ''
})

// 处理下拉菜单命令
async function handleCommand(command) {
  if (command === 'logout') {
    await authStore.logout()
    // 确保状态更新后再导航
    await nextTick()
    router.push('/login')
  } else if (command === 'profile') {
    router.push('/profile')
  }
}

// 处理主题切换
function handleThemeChange(themeName) {
  themeStore.setTheme(themeName)
  ElMessage.success(t('nav.themeSwitched', { name: themeName }))
}

// 处理语言切换
function handleLocaleChange(localeValue) {
  if (localeValue === localeStore.locale) return
  localeStore.setLocale(localeValue)
  const item = localeStore.availableLocales.find((l) => l.value === localeValue)
  ElMessage.success(t('nav.languageChanged', { name: item ? item.label : localeValue }))
}

// 点击头像进入个人中心
function goToProfile() {
  router.push('/profile')
}

// 点击通知图标进入消息列表
function goToMessages() {
  router.push('/messages')
}

// 切换全屏
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}
</script>

<style scoped>
/* 头部容器 */
.header {
  height: 64px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid #e5e7eb;
}

/* 左侧区域 */
.header-left {
  display: flex;
  align-items: center;
}

/* 右侧区域 */
.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 图标按钮 */
.header-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  cursor: pointer;
  color: #64748b;
  transition: all 0.2s;
}

.header-icon:hover {
  background: #f1f5f9;
  color: #409EFF;
}

/* 消息徽章 */
.badge :deep(.el-badge__content) {
  background: #ef4444;
}

/* 用户区域 */
.user-area {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px 4px 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.user-area:hover {
  background: #f1f5f9;
}

/* 头像包装器 - 可点击 */
.user-avatar-wrapper {
  cursor: pointer;
  transition: opacity 0.2s;
}

.user-avatar-wrapper:hover {
  opacity: 0.8;
}

.user-avatar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
}

.user-avatar-img {
  overflow: hidden;
  border-radius: 50%;
}

.user-avatar-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.user-name {
  font-size: 14px;
  color: #1e293b;
  font-weight: 500;
}

.user-arrow {
  color: #94a3b8;
  font-size: 12px;
}

/* 主题切换器 */
.theme-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  color: #64748b;
  transition: all 0.2s;
  font-size: 13px;
}

.theme-switcher:hover {
  background: #f1f5f9;
  color: var(--color-primary);
}

/* 语言切换器 */
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  color: #64748b;
  transition: all 0.2s;
  font-size: 13px;
}

.lang-switcher:hover {
  background: #f1f5f9;
  color: var(--color-primary);
}

.lang-name {
  font-weight: 500;
}

.lang-flag {
  display: inline-block;
  min-width: 28px;
  margin-right: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.lang-check {
  margin-left: 12px;
  color: var(--color-primary);
}

.active-lang {
  color: var(--color-primary) !important;
  font-weight: 500;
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

/* 当前主题高亮 */
.active-theme {
  color: var(--color-primary) !important;
  font-weight: 500;
  background: var(--color-primary-light) !important;
}
</style>
