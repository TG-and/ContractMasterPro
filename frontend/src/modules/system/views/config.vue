<template>
  <div class="config-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.config.title') }}</h1>
        <p class="page-desc">{{ $t('system.config.pageDesc') }}</p>
      </div>
    </div>

    <!-- 配置内容 -->
    <div class="config-content">
      <!-- 基础设置 -->
      <div class="config-section">
        <h3 class="section-title">{{ $t('system.config.general') }}</h3>
        <div class="config-cards">
          <!-- 主题设置 -->
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon theme">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.theme.title') }}</span>
                <p>{{ $t('system.config.theme.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="100px">
                <el-form-item :label="$t('system.config.theme.interfaceTheme')">
                  <el-radio-group v-model="config.theme">
                    <el-radio value="light">{{ $t('system.config.theme.light') }}</el-radio>
                    <el-radio value="dark">{{ $t('system.config.theme.dark') }}</el-radio>
                    <el-radio value="auto">{{ $t('system.config.theme.auto') }}</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item :label="$t('system.config.theme.primaryColor')">
                  <div class="color-options">
                    <div
                      v-for="color in themeColors"
                      :key="color.value"
                      :class="['color-item', { active: config.primaryColor === color.value }]"
                      :style="{ background: color.value }"
                      @click="config.primaryColor = color.value"
                    >
                      <svg v-if="config.primaryColor === color.value" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                    </div>
                  </div>
                </el-form-item>
                <el-form-item :label="$t('system.config.theme.sidebar')">
                  <el-switch v-model="config.sidebarCollapsed" :active-text="$t('system.config.theme.collapse')" :inactive-text="$t('system.config.theme.expand')" />
                </el-form-item>
              </el-form>
            </div>
          </div>

          <!-- 语言设置 -->
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon language">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.locale.title') }}</span>
                <p>{{ $t('system.config.locale.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="100px">
                <el-form-item :label="$t('system.config.locale.interfaceLanguage')">
                  <el-select v-model="config.locale" style="width: 200px" @change="handleLanguageChange">
                    <el-option
                      v-for="item in localeStore.availableLocales"
                      :key="item.value"
                      :value="item.value"
                      :label="item.label"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('system.config.locale.timezone')">
                  <el-select v-model="config.timezone" filterable allow-create style="width: 200px">
                    <el-option v-for="tz in timezones" :key="tz" :value="tz" :label="tz" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('system.config.locale.dateFormat')">
                  <el-select v-model="config.dateFormat" style="width: 200px">
                    <el-option value="YYYY-MM-DD" label="2024-01-15" />
                    <el-option value="DD/MM/YYYY" label="15/01/2024" />
                    <el-option value="MM/DD/YYYY" label="01/15/2024" />
                  </el-select>
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>

      <!-- 全球化 / 币种管理 -->
      <div class="config-section">
        <h3 class="section-title">{{ $t('currency.title') }}</h3>
        <CurrencyManager />
      </div>

      <!-- 安全设置 -->
      <div class="config-section">
        <h3 class="section-title">{{ $t('system.config.security') }}</h3>
        <div class="config-cards">
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon security">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.loginSecurity.title') }}</span>
                <p>{{ $t('system.config.loginSecurity.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item :label="$t('system.config.loginSecurity.sessionTimeout')">
                  <el-input-number v-model="config.sessionTimeout" :min="5" :max="1440" />
                  <span class="form-unit">{{ $t('system.config.unitMinutes') }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.config.loginSecurity.passwordMinLength')">
                  <el-input-number v-model="config.passwordMinLength" :min="6" :max="20" />
                  <span class="form-unit">{{ $t('system.config.unitChars') }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.config.loginSecurity.passwordComplexity')">
                  <el-switch v-model="config.passwordComplexity" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.loginSecurity.loginLock')">
                  <el-switch v-model="config.loginLockEnabled" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                  <span v-if="config.loginLockEnabled" class="form-hint">{{ $t('system.config.loginSecurity.loginLockHint') }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.config.loginSecurity.forcePasswordReset')">
                  <el-switch v-model="config.forcePasswordReset" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                  <span v-if="config.forcePasswordReset" class="form-hint">{{ $t('system.config.loginSecurity.forcePasswordResetHint') }}</span>
                </el-form-item>
              </el-form>
            </div>
          </div>

          <div class="config-card">
            <div class="card-header">
              <div class="card-icon permission">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.permissionControl.title') }}</span>
                <p>{{ $t('system.config.permissionControl.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <!-- 权限管理快速入口 -->
              <div class="permission-entry">
                <div class="entry-title">{{ $t('system.permissions.title') }}</div>
                <div class="entry-grid">
                  <div class="entry-item" @click="goToPage('/system/users')">
                    <div class="entry-icon users">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.users.title') }}</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/roles')">
                    <div class="entry-icon roles">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.roles.title') }}</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/menus')">
                    <div class="entry-icon menus">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="12" x2="21" y2="12"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <line x1="3" y1="18" x2="21" y2="18"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.menus.title') }}</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/departments')">
                    <div class="entry-icon depts">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.departments.title') }}</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/permissions')">
                    <div class="entry-icon perms">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="M9 12l2 2 4-4"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.permissions.title') }}</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/logs')">
                    <div class="entry-icon logs">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10 9 9 9 8 9"/>
                      </svg>
                    </div>
                    <span>{{ $t('system.logs.title') }}</span>
                  </div>
                </div>
              </div>
              <el-divider />
              <el-form label-width="120px">
                <el-form-item :label="$t('system.config.permissionControl.defaultRole')">
                  <el-select v-model="config.defaultRole" style="width: 200px">
                    <el-option value="user" :label="$t('system.config.permissionControl.roleUser')" />
                    <el-option value="operator" :label="$t('system.config.permissionControl.roleOperator')" />
                    <el-option value="admin" :label="$t('system.config.permissionControl.roleAdmin')" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('system.config.permissionControl.ipWhitelist')">
                  <el-switch v-model="config.ipWhitelistEnabled" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.permissionControl.twoFactor')">
                  <el-switch v-model="config.twoFactorAuth" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.permissionControl.auditLog')">
                  <el-switch v-model="config.auditLogEnabled" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>

      <!-- 通知设置 -->
      <div class="config-section">
        <h3 class="section-title">{{ $t('system.config.notification') }}</h3>
        <div class="config-cards">
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon notification">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.notificationSettings.title') }}</span>
                <p>{{ $t('system.config.notificationSettings.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item :label="$t('system.config.notificationSettings.inApp')">
                  <el-switch v-model="config.notifyInApp" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.notificationSettings.email')">
                  <el-switch v-model="config.notifyEmail" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.notificationSettings.sms')">
                  <el-switch v-model="config.notifySms" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.notificationSettings.approvalReminder')">
                  <el-switch v-model="config.approvalReminder" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.notificationSettings.contractExpiry')">
                  <el-switch v-model="config.contractExpiryReminder" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
              </el-form>
            </div>
          </div>

          <div class="config-card">
            <div class="card-header">
              <div class="card-icon email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.mail.title') }}</span>
                <p>{{ $t('system.config.mail.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item :label="$t('system.config.mail.smtpHost')">
                  <el-input v-model="config.smtpHost" placeholder="smtp.example.com" />
                </el-form-item>
                <el-form-item :label="$t('system.config.mail.smtpPort')">
                  <el-input-number v-model="config.smtpPort" :min="1" :max="65535" />
                </el-form-item>
                <el-form-item :label="$t('system.config.mail.smtpFrom')">
                  <el-input v-model="config.smtpFrom" placeholder="noreply@example.com" />
                </el-form-item>
                <el-form-item :label="$t('system.config.mail.username')">
                  <el-input v-model="config.smtpUsername" :placeholder="$t('system.config.mail.usernamePlaceholder')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.mail.password')">
                  <el-input v-model="config.smtpPassword" type="password" show-password :placeholder="$t('system.config.mail.passwordPlaceholder')" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="testEmailConfig">{{ $t('system.config.mail.testEmail') }}</el-button>
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>

      <!-- 系统维护 -->
      <div class="config-section">
        <h3 class="section-title">{{ $t('system.config.maintenance') }}</h3>
        <div class="config-cards">
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon system">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.systemParams.title') }}</span>
                <p>{{ $t('system.config.systemParams.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item :label="$t('system.config.systemParams.systemName')">
                  <el-input v-model="config.systemName" :placeholder="$t('system.config.systemParams.systemNamePlaceholder')" />
                </el-form-item>
                <el-form-item :label="$t('system.config.systemParams.maxUploadSize')">
                  <el-input-number v-model="config.maxUploadSize" :min="1" :max="100" />
                  <span class="form-unit">MB</span>
                </el-form-item>
                <el-form-item :label="$t('system.config.systemParams.dataRetentionDays')">
                  <el-input-number v-model="config.dataRetentionDays" :min="30" :max="3650" />
                  <span class="form-unit">{{ $t('system.config.unitDays') }}</span>
                </el-form-item>
                <el-form-item :label="$t('system.config.systemParams.debugMode')">
                  <el-switch v-model="config.debugMode" :active-text="$t('system.config.on')" :inactive-text="$t('system.config.off')" />
                </el-form-item>
              </el-form>
            </div>
          </div>

          <div class="config-card">
            <div class="card-header">
              <div class="card-icon info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
              </div>
              <div class="card-title">
                <span>{{ $t('system.config.systemInfo.title') }}</span>
                <p>{{ $t('system.config.systemInfo.desc') }}</p>
              </div>
            </div>
            <div class="card-body">
              <div class="system-info">
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.version') }}</span>
                  <span class="info-value">v1.0.0</span>
                </div>
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.buildTime') }}</span>
                  <span class="info-value">2026-02-27</span>
                </div>
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.frontend') }}</span>
                  <span class="info-value">Vue 3 + Element Plus</span>
                </div>
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.nodeVersion') }}</span>
                  <span class="info-value">v18.19.0</span>
                </div>
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.serverStatus') }}</span>
                  <span class="info-value status-ok">{{ $t('system.config.systemInfo.running') }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">{{ $t('system.config.systemInfo.lastUpdated') }}</span>
                  <span class="info-value">2026-03-02 10:30:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 保存按钮 -->
      <div class="action-bar">
        <el-button @click="resetConfig">{{ $t('common.reset') }}</el-button>
        <el-button type="primary" @click="saveConfig">{{ $t('system.config.saveConfig') }}</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useLocaleStore } from '@/stores/locale'
import { COMMON_TIMEZONES } from '@/utils/format'
import CurrencyManager from '@/@platform/components/currency/CurrencyManager.vue'

const { t, locale } = useI18n()
const router = useRouter()
const localeStore = useLocaleStore()

// 时区选项（可扩展）
const timezones = ref(COMMON_TIMEZONES)

/**
 * 跳转到指定页面
 */
function goToPage(path) {
  router.push(path)
}

// 主题颜色选项
const themeColors = computed(() => [
  { label: t('system.config.theme.colorBlue'), value: '#135bec' },
  { label: t('system.config.theme.colorCyan'), value: '#06b6d4' },
  { label: t('system.config.theme.colorGreen'), value: '#22c55e' },
  { label: t('system.config.theme.colorOrange'), value: '#f59e0b' },
  { label: t('system.config.theme.colorRed'), value: '#ef4444' },
  { label: t('system.config.theme.colorPurple'), value: '#8b5cf6' }
])

// 系统配置
const config = reactive({
  // 基础设置
  theme: 'light',
  primaryColor: '#135bec',
  sidebarCollapsed: false,
  language: 'zh-CN',
  locale: localeStore.locale,
  timezone: localeStore.timezone,
  dateFormat: 'YYYY-MM-DD',

  // 安全设置
  sessionTimeout: 30,
  passwordMinLength: 8,
  passwordComplexity: true,
  loginLockEnabled: true,
  forcePasswordReset: false,
  defaultRole: 'user',
  ipWhitelistEnabled: false,
  twoFactorAuth: false,
  auditLogEnabled: true,

  // 通知设置
  notifyInApp: true,
  notifyEmail: true,
  notifySms: false,
  approvalReminder: true,
  contractExpiryReminder: true,

  // 邮件配置
  smtpHost: '',
  smtpPort: 465,
  smtpFrom: '',
  smtpUsername: '',
  smtpPassword: '',

  // 系统维护
  systemName: '合同管理系统',
  maxUploadSize: 50,
  dataRetentionDays: 365,
  debugMode: false
})

// 原始配置备份
const originalConfig = JSON.parse(JSON.stringify(config))

/**
 * 保存配置
 */
function saveConfig() {
  // 保存到本地存储
  localStorage.setItem('systemConfig', JSON.stringify(config))

  // 应用语言设置
  if (config.locale !== locale.value) {
    localeStore.setLocale(config.locale)
  }
  localeStore.setTimezone(config.timezone)

  ElMessage.success(t('system.config.saveSuccess'))
}

/**
 * 重置配置
 */
function resetConfig() {
  Object.assign(config, originalConfig)
  ElMessage.info(t('system.config.resetSuccess'))
}

/**
 * 测试邮件配置
 */
function testEmailConfig() {
  if (!config.smtpHost || !config.smtpFrom) {
    ElMessage.warning(t('system.config.mail.incomplete'))
    return
  }
  ElMessage.success(t('system.config.mail.testSent'))
}

/**
 * 切换语言
 */
function handleLanguageChange(lang) {
  config.locale = lang
  localeStore.setLocale(lang)
  ElMessage.success(lang === 'zh-CN' ? t('system.config.locale.switchedZh') : t('system.config.locale.switchedEn'))
}
</script>

<style scoped>
/* 页面容器 */
.config-page {
  max-width: 1200px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

/* 配置内容 */
.config-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* 配置区块 */
.config-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  padding-left: 12px;
  border-left: 4px solid #135bec;
}

/* 配置卡片容器 */
.config-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

/* 配置卡片 */
.config-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon svg {
  width: 24px;
  height: 24px;
}

.card-icon.theme {
  background: #e0e7ff;
  color: #135bec;
}

.card-icon.language {
  background: #dcfce7;
  color: #22c55e;
}

.card-icon.security {
  background: #fee2e2;
  color: #ef4444;
}

.card-icon.permission {
  background: #fef3c7;
  color: #f59e0b;
}

.card-icon.notification {
  background: #e0e7ff;
  color: #8b5cf6;
}

.card-icon.email {
  background: #d1fae5;
  color: #10b981;
}

.card-icon.system {
  background: #f1f5f9;
  color: #64748b;
}

.card-icon.info {
  background: #e0e7ff;
  color: #135bec;
}

.card-title {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-title span {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.card-title p {
  font-size: 13px;
  color: #64748b;
  margin: 0;
}

.card-body {
  padding: 20px;
}

/* 颜色选项 */
.color-options {
  display: flex;
  gap: 12px;
}

.color-item {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.color-item:hover {
  transform: scale(1.1);
}

.color-item.active {
  box-shadow: 0 0 0 3px white, 0 0 0 5px currentColor;
}

.color-item svg {
  width: 18px;
  height: 18px;
}

/* 表单辅助元素 */
.form-unit {
  margin-left: 8px;
  color: #64748b;
  font-size: 14px;
}

.form-hint {
  margin-left: 12px;
  color: #94a3b8;
  font-size: 13px;
}

/* 系统信息 */
.system-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  color: #64748b;
  font-size: 14px;
}

.info-value {
  color: #1e293b;
  font-weight: 500;
  font-size: 14px;
}

.info-value.status-ok {
  color: #22c55e;
}

/* 权限管理入口 */
.permission-entry {
  margin-bottom: 16px;
}

.entry-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 12px;
}

.entry-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
}

.entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  background: #f8fafc;
}

.entry-item:hover {
  background: #f1f5f9;
  transform: translateY(-2px);
}

.entry-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.entry-icon svg {
  width: 20px;
  height: 20px;
}

.entry-icon.users {
  background: #e0e7ff;
  color: #135bec;
}

.entry-icon.roles {
  background: #fef3c7;
  color: #f59e0b;
}

.entry-icon.menus {
  background: #dcfce7;
  color: #22c55e;
}

.entry-icon.depts {
  background: #fce7f3;
  color: #ec4899;
}

.entry-icon.logs {
  background: #e0e7ff;
  color: #8b5cf6;
}

.entry-icon.perms {
  background: #dbeafe;
  color: #0ea5e9;
}

.entry-item span {
  font-size: 12px;
  color: #64748b;
  text-align: center;
}

.entry-item:hover span {
  color: #1e293b;
}

/* 操作栏 */
.action-bar {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

/* 响应式 */
@media (max-width: 1024px) {
  .config-cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .page-title {
    font-size: 24px;
  }

  .action-bar {
    flex-direction: column;
  }

  .action-bar .el-button {
    width: 100%;
  }

  .entry-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
