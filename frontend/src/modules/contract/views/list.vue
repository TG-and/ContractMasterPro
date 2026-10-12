<template>
  <div class="contracts-page">
    <!-- 页面标题区域 -->
    <div class="page-header">
      <div class="page-info">
        <h1 class="page-title">{{ t('contract.listTitle') }}</h1>
        <p class="page-desc">{{ t('contract.listDesc') }}</p>
      </div>
      <button class="create-btn" @click="handleCreate">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        {{ t('contract.createNew') }}
      </button>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon draft">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.draft }}</span>
          <span class="stat-label">{{ t('contract.draft') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon reviewing">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.pending }}</span>
          <span class="stat-label">{{ t('contract.pending') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.active }}</span>
          <span class="stat-label">{{ t('contract.active') }}</span>
        </div>
      </div>
      <div class="stat-card total">
        <div class="stat-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="9" y1="21" x2="9" y2="9"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.total }}</span>
          <span class="stat-label">{{ t('contract.total') }}</span>
        </div>
      </div>
    </div>

    <!-- 搜索和操作 -->
    <div class="filter-section">
      <div class="filter-row">
        <!-- 搜索框 -->
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchKeyword"
            type="text"
            class="search-input"
            :placeholder="t('contract.search')"
            @keyup.enter="handleSearch"
          />
          <button v-if="searchKeyword" class="search-clear" @click="searchKeyword = ''; handleSearch()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- 操作按钮 -->
        <div class="filter-buttons">
          <button class="filter-btn primary" @click="handleSearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            {{ t('contract.list.searchBtn') }}
          </button>
          <button class="filter-btn" @click="handleReset">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
            {{ t('contract.list.reset') }}
          </button>
          <button class="filter-btn" @click="handleExport">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            {{ t('contract.list.exportExcel') }}
          </button>
        </div>
      </div>
    </div>

    <!-- 数据表格 -->
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th class="checkbox-col">
              <input type="checkbox" class="checkbox" />
            </th>
            <th>{{ t('contract.columns.no') }}</th>
            <th>{{ t('contract.columns.title') }}</th>
            <th>{{ t('contract.columns.type') }}</th>
            <th>{{ t('contract.columns.partyA') }}</th>
            <th>{{ t('contract.columns.partyB') }}</th>
            <th>{{ t('contract.columns.amount') }}</th>
            <th>{{ t('contract.columns.startDate') }}</th>
            <th>{{ t('contract.columns.status') }}</th>
            <th class="text-right">{{ t('contract.columns.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in tableData" :key="row.id">
            <td class="checkbox-col">
              <input type="checkbox" class="checkbox" />
            </td>
            <td class="contract-id">{{ row.contractNo }}</td>
            <td class="contract-name">{{ row.title }}</td>
            <td>{{ getTypeText(row.type) }}</td>
            <td class="party-cell">{{ row.partyA }}</td>
            <td class="party-cell">{{ row.partyB }}</td>
            <td class="amount">{{ formatCurrency(row.amount, row.currency) }}</td>
            <td class="date">{{ row.startDate || '--' }}</td>
            <td>
              <span :class="['status-badge', row.status]">
                {{ getStatusText(row.status) }}
              </span>
            </td>
            <td class="text-right">
              <div class="action-buttons">
                <button class="action-btn" @click="handleView(row)" :title="t('contract.actions.view')">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
                <button class="action-btn" @click="handleEdit(row)" :title="t('contract.actions.edit')">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                <button class="action-btn" @click="handleApprove(row)" :title="t('contract.actions.approve')" v-if="row.status === 'pending'">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20,6 9,17 4,12"/>
                  </svg>
                </button>
                <button class="action-btn danger" @click="handleDelete(row)" :title="t('contract.actions.delete')">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3,6 5,6 21,6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </div>
            </td>
          </tr>
          <!-- 空状态 -->
          <tr v-if="tableData.length === 0 && !loading">
            <td colspan="10" class="empty-cell">
              <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
                <p>{{ t('contract.list.empty') }}</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 分页 -->
      <div class="pagination">
        <div class="pagination-left">
          <i18n-t keypath="contract.list.showing" tag="span" class="pagination-info">
            <template #start>
              <span class="font-semibold">{{ (pagination.page - 1) * pagination.size + 1 }}</span>
            </template>
            <template #end>
              <span class="font-semibold">{{ Math.min(pagination.page * pagination.size, pagination.total) }}</span>
            </template>
            <template #total>
              <span class="font-semibold">{{ pagination.total }}</span>
            </template>
          </i18n-t>
          <div class="page-size-selector">
            <span class="page-size-label">{{ t('contract.list.perPage') }}</span>
            <select v-model.number="pagination.size" class="page-size-select" @change="handleSizeChange">
              <option v-for="size in pageSizeOptions" :key="size" :value="size">{{ size }}</option>
            </select>
            <span class="page-size-label">{{ t('contract.list.items') }}</span>
          </div>
        </div>
        <div class="pagination-buttons">
          <button class="page-btn" :disabled="pagination.page <= 1" @click="handlePrevPage">{{ t('contract.list.prevPage') }}</button>
          <button
            v-for="p in visiblePages"
            :key="p"
            :class="['page-btn', 'page-num', { active: p === pagination.page }]"
            @click="goToPage(p)"
          >
            {{ p }}
          </button>
          <span v-if="showDots" class="page-dots">...</span>
          <button v-if="pagination.page < totalPages - 2" class="page-btn page-num" @click="goToPage(totalPages)">{{ totalPages }}</button>
          <button class="page-btn" :disabled="pagination.page >= totalPages" @click="handleNextPage">{{ t('contract.list.nextPage') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { getContractList, advancedSearch, deleteContract, getContractStats } from '../api'
import { formatCurrency as formatCurrencyUtil } from '@/utils/format'

const { t, locale } = useI18n()
const router = useRouter()

// 加载状态
const loading = ref(false)
// 搜索关键词
const searchKeyword = ref('')
// 筛选条件
const filterStatus = ref('')
const filterType = ref('')
const dateRange = ref('')
// 高级筛选条件
const filterPartyA = ref('')
const filterPartyB = ref('')
const filterMinAmount = ref('')
const filterMaxAmount = ref('')
// 表格数据
const tableData = ref([])

// 分页配置
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 每页条数选项
const pageSizeOptions = [10, 20, 50, 100]

// 统计数据
const stats = reactive({
  draft: 0,
  pending: 0,
  active: 0,
  total: 0
})

// 总页数
const totalPages = computed(() => Math.ceil(pagination.total / pagination.size) || 1)

// 可见页码
const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = pagination.page
  let start = Math.max(1, current - 2)
  let end = Math.min(total, start + 4)
  if (end - start < 4) {
    start = Math.max(1, end - 4)
  }
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

const showDots = computed(() => totalPages.value > 6 && pagination.page < totalPages.value - 2)

/**
 * 获取合同列表数据
 */
async function fetchData() {
  loading.value = true
  try {
    // 构建搜索参数
    const params = {
      page: pagination.page - 1,
      size: pagination.size,
      sortBy: 'createdAt',
      sortDir: 'desc'
    }

    // 如果有搜索条件，使用高级搜索
    if (searchKeyword.value || filterStatus.value || filterType.value ||
        filterPartyA.value || filterPartyB.value ||
        filterMinAmount.value || filterMaxAmount.value) {
      params.keyword = searchKeyword.value || undefined
      params.status = filterStatus.value || undefined
      params.type = filterType.value || undefined
      params.partyA = filterPartyA.value || undefined
      params.partyB = filterPartyB.value || undefined
      params.minAmount = filterMinAmount.value ? Number(filterMinAmount.value) : undefined
      params.maxAmount = filterMaxAmount.value ? Number(filterMaxAmount.value) : undefined

      // 解析日期范围
      if (dateRange.value && dateRange.value.length === 2) {
        params.startDateFrom = dateRange.value[0] || undefined
        params.startDateTo = dateRange.value[1] || undefined
      }

      const res = await advancedSearch(params)
      tableData.value = res.content || []
      pagination.total = res.totalElements || 0
    } else {
      // 无搜索条件，使用普通列表
      const res = await getContractList(params)
      tableData.value = res.content || res
      pagination.total = res.totalElements || 0
    }
  } catch (error) {
    console.error('获取合同列表失败:', error)
    // 模拟数据
    tableData.value = [
      { id: 1, contractNo: '#CT-8921-A', title: 'Cloud Infrastructure Agreement', type: '服务合同', partyA: 'Company Inc.', partyB: 'Skyline Systems Inc.', amount: 145000, currency: 'USD', status: 'approved', startDate: 'Oct 12, 2023' },
      { id: 2, contractNo: '#CT-2044-C', title: 'Vendor Partnership Renewal', type: '采购合同', partyA: 'Company Inc.', partyB: 'Nexus Logistics Ltd.', amount: 42300, currency: 'USD', status: 'pending', startDate: 'Nov 05, 2023' },
      { id: 3, contractNo: '#CT-1102-K', title: 'Marketing Services SOW', type: '服务合同', partyA: 'Company Inc.', partyB: 'Brandly Agency', amount: 8500, currency: 'USD', status: 'draft', startDate: '--' },
      { id: 4, contractNo: '#CT-9901-X', title: 'Legacy Server Maintenance', type: '租赁合同', partyA: 'Company Inc.', partyB: 'Iron Data Corp.', amount: 290000, currency: 'USD', status: 'rejected', startDate: 'Jan 20, 2021' },
      { id: 5, contractNo: '#CT-7744-P', title: 'Office Lease Extension', type: '租赁合同', partyA: 'Company Inc.', partyB: 'Global Real Estate Group', amount: 1200000, currency: 'USD', status: 'approved', startDate: 'Dec 01, 2023' }
    ]
    pagination.total = 68
    updateStats()
  } finally {
    loading.value = false
  }
}

/**
 * 更新统计数据 - 从API获取真实数据
 */
async function updateStats() {
  try {
    const statsData = await getContractStats()
    // 后端返回格式: { totalCount, statusCount: { approved, draft, pending, reviewing } }
    stats.draft = statsData.statusCount?.draft || 0
    stats.pending = (statsData.statusCount?.pending || 0) + (statsData.statusCount?.reviewing || 0)
    stats.active = statsData.statusCount?.approved || 0
    stats.total = statsData.totalCount || 0
  } catch (error) {
    console.error('获取统计数据失败:', error)
    // 如果失败，使用表格数据计算
    stats.draft = tableData.value.filter(c => c.status === 'draft').length
    stats.pending = tableData.value.filter(c => c.status === 'pending' || c.status === 'reviewing').length
    stats.active = tableData.value.filter(c => c.status === 'approved').length
    stats.total = stats.draft + stats.pending + stats.active
  }
}

/**
 * 创建合同
 */
function handleCreate() {
  router.push('/contracts/create')
}

/**
 * 查看合同详情
 */
function handleView(row) {
  router.push(`/contracts/${row.id}`)
}

/**
 * 编辑合同
 */
function handleEdit(row) {
  router.push(`/contracts/${row.id}/edit`)
}

/**
 * 审批合同
 */
function handleApprove(row) {
  router.push(`/approval/todo?contractId=${row.id}`)
}

/**
 * 删除合同
 */
async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(
      t('contract.messages.deleteConfirm', { title: row.title }),
      t('contract.messages.deleteConfirmTitle'),
      { type: 'warning' }
    )
    await deleteContract(row.id)
    ElMessage.success(t('contract.messages.deleteSuccess'))
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('contract.messages.deleteFailed'))
    }
  }
}

/**
 * 搜索
 */
function handleSearch() {
  pagination.page = 1
  fetchData()
}

/**
 * 导出Excel
 */
function handleExport() {
  // 构建导出数据
  const exportData = tableData.value.map(row => ({
    [t('contract.columns.no')]: row.contractNo,
    [t('contract.columns.title')]: row.title,
    [t('contract.columns.type')]: getTypeText(row.type),
    [t('contract.columns.partyA')]: row.partyA,
    [t('contract.columns.partyB')]: row.partyB,
    [t('contract.columns.amount')]: formatCurrency(row.amount, row.currency),
    [t('contract.columns.startDate')]: row.startDate || '--',
    [t('contract.columns.status')]: getStatusText(row.status)
  }))

  // 使用 ExcelJS/SheetJS 导出
  if (exportData.length === 0) {
    ElMessage.warning(t('contract.messages.noDataToExport'))
    return
  }

  // 简单CSV导出
  const headers = Object.keys(exportData[0])
  const csvContent = [
    headers.join(','),
    ...exportData.map(row => headers.map(h => `"${row[h]}"`).join(','))
  ].join('\n')

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${t('contract.list.exportFileName', { date: new Date().toISOString().split('T')[0] })}.csv`
  link.click()
  URL.revokeObjectURL(link.href)

  ElMessage.success(t('contract.messages.exportSuccess'))
}

/**
 * 上一页
 */
function handlePrevPage() {
  if (pagination.page > 1) {
    pagination.page--
    fetchData()
  }
}

/**
 * 下一页
 */
function handleNextPage() {
  if (pagination.page < totalPages.value) {
    pagination.page++
    fetchData()
  }
}

/**
 * 跳转指定页
 */
function goToPage(page) {
  pagination.page = page
  fetchData()
}

/**
 * 每页条数变化
 */
function handleSizeChange() {
  pagination.page = 1 // 重置到第一页
  fetchData()
}

/**
 * 重置搜索条件
 */
function handleReset() {
  searchKeyword.value = ''
  filterStatus.value = ''
  filterType.value = ''
  filterPartyA.value = ''
  filterPartyB.value = ''
  filterMinAmount.value = ''
  filterMaxAmount.value = ''
  dateRange.value = ''
  pagination.page = 1
  pagination.size = 10
  fetchData()
}

/**
 * 获取状态文本
 */
function getStatusText(status) {
  const statusKeys = {
    draft: 'draft',
    pending: 'reviewing',
    approved: 'active',
    rejected: 'terminated',
    completed: 'completed',
    archived: 'archived'
  }
  const key = statusKeys[status]
  return key ? t('contract.status.' + key) : (status || '-')
}

/**
 * 获取合同类型文本
 */
function getTypeText(type) {
  const typeKeys = {
    '采购合同': 'purchase',
    '服务合同': 'service',
    '租赁合同': 'lease',
    '劳动合同': 'labor',
    '其他合同': 'other'
  }
  const key = typeKeys[type]
  return key ? t('contract.types.' + key) : (type || '-')
}

/**
 * 格式化金额（按币种 + 当前语言本地化）
 */
function formatCurrency(amount, currency) {
  if (amount === null || amount === undefined || amount === '') return '-'
  return formatCurrencyUtil(amount, currency || 'CNY', locale.value)
}

// 页面加载时获取数据
onMounted(async () => {
  await fetchData()
  await updateStats()
})
</script>

<style scoped>
/* ========== 使用主题CSS变量 ========== */

/* 页面容器 */
.contracts-page {
  max-width: 100%;
}

/* 页面标题 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title {
  font-size: 30px;
  font-weight: 900;
  color: var(--color-text-primary);
  margin: 0 0 4px 0;
  letter-spacing: -0.02em;
}

.page-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin: 0;
}

.create-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--color-primary) !important;
  border: none !important;
  border-radius: 8px !important;
  padding: 10px 20px !important;
  font-size: 14px !important;
  font-weight: 700 !important;
  color: white !important;
  box-shadow: 0 4px 14px rgba(19, 91, 236, 0.3) !important;
  cursor: pointer;
  transition: all 0.2s !important;
}

.create-btn:hover {
  opacity: 0.9 !important;
  transform: scale(0.98);
}

.create-btn svg {
  width: 18px;
  height: 18px;
}

/* ========== 统计卡片 ========== */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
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

.stat-icon.draft {
  background: var(--color-bg-page);
  color: var(--color-text-secondary);
}

.stat-icon.reviewing {
  background: var(--color-primary-light);
  color: var(--color-primary);
}

.stat-icon.active {
  background: rgba(103, 194, 58, 0.1);
  color: var(--color-success);
}

.stat-icon.total {
  background: var(--color-primary);
  color: white;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-secondary);
}

/* 筛选区域 */
.filter-section {
  margin-bottom: 24px;
}

.filter-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

/* 搜索框 */
.search-box {
  flex: 1;
  min-width: 200px;
  max-width: 300px;
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  width: 18px;
  height: 18px;
  color: var(--color-text-placeholder);
}

.search-input {
  width: 100%;
  padding: 10px 36px 10px 40px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 14px;
  color: var(--color-text-primary);
  background: white;
  transition: all 0.15s;
  outline: none;
}

.search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-light);
}

.search-clear {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  display: flex;
}

.search-clear svg {
  width: 14px;
  height: 14px;
  color: var(--color-text-placeholder);
}

/* 筛选按钮 */
.filter-buttons {
  display: flex;
  gap: 8px;
}

.filter-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-regular);
  cursor: pointer;
  transition: all 0.15s;
}

.filter-btn:hover {
  background: var(--color-bg-page);
  color: var(--color-text-primary);
}

.filter-btn svg {
  width: 18px;
  height: 18px;
}

/* 表格容器 */
.table-container {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
}

/* 数据表格 */
.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  padding: 14px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
  background: var(--color-bg-page);
  border-bottom: 1px solid var(--color-border);
}

.data-table td {
  padding: 14px 16px;
  font-size: 14px;
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border-lighter);
}

.data-table tbody tr:hover {
  background: var(--color-bg-page);
}

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.text-right {
  text-align: right;
}

.checkbox-col {
  width: 40px;
}

.checkbox {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: var(--color-primary);
}

.contract-id {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.contract-name {
  font-weight: 600;
}

.party-cell {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.amount {
  font-weight: 500;
  font-family: 'Monaco', 'Menlo', monospace;
}

.date {
  color: var(--color-text-secondary);
}

/* 状态徽章 */
.status-badge {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
}

.status-badge.draft {
  background: var(--color-bg-page);
  color: var(--color-text-secondary);
}

.status-badge.pending, .status-badge.reviewing {
  background: var(--color-primary-light);
  color: var(--color-primary);
}

.status-badge.approved, .status-badge.active {
  background: rgba(103, 194, 58, 0.1);
  color: var(--color-success);
}

.status-badge.rejected, .status-badge.terminated {
  background: rgba(245, 108, 108, 0.1);
  color: var(--color-danger);
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
}

.action-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
}

.action-btn svg {
  width: 18px;
  height: 18px;
  color: var(--color-text-secondary);
}

.action-btn:hover {
  background: var(--color-primary-light);
}

.action-btn:hover svg {
  color: var(--color-primary);
}

.action-btn.danger:hover {
  background: rgba(245, 108, 108, 0.1);
}

.action-btn.danger:hover svg {
  color: var(--color-danger);
}

/* 空状态 */
.empty-cell {
  text-align: center;
  padding: 60px 20px !important;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: var(--color-text-secondary);
}

.empty-state svg {
  width: 40px;
  height: 40px;
}

.empty-state p {
  margin: 0;
  font-size: 14px;
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid var(--color-border);
}

.pagination-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.pagination-info {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.pagination-info .font-semibold {
  font-weight: 600;
  color: var(--color-text-primary);
}

.pagination-buttons {
  display: flex;
  align-items: center;
  gap: 4px;
}

.page-btn {
  padding: 6px 12px;
  font-size: 14px;
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text-regular);
  cursor: pointer;
  transition: all 0.15s;
}

.page-btn:hover:not(:disabled) {
  background: var(--color-bg-page);
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 每页条数选择器 */
.page-size-selector {
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-size-label {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.page-size-select {
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: white;
  font-size: 14px;
  color: var(--color-text-primary);
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.page-size-select:hover {
  border-color: var(--color-primary);
}

.page-size-select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-light);
}

.page-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.page-dots {
  color: var(--color-text-secondary);
  padding: 0 4px;
}

/* 响应式 */
@media (max-width: 1200px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }

  .filter-row {
    flex-direction: column;
  }

  .search-box {
    max-width: 100%;
  }

  .filter-select,
  .date-box {
    width: 100%;
  }

  .page-header {
    flex-direction: column;
    gap: 16px;
  }

  .create-btn {
    width: 100%;
    justify-content: center;
  }

  .pagination {
    flex-direction: column;
    gap: 12px;
  }

  .data-table {
    display: block;
    overflow-x: auto;
  }
}
</style>
