<template>
  <div class="logs-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">操作日志</h1>
        <p class="page-desc">查看系统操作记录和审计日志</p>
      </div>
      <button class="btn-export" @click="handleExport">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7,10 12,15 17,10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        导出日志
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
          <span class="stat-label">日志总数</span>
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
          <span class="stat-label">今日日志</span>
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
          <span class="stat-label">错误日志</span>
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
          placeholder="搜索操作人、操作内容..."
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="filter-group">
        <select v-model="filterModule" class="filter-select">
          <option value="">全部模块</option>
          <option value="contract">合同管理</option>
          <option value="template">模板管理</option>
          <option value="approval">审批管理</option>
          <option value="system">系统管理</option>
        </select>
        <select v-model="filterAction" class="filter-select">
          <option value="">全部操作</option>
          <option value="create">创建</option>
          <option value="edit">编辑</option>
          <option value="delete">删除</option>
          <option value="approve">审批</option>
          <option value="login">登录</option>
          <option value="logout">退出</option>
        </select>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
          class="date-picker"
        />
        <button class="btn-reset" @click="handleReset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          重置
        </button>
        <button class="btn-search" @click="handleSearch">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          搜索
        </button>
      </div>
    </div>

    <!-- 日志列表 -->
    <div class="logs-table">
      <el-table :data="tableData" v-loading="loading" style="width: 100%"
        :header-cell-style="{ background: '#f8fafc', color: '#475569', fontWeight: '600', fontSize: '13px' }">
        <el-table-column prop="time" label="操作时间" width="180" />
        <el-table-column prop="user" label="操作人" width="150" />
        <el-table-column prop="module" label="模块" width="120">
          <template #default="{ row }">
            <span :class="['module-tag', row.module]">{{ getModuleText(row.module) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="action" label="操作类型" width="100">
          <template #default="{ row }">
            <span :class="['action-tag', row.action]">{{ getActionText(row.action) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="detail" label="操作内容" min-width="250" show-overflow-tooltip />
        <el-table-column prop="ip" label="IP地址" width="140" />
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <span :class="['status-tag', row.status]">
              {{ row.status === 'success' ? '成功' : '失败' }}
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
import { ref, reactive, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const loading = ref(false)
const tableData = ref([])
const searchKeyword = ref('')
const filterModule = ref('')
const filterAction = ref('')
const dateRange = ref([])

const stats = reactive({
  total: 2856,
  today: 156,
  error: 12
})

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

// 完整的Mock日志数据
const allLogs = [
  { id: 1, time: '2026-03-02 14:30:25', user: '张三', module: 'contract', action: 'create', detail: '创建合同：软件开发服务合同（CT-20260302-001）', ip: '192.168.1.100', status: 'success' },
  { id: 2, time: '2026-03-02 14:28:10', user: '李四', module: 'approval', action: 'approve', detail: '审批通过合同：办公设备采购合同（CT-20260301-002）', ip: '192.168.1.101', status: 'success' },
  { id: 3, time: '2026-03-02 14:25:45', user: '王五', module: 'template', action: 'edit', detail: '更新模板：软件开发服务合同', ip: '192.168.1.102', status: 'success' },
  { id: 4, time: '2026-03-02 14:20:30', user: '赵六', module: 'system', action: 'login', detail: '用户登录系统', ip: '192.168.1.103', status: 'success' },
  { id: 5, time: '2026-03-02 14:18:15', user: '李四', module: 'contract', action: 'delete', detail: '删除合同草稿', ip: '192.168.1.101', status: 'success' },
  { id: 6, time: '2026-03-02 14:15:00', user: '孙七', module: 'contract', action: 'create', detail: '创建合同：办公楼租赁合同', ip: '192.168.1.104', status: 'failed' },
  { id: 7, time: '2026-03-02 14:10:20', user: '张三', module: 'approval', action: 'approve', detail: '审批驳回合同：劳动合同', ip: '192.168.1.100', status: 'success' },
  { id: 8, time: '2026-03-02 14:05:55', user: '周八', module: 'system', action: 'login', detail: '用户登录系统', ip: '192.168.1.105', status: 'success' },
  { id: 9, time: '2026-03-02 13:50:30', user: '吴九', module: 'contract', action: 'create', detail: '创建合同：云计算服务合同（CT-20260302-003）', ip: '192.168.1.106', status: 'success' },
  { id: 10, time: '2026-03-02 13:45:20', user: '郑十', module: 'template', action: 'create', detail: '创建模板：采购合同模板', ip: '192.168.1.107', status: 'success' },
  { id: 11, time: '2026-03-02 13:40:15', user: '钱一', module: 'approval', action: 'approve', detail: '审批通过合同：市场营销服务合同', ip: '192.168.1.108', status: 'success' },
  { id: 12, time: '2026-03-02 13:35:00', user: '孙二', module: 'system', action: 'logout', detail: '用户退出系统', ip: '192.168.1.109', status: 'success' },
  { id: 13, time: '2026-03-02 13:30:45', user: '李三', module: 'contract', action: 'edit', detail: '编辑合同：设备采购合同', ip: '192.168.1.110', status: 'success' },
  { id: 14, time: '2026-03-02 13:25:30', user: '赵四', module: 'template', action: 'delete', detail: '删除模板：旧版合同模板', ip: '192.168.1.111', status: 'success' },
  { id: 15, time: '2026-03-02 13:20:15', user: '王五', module: 'approval', action: 'approve', detail: '审批通过合同：咨询服务合同', ip: '192.168.1.102', status: 'failed' },
  { id: 16, time: '2026-03-02 13:15:00', user: '张三', module: 'system', action: 'login', detail: '用户登录系统', ip: '192.168.1.100', status: 'success' }
]

// 过滤后的数据
const filteredData = computed(() => {
  let data = [...allLogs]

  // 关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    data = data.filter(log =>
      log.user.toLowerCase().includes(keyword) ||
      log.detail.toLowerCase().includes(keyword) ||
      log.ip.includes(keyword)
    )
  }

  // 模块过滤
  if (filterModule.value) {
    data = data.filter(log => log.module === filterModule.value)
  }

  // 操作类型过滤
  if (filterAction.value) {
    data = data.filter(log => log.action === filterAction.value)
  }

  // 日期范围过滤
  if (dateRange.value && dateRange.value.length === 2) {
    const [startDate, endDate] = dateRange.value
    data = data.filter(log => {
      const logDate = log.time.split(' ')[0]
      return logDate >= startDate && logDate <= endDate
    })
  }

  return data
})

async function fetchData() {
  loading.value = true
  try {
    // 计算分页
    const start = (pagination.page - 1) * pagination.size
    const end = start + pagination.size

    // 应用过滤
    const filtered = filteredData.value
    pagination.total = filtered.length

    // 分页
    tableData.value = filtered.slice(start, end)

    // 更新统计数据
    stats.total = allLogs.length
    stats.today = allLogs.filter(log => log.time.startsWith('2026-03-02')).length
    stats.error = allLogs.filter(log => log.status === 'failed').length
  } finally {
    loading.value = false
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
  dateRange.value = []
  pagination.page = 1
  fetchData()
}

function handleExport() {
  // 导出所有过滤后的数据
  const dataToExport = filteredData.value.length > 0 ? filteredData.value : allLogs

  // 创建CSV内容
  const headers = ['操作时间', '操作人', '模块', '操作类型', '操作内容', 'IP地址', '状态']
  const csvContent = [
    headers.join(','),
    ...dataToExport.map(log => [
      log.time,
      log.user,
      getModuleText(log.module),
      getActionText(log.action),
      `"${log.detail}"`,
      log.ip,
      log.status === 'success' ? '成功' : '失败'
    ].join(','))
  ].join('\n')

  // 创建下载
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `操作日志_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()

  ElMessage.success(`成功导出 ${dataToExport.length} 条日志记录`)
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
  const texts = { contract: '合同管理', template: '模板管理', approval: '审批管理', system: '系统管理' }
  return texts[module] || module
}

function getActionText(action) {
  const texts = { create: '创建', edit: '编辑', delete: '删除', approve: '审批', login: '登录', logout: '退出' }
  return texts[action] || action
}

onMounted(() => {
  fetchData()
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

.search-input:focus { border-color: #135bec; }

.filter-group {
  display: flex;
  gap: 12px;
  align-items: center;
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

.action-tag.create { background: #dcfce7; color: #16a34a; }
.action-tag.edit { background: #e0e7ff; color: #135bec; }
.action-tag.delete { background: #fee2e2; color: #dc2626; }
.action-tag.approve { background: #fef3c7; color: #d97706; }
.action-tag.login { background: #f1f5f9; color: #64748b; }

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
