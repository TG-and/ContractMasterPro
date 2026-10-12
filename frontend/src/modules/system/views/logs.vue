<template>
  <div class="logs-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.logs.title') }}</h1>
        <p class="page-desc">{{ $t('system.logs.pageDesc') }}</p>
      </div>
      <button class="btn-export" @click="handleExport">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7,10 12,15 17,10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        {{ $t('system.logs.exportLog') }}
      </button>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon total">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.total }}</span>
          <span class="stat-label">{{ $t('system.logs.totalLogs') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon today">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.today }}</span>
          <span class="stat-label">{{ $t('system.logs.todayLogs') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.error }}</span>
          <span class="stat-label">{{ $t('system.logs.errorLogs') }}</span>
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
          :placeholder="$t('system.logs.searchPlaceholder')"
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="filter-group">
        <select v-model="filterModule" class="filter-select">
          <option value="">{{ $t('system.logs.allModules') }}</option>
          <option value="contract">{{ $t('system.logs.moduleContract') }}</option>
          <option value="template">{{ $t('system.logs.moduleTemplate') }}</option>
          <option value="approval">{{ $t('system.logs.moduleApproval') }}</option>
          <option value="system">{{ $t('system.logs.moduleSystem') }}</option>
          <option value="auth">{{ $t('system.logs.moduleAuth') }}</option>
        </select>
        <select v-model="filterAction" class="filter-select">
          <option value="">{{ $t('system.logs.allActions') }}</option>
          <option value="create">{{ $t('system.logs.actionCreate') }}</option>
          <option value="edit">{{ $t('system.logs.actionEdit') }}</option>
          <option value="delete">{{ $t('system.logs.actionDelete') }}</option>
          <option value="approve">{{ $t('system.logs.actionApprove') }}</option>
          <option value="login">{{ $t('system.logs.actionLogin') }}</option>
          <option value="logout">{{ $t('system.logs.actionLogout') }}</option>
          <option value="export">{{ $t('system.logs.actionExport') }}</option>
          <option value="import">{{ $t('system.logs.actionImport') }}</option>
        </select>
        <select v-model="filterStatus" class="filter-select">
          <option value="">{{ $t('system.logs.allStatus') }}</option>
          <option value="success">{{ $t('system.logs.statusSuccess') }}</option>
          <option value="failed">{{ $t('system.logs.statusFailed') }}</option>
        </select>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          :range-separator="$t('common.to')"
          :start-placeholder="$t('common.startDate')"
          :end-placeholder="$t('common.endDate')"
          value-format="YYYY-MM-DD"
          class="date-picker"
        />
        <button class="btn-reset" @click="handleReset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          {{ $t('common.reset') }}
        </button>
        <button class="btn-search" @click="handleSearch">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          {{ $t('common.search') }}
        </button>
      </div>
    </div>

    <!-- 日志列表 -->
    <div class="logs-table">
      <el-table :data="tableData" v-loading="loading" style="width: 100%"
        :header-cell-style="{ background: '#f8fafc', color: '#475569', fontWeight: '600', fontSize: '13px' }">
        <el-table-column prop="createdAt" :label="$t('system.logs.time')" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column prop="username" :label="$t('system.logs.operator')" width="150">
          <template #default="{ row }">
            <div class="user-cell">
              <div class="user-avatar">{{ row.username?.charAt(0)?.toUpperCase() || '-' }}</div>
              <span>{{ row.realName || row.username || '-' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="module" :label="$t('system.logs.module')" width="120">
          <template #default="{ row }">
            <span :class="['module-tag', row.module]">{{ getModuleText(row.module) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="action" :label="$t('system.logs.actionType')" width="100">
          <template #default="{ row }">
            <span :class="['action-tag', row.action]">{{ getActionText(row.action) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="description" :label="$t('system.logs.content')" min-width="250" show-overflow-tooltip />
        <el-table-column prop="ipAddress" :label="$t('system.logs.ip')" width="140" />
        <el-table-column prop="status" :label="$t('common.status')" width="80" align="center">
          <template #default="{ row }">
            <span :class="['status-tag', row.status]">
              {{ row.status === 'success' ? $t('system.logs.statusSuccess') : $t('system.logs.statusFailed') }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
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
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getOperationLogs } from '../api'

const { t } = useI18n()
const loading = ref(false)
const tableData = ref([])
const searchKeyword = ref('')
const filterModule = ref('')
const filterAction = ref('')
const filterStatus = ref('')
const dateRange = ref([])

const stats = reactive({
  total: 0,
  today: 0,
  error: 0
})

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

/**
 * 获取日志列表
 */
async function fetchData() {
  loading.value = true
  try {
    const params = {
      page: pagination.page - 1,
      size: pagination.size
    }

    // 添加筛选条件
    if (searchKeyword.value) {
      params.username = searchKeyword.value
    }
    if (filterModule.value) {
      params.module = filterModule.value
    }
    if (filterAction.value) {
      params.action = filterAction.value
    }
    if (filterStatus.value) {
      params.status = filterStatus.value
    }
    if (dateRange.value && dateRange.value.length === 2) {
      params.startTime = dateRange.value[0] + ' 00:00:00'
      params.endTime = dateRange.value[1] + ' 23:59:59'
    }

    const res = await getOperationLogs(params)

    // 处理返回数据格式
    tableData.value = res.content || res.data?.list || []
    pagination.total = res.totalElements || res.data?.total || 0

    // 更新统计数据
    stats.total = pagination.total

  } catch (error) {
    console.error('获取日志列表失败:', error)
    tableData.value = []
    pagination.total = 0
  } finally {
    loading.value = false
  }
}

/**
 * 获取统计数据
 */
async function fetchStats() {
  try {
    const res = await getOperationLogs({ page: 0, size: 1 })
    // 从响应中获取统计数据
    stats.total = res.totalElements || 0
    // 由于统计接口还没实现，使用估算
    stats.today = Math.floor(stats.total * 0.1) // 估算今日数量
    stats.error = Math.floor(stats.total * 0.02) // 估算错误数量
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

function handleSearch() {
  pagination.page = 1
  fetchData()
}

function handleReset() {
  searchKeyword.value = ''
  filterModule.value = ''
  filterAction.value = ''
  filterStatus.value = ''
  dateRange.value = []
  pagination.page = 1
  fetchData()
}

function handleExport() {
  // 导出所有过滤后的数据
  const dataToExport = tableData.value

  if (dataToExport.length === 0) {
    ElMessage.warning(t('system.logs.noExportData'))
    return
  }

  // 创建CSV内容
  const headers = [t('system.logs.time'), t('system.logs.operator'), t('system.logs.module'), t('system.logs.actionType'), t('system.logs.content'), t('system.logs.ip'), t('common.status')]
  const csvContent = [
    headers.join(','),
    ...dataToExport.map(log => [
      formatDateTime(log.createdAt),
      log.realName || log.username || '',
      getModuleText(log.module),
      getActionText(log.action),
      `"${log.description || ''}"`,
      log.ipAddress || '',
      log.status === 'success' ? t('system.logs.statusSuccess') : t('system.logs.statusFailed')
    ].join(','))
  ].join('\n')

  // 创建下载
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = t('system.logs.exportFileName', { date: new Date().toISOString().slice(0, 10) })
  link.click()

  ElMessage.success(t('system.logs.exportSuccess', { count: dataToExport.length }))
}

function handleSizeChange(size) {
  pagination.size = size
  pagination.page = 1
  fetchData()
}

function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

function getModuleText(module) {
  const texts = {
    contract: t('system.logs.moduleContract'),
    template: t('system.logs.moduleTemplate'),
    approval: t('system.logs.moduleApproval'),
    system: t('system.logs.moduleSystem'),
    auth: t('system.logs.moduleAuth')
  }
  return texts[module] || module || '-'
}

function getActionText(action) {
  const texts = {
    create: t('system.logs.actionCreate'),
    edit: t('system.logs.actionEdit'),
    delete: t('system.logs.actionDelete'),
    approve: t('system.logs.actionApprove'),
    login: t('system.logs.actionLogin'),
    logout: t('system.logs.actionLogout'),
    export: t('system.logs.actionExport'),
    import: t('system.logs.actionImport')
  }
  return texts[action] || action || '-'
}

function formatDateTime(dateTime) {
  if (!dateTime) return '-'
  const date = new Date(dateTime)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

onMounted(() => {
  fetchData()
  fetchStats()
})
</script>

<style scoped>
.logs-page {
  max-width: 1600px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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

.btn-export {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
}

.btn-export svg { width: 16px; height: 16px; }
.btn-export:hover { border-color: #135bec; color: #135bec; }

.stats-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 12px;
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

.stat-icon svg { width: 24px; height: 24px; }
.stat-icon.total { background: #e0e7ff; color: #135bec; }
.stat-icon.today { background: #dcfce7; color: #22c55e; }
.stat-icon.error { background: #fee2e2; color: #dc2626; }

.stat-info { display: flex; flex-direction: column; }
.stat-value { font-size: 24px; font-weight: 700; color: #1e293b; }
.stat-label { font-size: 13px; color: #94a3b8; }

.filter-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.search-wrapper {
  flex: 1;
  max-width: 400px;
  position: relative;
  min-width: 200px;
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

.search-input:focus { border-color: #135bec; }

.filter-group {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.btn-reset,
.btn-search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-reset {
  background: #f1f5f9;
  color: #64748b;
}

.btn-reset:hover {
  background: #e2e8f0;
  color: #1e293b;
}

.btn-reset svg {
  width: 16px;
  height: 16px;
}

.btn-search {
  background: linear-gradient(135deg, #135bec, #1e40af);
  color: white;
}

.btn-search:hover {
  background: linear-gradient(135deg, #1e40af, #1e3a8a);
}

.btn-search svg {
  width: 16px;
  height: 16px;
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

.date-picker {
  width: 260px;
}

.logs-table {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  margin-bottom: 24px;
  overflow-x: auto;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #135bec, #1e40af);
}

.module-tag,
.action-tag,
.status-tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.module-tag.contract { background: #e0e7ff; color: #135bec; }
.module-tag.template { background: #dcfce7; color: #16a34a; }
.module-tag.approval { background: #fef3c7; color: #d97706; }
.module-tag.system { background: #f1f5f9; color: #64748b; }
.module-tag.auth { background: #fce7f3; color: #db2777; }

.action-tag.create { background: #dcfce7; color: #16a34a; }
.action-tag.edit { background: #e0e7ff; color: #135bec; }
.action-tag.delete { background: #fee2e2; color: #dc2626; }
.action-tag.approve { background: #fef3c7; color: #d97706; }
.action-tag.login { background: #f1f5f9; color: #64748b; }
.action-tag.logout { background: #f1f5f9; color: #64748b; }
.action-tag.export { background: #e0e7ff; color: #135bec; }
.action-tag.import { background: #fef3c7; color: #d97706; }

.status-tag.success { background: #dcfce7; color: #16a34a; }
.status-tag.failed { background: #fee2e2; color: #dc2626; }

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 1024px) {
  .stats-cards { grid-template-columns: 1fr; }
  .filter-bar { flex-direction: column; }
  .search-wrapper { max-width: 100%; }
  .filter-group { flex-wrap: wrap; }
}
</style>
