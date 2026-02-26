<template>
  <div id="app" :class="themeClass">
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const themeClass = computed(() => themeStore.currentTheme)
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.element-plus {
  --el-color-primary: #409eff;
}

.ant-design-vue {
  --ant-primary-color: #1890ff;
}
</style>
