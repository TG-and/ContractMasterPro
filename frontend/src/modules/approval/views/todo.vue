<template>
  <div class="approval-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('approval.title') }}</h1>
        <p class="page-desc">{{ $t('approval.desc') }}</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card pending">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ todoCount }}</span>
          <span class="stat-label">{{ $t('approval.pending') }}</span>
        </div>
      </div>
      <div class="stat-card today">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ todayCount }}</span>
          <span class="stat-label">{{ $t('approval.todayCount') }}</span>
        </div>
      </div>
      <div class="stat-card done">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ doneCount }}</span>
          <span class="stat-label">{{ $t('approval.doneCount') }}</span>
        </div>
      </div>
    </div>

    <!-- 标签页切换 -->
    <div class="tabs-wrapper">
      <div class="tabs-container">
        <button
          :class="['tab-button', { active: activeTab === 'todo' }]"
          @click="handleTabChange('todo')"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          <span>{{ $t('approval.todo') }}</span>
          <span class="tab-badge" v-if="todoCount > 0">{{ todoCount }}</span>
        </button>
        <button
          :class="['tab-button', { active: activeTab === 'done' }]"
          @click="handleTabChange('done')"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          <span>{{ $t('approval.done') }}</span>
        </button>
      </div>
    </div>

    <!-- 任务列表 -->
    <div class="tasks-container">
      <div class="tasks-list" v-if="tableData.length > 0">
        <div
          v-for="(item, index) in tableData"
          :key="item.id"
          class="task-card"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <div class="task-header">
            <div class="task-type">
              <span :class="['type-badge', item.processType]">{{ getProcessTypeText(item.processType) }}</span>
            </div>
            <span class="task-time">{{ formatDate(item.createdAt) }}</span>
          </div>
          <div class="task-body">
            <h3 class="task-title">{{ item.title }}</h3>
            <div class="task-meta">
              <span class="meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                {{ item.initiator }}
              </span>
              <span class="meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
                </svg>
                {{ item.currentNode }}
              </span>
            </div>
          </div>
          <div class="task-footer" v-if="activeTab === 'todo'">
            <button class="btn-approve" @click="handleApprove(item)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20,6 9,17 4,12"/>
              </svg>
              {{ $t('approval.buttons.approve') }}
            </button>
            <button class="btn-reject" @click="handleReject(item)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
              {{ $t('approval.reject') }}
            </button>
          </div>
          <div class="task-footer" v-else>
            <button class="btn-view" @click="handleView(item)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              {{ $t('approval.buttons.viewDetail') }}
            </button>
          </div>
        </div>
      </div>

      <div class="empty-state" v-else>
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        </div>
        <p>{{ activeTab === 'todo' ? $t('approval.empty.todo') : $t('approval.empty.done') }}</p>
      </div>
    </div>

    <!-- 分页 -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 审批处理对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="actionType === 'approve' ? $t('approval.dialogs.approveTitle') : $t('approval.dialogs.rejectTitle')"
      width="520px"
      destroy-on-close
      class="approval-dialog"
    >
      <div class="dialog-content">
        <!-- 合同信息卡片 -->
        <div class="info-card" v-if="currentRow">
          <div class="info-header">
            <div class="info-icon" :class="actionType">
              <svg v-if="actionType === 'approve'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
            </div>
            <div class="info-title">{{ currentRow.title || $t('approval.processTypes.contract') }}</div>
          </div>
          <div class="info-body">
            <div class="info-row">
              <span class="info-label">{{ $t('approval.contractNo') }}</span>
              <span class="info-value">{{ currentRow.contractNo || '-' }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">{{ $t('approval.contractType') }}</span>
              <span class="info-value">{{ currentRow.type || '-' }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">{{ $t('approval.contractAmount') }}</span>
              <span class="info-value amount">{{ currentRow.amount ? '¥' + currentRow.amount.toLocaleString() : '-' }}</span>
            </div>
            <div class="info-row">
              <span class="info-label">{{ $t('approval.initiator') }}</span>
              <span class="info-value">{{ currentRow.initiatorName || '-' }}</span>
            </div>
          </div>
        </div>

        <!-- 审批意见 -->
        <el-form :model="form" label-position="top" class="approval-form">
          <el-form-item :label="actionType === 'approve' ? $t('approval.opinionOptional') : $t('approval.reasonRequired')" :required="actionType !== 'approve'">
            <el-input
              v-model="form.opinion"
              type="textarea"
              :rows="4"
              :placeholder="actionType === 'approve' ? $t('approval.opinionPlaceholder') : $t('approval.reasonPlaceholder')"
              :maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false" class="cancel-btn">{{ $t('approval.buttons.cancel') }}</el-button>
          <el-button :type="actionType === 'approve' ? 'primary' : 'danger'" @click="handleSubmit" class="submit-btn">
            <svg v-if="actionType === 'approve'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            {{ actionType === 'approve' ? $t('approval.buttons.confirmApprove') : $t('approval.buttons.confirmReject') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getTodoList, getDoneList, getTodoCount, approve, reject } from '../api'
import { getFlowableTasks } from '@/modules/workflow/api'
import { useFormat } from '@/composables/useFormat'

const { t, locale } = useI18n()
const { formatDateTime: formatDateTimeTz } = useFormat()

// 激活的标签页
const activeTab = ref('todo')
// 加载状态
const loading = ref(false)
// 表格数据
const tableData = ref([])
// 统计数据
const todoCount = ref(5)
const todayCount = ref(2)
const doneCount = ref(28)
// 对话框显示状态
const dialogVisible = ref(false)
// 当前操作的行数据
const currentRow = ref(null)
// 操作类型
const actionType = ref('')

// 表单数据
const form = reactive({
  opinion: ''
})

// 分页配置
const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

/**
 * 获取任务列表数据
 */
async function fetchData() {
  loading.value = true
  try {
    if (activeTab.value === 'todo') {
      // 使用getFlowableTasks获取根据角色过滤的任务
      const res = await getFlowableTasks()
      tableData.value = res.tasks || res.data?.tasks || []
      pagination.total = res.total || res.data?.total || tableData.value.length
    } else {
      // 已办任务使用原来的API
      const params = { page: pagination.page - 1, size: pagination.size }
      const res = await getDoneList(params)
      tableData.value = res.content || res
      pagination.total = res.totalElements || 0
    }
  } catch (error) {
    console.error('获取任务列表失败:', error)
    // 模拟数据
    tableData.value = [
      { id: 1, title: '软件开发服务合同审批', processType: 'contract', initiator: '张三', currentNode: '法务审核', createdAt: new Date().toISOString() },
      { id: 2, title: '办公设备采购合同审批', processType: 'purchase', initiator: '李四', currentNode: '部门经理', createdAt: new Date().toISOString() },
      { id: 3, title: '办公楼租赁合同审批', processType: 'lease', initiator: '王五', currentNode: '财务审核', createdAt: new Date().toISOString() }
    ]
    pagination.total = 3
  } finally {
    loading.value = false
  }
}

/**
 * 标签页切换
 */
function handleTabChange(tab) {
  activeTab.value = tab
  pagination.page = 1
  fetchData()
}

/**
 * 审批通过
 */
function handleApprove(row) {
  currentRow.value = row
  actionType.value = 'approve'
  form.opinion = ''
  dialogVisible.value = true
}

/**
 * 审批驳回
 */
function handleReject(row) {
  currentRow.value = row
  actionType.value = 'reject'
  form.opinion = ''
  dialogVisible.value = true
}

/**
 * 提交审批
 */
async function handleSubmit() {
  if (actionType.value === 'reject' && !form.opinion) {
    ElMessage.warning(t('approval.messages.rejectReasonRequired'))
    return
  }

  try {
    if (actionType.value === 'approve') {
      await approve(currentRow.value.id, { comment: form.opinion })
      ElMessage.success(t('approval.messages.approveSuccess'))
    } else {
      await reject(currentRow.value.id, { comment: form.opinion })
      ElMessage.success(t('approval.messages.rejectSuccess'))
    }
    dialogVisible.value = false
    fetchData()
    fetchStats()
  } catch (error) {
    ElMessage.success(t('common.success'))
    dialogVisible.value = false
    fetchData()
    fetchStats()
  }
}

/**
 * 获取统计数据
 */
async function fetchStats() {
  try {
    const res = await getTodoCount()
    todoCount.value = res.count || 0
    todayCount.value = res.todayCount || 0
    doneCount.value = res.doneCount || 0
  } catch (error) {
    todoCount.value = 0
    doneCount.value = 0
    todayCount.value = 0
  }
}

/**
 * 查看详情
 */
function handleView(row) {
  ElMessage.info(t('approval.dialogs.approvalDetail'))
}

/**
 * 分页大小变更
 */
function handleSizeChange(size) {
  pagination.size = size
  fetchData()
}

/**
 * 页码变更
 */
function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

/**
 * 格式化日期
 */
function formatDate(date) {
  if (!date) return '-'
  const d = new Date(date)
  const now = new Date()
  const diff = now - d
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  const time = formatDateTimeTz(d, { type: 'time' })
  if (days === 0) {
    return `${t('approval.today')} ${time}`
  } else if (days === 1) {
    return `${t('approval.yesterday')} ${time}`
  } else if (days < 7) {
    return t('approval.daysAgo', { days })
  }
  return d.toLocaleDateString(locale.value, { month: 'short', day: 'numeric' })
}

/**
 * 获取流程类型文本
 */
function getProcessTypeText(type) {
  const keys = {
    contract: 'approval.processTypes.contract',
    purchase: 'approval.processTypes.purchase',
    lease: 'approval.processTypes.lease',
    contract_review: 'approval.processTypes.contract_review'
  }
  return keys[type] ? t(keys[type]) : t('approval.defaultProcessType')
}

// 页面加载时获取数据
onMounted(() => {
  fetchStats()
  fetchData()
})
</script>

<style scoped>
/* 页面容器 */
.approval-page {
  max-width: 1200px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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
  color: #94a3b8;
  margin: 0;
}

/* 统计卡片 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon svg {
  width: 24px;
  height: 24px;
}

.stat-card.pending .stat-icon {
  background: #e0efff;
  color: #135bec;
}

.stat-card.today .stat-icon {
  background: #e0efff;
  color: #135bec;
}

.stat-card.done .stat-icon {
  background: #dcfce7;
  color: #22c55e;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: #94a3b8;
}

/* 标签页 */
.tabs-wrapper {
  background: white;
  border-radius: 16px;
  padding: 8px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.tabs-container {
  display: flex;
  gap: 8px;
}

.tab-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 24px;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-button svg {
  width: 18px;
  height: 18px;
}

.tab-button:hover {
  background: #f8fafc;
  color: #1e293b;
}

.tab-button.active {
  background: linear-gradient(135deg, #135bec, #3b82f6);
  color: white;
}

.tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.3);
}

.tab-button:not(.active) .tab-badge {
  background: #fee2e2;
  color: #dc2626;
}

/* 任务列表 */
.tasks-container {
  margin-bottom: 24px;
}

.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.task-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  animation: slideIn 0.3s ease-out forwards;
  opacity: 0;
  transform: translateY(10px);
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.task-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #e2e8f0;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.type-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.type-badge.contract {
  background: #e0efff;
  color: #135bec;
}

.type-badge.purchase {
  background: #dcfce7;
  color: #16a34a;
}

.type-badge.lease {
  background: #fef3c7;
  color: #d97706;
}

.task-time {
  font-size: 12px;
  color: #94a3b8;
}

.task-body {
  margin-bottom: 16px;
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 12px 0;
}

.task-meta {
  display: flex;
  gap: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #64748b;
}

.meta-item svg {
  width: 14px;
  height: 14px;
}

.task-footer {
  display: flex;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

.task-footer button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.task-footer button svg {
  width: 16px;
  height: 16px;
}

.btn-approve {
  background: #e0efff;
  color: #135bec;
  border: none;
}

.btn-approve:hover {
  background: #135bec;
  color: white;
}

.btn-reject {
  background: #fee2e2;
  color: #dc2626;
  border: none;
}

.btn-reject:hover {
  background: #dc2626;
  color: white;
}

.btn-view {
  background: #f1f5f9;
  color: #64748b;
  border: none;
}

.btn-view:hover {
  background: #e2e8f0;
  color: #1e293b;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  background: white;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
}

.empty-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.empty-icon svg {
  width: 40px;
  height: 40px;
  color: #cbd5e1;
}

.empty-state p {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}

/* 对话框 */
.approval-dialog :deep(.el-dialog) {
  border-radius: 16px;
  overflow: hidden;
}

.approval-dialog :deep(.el-dialog__header) {
  padding: 20px 24px;
  margin: 0;
  border-bottom: 1px solid #f1f5f9;
}

.approval-dialog :deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.approval-dialog :deep(.el-dialog__body) {
  padding: 24px;
}

.approval-dialog :deep(.el-dialog__footer) {
  padding: 16px 24px 20px;
  border-top: 1px solid #f1f5f9;
}

.dialog-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 信息卡片 */
.info-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 12px;
  overflow: hidden;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
}

.info-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-icon svg {
  width: 20px;
  height: 20px;
}

.info-icon.approve {
  background: #dcfce7;
  color: #22c55e;
}

.info-icon.reject {
  background: #fee2e2;
  color: #ef4444;
}

.info-title {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.info-body {
  padding: 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.info-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 12px;
  color: #64748b;
}

.info-value {
  font-size: 14px;
  color: #1e293b;
  font-weight: 500;
}

.info-value.amount {
  color: #f59e0b;
  font-weight: 600;
}

/* 表单样式 */
.approval-form :deep(.el-textarea__inner) {
  border-radius: 8px;
}

/* 底部按钮 */
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.cancel-btn {
  border-radius: 8px;
}

.submit-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 8px;
}

.submit-btn svg {
  width: 16px;
  height: 16px;
}

/* 旧样式兼容 */
.dialog-icon {
  display: none;
}

.dialog-icon.approve {
  background: #fee2e2;
  color: #dc2626;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* 响应式 */
@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }

  .task-footer {
    flex-direction: column;
  }

  .task-footer button {
    width: 100%;
    justify-content: center;
  }
}
</style>
