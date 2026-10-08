<template>
  <div class="dashboard-page">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">早上好，{{ userName }}</h1>
        <p class="welcome-desc">欢迎回到合同管理平台，这里是您今天的工作概览</p>
      </div>
      <div class="quick-actions">
        <button class="action-btn primary" @click="handleCreateContract">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          新建合同
        </button>
        <button class="action-btn config" @click="showWidgetConfig = true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          布局配置
        </button>
      </div>
    </div>

    <!-- Widget配置对话框 -->
    <el-dialog v-model="showWidgetConfig" title="布局配置" width="500px">
      <div class="widget-config">
        <p class="config-desc">选择要显示的工作台组件：</p>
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
        <el-button @click="resetWidgets">恢复默认</el-button>
        <el-button type="primary" @click="saveWidgetConfig">保存</el-button>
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
          <span class="stat-label">{{ stat.label }}</span>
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
            待办任务
          </h3>
          <router-link to="/approval/todo" class="card-link">查看全部</router-link>
        </div>
        <div class="todo-list">
          <div class="todo-item" v-for="item in todoList" :key="item.id">
            <div class="todo-priority" :class="item.priority"></div>
            <div class="todo-content">
              <span class="todo-title">{{ item.title }}</span>
              <span class="todo-meta">{{ item.type }} · {{ item.time }}</span>
            </div>
            <button class="todo-action" @click="handleApprove(item)">处理</button>
          </div>
          <div class="empty-state" v-if="todoList.length === 0">
            <p>暂无待办任务</p>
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
            最近合同
          </h3>
          <router-link to="/contracts" class="card-link">查看全部</router-link>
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
            合同类型分布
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
            快捷入口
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
            <span>合同模板</span>
          </router-link>
          <router-link to="/ai/review" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
              </svg>
            </div>
            <span>AI审核</span>
          </router-link>
          <router-link to="/reports" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <span>统计报表</span>
          </router-link>
          <router-link to="/workflow/designer" class="shortcut-item">
            <div class="shortcut-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
              </svg>
            </div>
            <span>流程设计</span>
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
            合同到期提醒
          </h3>
        </div>
        <div class="reminder-list">
          <div class="reminder-item" v-for="item in expiringContracts" :key="item.id">
            <div class="reminder-info">
              <span class="reminder-title">{{ item.title }}</span>
              <span class="reminder-date">到期日期: {{ item.endDate }}</span>
            </div>
            <el-tag size="small" :type="item.daysLeft <= 7 ? 'danger' : 'warning'">
              {{ item.daysLeft }}天后
            </el-tag>
          </div>
        </div>
      </div>

      <!-- 最近操作 -->
      <div class="card activity-card" v-if="widgets.activity.visible">
        <div class="card-header">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            最近操作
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
import { getTodoList } from '@/modules/approval/api'
import request from '@/utils/request'

const { t } = useI18n()
const router = useRouter()
const authStore = useAuthStore()
const showWidgetConfig = ref(false)

const userName = computed(() => {
  return authStore.userInfo.realName || authStore.userInfo.username || '用户'
})

// Widget定义
const defaultWidgets = {
  stats: { visible: true, title: '统计卡片' },
  todo: { visible: true, title: '待办任务' },
  recentContracts: { visible: true, title: '最近合同' },
  chart: { visible: true, title: '类型分布图' },
  shortcuts: { visible: true, title: '快捷入口' },
  reminder: { visible: true, title: '到期提醒' },
  activity: { visible: true, title: '最近操作' }
}

const widgets = ref({ ...defaultWidgets })

// Widget定义列表（用于配置对话框）
const widgetDefinitions = computed(() => {
  return Object.entries(widgets.value).map(([key, value]) => ({
    key,
    title: value.title,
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
  ElMessage.success('布局配置已保存')
}

// 恢复默认
function resetWidgets() {
  widgets.value = { ...defaultWidgets }
  localStorage.removeItem('dashboardWidgets')
  showWidgetConfig.value = false
  ElMessage.success('已恢复默认布局')
}

// 统计数据
const statsCards = ref([
  { key: 'total', label: '合同总数', value: 156, color: 'blue', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
  { key: 'pending', label: '待审批', value: 8, color: 'orange', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
  { key: 'approved', label: '已通过', value: 124, color: 'green', icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
  { key: 'expiring', label: '即将到期', value: 5, color: 'purple', icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
])

const stats = ref({
  total: 156,
  pending: 8,
  approved: 124,
  expiring: 5
})

// 待办任务
const todoList = ref([
  { id: 1, title: '软件开发服务合同审批', type: '服务合同', priority: 'high', time: '2小时前' },
  { id: 2, title: '办公设备采购合同审批', type: '采购合同', priority: 'medium', time: '5小时前' },
  { id: 3, title: '办公楼租赁合同审批', type: '租赁合同', priority: 'low', time: '昨天' }
])

// 最近合同
const recentContracts = ref([
  { id: 1, title: '软件开发服务合同', no: 'CTR-20260227001', status: 'approved', statusText: '已通过' },
  { id: 2, title: '办公设备采购合同', no: 'CTR-20260227002', status: 'pending', statusText: '待审批' },
  { id: 3, title: '办公楼租赁合同', no: 'CTR-20260227003', status: 'draft', statusText: '草稿' }
])

// 合同类型统计
const typeStats = ref([
  { name: '服务合同', value: 45, percent: 80 },
  { name: '采购合同', value: 38, percent: 65 },
  { name: '租赁合同', value: 28, percent: 50 },
  { name: '劳动合同', value: 18, percent: 30 }
])

// 即将到期合同
const expiringContracts = ref([
  { id: 1, title: '办公楼租赁合同', endDate: '2026-03-05', daysLeft: 5 },
  { id: 2, title: '设备维护服务合同', endDate: '2026-03-15', daysLeft: 15 },
  { id: 3, title: '办公用品采购合同', endDate: '2026-03-20', daysLeft: 20 }
])

// 最近操作
const recentActivities = ref([])

// 加载最近操作日志
async function loadRecentActivities() {
  try {
    const res = await request.get('/system/logs', { params: { page: 0, size: 5 } })
    const logs = res.content || res.data?.content || []
    recentActivities.value = logs.map(log => ({
      action: `${log.action || '操作'}: ${log.description || ''}`.trim(),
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
      { key: 'total', label: '合同总数', value: total, color: 'blue', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
      { key: 'pending', label: '待审批', value: pending, color: 'orange', icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
      { key: 'approved', label: '已通过', value: approved, color: 'green', icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
      { key: 'expiring', label: '即将到期', value: expiring, color: 'purple', icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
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
      title: item.variables?.contractTitle || item.name || '审批任务',
      type: item.variables?.contractType || '合同审批',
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

  if (diffMins < 60) return `${diffMins}分钟前`
  if (diffHours < 24) return `${diffHours}小时前`
  if (diffDays < 7) return `${diffDays}天前`
  return `${Math.floor(diffDays / 7)}周前`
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
    draft: '草稿',
    pending: '待审批',
    reviewing: '审核中',
    approved: '已通过',
    rejected: '已驳回',
    terminated: '已终止',
    completed: '已完成',
    archived: '已归档'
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
    loadRecentActivities()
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
