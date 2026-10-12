<template>
  <div class="profile-page">
    <div class="page-header">
      <h1 class="page-title">{{ $t('profile.title') }}</h1>
      <p class="page-desc">{{ $t('profile.desc') }}</p>
    </div>

    <div class="content-wrapper">
      <!-- 左侧：个人信息 -->
      <div class="profile-main">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ $t('profile.basicInfo') }}</h2>
            <div class="header-actions" v-if="isEditing">
              <button class="btn-cancel" @click="handleCancel">{{ $t('common.cancel') }}</button>
              <button class="btn-save" @click="handleSave">{{ $t('common.save') }}</button>
            </div>
            <button class="btn-edit" @click="isEditing = !isEditing" v-else>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              {{ $t('profile.editProfile') }}
            </button>
          </div>
          <div class="profile-info">
            <div class="avatar-section">
              <div class="avatar-large" v-if="hasAvatar && !isEditing">
                <img :src="userAvatarUrl" :alt="$t('profile.avatarAlt')" />
              </div>
              <div class="avatar-large" v-else-if="formData.avatar && isEditing">
                <img :src="formData.avatar" :alt="$t('profile.avatarAlt')" />
              </div>
              <div class="avatar-large" v-else>
                {{ userInfo.realName?.charAt(0) || userInfo.username?.charAt(0) || 'U' }}
              </div>
              <button class="btn-change-avatar" @click="showAvatarPicker = true" v-if="isEditing">
                {{ $t('profile.changeAvatar') }}
              </button>
              <button class="btn-change-avatar" @click="isEditing = true" v-else>
                {{ $t('profile.editProfile') }}
              </button>
            </div>

            <!-- 头像选择器 -->
            <el-dialog v-model="showAvatarPicker" :title="$t('profile.chooseAvatar')" width="500px">
              <div class="avatar-picker">
                <div
                  v-for="url in avatarOptions"
                  :key="url"
                  :class="['avatar-option', { selected: formData.avatar === url }]"
                  @click="selectAvatar(url)"
                >
                  <img :src="url" :alt="$t('profile.avatarOptionAlt')" />
                </div>
              </div>
              <template #footer>
                <el-button @click="showAvatarPicker = false">{{ $t('common.cancel') }}</el-button>
                <el-button type="primary" @click="showAvatarPicker = false">{{ $t('common.confirm') }}</el-button>
              </template>
            </el-dialog>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">{{ $t('profile.username') }}</span>
                <input v-if="isEditing" v-model="formData.username" class="form-input" />
                <span v-else class="value">{{ userInfo.username }}</span>
              </div>
              <div class="info-item">
                <span class="label">{{ $t('profile.realName') }}</span>
                <input v-if="isEditing" v-model="formData.realName" class="form-input" />
                <span v-else class="value">{{ userInfo.realName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="label">{{ $t('profile.email') }}</span>
                <input v-if="isEditing" v-model="formData.email" class="form-input" />
                <span v-else class="value">{{ userInfo.email || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="label">{{ $t('profile.phone') }}</span>
                <input v-if="isEditing" v-model="formData.phone" class="form-input" />
                <span v-else class="value">{{ userInfo.phone || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="label">{{ $t('profile.role') }}</span>
                <span class="value role-badge">{{ getRoleText(userInfo.role) }}</span>
              </div>
              <div class="info-item">
                <span class="label">{{ $t('profile.department') }}</span>
                <span class="value">{{ userInfo.department || $t('profile.defaultDepartment') }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 安全设置 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ $t('profile.securitySettings') }}</h2>
          </div>
          <div class="security-list">
            <div class="security-item">
              <div class="security-info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <div>
                  <span class="security-title">{{ $t('profile.loginPassword') }}</span>
                  <span class="security-desc">{{ $t('profile.loginPasswordDesc') }}</span>
                </div>
              </div>
              <button class="btn-secondary" @click="handleChangePassword">{{ $t('profile.changePasswordBtn') }}</button>
            </div>
            <div class="security-item">
              <div class="security-info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
                </svg>
                <div>
                  <span class="security-title">{{ $t('profile.bindPhone') }}</span>
                  <span class="security-desc">{{ $t('profile.boundPhone', { phone: userInfo.phone || $t('profile.notBound') }) }}</span>
                </div>
              </div>
              <button class="btn-secondary" @click="handleChangePhone">{{ $t('profile.modify') }}</button>
            </div>
            <div class="security-item">
              <div class="security-info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16,17 21,12 16,7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                <div>
                  <span class="security-title">{{ $t('profile.logoutSection') }}</span>
                  <span class="security-desc">{{ $t('profile.logoutDesc') }}</span>
                </div>
              </div>
              <button class="btn-logout" @click="handleLogout">{{ $t('nav.logout') }}</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：统计 -->
      <div class="profile-side">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ $t('profile.workStats') }}</h2>
          </div>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-value">12</span>
              <span class="stat-label">{{ $t('profile.pendingApproval') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">45</span>
              <span class="stat-label">{{ $t('profile.approved') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">28</span>
              <span class="stat-label">{{ $t('profile.myCreated') }}</span>
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ $t('profile.recentOperations') }}</h2>
          </div>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-content">
                <span class="activity-text">{{ $t('profile.activityCreated') }}</span>
                <span class="activity-time">{{ $t('profile.timeTwoHoursAgo') }}</span>
              </div>
            </div>
            <div class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-content">
                <span class="activity-text">{{ $t('profile.activityApproved') }}</span>
                <span class="activity-time">{{ $t('profile.timeYesterday') }}</span>
              </div>
            </div>
            <div class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-content">
                <span class="activity-text">{{ $t('profile.activityUploaded') }}</span>
                <span class="activity-time">{{ $t('profile.timeThreeDaysAgo') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, ElMessageBox } from 'element-plus'

const { t } = useI18n()
const router = useRouter()
const authStore = useAuthStore()
const userInfo = computed(() => authStore.userInfo)
const isEditing = ref(false)

// 头像相关
const userAvatarUrl = computed(() => userInfo.value.avatar || '')
const hasAvatar = computed(() => !!userAvatarUrl.value)

// 表单数据
const formData = ref({
  username: '',
  realName: '',
  email: '',
  phone: '',
  avatar: ''
})

function getRoleText(role) {
  const roles = {
    admin: t('profile.roleAdmin'),
    legal: t('profile.roleLegal'),
    business: t('profile.roleBusiness'),
    demo: t('profile.roleDemo')
  }
  return roles[role] || t('profile.roleDefault')
}

// 保存用户信息
function handleSave() {
  // 更新本地store中的用户信息
  const updatedInfo = {
    ...userInfo.value,
    ...formData.value
  }
  authStore.setUserInfo(updatedInfo)
  isEditing.value = false
  ElMessage.success(t('profile.saveSuccess'))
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

function selectAvatar(url) {
  formData.value.avatar = url
  showAvatarPicker.value = false
}

// 修改密码
function handleChangePassword() {
  ElMessage.info(t('profile.changePasswordInProgress'))
}

// 修改手机号
function handleChangePhone() {
  ElMessage.info(t('profile.changePhoneInProgress'))
}

// 退出登录
async function handleLogout() {
  try {
    await ElMessageBox.confirm(t('profile.confirmLogout'), t('common.tip'), {
      confirmButtonText: t('common.ok'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    })
    await authStore.logout()
    router.push('/login')
  } catch (e) {
    // 用户取消
  }
}

onMounted(() => {
  formData.value = {
    username: userInfo.value.username || '',
    realName: userInfo.value.realName || '',
    email: userInfo.value.email || '',
    phone: userInfo.value.phone || '',
    avatar: userInfo.value.avatar || ''
  }
})
</script>

<style scoped>
.profile-page {
  max-width: 1200px;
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
  grid-template-columns: 1fr 320px;
  gap: 24px;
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

.btn-edit {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  color: #64748b;
  background: white;
  cursor: pointer;
}

.btn-edit svg { width: 14px; height: 14px; }
.btn-edit:hover { border-color: #135bec; color: #135bec; }

.header-actions {
  display: flex;
  gap: 8px;
}

.btn-cancel {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  color: #64748b;
  background: white;
  cursor: pointer;
}

.btn-cancel:hover {
  border-color: #135bec;
  color: #135bec;
}

.btn-save {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: white;
  background: #135bec;
  cursor: pointer;
}

.btn-save:hover {
  background: #2563eb;
}

.profile-info {
  padding: 20px;
}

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

.btn-change-avatar {
  font-size: 13px;
  color: #135bec;
  background: none;
  border: none;
  cursor: pointer;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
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

.role-badge {
  display: inline-block;
  padding: 2px 10px;
  background: #eff6ff;
  color: #135bec;
  border-radius: 12px;
  font-size: 12px;
}

.form-input {
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
}

/* 安全设置 */
.security-list {
  padding: 16px 20px;
}

.security-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
}

.security-item:last-child { border-bottom: none; }

.security-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.security-info svg {
  width: 24px;
  height: 24px;
  color: #64748b;
}

.security-title {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.security-desc {
  font-size: 12px;
  color: #94a3b8;
}

.btn-secondary {
  padding: 8px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  color: #64748b;
  background: white;
  cursor: pointer;
}

.btn-logout {
  padding: 8px 16px;
  border: 1px solid #fee2e2;
  border-radius: 6px;
  font-size: 13px;
  color: #ef4444;
  background: white;
  cursor: pointer;
}

.btn-logout:hover {
  background: #fee2e2;
  border-color: #ef4444;
}

/* 统计 */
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

/* 活动 */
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

@media (max-width: 1024px) {
  .content-wrapper { grid-template-columns: 1fr; }
}
</style>
