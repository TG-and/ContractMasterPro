<template>
  <div class="login-page">
    <!-- 背景 -->
    <div class="bg-layer">
      <div class="bg-gradient"></div>
      <div class="bg-pattern"></div>
    </div>

    <div class="login-container">
      <!-- 左侧品牌区 -->
      <div class="brand-section">
        <div class="brand-content">
          <!-- Logo -->
          <div class="logo-wrapper">
            <div class="logo-icon">
              <svg viewBox="0 0 56 56" fill="none">
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#135bec"/>
                    <stop offset="100%" stop-color="#1d4ed8"/>
                  </linearGradient>
                </defs>
                <rect x="4" y="12" width="48" height="32" rx="8" fill="url(#logoGrad)"/>
                <path d="M16 24h24M16 32h16M16 40h20" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
                <circle cx="44" cy="20" r="8" fill="white" opacity="0.2"/>
                <path d="M41 20l2 2 4-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="logo-text-wrapper">
              <span class="logo-text">{{ t('auth.brandName') }}</span>
              <span class="logo-tagline">Enterprise Contract Management</span>
            </div>
          </div>

          <h1 class="brand-title">{{ t('auth.brandTitle') }}</h1>
          <p class="brand-desc">AI-Powered Contract Lifecycle Management</p>

          <!-- 特性列表 -->
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <span>{{ t('auth.featureLifecycle') }}</span>
            </div>
            <div class="feature-item">
              <div class="feature-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <span>{{ t('auth.featureApproval') }}</span>
            </div>
            <div class="feature-item">
              <div class="feature-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <span>{{ t('auth.featureAiRisk') }}</span>
            </div>
            <div class="feature-item">
              <div class="feature-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <span>{{ t('auth.featureSecurity') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录区 -->
      <div class="login-section">
        <div class="login-card">
          <div class="login-header">
            <h2>{{ t('auth.welcomeBack') }}</h2>
            <p>{{ t('auth.loginSubtitle') }}</p>
          </div>

          <form @submit.prevent="handleLogin" class="login-form">
            <div class="form-group">
              <label>{{ t('auth.username') }}</label>
              <div class="input-wrapper">
                <input
                  v-model="form.username"
                  type="text"
                  :placeholder="t('auth.usernamePlaceholder')"
                  class="form-input"
                  autocomplete="username"
                />
              </div>
            </div>

            <div class="form-group">
              <label>{{ t('auth.password') }}</label>
              <div class="input-wrapper">
                <input
                  v-model="form.password"
                  type="password"
                  :placeholder="t('auth.passwordPlaceholder')"
                  class="form-input"
                  autocomplete="current-password"
                />
              </div>
            </div>

            <div class="form-group" v-if="showCaptcha">
              <label>{{ t('auth.captcha') }}</label>
              <div class="captcha-wrapper">
                <input
                  v-model="form.captcha"
                  type="text"
                  :placeholder="t('auth.captchaPlaceholder')"
                  class="form-input captcha-input"
                  maxlength="4"
                />
                <div class="captcha-image" @click="refreshCaptcha" :title="t('auth.captchaRefresh')">
                  <img v-if="captchaImage" :src="captchaImage" :alt="t('auth.captchaAlt')" />
                  <span v-else class="captcha-loading">{{ t('common.loading') }}</span>
                </div>
              </div>
            </div>

            <div class="form-options">
              <label class="checkbox-wrapper">
                <input type="checkbox" v-model="rememberMe" />
                <span class="checkbox-box"></span>
                <span class="checkbox-label">{{ t('auth.rememberMe') }}</span>
              </label>
              <a href="#" class="forgot-link">{{ t('auth.forgotPassword') }}</a>
            </div>

            <button type="submit" class="login-btn" :disabled="loading">
              <span v-if="!loading">{{ t('auth.loginButton') }}</span>
              <span v-else class="loading-text">{{ t('auth.loggingIn') }}</span>
            </button>

            <button type="button" class="demo-btn" :disabled="demoLoading" @click="handleDemoLogin">
              {{ demoLoading ? t('auth.demoLoggingIn') : t('auth.demoLogin') }}
            </button>
          </form>

          <div class="login-footer">
            <div class="lang-switch">
              <button
                :class="['lang-btn', { active: currentLocale === 'zh-CN' }]"
                @click="switchLang('zh-CN')"
              >中文</button>
              <span class="lang-divider">·</span>
              <button
                :class="['lang-btn', { active: currentLocale === 'en-US' }]"
                @click="switchLang('en-US')"
              >English</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { useLocaleStore } from '@/stores/locale'
import { getCaptcha } from '@/api/auth'

const router = useRouter()
const { t } = useI18n()
const authStore = useAuthStore()
const localeStore = useLocaleStore()

const loading = ref(false)
const demoLoading = ref(false)
const rememberMe = ref(false)
const currentLocale = computed(() => localeStore.locale)

// 验证码相关
const showCaptcha = ref(false)
const captchaImage = ref('')
const captchaId = ref('')

const form = reactive({
  username: '',
  password: '',
  captcha: '',
  captchaId: ''
})

