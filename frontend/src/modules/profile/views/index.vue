<template>
  <div class="profile-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <h1 class="page-title">个人中心</h1>
      <p class="page-desc">管理您的个人信息和账户设置</p>
    </div>

    <!-- 主要内容区 -->
    <div class="content-wrapper">
      <!-- 左侧：主要功能区 -->
      <div class="profile-main">
        <!-- Tab 标签页 -->
        <el-tabs v-model="activeTab" class="profile-tabs">
          <!-- 基本信息 -->
          <el-tab-pane label="基本信息" name="info">
            <div class="section-card">
              <div class="card-header">
                <h2 class="card-title">个人信息</h2>
                <div class="header-actions" v-if="isEditing">
                  <el-button size="small" @click="handleCancel">取消</el-button>
                  <el-button size="small" type="primary" @click="handleSave">保存</el-button>
                </div>
                <el-button size="small" v-else @click="isEditing = true">
                  <el-icon><Edit /></el-icon>
                  编辑资料
                </el-button>
              </div>
              <div class="profile-info">
                <!-- 头像区域 -->
                <div class="avatar-section">
                  <div class="avatar-large" v-if="hasAvatar && !isEditing">
                    <img :src="userAvatarUrl" alt="头像" />
                  </div>
                  <div class="avatar-large" v-else-if="formData.avatar && isEditing">
                    <img :src="formData.avatar" alt="头像" />
                  </div>
                  <div class="avatar-large" v-else>
                    {{ userAvatarText }}
                  </div>
                  <el-button size="small" text type="primary" @click="showAvatarPicker = true" v-if="isEditing">
                    更换头像
                  </el-button>
                </div>

                <!-- 头像选择器 -->
                <el-dialog v-model="showAvatarPicker" title="选择头像" width="500px">
                  <div class="avatar-picker">
                    <div
                      v-for="url in avatarOptions"
                      :key="url"
                      :class="['avatar-option', { selected: formData.avatar === url }]"
                      @click="selectAvatar(url)"
                    >
                      <img :src="url" alt="头像选项" />
                    </div>
                  </div>
                  <template #footer>
                    <el-button @click="showAvatarPicker = false">取消</el-button>
                    <el-button type="primary" @click="confirmAvatar">确认</el-button>
                  </template>
                </el-dialog>

                <!-- 信息表单 -->
                <el-form :model="formData" label-width="80px" class="info-form" v-if="isEditing">
                  <el-form-item label="用户名">
                    <el-input v-model="formData.username" />
                  </el-form-item>
                  <el-form-item label="姓名">
                    <el-input v-model="formData.realName" />
                  </el-form-item>
                  <el-form-item label="邮箱">
                    <el-input v-model="formData.email" />
                  </el-form-item>
                  <el-form-item label="手机">
                    <el-input v-model="formData.phone" />
                  </el-form-item>
                </el-form>

                <!-- 信息展示 -->
                <div class="info-grid" v-else>
                  <div class="info-item">
                    <span class="label">用户名</span>
                    <span class="value">{{ userInfo.username }}</span>
                  </div>
                  <div class="info-item">
                    <span class="label">姓名</span>
                    <span class="value">{{ userInfo.realName || '-' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="label">邮箱</span>
                    <span class="value">{{ userInfo.email || '-' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="label">手机号</span>
                    <span class="value">{{ userInfo.phone || '-' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="label">角色</span>
                    <el-tag :type="getRoleType(userInfo.role)">{{ getRoleText(userInfo.role) }}</el-tag>
                  </div>
                  <div class="info-item">
                    <span class="label">部门</span>
                    <span class="value">{{ userInfo.department || '-' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- 修改密码 -->
          <el-tab-pane label="修改密码" name="password">
            <div class="section-card">
              <div class="card-header">
                <h2 class="card-title">修改密码</h2>
              </div>
              <div class="password-form">
                <el-form
                  :model="passwordForm"
                  :rules="passwordRules"
                  ref="passwordFormRef"
                  label-width="120px"
                >
                  <el-form-item label="当前密码" prop="oldPassword">
                    <el-input
                      v-model="passwordForm.oldPassword"
                      type="password"
                      show-password
                      placeholder="请输入当前密码"
                    />
                  </el-form-item>
                  <el-form-item label="新密码" prop="newPassword">
                    <el-input
                      v-model="passwordForm.newPassword"
                      type="password"
                      show-password
                      placeholder="请输入新密码"
                    />
                  </el-form-item>
                  <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input
                      v-model="passwordForm.confirmPassword"
                      type="password"
                      show-password
                      placeholder="请再次输入新密码"
                    />
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary" @click="handleChangePassword" :loading="passwordLoading">
                      确认修改
                    </el-button>
                    <el-button @click="resetPasswordForm">重置</el-button>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-tab-pane>

          <!-- 登录日志 -->
          <el-tab-pane label="登录日志" name="logs">
            <div class="section-card">
              <div class="card-header">
                <h2 class="card-title">登录日志</h2>
                <el-button size="small" @click="loadLoginLogs" :loading="logsLoading">
                  <el-icon><Refresh /></el-icon>
                  刷新
                </el-button>
              </div>
              <div class="logs-table">
                <el-table :data="loginLogs" v-loading="logsLoading" stripe>
                  <el-table-column prop="loginTime" label="登录时间" width="180">
                    <template #default="{ row }">
                      {{ formatDateTime(row.loginTime) }}
                    </template>
                  </el-table-column>
                  <el-table-column prop="ipAddress" label="IP地址" width="150" />
                  <el-table-column prop="location" label="登录地点" />
                  <el-table-column prop="device" label="设备" width="120" />
                  <el-table-column prop="browser" label="浏览器" width="150" />
                  <el-table-column prop="status" label="状态" width="80">
                    <template #default="{ row }">
                      <el-tag :type="row.status === 'success' ? 'success' : 'danger'" size="small">
                        {{ row.status === 'success' ? '成功' : '失败' }}
                      </el-tag>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
              <!-- 分页 -->
              <div class="pagination-wrapper" v-if="logsTotal > 0">
                <el-pagination
                  v-model:current-page="logsPage"
                  v-model:page-size="logsPageSize"
                  :total="logsTotal"
                  :page-sizes="[10, 20, 50]"
                  layout="total, sizes, prev, pager, next, jumper"
                  @size-change="loadLoginLogs"
                  @current-change="loadLoginLogs"
                />
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 右侧：个人设置 -->
      <div class="profile-side">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">个人设置</h2>
          </div>
          <div class="settings-list">
            <!-- 主题设置 -->
            <div class="setting-item">
              <div class="setting-info">
                <el-icon><Sunny /></el-icon>
                <div>
                  <span class="setting-label">界面主题</span>
                  <span class="setting-desc">选择您喜欢的外观风格</span>
                </div>
              </div>
              <el-select v-model="settings.theme" @change="handleThemeChange" style="width: 120px">
                <el-option value="light" label="浅色模式" />
                <el-option value="dark" label="深色模式" />
              </el-select>
            </div>

            <!-- 语言设置 -->
            <div class="setting-item">
              <div class="setting-info">
                <el-icon><Reading /></el-icon>
                <div>
                  <span class="setting-label">界面语言</span>
                  <span class="setting-desc">选择系统显示语言</span>
                </div>
              </div>
              <el-select v-model="settings.language" @change="handleLanguageChange" style="width: 140px">
                <el-option value="zh-CN" label="中文 (简体)" />
                <el-option value="zh-TW" label="中文 (繁體)" />
                <el-option value="en-US" label="English" />
              </el-select>
            </div>

            <!-- 消息通知 -->
            <div class="setting-item">
              <div class="setting-info">
                <el-icon><Bell /></el-icon>
                <div>
                  <span class="setting-label">消息通知</span>
                  <span class="setting-desc">接收系统消息推送</span>
                </div>
              </div>
              <el-switch v-model="settings.notifyEnabled" @change="handleNotifyChange" />
            </div>

            <!-- 邮件通知 -->
            <div class="setting-item">
              <div class="setting-info">
                <el-icon><Message /></el-icon>
                <div>
                  <span class="setting-label">邮件通知</span>
                  <span class="setting-desc">通过邮件接收通知</span>
                </div>
              </div>
              <el-switch v-model="settings.emailNotify" @change="handleEmailNotifyChange" />
            </div>
          </div>
        </div>

        <!-- 工作统计 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">工作统计</h2>
          </div>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-value">{{ stats.pendingApproval }}</span>
              <span class="stat-label">待审批</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ stats.approved }}</span>
              <span class="stat-label">已审批</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ stats.myContracts }}</span>
              <span class="stat-label">我创建的</span>
            </div>
          </div>
        </div>

        <!-- 最近操作 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">最近操作</h2>
          </div>
          <div class="activity-list">
            <div
              v-for="(activity, index) in recentActivities"
              :key="index"
              class="activity-item"
            >
              <div class="activity-dot"></div>
              <div class="activity-content">
                <span class="activity-text">{{ activity.text }}</span>
                <span class="activity-time">{{ activity.time }}</span>
              </div>
            </div>
            <el-empty v-if="recentActivities.length === 0" description="暂无操作记录" :image-size="60" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, ElMessageBox } from 'element-plus'
import { changePassword as apiChangePassword, getLoginLogs } from '@/api/auth'
import {
  Edit,
  Refresh,
  Sunny,
  Reading,
  Bell,
  Message
} from '@element-plus/icons-vue'

const { t, locale } = useI18n()
const router = useRouter()
const authStore = useAuthStore()
const userInfo = computed(() => authStore.userInfo)

// Tab 标签页
const activeTab = ref('info')

// 编辑状态
const isEditing = ref(false)

// 头像相关
const userAvatarUrl = computed(() => userInfo.value.avatar || '')
const userAvatarText = computed(() => {
  const name = userInfo.value.realName || userInfo.value.username || 'U'
  return name.charAt(0).toUpperCase()
})
const hasAvatar = computed(() => !!userAvatarUrl.value)

// 表单数据
const formData = ref({
  username: '',
  realName: '',
  email: '',
  phone: '',
  avatar: ''
})

// 头像选择器
const avatarOptions = ref([
  'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=legal',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=avatar1',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=avatar2'
])
const showAvatarPicker = ref(false)

// 密码表单
const passwordFormRef = ref(null)
const passwordLoading = ref(false)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// 密码验证规则
const validateConfirmPassword = (rule, value, callback) => {
  if (value !== passwordForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const passwordRules = {
  oldPassword: [
    { required: true, message: '请输入当前密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

// 登录日志
const logsLoading = ref(false)
const loginLogs = ref([])
const logsPage = ref(1)
const logsPageSize = ref(10)
const logsTotal = ref(0)

// 个人设置
const settings = reactive({
  theme: localStorage.getItem('theme') || 'light',
  language: localStorage.getItem('language') || 'zh-CN',
  notifyEnabled: localStorage.getItem('notifyEnabled') !== 'false',
  emailNotify: localStorage.getItem('emailNotify') === 'true'
})

// 工作统计
const stats = reactive({
  pendingApproval: 0,
  approved: 0,
  myContracts: 0
})

// 最近操作
const recentActivities = ref([])

// 角色相关函数
function getRoleText(role) {
  const roles = {
    admin: '管理员',
    legal: '法务',
    business: '业务',
    operator: '操作员',
    user: '普通用户'
  }
  return roles[role] || '用户'
}

function getRoleType(role) {
  const types = {
    admin: 'danger',
    legal: 'warning',
    business: 'success',
    operator: 'info',
    user: ''
  }
  return types[role] || ''
}

// 保存用户信息
function handleSave() {
  const updatedInfo = {
    ...userInfo.value,
    ...formData.value
  }
  authStore.setUserInfo(updatedInfo)
  isEditing.value = false
  ElMessage.success('保存成功')
}

// 取消编辑
function handleCancel() {
  formData.value = {
    username: userInfo.value.username || '',
    realName: userInfo.value.realName || '',
    email: userInfo.value.email || '',
    phone: userInfo.value.phone || '',
    avatar: userInfo.value.avatar || ''
  }
  isEditing.value = false
}

// 选择头像
function selectAvatar(url) {
  formData.value.avatar = url
}

function confirmAvatar() {
  showAvatarPicker.value = false
}

// 修改密码
async function handleChangePassword() {
  try {
    await passwordFormRef.value.validate()
    passwordLoading.value = true

    await apiChangePassword({
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword
    })

    ElMessage.success('密码修改成功，请重新登录')
    resetPasswordForm()

    // 跳转到登录页
    setTimeout(async () => {
      await authStore.logout()
      router.push('/login')
    }, 1500)
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '密码修改失败')
    }
  } finally {
    passwordLoading.value = false
  }
}

// 重置密码表单
function resetPasswordForm() {
  passwordForm.oldPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
  passwordFormRef.value?.clearValidate()
}

// 加载登录日志
async function loadLoginLogs() {
  logsLoading.value = true
  try {
    const res = await getLoginLogs({
      page: logsPage.value,
      pageSize: logsPageSize.value
    })
    loginLogs.value = res.data || res.records || []
    logsTotal.value = res.total || loginLogs.length
  } catch (error) {
    // 使用模拟数据
    loginLogs.value = getMockLoginLogs()
    logsTotal.value = loginLogs.value.length
  } finally {
    logsLoading.value = false
  }
}

// 获取模拟登录日志
function getMockLoginLogs() {
  return [
    {
      loginTime: new Date(),
      ipAddress: '192.168.1.100',
      location: '中国 · 上海',
      device: 'Windows',
      browser: 'Chrome 120',
      status: 'success'
    },
    {
      loginTime: new Date(Date.now() - 86400000),
      ipAddress: '192.168.1.100',
      location: '中国 · 上海',
      device: 'Windows',
      browser: 'Chrome 120',
      status: 'success'
    },
    {
      loginTime: new Date(Date.now() - 172800000),
      ipAddress: '192.168.1.101',
      location: '中国 · 北京',
      device: 'MacOS',
      browser: 'Safari 17',
      status: 'success'
    },
    {
      loginTime: new Date(Date.now() - 259200000),
      ipAddress: '10.0.0.50',
      location: '中国 · 深圳',
      device: 'iPhone',
      browser: '微信浏览器',
      status: 'success'
    },
    {
      loginTime: new Date(Date.now() - 345600000),
      ipAddress: '192.168.1.100',
      location: '中国 · 上海',
      device: 'Windows',
      browser: 'Firefox 121',
      status: 'failed'
    }
  ]
}

// 格式化日期时间
function formatDateTime(date) {
  if (!date) return '-'
  const d = new Date(date)
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 主题设置
function handleThemeChange(value) {
  localStorage.setItem('theme', value)
  // 如果是深色模式，添加对应的class
  if (value === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  ElMessage.success('主题设置已更新')
}

// 语言设置
function handleLanguageChange(value) {
  locale.value = value
  localStorage.setItem('language', value)
  ElMessage.success('语言已切换')
}

// 消息通知设置
function handleNotifyChange(value) {
  localStorage.setItem('notifyEnabled', value)
}

// 邮件通知设置
function handleEmailNotifyChange(value) {
  localStorage.setItem('emailNotify', value)
}

// 加载工作统计
function loadStats() {
  // 模拟数据
  stats.pendingApproval = 12
  stats.approved = 45
  stats.myContracts = 28
}

// 加载最近操作
function loadRecentActivities() {
  recentActivities.value = [
    { text: '创建合同 软件开发服务合同', time: '2小时前' },
    { text: '审批通过 采购合同', time: '昨天' },
    { text: '上传合同附件', time: '3天前' }
  ]
}

// 初始化
onMounted(() => {
  formData.value = {
    username: userInfo.value.username || '',
    realName: userInfo.value.realName || '',
    email: userInfo.value.email || '',
    phone: userInfo.value.phone || '',
    avatar: userInfo.value.avatar || ''
  }

  loadLoginLogs()
  loadStats()
  loadRecentActivities()

  // 初始化语言
  settings.language = localStorage.getItem('language') || 'zh-CN'
  locale.value = settings.language

  // 初始化主题
  settings.theme = localStorage.getItem('theme') || 'light'
})
</script>

<style scoped>
.profile-page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
}

/* 标签页样式 */
.profile-tabs :deep(.el-tabs__header) {
  margin-bottom: 20px;
}

.profile-tabs :deep(.el-tabs__item) {
  font-size: 15px;
  font-weight: 500;
}

.section-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 8px;
}

/* 头像区域 */
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 600;
  color: white;
  overflow: hidden;
}

.avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 信息表单 */
.info-form {
  padding: 20px;
  max-width: 500px;
}

/* 信息网格 */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 20px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-item .label {
  font-size: 13px;
  color: #64748b;
}

.info-item .value {
  font-size: 14px;
  color: #1e293b;
}

/* 密码表单 */
.password-form {
  padding: 20px;
  max-width: 500px;
}

/* 头像选择器 */
.avatar-picker {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  padding: 10px;
}

.avatar-option {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid transparent;
  transition: all 0.2s;
}

.avatar-option:hover {
  border-color: #93c5fd;
  transform: scale(1.05);
}

.avatar-option.selected {
  border-color: #135bec;
}

.avatar-option img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 登录日志表格 */
.logs-table {
  padding: 0 20px 20px;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px;
  border-top: 1px solid #f1f5f9;
}

/* 个人设置 */
.settings-list {
  padding: 8px 0;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.setting-info .el-icon {
  font-size: 20px;
  color: #64748b;
}

.setting-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.setting-desc {
  display: block;
  font-size: 12px;
  color: #94a3b8;
}

/* 工作统计 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 20px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}

.stat-label {
  font-size: 12px;
  color: #94a3b8;
}

/* 最近操作 */
.activity-list {
  padding: 16px 20px;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding-bottom: 16px;
  position: relative;
}

.activity-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 16px;
  width: 2px;
  height: calc(100% - 16px);
  background: #f1f5f9;
}

.activity-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #135bec;
  flex-shrink: 0;
  margin-top: 4px;
}

.activity-content {
  display: flex;
  flex-direction: column;
}

.activity-text {
  font-size: 13px;
  color: #1e293b;
}

.activity-time {
  font-size: 12px;
  color: #94a3b8;
}

/* 响应式 */
@media (max-width: 1200px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }

  .profile-side {
    order: -1;
  }
}
</style>
