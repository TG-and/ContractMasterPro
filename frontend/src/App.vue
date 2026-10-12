<template>
  <el-config-provider :locale="localeStore.elementLocale">
    <div id="app" :class="{ dark: themeStore.isDark }">
      <router-view />
    </div>
  </el-config-provider>
</template>

<script setup>
import { onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { useLocaleStore } from '@/stores/locale'

const themeStore = useThemeStore()
const localeStore = useLocaleStore()

onMounted(() => {
  themeStore.initTheme()
  localeStore.init()
})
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
</style>
