<template>
  <div class="config-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-title">
        <h2>{{ $t('system.config') }}</h2>
      </div>
    </div>

    <!-- 配置内容 -->
    <div class="config-content">
      <!-- 主题设置 -->
      <el-card class="config-card">
        <template #header>
          <div class="card-header">
            <span>{{ $t('system.theme') }}</span>
          </div>
        </template>

        <el-form label-width="120px">
          <el-form-item label="当前主题">
            <el-radio-group v-model="currentTheme" @change="handleThemeChange">
              <el-radio value="element-plus">
                <div class="theme-option">
                  <span class="theme-name">Element Plus</span>
                  <span class="theme-desc">商务风格，稳重专业</span>
                </div>
              </el-radio>
              <el-radio value="ant-design-vue">
                <div class="theme-option">
                  <span class="theme-name">Ant Design Vue</span>
                  <span class="theme-desc">科技风格，现代简约</span>
                </div>
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 语言设置 -->
      <el-card class="config-card">
        <template #header>
          <div class="card-header">
            <span>语言设置</span>
          </div>
        </template>

        <el-form label-width="120px">
          <el-form-item label="界面语言">
            <el-select v-model="currentLocale" @change="handleLocaleChange" style="width: 200px">
              <el-option value="zh-CN" label="中文 (简体)" />
              <el-option value="en-US" label="English" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 系统信息 -->
      <el-card class="config-card">
        <template #header>
          <div class="card-header">
            <span>系统信息</span>
          </div>
        </template>

        <div class="system-info">
          <div class="info-item">
            <span class="info-label">系统版本</span>
            <span class="info-value">v1.0.0</span>
          </div>
          <div class="info-item">
            <span class="info-label">构建时间</span>
            <span class="info-value">2026-02-27</span>
          </div>
          <div class="info-item">
            <span class="info-label">前端框架</span>
            <span class="info-value">Vue 3 + Element Plus</span>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/stores/theme'
import { ElMessage } from 'element-plus'

const { locale } = useI18n()
const themeStore = useThemeStore()

// 当前主题
const currentTheme = ref(themeStore.currentTheme)
// 当前语言
const currentLocale = ref(locale.value)

/**
 * 切换主题
 * 更改系统主题并刷新页面使生效
 * @param {string} value - 主题名称
 */
function handleThemeChange(value) {
  themeStore.setTheme(value)
  ElMessage.success('主题切换成功，页面将刷新')
  setTimeout(() => location.reload(), 500)
}

/**
 * 切换语言
 * 更改界面语言并保存到本地存储
 * @param {string} value - 语言代码
 */
function handleLocaleChange(value) {
  locale.value = value
  localStorage.setItem('locale', value)
  ElMessage.success('语言切换成功')
}
</script>

<style scoped>
/* 页面容器 */
.config-container {
  max-width: 800px;
}

/* 页面头部 */
.page-header {
  margin-bottom: 24px;
}

.header-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

/* 配置内容 */
.config-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 配置卡片 */
.config-card {
  border-radius: 12px;
}

.card-header {
  font-weight: 600;
}

/* 主题选项 */
.theme-option {
  display: inline-flex;
  flex-direction: column;
  margin-right: 20px;
}

.theme-name {
  font-weight: 500;
  color: #1e293b;
}

.theme-desc {
  font-size: 12px;
  color: #64748b;
}

/* 系统信息 */
.system-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-item {
  display: flex;
  gap: 20px;
}

.info-label {
  width: 100px;
  color: #64748b;
}

.info-value {
  color: #1e293b;
  font-weight: 500;
}
</style>
