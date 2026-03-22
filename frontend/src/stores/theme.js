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

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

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

  // 初始化时应用保存的主题
  function initTheme() {
    applyTheme(currentTheme.value)
  }

  // 切换主题（用于兼容旧的toggleTheme调用）
  function toggleTheme() {
    const themeNames = Object.keys(themes)
    const currentIndex = themeNames.indexOf(currentThemeName.value)
    const nextIndex = (currentIndex + 1) % themeNames.length
    setTheme(themeNames[nextIndex])
  }

  return {
    currentThemeName,
    currentTheme,
    isDark,
    setTheme,
    initTheme,
    toggleTheme,
    themes
  }
})