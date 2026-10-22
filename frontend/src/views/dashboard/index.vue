<template>
  <div class="dashboard-page">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">{{ $t('dashboard.greeting', { name: userName }) }}</h1>
        <p class="welcome-desc">{{ $t('dashboard.desc') }}</p>
      </div>
      <div class="quick-actions">
        <button class="action-btn primary" @click="handleCreateContract">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          {{ $t('dashboard.createContract') }}
        </button>
        <button class="action-btn config" @click="showWidgetConfig = true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          {{ $t('dashboard.layoutConfig') }}
        </button>
      </div>
    </div>

    <!-- Widget配置对话框 -->
    <el-dialog v-model="showWidgetConfig" :title="$t('dashboard.layoutConfig')" width="500px">
      <div class="widget-config">
        <p class="config-desc">{{ $t('dashboard.selectWidgets') }}</p>
        <div class="widget-toggles">
          <div
            v-for="widget in widgetDefinitions"
            :key="widget.key"
            class="widget-toggle"
          >
            <el-checkbox v-model="widget.visible">{{ widget.title }}</el-checkbox>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="resetWidgets">{{ $t('dashboard.restoreDefault') }}</el-button>
        <el-button type="primary" @click="saveWidgetConfig">{{ $t('common.save') }}</el-button>
      </template>
    </el-dialog>

    <!-- 统计卡片 -->
    <div class="stats-grid" v-if="widgets.stats.visible">
      <div class="stat-card" v-for="stat in statsCards" :key="stat.key">
        <div class="stat-icon" :class="stat.color">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" v-html="stat.icon"></svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stat.value }}</span>
          <span class="stat-label">{{ $t('dashboard.' + stat.labelKey) }}</span>
        </div>
      </div>
    </div>

    <!-- 主要内容区 - 可配置 -->
    <div class="main-grid">
      <!-- 待办任务 -->
      <div class="card todo-card" v-if="widgets.todo.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            {{ $t('dashboard.todoTasks') }}
          </h3>
          <router-link to="/approval/todo" class="card-link">{{ $t('dashboard.viewAll') }}</router-link>
        </div>
        <div class="todo-list">
          <div class="todo-item" v-for="item in todoList" :key="item.id">
            <div class="todo-priority" :class="item.priority"></div>
            <div class="todo-content">
              <span class="todo-title">{{ item.title }}</span>
              <span class="todo-meta">{{ item.type }} · {{ item.time }}</span>
            </div>
            <button class="todo-action" @click="handleApprove(item)">{{ $t('dashboard.handleAction') }}</button>
          </div>
          <div class="empty-state" v-if="todoList.length === 0">
            <p>{{ $t('dashboard.noTasks') }}</p>
          </div>
        </div>
      </div>

      <!-- 最近合同 -->
      <div class="card recent-card" v-if="widgets.recentContracts.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            {{ $t('dashboard.recentContracts') }}
          </h3>
          <router-link to="/contracts" class="card-link">{{ $t('dashboard.viewAll') }}</router-link>
        </div>
        <div class="contract-list">
          <div class="contract-item" v-for="item in recentContracts" :key="item.id">
            <div class="contract-info">
              <span class="contract-title">{{ item.title }}</span>
              <span class="contract-no">{{ item.no }}</span>
            </div>
            <div class="contract-status" :class="item.status">{{ item.statusText }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部区域 - 可配置 -->
    <div class="bottom-grid">
      <!-- 合同类型分布 -->
      <div class="card chart-card" v-if="widgets.chart.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
            {{ $t('dashboard.contractTypeDistribution') }}
          </h3>
        </div>
        <div class="chart-placeholder">
          <div class="chart-bars">
            <div class="bar-item" v-for="(item, index) in typeStats" :key="index">
              <div class="bar" :style="{ height: item.percent + '%' }"></div>
              <span class="bar-label">{{ item.name }}</span>
              <span class="bar-value">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 快捷入口 -->
      <div class="card shortcut-card" v-if="widgets.shortcuts.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            {{ $t('dashboard.shortcuts') }}
          </h3>
        </div>
        <div class="shortcut-grid">
          <router-link to="/templates" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M3 9h18M9 21V9"/>
              </svg>
            </div>
            <span>{{ $t('dashboard.templates') }}</span>
          </router-link>
          <router-link to="/ai/review" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <span>{{ $t('dashboard.aiReview') }}</span>
          </router-link>
          <router-link to="/reports" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <span>{{ $t('dashboard.statisticsReport') }}</span>
          </router-link>
          <router-link to="/workflow/designer" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
              </svg>
            </div>
            <span>{{ $t('dashboard.processDesign') }}</span>
          </router-link>
        </div>
      </div>

      <!-- 合同到期提醒 -->
      <div class="card reminder-card" v-if="widgets.reminder.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {{ $t('dashboard.expiryReminder') }}
          </h3>
        </div>
        <div class="reminder-list">
          <div class="reminder-item" v-for="item in expiringContracts" :key="item.id">
            <div class="reminder-info">
              <span class="reminder-title">{{ item.title }}</span>
              <span class="reminder-date">{{ $t('dashboard.dueDate', { date: item.endDate }) }}</span>
            </div>
            <el-tag size="small" :type="item.daysLeft <= 7 ? 'danger' : 'warning'">
              {{ $t('dashboard.daysLeft', { days: item.daysLeft }) }}
            </el-tag>
          </div>
        </div>
      </div>

      <!-- 合同待办（即将到期义务 / 已逾期义务 / 即将到期合同） -->
      <div class="card contract-todo-card" v-if="widgets.contractTodo.visible" data-testid="contract-todo-card">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            {{ $t('obligation.todo.title') }}
          </h3>
          <router-link to="/contracts" class="card-link">{{ $t('dashboard.viewAll') }}</router-link>
        </div>
        <el-tabs v-model="contractTodoTab" class="contract-todo-tabs">
          <el-tab-pane
            :label="`${$t('obligation.todo.upcomingObligations')} (${contractTodo.upcomingObligations.length})`"
            name="obligations"
          >
            <div class="todo-mini-list">
              <div
                class="todo-mini-item"
                v-for="item in contractTodo.upcomingObligations"
                :key="'uo-' + item.id"
              >
                <span class="mini-title">{{ item.title }}</span>
                <span class="mini-meta">{{ item.dueDate }}</span>
              </div>
              <div class="empty-state" v-if="contractTodo.upcomingObligations.length === 0">
                <p>{{ $t('obligation.todo.empty') }}</p>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane
            :label="`${$t('obligation.todo.overdueObligations')} (${contractTodo.overdueObligations.length})`"
            name="overdue"
          >
            <div class="todo-mini-list">
              <div
                class="todo-mini-item overdue"
                v-for="item in contractTodo.overdueObligations"
                :key="'oo-' + item.id"
              >
                <span class="mini-title">{{ item.title }}</span>
                <span class="mini-meta">{{ item.dueDate }}</span>
              </div>
              <div class="empty-state" v-if="contractTodo.overdueObligations.length === 0">
                <p>{{ $t('obligation.todo.empty') }}</p>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane
            :label="`${$t('obligation.todo.upcomingRenewals')} (${contractTodo.upcomingRenewals.length})`"
            name="renewals"
          >
            <div class="todo-mini-list">
              <div
                class="todo-mini-item"
                v-for="item in contractTodo.upcomingRenewals"
                :key="'ur-' + item.id"
              >
                <span class="mini-title">{{ $t('contract.no') }} #{{ item.contractId }}</span>
                <span class="mini-meta">{{ item.expiryDate }}</span>
              </div>
              <div class="empty-state" v-if="contractTodo.upcomingRenewals.length === 0">
                <p>{{ $t('obligation.todo.empty') }}</p>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 最近操作 -->
      <div class="card activity-card" v-if="widgets.activity.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            {{ $t('dashboard.recentOperations') }}
          </h3>
        </div>
        <div class="activity-list">
          <div class="activity-item" v-for="(item, index) in recentActivities" :key="index">
            <div class="activity-dot"></div>
            <div class="activity-content">
              <span class="activity-text">{{ item.action }}</span>
              <span class="activity-time">{{ item.time }}</span>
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
import { ElMessage } from 'element-plus'
import { getContractStats, getContractTypeDistribution, getExpiringContracts } from '@/modules/contract/api'
import { getUpcomingObligations, getOverdueObligations, getUpcomingRenewals } from '@/modules/contract/api'
import { getTodoList } from '@/modules/approval/api'
import request from '@/utils/request'

const { t } = useI18n()
const router = useRouter()
const authStore = useAuthStore()
const showWidgetConfig = ref(false)

const userName = computed(() => {
  return authStore.userInfo.realName || authStore.userInfo.username || t('dashboard.userFallback')
})

// Widget定义
const defaultWidgets = {
  stats: { visible: true },
  todo: { visible: true },
  recentContracts: { visible: true },
  chart: { visible: true },
  shortcuts: { visible: true },
  reminder: { visible: true },
  activity: { visible: true },
  contractTodo: { visible: true }
}

const widgets = ref({ ...defaultWidgets })

// Widget定义列表（用于配置对话框）
const widgetDefinitions = computed(() => {
  return Object.entries(widgets.value).map(([key, value]) => ({
    key,
    title: t(`dashboard.widget.${key}`),
    visible: value.visible
  }))
})

// 从localStorage加载配置
function loadWidgetConfig() {
  const saved = localStorage.getItem('dashboardWidgets')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      widgets.value = { ...defaultWidgets, ...parsed }
    } catch (e) {
      console.warn('加载Widget配置失败', e)
    }
  }
}

