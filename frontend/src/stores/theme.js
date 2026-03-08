// 主题状态管理store
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // 从localStorage获取保存的主题设置，默认为Element Plus
  const currentTheme = ref(localStorage.getItem('theme') || 'ant-design-vue')

  // 计算属性：判断当前是否使用Element Plus
  const isElementPlus = computed(() => currentTheme.value === 'element-plus')

  // 设置主题
  function setTheme(theme) {
    currentTheme.value = theme
    localStorage.setItem('theme', theme)
  }

  // 切换主题
  function toggleTheme() {
    setTheme(isElementPlus.value ? 'ant-design-vue' : 'element-plus')
  }

  return {
    currentTheme,
    isElementPlus,
    setTheme,
    toggleTheme
  }
})
