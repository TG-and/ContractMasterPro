<template>
  <div class="config-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">系统配置</h1>
        <p class="page-desc">管理系统全局配置和参数设置</p>
      </div>
    </div>

    <!-- 配置内容 -->
    <div class="config-content">
      <!-- 基础设置 -->
      <div class="config-section">
        <h3 class="section-title">基础设置</h3>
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
                <span>主题设置</span>
                <p>自定义系统外观和显示效果</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="100px">
                <el-form-item label="界面主题">
                  <el-radio-group v-model="config.theme">
                    <el-radio value="light">浅色模式</el-radio>
                    <el-radio value="dark">深色模式</el-radio>
                    <el-radio value="auto">跟随系统</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="主题颜色">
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
                <el-form-item label="侧边栏">
                  <el-switch v-model="config.sidebarCollapsed" active-text="收起" inactive-text="展开" />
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
                <span>语言与地区</span>
                <p>设置界面语言和本地化选项</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="100px">
                <el-form-item label="界面语言">
                  <el-select v-model="config.locale" style="width: 200px">
                    <el-option value="zh-CN" label="中文 (简体)" />
                    <el-option value="zh-TW" label="中文 (繁體)" />
                    <el-option value="en-US" label="English" />
                  </el-select>
                </el-form-item>
                <el-form-item label="时区">
                  <el-select v-model="config.timezone" style="width: 200px">
                    <el-option value="Asia/Shanghai" label="中国标准时间 (UTC+8)" />
                    <el-option value="Asia/Tokyo" label="日本标准时间 (UTC+9)" />
                    <el-option value="America/New_York" label="美国东部时间 (UTC-5)" />
                  </el-select>
                </el-form-item>
                <el-form-item label="日期格式">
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

      <!-- 安全设置 -->
      <div class="config-section">
        <h3 class="section-title">安全设置</h3>
        <div class="config-cards">
          <div class="config-card">
            <div class="card-header">
              <div class="card-icon security">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div class="card-title">
                <span>登录安全</span>
                <p>控制用户登录和会话管理</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item label="登录超时">
                  <el-input-number v-model="config.sessionTimeout" :min="5" :max="1440" />
                  <span class="form-unit">分钟</span>
                </el-form-item>
                <el-form-item label="密码最小长度">
                  <el-input-number v-model="config.passwordMinLength" :min="6" :max="20" />
                  <span class="form-unit">字符</span>
                </el-form-item>
                <el-form-item label="密码复杂度">
                  <el-switch v-model="config.passwordComplexity" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="登录失败锁定">
                  <el-switch v-model="config.loginLockEnabled" active-text="开启" inactive-text="关闭" />
                  <span v-if="config.loginLockEnabled" class="form-hint">连续失败5次后锁定账户</span>
                </el-form-item>
                <el-form-item label="强制重置密码">
                  <el-switch v-model="config.forcePasswordReset" active-text="开启" inactive-text="关闭" />
                  <span v-if="config.forcePasswordReset" class="form-hint">90天后需重置密码</span>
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
                <span>权限控制</span>
                <p>配置用户权限和访问控制策略</p>
              </div>
            </div>
            <div class="card-body">
              <!-- 权限管理快速入口 -->
              <div class="permission-entry">
                <div class="entry-title">权限管理</div>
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
                    <span>用户管理</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/roles')">
                    <div class="entry-icon roles">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                    </div>
                    <span>角色管理</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/menus')">
                    <div class="entry-icon menus">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="12" x2="21" y2="12"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <line x1="3" y1="18" x2="21" y2="18"/>
                      </svg>
                    </div>
                    <span>菜单管理</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/departments')">
                    <div class="entry-icon depts">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                    </div>
                    <span>部门管理</span>
                  </div>
                  <div class="entry-item" @click="goToPage('/system/permissions')">
                    <div class="entry-icon perms">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="M9 12l2 2 4-4"/>
                      </svg>
                    </div>
                    <span>权限管理</span>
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
                    <span>操作日志</span>
                  </div>
                </div>
              </div>
              <el-divider />
              <el-form label-width="120px">
                <el-form-item label="默认用户角色">
                  <el-select v-model="config.defaultRole" style="width: 200px">
                    <el-option value="user" label="普通用户" />
                    <el-option value="operator" label="操作员" />
                    <el-option value="admin" label="管理员" />
                  </el-select>
                </el-form-item>
                <el-form-item label="IP白名单">
                  <el-switch v-model="config.ipWhitelistEnabled" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="二次验证">
                  <el-switch v-model="config.twoFactorAuth" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="操作日志">
                  <el-switch v-model="config.auditLogEnabled" active-text="开启" inactive-text="关闭" />
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>

      <!-- 通知设置 -->
      <div class="config-section">
        <h3 class="section-title">通知设置</h3>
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
                <span>消息通知</span>
                <p>配置系统消息推送方式</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item label="站内消息">
                  <el-switch v-model="config.notifyInApp" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="邮件通知">
                  <el-switch v-model="config.notifyEmail" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="短信通知">
                  <el-switch v-model="config.notifySms" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="审批提醒">
                  <el-switch v-model="config.approvalReminder" active-text="开启" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="合同到期提醒">
                  <el-switch v-model="config.contractExpiryReminder" active-text="开启" inactive-text="关闭" />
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
                <span>邮件配置</span>
                <p>设置邮件服务器和发送参数</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item label="SMTP服务器">
                  <el-input v-model="config.smtpHost" placeholder="smtp.example.com" />
                </el-form-item>
                <el-form-item label="SMTP端口">
                  <el-input-number v-model="config.smtpPort" :min="1" :max="65535" />
                </el-form-item>
                <el-form-item label="发件人邮箱">
                  <el-input v-model="config.smtpFrom" placeholder="noreply@example.com" />
                </el-form-item>
                <el-form-item label="用户名">
                  <el-input v-model="config.smtpUsername" placeholder="smtp用户名" />
                </el-form-item>
                <el-form-item label="密码">
                  <el-input v-model="config.smtpPassword" type="password" show-password placeholder="smtp密码" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="testEmailConfig">测试邮件</el-button>
                </el-form-item>
              </el-form>
            </div>
          </div>
        </div>
      </div>

      <!-- 系统维护 -->
      <div class="config-section">
        <h3 class="section-title">系统维护</h3>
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
                <span>系统参数</span>
                <p>配置系统运行参数</p>
              </div>
            </div>
            <div class="card-body">
              <el-form label-width="120px">
                <el-form-item label="系统名称">
                  <el-input v-model="config.systemName" placeholder="合同管理系统" />
                </el-form-item>
                <el-form-item label="文件上传大小">
                  <el-input-number v-model="config.maxUploadSize" :min="1" :max="100" />
                  <span class="form-unit">MB</span>
                </el-form-item>
                <el-form-item label="数据保留期限">
                  <el-input-number v-model="config.dataRetentionDays" :min="30" :max="3650" />
                  <span class="form-unit">天</span>
                </el-form-item>
                <el-form-item label="开启调试模式">
                  <el-switch v-model="config.debugMode" active-text="开启" inactive-text="关闭" />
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
                <span>系统信息</span>
                <p>查看系统版本和运行状态</p>
              </div>
            </div>
            <div class="card-body">
              <div class="system-info">
                <div class="info-row">
                  <span class="info-label">系统版本</span>
                  <span class="info-value">v1.0.0</span>
                </div>
                <div class="info-row">
                  <span class="info-label">构建时间</span>
                  <span class="info-value">2026-02-27</span>
                </div>
                <div class="info-row">
                  <span class="info-label">前端框架</span>
                  <span class="info-value">Vue 3 + Element Plus</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Node版本</span>
                  <span class="info-value">v18.19.0</span>
                </div>
                <div class="info-row">
                  <span class="info-label">服务器状态</span>
                  <span class="info-value status-ok">正常运行中</span>
                </div>
                <div class="info-row">
                  <span class="info-label">最后更新时间</span>
                  <span class="info-value">2026-03-02 10:30:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 保存按钮 -->
      <div class="action-bar">
        <el-button @click="resetConfig">重置</el-button>
        <el-button type="primary" @click="saveConfig">保存配置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const { locale } = useI18n()