// 保存配置到localStorage
function saveWidgetConfig() {
  localStorage.setItem('dashboardWidgets', JSON.stringify(widgets.value))
  showWidgetConfig.value = false
  ElMessage.success(t('dashboard.layoutSaved'))
}

// 恢复默认
function resetWidgets() {
  widgets.value = { ...defaultWidgets }
  localStorage.removeItem('dashboardWidgets')
  showWidgetConfig.value = false
  ElMessage.success(t('dashboard.layoutReset'))
}

// 统计数据
const statsCards = ref([
  { key: 'total', labelKey: 'totalContracts', value: 156, color: 'blue', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
  { key: 'pending', labelKey: 'pendingApproval', value: 8, color: 'orange', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
  { key: 'approved', labelKey: 'approved', value: 124, color: 'green', icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
  { key: 'expiring', labelKey: 'expiring', value: 5, color: 'purple', icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
])

const stats = ref({
  total: 156,
  pending: 8,
  approved: 124,
  expiring: 5
})

// 待办任务
const todoList = ref([
  { id: 1, title: t('dashboard.mock.todo1Title'), type: t('dashboard.mock.todo1Type'), priority: 'high', time: t('dashboard.time.hoursAgo', { count: 2 }) },
  { id: 2, title: t('dashboard.mock.todo2Title'), type: t('dashboard.mock.todo2Type'), priority: 'medium', time: t('dashboard.time.hoursAgo', { count: 5 }) },
  { id: 3, title: t('dashboard.mock.todo3Title'), type: t('dashboard.mock.todo3Type'), priority: 'low', time: t('dashboard.time.yesterday') }
])

// 最近合同
const recentContracts = ref([
  { id: 1, title: t('dashboard.mock.contract1'), no: 'CTR-20260227001', status: 'approved', statusText: t('dashboard.status.approved') },
  { id: 2, title: t('dashboard.mock.contract2'), no: 'CTR-20260227002', status: 'pending', statusText: t('dashboard.status.pending') },
  { id: 3, title: t('dashboard.mock.contract3'), no: 'CTR-20260227003', status: 'draft', statusText: t('dashboard.status.draft') }
])

// 合同类型统计
const typeStats = ref([
  { name: t('dashboard.mock.typeService'), value: 45, percent: 80 },
  { name: t('dashboard.mock.typePurchase'), value: 38, percent: 65 },
  { name: t('dashboard.mock.typeLease'), value: 28, percent: 50 },
  { name: t('dashboard.mock.typeLabor'), value: 18, percent: 30 }
])

// 即将到期合同
const expiringContracts = ref([
  { id: 1, title: t('dashboard.mock.expiring1'), endDate: '2026-03-05', daysLeft: 5 },
  { id: 2, title: t('dashboard.mock.expiring2'), endDate: '2026-03-15', daysLeft: 15 },
  { id: 3, title: t('dashboard.mock.expiring3'), endDate: '2026-03-20', daysLeft: 20 }
])

// 合同待办（即将到期义务 / 已逾期义务 / 即将到期合同）
const contractTodoTab = ref('obligations')
const contractTodo = ref({
  upcomingObligations: [],
  overdueObligations: [],
  upcomingRenewals: []
})

function asList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.content)) return res.content
  if (Array.isArray(res?.data)) return res.data
  return []
}

async function loadContractTodo() {
  try {
    const [upcomingObligations, overdueObligations, upcomingRenewals] = await Promise.all([
      getUpcomingObligations(30),
      getOverdueObligations(),
      getUpcomingRenewals()
    ])
    contractTodo.value = {
      upcomingObligations: asList(upcomingObligations),
      overdueObligations: asList(overdueObligations),
      upcomingRenewals: asList(upcomingRenewals)
    }
  } catch (error) {
    console.error('加载合同待办失败:', error)
  }
}

// 最近操作
const recentActivities = ref([])

// 加载最近操作日志
async function loadRecentActivities() {
  try {
    const res = await request.get('/system/logs', { params: { page: 0, size: 5 } })
    const logs = res.content || res.data?.content || []
    recentActivities.value = logs.map(log => ({
      action: `${log.action || t('dashboard.logActionFallback')}: ${log.description || ''}`.trim(),
      time: formatTimeAgo(log.createdAt)
    }))
  } catch (error) {
    console.error('加载最近操作失败:', error)
    // 如果失败，使用空数组
    recentActivities.value = []
  }
}

function handleCreateContract() {
  router.push('/contracts/create')
}

function handleApprove(item) {
  router.push('/approval/todo')
}

// 加载统计数据
async function loadStats() {
  try {
    const statsData = await getContractStats()
    // 后端返回格式: { totalCount, statusCount: { approved, draft, pending, ... }, expiringCount, ... }
    const total = statsData.totalCount || 0
    const pending = (statsData.statusCount?.pending || 0) + (statsData.statusCount?.reviewing || 0)
    const approved = statsData.statusCount?.approved || 0
    const expiring = statsData.expiringCount || 0

    stats.value = {
      total,
      pending,
      approved,
      expiring
    }
    // 更新统计卡片
    statsCards.value = [
      { key: 'total', labelKey: 'totalContracts', value: total, color: 'blue', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
      { key: 'pending', labelKey: 'pendingApproval', value: pending, color: 'orange', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
      { key: 'approved', labelKey: 'approved', value: approved, color: 'green', icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
      { key: 'expiring', labelKey: 'expiring', value: expiring, color: 'purple', icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
    ]
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

// 加载待办任务
async function loadTodoList() {
  try {
    const response = await getTodoList({ page: 0, size: 5 })
    // 后端返回格式: [{ id, name, assignee, createTime, variables: { contractTitle, contractType } }]
    const items = response.content || response.data || response || []
    todoList.value = items.map(item => ({
      id: item.id,
      title: item.variables?.contractTitle || item.name || t('dashboard.taskFallback'),
      type: item.variables?.contractType || t('dashboard.contractApprovalType'),
      priority: item.priority >= 50 ? 'high' : 'medium',
      time: formatTimeAgo(item.createTime)
    }))
  } catch (error) {
    console.error('加载待办任务失败:', error)
  }
}

// 加载最近合同
async function loadRecentContracts() {
  try {
    const { getContractList } = await import('@/modules/contract/api')
    const response = await getContractList({ page: 0, size: 5 })
    const items = response.content || response.data || response || []
    recentContracts.value = items.map(item => ({
      id: item.id,
      title: item.title,
      no: item.contractNo || item.no,
      status: item.status,
      statusText: getStatusText(item.status)
    }))
  } catch (error) {
    console.error('加载最近合同失败:', error)
  }
}

// 加载合同类型分布
async function loadTypeStats() {
  try {
    const data = await getContractTypeDistribution()
    // 后端返回格式: [{ type: "采购合同", count: 2, totalAmount: 243000 }]
    const maxValue = Math.max(...data.map(item => item.count), 1)
    typeStats.value = data.map(item => ({
      name: item.type,
      value: item.count,
      percent: (item.count / maxValue) * 100
    }))
  } catch (error) {
    console.error('加载类型分布失败:', error)
  }
}

// 加载到期提醒
async function loadExpiringContracts() {
  try {
    const data = await getExpiringContracts(30)
    expiringContracts.value = data.map(item => ({
      id: item.id,
      title: item.title,
      endDate: item.endDate,
      daysLeft: item.daysLeft || calculateDaysLeft(item.endDate)
    }))
  } catch (error) {
    console.error('加载到期提醒失败:', error)
  }
}

// 格式化相对时间
function formatTimeAgo(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) return t('dashboard.time.minutesAgo', { count: diffMins })
  if (diffHours < 24) return t('dashboard.time.hoursAgo', { count: diffHours })
  if (diffDays < 7) return t('dashboard.time.daysAgo', { count: diffDays })
  return t('dashboard.time.weeksAgo', { count: Math.floor(diffDays / 7) })
}

// 计算距离天数
function calculateDaysLeft(endDate) {
  if (!endDate) return 0
  const now = new Date()
  const end = new Date(endDate)
  const diffMs = end - now
  return Math.ceil(diffMs / 86400000)
}

// 获取状态文本
function getStatusText(status) {
  const statusMap = {
    draft: t('dashboard.status.draft'),
    pending: t('dashboard.status.pending'),
    reviewing: t('dashboard.status.reviewing'),
    approved: t('dashboard.status.approved'),
    rejected: t('dashboard.status.rejected'),
    terminated: t('dashboard.status.terminated'),
    completed: t('dashboard.status.completed'),
    archived: t('dashboard.status.archived')
  }
  return statusMap[status] || status
}

onMounted(async () => {
  loadWidgetConfig()
  // 并行加载所有数据
  await Promise.all([
    loadStats(),
    loadTodoList(),
    loadRecentContracts(),
    loadTypeStats(),
    loadExpiringContracts(),
    loadRecentActivities(),
    loadContractTodo()
  ])
})
</script>

<style scoped>
.dashboard-page {
  max-width: 1400px;
  margin: 0 auto;
}

/* 欢迎区域 */
.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.welcome-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 8px 0;
}

.welcome-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin: 0;
}

.quick-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn svg {
  width: 16px;
  height: 16px;
}

.action-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.action-btn.primary {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.action-btn.primary:hover {
  opacity: 0.9;
}

.action-btn.config {
  background: var(--color-primary-light);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.action-btn.config:hover {
  background: var(--color-primary);
  color: white;
}

/* Widget配置 */
.widget-config {
  padding: 10px 0;
}

.config-desc {
  color: var(--color-text-secondary);
  margin-bottom: 16px;
}

.widget-toggles {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.widget-toggle {
  padding: 8px 12px;
  background: var(--color-bg-page);
  border-radius: 6px;
}

/* 统计卡片 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--color-bg-card);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transition: all 0.2s;
}

.stat-card:hover {
  box-shadow: var(--shadow-md);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon svg {
  width: 22px;
  height: 22px;
}

.stat-icon.blue { background: var(--color-primary-light); color: var(--color-primary); }
.stat-icon.orange { background: rgba(245, 124, 0, 0.1); color: #f57c00; }
.stat-icon.green { background: rgba(46, 125, 50, 0.1); color: #2e7d32; }
.stat-icon.purple { background: rgba(124, 77, 255, 0.1); color: #7c4dff; }

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
}

/* 主要内容区 */
.main-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.card {
  background: var(--color-bg-card);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-icon {
  width: 18px;
  height: 18px;
  color: var(--color-primary);
}

.card-link {
  font-size: 13px;
  color: var(--color-primary);
  text-decoration: none;
}

.card-link:hover {
  text-decoration: underline;
}

/* 待办任务 */
.todo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-bg-page);
  border-radius: 8px;
  transition: all 0.2s;
}

.todo-item:hover {
  background: var(--color-primary-light);
}

.todo-priority {
  width: 4px;
  height: 40px;
  border-radius: 2px;
}

.todo-priority.high { background: var(--color-danger); }
.todo-priority.medium { background: var(--color-warning); }
.todo-priority.low { background: var(--color-success); }

.todo-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.todo-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.todo-meta {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.todo-action {
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: white;
  background: var(--color-primary);
  cursor: pointer;
  transition: all 0.2s;
}

.todo-action:hover {
  opacity: 0.9;
}

/* 最近合同 */
.contract-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contract-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: var(--color-bg-page);
  border-radius: 8px;
  transition: all 0.2s;
}

.contract-item:hover {
  background: var(--color-primary-light);
}

.contract-info {
  display: flex;
  flex-direction: column;
}

.contract-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.contract-no {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.contract-status {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.contract-status.approved { background: rgba(46, 125, 50, 0.1); color: #2e7d32; }
.contract-status.pending { background: rgba(245, 124, 0, 0.1); color: #f57c00; }
.contract-status.draft { background: var(--color-bg-page); color: var(--color-text-secondary); }
.contract-status.reviewing { background: rgba(99, 102, 241, 0.1); color: #6366f1; }
.contract-status.rejected { background: rgba(245, 124, 0, 0.1); color: #f56c6c; }

/* 底部区域 */
.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

/* 图表卡片 */
.chart-bars {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 160px;
  padding-top: 20px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.bar {
  width: 40px;
  background: linear-gradient(180deg, var(--color-primary), #1d4ed8);
  border-radius: 4px 4px 0 0;
  transition: all 0.3s;
}

.bar-label {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.bar-value {
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-primary);
}

/* 快捷入口 */
.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.shortcut-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background: var(--color-bg-page);
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.2s;
}

.shortcut-item:hover {
  background: var(--color-primary-light);
}

.shortcut-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.shortcut-icon svg {
  width: 20px;
  height: 20px;
  color: var(--color-primary);
}

.shortcut-item span {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-primary);
}

/* 到期提醒 */
.reminder-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.reminder-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: var(--color-bg-page);
  border-radius: 8px;
  transition: all 0.2s;
}

.reminder-item:hover {
  background: var(--color-primary-light);
}

.reminder-info {
  display: flex;
  flex-direction: column;
}

.reminder-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.reminder-date {
  font-size: 12px;
  color: var(--color-text-secondary);
}

/* 最近操作 */
.activity-list {
  display: flex;
  flex-direction: column;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  position: relative;
}

.activity-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 24px;
  width: 2px;
  height: calc(100% - 14px);
  background: var(--color-border);
}

.activity-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-primary);
  flex-shrink: 0;
  margin-top: 4px;
}

.activity-content {
  display: flex;
  flex-direction: column;
}

.activity-text {
  font-size: 13px;
  color: var(--color-text-primary);
}

.activity-time {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.empty-state {
  text-align: center;
  padding: 30px;
  color: var(--color-text-secondary);
}

/* 合同待办卡片 */
.contract-todo-tabs :deep(.el-tabs__header) {
  margin: 0 0 8px;
  padding: 0 16px;
}

.todo-mini-list {
  max-height: 200px;
  overflow-y: auto;
  padding: 0 16px 12px;
}

.todo-mini-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px dashed var(--color-border);
  font-size: 13px;
}

.todo-mini-item:last-child {
  border-bottom: none;
}

.todo-mini-item .mini-title {
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-mini-item.overdue .mini-title {
  color: #ef4444;
}

.todo-mini-item .mini-meta {
  color: var(--color-text-secondary);
  font-size: 12px;
  flex-shrink: 0;
}

/* 响应式 */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .main-grid,
  .bottom-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .welcome-section {
    flex-direction: column;
    align-items: flex-start;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
