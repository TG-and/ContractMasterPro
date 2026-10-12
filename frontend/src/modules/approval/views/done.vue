<template>
  <div class="approval-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('approval.done') }}</h1>
        <p class="page-desc">{{ $t('approval.doneDesc') }}</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card approved">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ approvedCount }}</span>
          <span class="stat-label">{{ $t('approval.approved') }}</span>
        </div>
      </div>
      <div class="stat-card rejected">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ rejectedCount }}</span>
          <span class="stat-label">{{ $t('approval.rejected') }}</span>
        </div>
      </div>
      <div class="stat-card total">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="9" y1="21" x2="9" y2="9"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ totalCount }}</span>
          <span class="stat-label">{{ $t('approval.allCount') }}</span>
        </div>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="search-wrapper">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          v-model="searchKeyword"
          type="text"
          :placeholder="$t('approval.searchTaskPlaceholder')"
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="filter-group">
        <select v-model="filterResult" class="filter-select">
          <option value="">{{ $t('approval.allResults') }}</option>
          <option value="approved">{{ $t('approval.approved') }}</option>
          <option value="rejected">{{ $t('approval.rejected') }}</option>
        </select>
        <select v-model="filterType" class="filter-select">
          <option value="">{{ $t('approval.allTypes') }}</option>
          <option value="contract">{{ $t('approval.processTypes.contract') }}</option>
          <option value="purchase">{{ $t('approval.processTypes.purchase') }}</option>
          <option value="lease">{{ $t('approval.processTypes.lease') }}</option>
        </select>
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
              <span :class="['result-badge', item.result]">{{ getResultText(item.result) }}</span>
            </div>
            <span class="task-time">{{ formatDate(item.completedAt) }}</span>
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
            <div class="task-opinion" v-if="item.opinion">
              <span class="opinion-label">{{ $t('approval.opinionLabel') }}</span>
              <span class="opinion-text">{{ item.opinion }}</span>
            </div>
          </div>
          <div class="task-footer">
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
        <p>{{ $t('approval.empty.done') }}</p>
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
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getDoneList, getTodoCount } from '../api'
import { useFormat } from '@/composables/useFormat'

const { t, locale } = useI18n()
const { formatDateTime: formatDateTimeTz } = useFormat()
const router = useRouter()

const searchKeyword = ref('')
const filterResult = ref('')
const filterType = ref('')
const loading = ref(false)
const tableData = ref([])

const approvedCount = ref(0)
const rejectedCount = ref(0)
const totalCount = ref(0)

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

async function fetchData() {
  loading.value = true
  try {
    const params = {
      page: pagination.page - 1,
      size: pagination.size,
      keyword: searchKeyword.value,
      result: filterResult.value,
      type: filterType.value
    }
    const res = await getDoneList(params)
    tableData.value = res.content || res
    pagination.total = res.totalElements || 0
  } catch (error) {
    // 模拟数据
    tableData.value = [
      {
        id: 1,
        title: '软件开发服务合同审批',
        processType: 'contract',
        result: 'approved',
        initiator: '张三',
        currentNode: '法务审核',
        completedAt: new Date().toISOString(),
        opinion: '合同条款符合规范，同意通过'
      },
      {
        id: 2,
        title: '办公设备采购合同审批',
        processType: 'purchase',
        result: 'approved',
        initiator: '李四',
        currentNode: '部门经理',
        completedAt: new Date(Date.now() - 86400000).toISOString(),
        opinion: '采购流程合规'
      },
      {
        id: 3,
        title: '办公楼租赁合同审批',
        processType: 'lease',
        result: 'rejected',
        initiator: '王五',
        currentNode: '财务审核',
        completedAt: new Date(Date.now() - 172800000).toISOString(),
        opinion: '租赁价格高于市场标准，需要重新评估'
      }
    ]
    pagination.total = 3
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pagination.page = 1
  fetchData()
}

function handleView(row) {
  ElMessage.info(t('approval.messages.detailInDevelopment'))
}

function handleSizeChange(size) {
  pagination.size = size
  fetchData()
}

function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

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

function getProcessTypeText(type) {
  const keys = {
    contract: 'approval.processTypes.contract',
    purchase: 'approval.processTypes.purchase',
    lease: 'approval.processTypes.lease',
    contract_review: 'approval.processTypes.contract_review'
  }
  return keys[type] ? t(keys[type]) : t('approval.defaultProcessType')
}

function getResultText(result) {
  return result === 'approved' ? t('approval.approved') : t('approval.rejected')
}

/**
 * 获取统计数据
 */
async function fetchStats() {
  try {
    const res = await getTodoCount()
    approvedCount.value = res.approvedCount || 0
    rejectedCount.value = res.rejectedCount || 0
    totalCount.value = res.totalCount || 0
  } catch (error) {
    approvedCount.value = 0
    rejectedCount.value = 0
    totalCount.value = 0
  }
}

onMounted(() => {
  fetchStats()
  fetchData()
})
</script>

<style scoped>
.approval-page {
  max-width: 1200px;
  margin: 0 auto;
}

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

.stat-card.approved .stat-icon {
  background: #dcfce7;
  color: #22c55e;
}

.stat-card.rejected .stat-icon {
  background: #fee2e2;
  color: #dc2626;
}

.stat-card.total .stat-icon {
  background: #e0e7ff;
  color: #6366f1;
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

.filter-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.search-wrapper {
  flex: 1;
  max-width: 400px;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #94a3b8;
}

.search-input {
  width: 100%;
  height: 42px;
  padding: 0 14px 0 42px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  outline: none;
}

.search-input:focus {
  border-color: #135bec;
  box-shadow: 0 0 0 2px rgba(19, 91, 236, 0.1);
}

.filter-group {
  display: flex;
  gap: 12px;
}

.filter-select {
  height: 42px;
  padding: 0 32px 0 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  cursor: pointer;
  outline: none;
}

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

.task-type {
  display: flex;
  gap: 8px;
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

.result-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.result-badge.approved {
  background: #dcfce7;
  color: #16a34a;
}

.result-badge.rejected {
  background: #fee2e2;
  color: #dc2626;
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

.task-opinion {
  margin-top: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}

.opinion-label {
  font-size: 13px;
  color: #64748b;
}

.opinion-text {
  font-size: 13px;
  color: #1e293b;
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

.btn-view {
  background: #f1f5f9;
  color: #64748b;
  border: none;
}

.btn-view:hover {
  background: #e2e8f0;
  color: #1e293b;
}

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

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }

  .filter-bar {
    flex-direction: column;
  }

  .search-wrapper {
    max-width: 100%;
  }

  .filter-group {
    flex-wrap: wrap;
  }
}
</style>
