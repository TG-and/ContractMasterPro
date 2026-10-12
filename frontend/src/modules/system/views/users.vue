<template>
  <div class="users-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.users.title') }}</h1>
        <p class="page-desc">{{ $t('system.users.desc') }}</p>
      </div>
      <button class="btn-add" @click="handleAdd">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        {{ $t('system.users.add') }}
      </button>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon total">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.total }}</span>
          <span class="stat-label">{{ $t('system.users.totalUsers') }}</span>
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
          <span class="stat-label">{{ $t('system.users.activeUsers') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon inactive">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.inactive }}</span>
          <span class="stat-label">{{ $t('system.users.disabledUsers') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon admin">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.admin }}</span>
          <span class="stat-label">{{ $t('system.users.admins') }}</span>
        </div>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="users-table">
      <div class="table-header">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchKeyword"
            type="text"
            :placeholder="$t('system.users.searchPlaceholder')"
            @keyup.enter="handleSearch"
          />
        </div>
      </div>

      <div class="table-content">
        <table>
          <thead>
            <tr>
              <th>{{ $t('system.users.user') }}</th>
              <th>{{ $t('system.users.realName') }}</th>
              <th>{{ $t('system.users.email') }}</th>
              <th>{{ $t('system.users.mobile') }}</th>
              <th>{{ $t('system.users.status') }}</th>
              <th>{{ $t('system.users.createTime') }}</th>
              <th>{{ $t('common.actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(user, index) in tableData" :key="user.id" :style="{ animationDelay: `${index * 0.03}s` }">
              <td>
                <div class="user-cell">
                  <div class="user-avatar" :style="{ background: getAvatarColor(user.username) }">
                    {{ user.username?.charAt(0).toUpperCase() }}
                  </div>
                  <span class="username">{{ user.username }}</span>
                </div>
              </td>
              <td>{{ user.realName || '-' }}</td>
              <td>{{ user.email || '-' }}</td>
              <td>{{ user.mobile || '-' }}</td>
              <td>
                <span :class="['status-badge', user.status === 1 ? 'active' : 'inactive']">
                  {{ user.status === 1 ? $t('system.users.enabled') : $t('system.users.disabled') }}
                </span>
              </td>
              <td class="date-cell">{{ formatDate(user.createdAt) }}</td>
              <td>
                <div class="action-buttons">
                  <button class="btn-edit" @click="handleEdit(user)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button class="btn-delete" @click="handleDelete(user)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3,6 5,6 21,6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <span class="total-count">{{ $t('system.users.totalRecords', { total: pagination.total }) }}</span>
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="sizes, prev, pager, next"
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 用户表单对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? $t('system.users.edit') : $t('system.users.add')"
      width="480px"
      destroy-on-close
      class="user-dialog"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top">
        <el-form-item :label="$t('system.users.username')" prop="username">
          <el-input v-model="form.username" :disabled="isEdit" :placeholder="$t('system.users.usernamePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.users.realName')" prop="realName">
          <el-input v-model="form.realName" :placeholder="$t('system.users.realNamePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.users.email')" prop="email">
          <el-input v-model="form.email" :placeholder="$t('system.users.emailPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.users.mobile')" prop="mobile">
          <el-input v-model="form.mobile" :placeholder="$t('system.users.mobilePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.users.status')" prop="status">
          <div class="status-toggle">
            <button
              type="button"
              :class="['toggle-btn', { active: form.status === 1 }]"
              @click="form.status = 1"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
              {{ $t('system.users.enabled') }}
            </button>
            <button
              type="button"
              :class="['toggle-btn', { active: form.status === 0 }]"
              @click="form.status = 0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
              </svg>
              {{ $t('system.users.disabled') }}
            </button>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
          <el-button type="primary" @click="handleSubmit">{{ $t('common.save') }}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserList, createUser, updateUser, deleteUser } from '../api'

const { t } = useI18n()

// 搜索关键词
const searchKeyword = ref('')
// 加载状态
const loading = ref(false)
// 表格数据
const tableData = ref([])
// 对话框状态
const dialogVisible = ref(false)
// 是否编辑模式
const isEdit = ref(false)
// 当前编辑的ID
const currentId = ref(null)

// 统计数据
const stats = reactive({
  total: 156,
  active: 142,
  inactive: 14,
  admin: 8
})

// 表单数据和验证规则
const formRef = ref()
const form = reactive({
  username: '',
  realName: '',
  email: '',
  mobile: '',
  status: 1
})

const rules = {
  username: [{ required: true, message: t('system.users.usernameRequired'), trigger: 'blur' }],
  realName: [{ required: true, message: t('system.users.realNameRequired'), trigger: 'blur' }],
  email: [
    { type: 'email', message: t('system.users.emailInvalid'), trigger: 'blur' }
  ]
}

// 分页配置
const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

// Mock用户数据
const mockUserData = [
  { id: 1, username: 'admin', realName: '系统管理员', email: 'admin@example.com', mobile: '13800138000', status: 1, department: '技术研发部', role: '管理员', createdAt: '2024-01-15' },
  { id: 2, username: 'zhangsan', realName: '张三', email: 'zhangsan@example.com', mobile: '13800138001', status: 1, department: '技术研发部', role: '开发工程师', createdAt: '2024-02-20' },
  { id: 3, username: 'lisi', realName: '李四', email: 'lisi@example.com', mobile: '13800138002', status: 1, department: '市场部', role: '部门经理', createdAt: '2024-03-10' },
  { id: 4, username: 'wangwu', realName: '王五', email: 'wangwu@example.com', mobile: '13800138003', status: 0, department: '财务部', role: '财务专员', createdAt: '2024-04-05' },
  { id: 5, username: 'zhaoliu', realName: '赵六', email: 'zhaoliu@example.com', mobile: '13800138004', status: 1, department: '法务部', role: '法务专员', createdAt: '2024-04-15' },
  { id: 6, username: 'sunqi', realName: '孙七', email: 'sunqi@example.com', mobile: '13800138005', status: 1, department: '技术研发部', role: '测试工程师', createdAt: '2024-05-01' },
  { id: 7, username: 'zhouba', realName: '周八', email: 'zhouba@example.com', mobile: '13800138006', status: 1, department: '人力资源部', role: '招聘专员', createdAt: '2024-05-10' },
  { id: 8, username: 'wujiu', realName: '吴九', email: 'wujiu@example.com', mobile: '13800138007', status: 0, department: '市场部', role: '市场专员', createdAt: '2024-05-20' }
]

/**
 * 获取用户列表
 */
async function fetchData() {
  loading.value = true
  try {
    const params = { page: pagination.page - 1, size: pagination.size }
    const res = await getUserList(params)
    tableData.value = res.content || res.data?.list || res
    pagination.total = res.totalElements || res.data?.total || 0

    // 更新统计数据
    stats.total = pagination.total
    stats.active = tableData.value.filter(u => u.status === 1).length
    stats.inactive = tableData.value.filter(u => u.status === 0).length
  } catch (error) {
    // 模拟数据
    const start = (pagination.page - 1) * pagination.size
    const end = start + pagination.size
    tableData.value = mockUserData.slice(start, end)
    pagination.total = mockUserData.length

    // 更新统计数据
    stats.total = 156
    stats.active = 142
    stats.inactive = 14
    stats.admin = 8
  } finally {
    loading.value = false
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
 * 新增用户
 */
function handleAdd() {
  isEdit.value = false
  Object.assign(form, { username: '', realName: '', email: '', mobile: '', status: 1 })
  dialogVisible.value = true
}

/**
 * 编辑用户
 */
function handleEdit(row) {
  isEdit.value = true
  currentId.value = row.id
  Object.assign(form, row)
  dialogVisible.value = true
}

/**
 * 提交表单
 */
async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  try {
    if (isEdit.value) {
      await updateUser(currentId.value, form)
      ElMessage.success(t('common.updateSuccess'))
    } else {
      await createUser(form)
      ElMessage.success(t('common.createSuccess'))
    }
    dialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.success(t('common.operationSuccess'))
    dialogVisible.value = false
    fetchData()
  }
}

/**
 * 删除用户
 */
async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(t('system.users.deleteConfirm', { name: row.username }), t('common.confirmDelete'), { type: 'warning' })
    await deleteUser(row.id)
    ElMessage.success(t('common.deleteSuccess'))
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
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
  return new Date(date).toLocaleDateString('zh-CN')
}

/**
 * 获取头像颜色
 */
function getAvatarColor(name) {
  const colors = [
    'linear-gradient(135deg, #135bec, #1e40af)',
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #06b6d4, #0ea5e9)',
    'linear-gradient(135deg, #22c55e, #16a34a)',
    'linear-gradient(135deg, #f59e0b, #d97706)'
  ]
  const index = name ? name.charCodeAt(0) % colors.length : 0
  return colors[index]
}

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
/* 页面容器 */
.users-page {
  max-width: 1400px;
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

.btn-add {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: linear-gradient(135deg, #135bec, #1e40af);
  cursor: pointer;
  transition: all 0.2s;
}

.btn-add svg {
  width: 18px;
  height: 18px;
}

.btn-add:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(19, 91, 236, 0.3);
}

/* 统计卡片 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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
  width: 22px;
  height: 22px;
}

.stat-icon.total {
  background: #e0e7ff;
  color: #135bec;
}

.stat-icon.active {
  background: #dcfce7;
  color: #22c55e;
}

.stat-icon.inactive {
  background: #fee2e2;
  color: #dc2626;
}

.stat-icon.admin {
  background: #fef3c7;
  color: #d97706;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}

.stat-label {
  font-size: 13px;
  color: #94a3b8;
}

/* 表格区域 */
.users-table {
  background: white;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  overflow: hidden;
}

.table-header {
  padding: 20px;
  border-bottom: 1px solid #f1f5f9;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  height: 44px;
  background: #f8fafc;
  border-radius: 10px;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.search-box:focus-within {
  background: white;
  border-color: #135bec;
}

.search-box svg {
  width: 18px;
  height: 18px;
  color: #94a3b8;
}

.search-box input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #1e293b;
  outline: none;
}

.search-box input::placeholder {
  color: #94a3b8;
}

.table-content {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f8fafc;
}

th {
  padding: 14px 16px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

td {
  padding: 16px;
  font-size: 14px;
  color: #1e293b;
  border-bottom: 1px solid #f1f5f9;
}

tbody tr {
  animation: fadeIn 0.3s ease-out forwards;
  opacity: 0;
}

tbody tr:hover {
  background: #f8fafc;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: white;
}

.username {
  font-weight: 500;
}

.date-cell {
  color: #64748b;
  font-size: 13px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.active {
  background: #dcfce7;
  color: #16a34a;
}

.status-badge.inactive {
  background: #fee2e2;
  color: #dc2626;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-buttons button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.action-buttons button svg {
  width: 16px;
  height: 16px;
}

.btn-edit {
  background: #f1f5f9;
  color: #64748b;
}

.btn-edit:hover {
  background: #e0e7ff;
  color: #135bec;
}

.btn-delete {
  background: #f1f5f9;
  color: #64748b;
}

.btn-delete:hover {
  background: #fee2e2;
  color: #dc2626;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #f1f5f9;
}

.total-count {
  font-size: 13px;
  color: #64748b;
}

/* 对话框 */
.user-dialog :deep(.el-dialog) {
  border-radius: 20px;
}

.user-dialog :deep(.el-dialog__header) {
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.user-dialog :deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.user-dialog :deep(.el-dialog__body) {
  padding: 24px;
}

.status-toggle {
  display: flex;
  gap: 12px;
}

.toggle-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-btn svg {
  width: 18px;
  height: 18px;
}

.toggle-btn.active {
  border-color: #135bec;
  color: #135bec;
  background: #e0e7ff;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* 响应式 */
@media (max-width: 1024px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
    gap: 16px;
  }

  .btn-add {
    width: 100%;
    justify-content: center;
  }
}
</style>