// 加载验证码
async function loadCaptcha() {
  try {
    const res = await getCaptcha()
    if (res.data) {
      showCaptcha.value = true
      captchaImage.value = res.data.image
      captchaId.value = res.data.id
      form.captchaId = res.data.id
    }
  } catch (error) {
    console.log('获取验证码失败，使用无验证码模式')
    showCaptcha.value = false
  }
}

// 刷新验证码
async function refreshCaptcha() {
  await loadCaptcha()
}

// 检查是否需要验证码（登录失败3次后显示）
let loginFailedCount = 0
async function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning(t('auth.usernamePasswordRequired'))
    return
  }

  // 如果需要验证码但没有输入
  if (showCaptcha.value && !form.captcha) {
    ElMessage.warning(t('auth.captchaRequired'))
    return
  }

  loading.value = true
  try {
    await authStore.login(form.username, form.password)
    ElMessage.success(t('auth.loginSuccess'))
    router.push('/')
  } catch (error) {
    ElMessage.error(error.message || t('auth.loginFailed'))
    // 登录失败后尝试显示验证码
    loginFailedCount++
    if (loginFailedCount >= 3) {
      await loadCaptcha()
    }
  } finally {
    loading.value = false
  }
}

// 「快速预览体验」= 使用内置只读演示账号做**真实登录**，拿到真实 JWT。
// 历史实现是纯前端假会话（mock token），进系统后所有 /api 都会 401，属于坏会话；
// 这里统一走真实登录，失败则明确报错，绝不进入没有 token 的假登录状态。
async function handleDemoLogin() {
  if (demoLoading.value) return
  demoLoading.value = true
  try {
    await authStore.login('demo', 'demo123')
    ElMessage.success(t('auth.demoSuccess'))
    router.push('/')
  } catch (error) {
    ElMessage.error(error.message || t('auth.demoFailed'))
  } finally {
    demoLoading.value = false
  }
}

function switchLang(lang) {
  localeStore.setLocale(lang)
}
</script>

<style scoped>
/* 页面容器 */
.login-page {
  min-height: 100vh;
  display: flex;
  position: relative;
  background: #f8fafc;
}

/* 背景 */
.bg-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.bg-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #2563eb 100%);
}

.bg-pattern {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

/* 主容器 */
.login-container {
  display: flex;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

/* 左侧品牌区 */
.brand-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.brand-content {
  max-width: 440px;
  color: white;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 48px;
}

.logo-icon {
  width: 56px;
  height: 56px;
}

.logo-icon svg {
  width: 100%;
  height: 100%;
}

.logo-text-wrapper {
  display: flex;
  flex-direction: column;
}

.logo-text {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #fff 0%, #e2e8f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-tagline {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  margin-top: 2px;
}

.brand-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 12px 0;
  line-height: 1.2;
}

.brand-desc {
  font-size: 16px;
  margin: 0 0 48px 0;
  opacity: 0.85;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 15px;
}

.feature-check {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-check svg {
  width: 14px;
  height: 14px;
}

/* 右侧登录区 */
.login-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: white;
}

.login-card {
  width: 100%;
  max-width: 400px;
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.login-header h2 {
  font-size: 28px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.login-header p {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

/* 表单 */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: #f8fafc;
  transition: all 0.2s;
  outline: none;
}

.form-input:focus {
  border-color: #135bec;
  background: white;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input::placeholder {
  color: #94a3b8;
}

/* 验证码 */
.captcha-wrapper {
  display: flex;
  gap: 12px;
}

.captcha-input {
  flex: 1;
}

.captcha-image {
  width: 120px;
  height: 48px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.captcha-image:hover {
  border-color: #135bec;
}

.captcha-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.captcha-loading {
  font-size: 12px;
  color: #94a3b8;
}

/* 表单选项 */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #64748b;
}

.checkbox-wrapper input {
  display: none;
}

.checkbox-box {
  width: 18px;
  height: 18px;
  border: 2px solid #cbd5e1;
  border-radius: 4px;
  transition: all 0.2s;
  position: relative;
}

.checkbox-wrapper input:checked + .checkbox-box {
  background: #135bec;
  border-color: #135bec;
}

.checkbox-wrapper input:checked + .checkbox-box::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.forgot-link {
  font-size: 13px;
  color: #135bec;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

/* 登录按钮 */
.login-btn {
  height: 48px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  color: white;
  background: #1e40af;
  cursor: pointer;
  transition: all 0.2s;
}

.login-btn:hover:not(:disabled) {
  background: #1e3a8a;
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-text {
  font-size: 14px;
}

/* 演示按钮 */
.demo-btn {
  height: 44px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.demo-btn:hover {
  border-color: #135bec;
  color: #135bec;
}

/* 登录页脚 */
.login-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: center;
}

.lang-switch {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lang-btn {
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  color: #64748b;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}

.lang-btn:hover {
  color: #1e293b;
}

.lang-btn.active {
  color: #135bec;
  font-weight: 500;
}

.lang-divider {
  color: #cbd5e1;
}

/* 响应式 */
@media (max-width: 900px) {
  .login-container {
    flex-direction: column;
  }

  .brand-section {
    padding: 48px 32px 32px;
  }

  .brand-title {
    font-size: 28px;
  }

  .login-section {
    padding: 32px 24px 48px;
  }
}
</style>
