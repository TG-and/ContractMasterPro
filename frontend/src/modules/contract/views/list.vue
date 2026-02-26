<template>
  <div class="contract-list-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-title">
        <h2>{{ $t('menu.contracts') }}</h2>
        <span class="total-count">共 {{ pagination.total }} 条记录</span>
      </div>
      <div class="header-actions">
        <el-button type="primary" @click="handleCreate">
          <el-icon><Plus /></el-icon>
          {{ $t('common.add') }}
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选区域 -->
    <div class="search-bar">
      <el-input
        v-model="searchKeyword"
        :placeholder="$t('contract.title') + ' / ' + $t('contract.no')"
        class="search-input"
        clearable
        @keyup.enter="handleSearch"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
        <template #append>
          <el-button :icon="Search" @click="handleSearch">{{ $t('common.search') }}</el-button>
        </template>
      </el-input>

      <div class="filter-tags">
        <el-select v-model="filterStatus" :placeholder="$t('contract.status')" clearable @change="handleFilterChange">
          <el-option value="draft" :label="$t('contract.draft')" />
          <el-option value="pending" :label="$t('contract.pending')" />
          <el-option value="approved" :label="$t('contract.approved')" />
          <el-option value="rejected" :label="$t('contract.rejected')" />
          <el-option value="completed" :label="$t('contract.completed')" />
          <el-option value="archived" :label="$t('contract.archived')" />
        </el-select>
      </div>
    </div>

    <!-- 合同列表表格 -->
    <div class="table-container">
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%"
        stripe
        :header-cell-style="{ background: '#f8fafc', color: '#1e293b', fontWeight: '600' }"
      >
        <el-table-column prop="contractNo" :label="$t('contract.no')" width="180">
          <template #default="{ row }">
            <span class="contract-no">{{ row.contractNo }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="title" :label="$t('contract.title')" min-width="200">
          <template #default="{ row }">
            <div class="contract-title" @click="handleView(row)">{{ row.title }}</div>
          </template>
        </el-table-column>

        <el-table-column prop="type" :label="$t('contract.type')" width="120">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.type || '-' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="status" :label="$t('contract.status')" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" effect="dark" size="small">
              {{ $t(`contract.${row.status}`) }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="partyA" :label="$t('contract.partyA')" width="150" show-overflow-tooltip />

        <el-table-column prop="partyB" :label="$t('contract.partyB')" width="150" show-overflow-tooltip />

        <el-table-column prop="amount" :label="$t('contract.amount')" width="140" align="right">
          <template #default="{ row }">
            <span class="amount">{{ formatCurrency(row.amount, row.currency) }}</span>
          </template>
        </el-table-column>

        <el-table-column prop="endDate" :label="$t('contract.endDate')" width="120">
          <template #default="{ row }">
            {{ row.endDate || '-' }}
          </template>
        </el-table-column>

        <el-table-column :label="$t('common.edit')" width="150" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button link type="primary" size="small" @click="handleView(row)">
                {{ $t('common.edit') }}
              </el-button>
              <el-button link type="danger" size="small" @click="handleDelete(row)">
                {{ $t('common.delete') }}
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
    <div class="pagination-container">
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
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Plus } from '@element-plus/icons-vue'
import { getContractList, searchContracts, deleteContract } from '../api'

const router = useRouter()
const { t } = useI18n()

// 加载状态
const loading = ref(false)
// 搜索关键词
const searchKeyword = ref('')
// 筛选状态
const filterStatus = ref('')
// 表格数据
const tableData = ref([])

// 分页配置
const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

/**
 * 获取合同列表数据
 */
async function fetchData() {
  loading.value = true
  try {
    const params = {
      page: pagination.page - 1,
      size: pagination.size
    }

    let res
    if (searchKeyword.value) {
      res = await searchContracts(searchKeyword.value)
      tableData.value = res.content || res
      pagination.total = res.totalElements || res.length || 0
    } else {
      res = await getContractList(params)
      tableData.value = res.content || res
      pagination.total = res.totalElements || 0
    }
  } catch (error) {
    ElMessage.error('加载失败：' + (error.message || '未知错误'))
  } finally {
    loading.value = false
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
 * 删除合同
 */
async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(
      `确定删除合同"${row.title}"吗？此操作不可恢复。`,
      '删除确认',
      { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' }
    )
    await deleteContract(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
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
 * 筛选状态变更
 */
function handleFilterChange() {
  pagination.page = 1
  fetchData()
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
 * 获取状态标签类型
 */
function getStatusType(status) {
  const types = {
    draft: 'info',
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    completed: 'success',
    archived: 'info'
  }
  return types[status] || 'info'
}

/**
 * 格式化金额
 */
function formatCurrency(amount, currency) {
  if (!amount) return '-'
  const locale = currency === 'USD' ? 'en-US' : 'zh-CN'
  const curr = currency || 'CNY'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: curr
  }).format(amount)
}

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
/* 页面容器 */
.contract-list-container {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

.total-count {
  font-size: 13px;
  color: #64748b;
  margin-left: 12px;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.search-input {
  width: 400px;
}

/* 表格容器 */
.table-container {
  margin-bottom: 20px;
}

.table-container :deep(.el-table) {
  border-radius: 8px;
  overflow: hidden;
}

.table-container :deep(.el-table__row) {
  transition: background 0.2s;
}

.table-container :deep(.el-table__row:hover) {
  background: #f8fafc !important;
}

/* 合同编号 */
.contract-no {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  color: #64748b;
}

/* 合同标题 */
.contract-title {
  color: #1e293b;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s;
}

.contract-title:hover {
  color: #409EFF;
}

/* 金额 */
.amount {
  font-family: 'Monaco', 'Menlo', monospace;
  font-weight: 500;
  color: #1e293b;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
}

/* 分页容器 */
.pagination-container {
  display: flex;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

.pagination-container :deep(.el-pagination) {
  --el-pagination-button-bg-color: #f8fafc;
}
</style>