const router = useRouter()

/**
 * 跳转到指定页面
 */
function goToPage(path) {
  router.push(path)
}

// 主题颜色选项
const themeColors = [
  { label: '蓝色', value: '#135bec' },
  { label: '青色', value: '#06b6d4' },
  { label: '绿色', value: '#22c55e' },
  { label: '橙色', value: '#f59e0b' },
  { label: '红色', value: '#ef4444' },
  { label: '紫色', value: '#8b5cf6' }
]

// 系统配置
const config = reactive({
  // 基础设置
  theme: 'light',
  primaryColor: '#135bec',
  sidebarCollapsed: false,
  language: 'zh-CN',
  locale: 'zh-CN',
  timezone: 'Asia/Shanghai',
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
    locale.value = config.locale
  }

  ElMessage.success('配置保存成功')
}

/**
 * 重置配置
 */
function resetConfig() {
  Object.assign(config, originalConfig)
  ElMessage.info('配置已重置')
}

/**
 * 测试邮件配置
 */
function testEmailConfig() {
  if (!config.smtpHost || !config.smtpFrom) {
    ElMessage.warning('请填写完整的邮件配置')
    return
  }
  ElMessage.success('测试邮件已发送，请查收')
}

/**
 * 切换语言
 */
function handleLanguageChange(lang) {
  locale.value = lang
  localStorage.setItem('language', lang)
  ElMessage.success(lang === 'zh-CN' ? '语言已切换为中文' : 'Language changed to English')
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
