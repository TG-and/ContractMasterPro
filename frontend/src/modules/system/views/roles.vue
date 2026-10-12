<template>
  <div class="roles-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ $t('system.roles.title') }}</h1>
        <p class="page-desc">{{ $t('system.roles.pageDesc') }}</p>
      </div>
      <button class="btn-add" @click="handleAdd">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        {{ $t('system.roles.add') }}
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
          <span class="stat-label">{{ $t('system.roles.totalRoles') }}</span>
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
          <span class="stat-label">{{ $t('system.roles.activeRoles') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon user">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <line x1="19" y1="8" x2="19" y2="14"/>
            <line x1="22" y1="11" x2="16" y2="11"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.userCount }}</span>
          <span class="stat-label">{{ $t('system.roles.userCountLabel') }}</span>
        </div>
      </div>
    </div>

    <!-- 角色列表 -->
    <div class="roles-table">
      <el-table :data="tableData" v-loading="loading" style="width: 100%"
        :header-cell-style="{ background: '#f8fafc', color: '#475569', fontWeight: '600', fontSize: '13px' }">
        <el-table-column prop="name" :label="$t('system.roles.name')" min-width="150">
          <template #default="{ row }">
            <div class="role-name-cell">
              <span class="role-name">{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="code" :label="$t('system.roles.code')" width="150" />
        <el-table-column prop="description" :label="$t('common.description')" min-width="200" show-overflow-tooltip />
        <el-table-column prop="userCount" :label="$t('system.roles.userCount')" width="100" align="center" />
        <el-table-column prop="status" :label="$t('common.status')" width="100" align="center">
          <template #default="{ row }">
            <span :class="['status-tag', row.status]">
              {{ row.status === 'active' ? $t('common.enabled') : $t('common.disabled') }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" :label="$t('common.createTime')" width="180" />
        <el-table-column :label="$t('common.actions')" width="200" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <button class="btn-action" @click="handleEdit(row)" :title="$t('common.edit')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn-action" @click="handlePermission(row)" :title="$t('system.roles.permissions')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </button>
              <button class="btn-action delete" @click="handleDelete(row)" :title="$t('common.delete')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3,6 5,6 21,6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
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
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 角色编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? $t('system.roles.edit') : $t('system.roles.add')" width="500px" destroy-on-close>
      <el-form :model="form" label-width="100px">
        <el-form-item :label="$t('system.roles.name')" required>
          <el-input v-model="form.name" :placeholder="$t('system.roles.namePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('system.roles.code')" required>
          <el-input v-model="form.code" :placeholder="$t('system.roles.codePlaceholder')" :disabled="isEdit" />
        </el-form-item>
        <el-form-item :label="$t('common.description')">
          <el-input v-model="form.description" type="textarea" :rows="3" :placeholder="$t('system.roles.descriptionPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('common.status')">
          <el-radio-group v-model="form.status">
            <el-radio value="active">{{ $t('common.enabled') }}</el-radio>
            <el-radio value="inactive">{{ $t('common.disabled') }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSubmit">{{ $t('common.confirm') }}</el-button>
      </template>
    </el-dialog>

    <!-- 权限配置对话框 -->
    <el-dialog v-model="permissionVisible" :title="$t('system.roles.permissions')" width="700px" destroy-on-close>
      <div class="permission-config" v-if="currentRole">
        <div class="permission-header">
          <span class="role-name">{{ $t('system.roles.currentRole', { name: currentRole.name }) }}</span>
        </div>
        <div class="menu-permission-list">
          <el-tree
            ref="treeRef"
            :data="allMenus"
            :props="{ label: 'name', children: 'children' }"
            show-checkbox
            node-key="id"
            :default-checked-keys="selectedMenus"
            @check="handleMenuCheck"
          >
            <template #default="{ node, data }">
              <div class="menu-item">
                <span class="menu-name">{{ node.label }}</span>
                <div class="menu-permissions" v-if="selectedMenus.includes(data.id)">
                  <el-checkbox-group
                    v-model="menuPermissions[data.id]"
                    size="small"
                    @change="() => {}"
                  >
                    <el-checkbox-button value="view">{{ $t('system.roles.permView') }}</el-checkbox-button>
                    <el-checkbox-button value="create">{{ $t('system.roles.permCreate') }}</el-checkbox-button>
                    <el-checkbox-button value="update">{{ $t('system.roles.permUpdate') }}</el-checkbox-button>
                    <el-checkbox-button value="delete">{{ $t('system.roles.permDelete') }}</el-checkbox-button>
                  </el-checkbox-group>
                </div>
              </div>
            </template>
          </el-tree>
        </div>
      </div>
      <template #footer>
        <el-button @click="permissionVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handlePermissionSubmit">{{ $t('common.save') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getRoles, createRole, updateRole, deleteRole, getRoleMenus, getAllMenus, assignMenus } from '../api'

const { t } = useI18n()
const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)
const permissionVisible = ref(false)
const isEdit = ref(false)
const currentRole = ref(null)
const treeRef = ref(null)
const allMenus = ref([])

const stats = reactive({
  total: 0,
  active: 0,
  userCount: 0
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  id: null,
  name: '',
  code: '',
  description: '',
  status: 'active'
})

// 菜单权限选项
const permissionOptions = [
  { label: t('system.roles.permView'), value: 'view' },
  { label: t('system.roles.permCreate'), value: 'create' },
  { label: t('system.roles.permUpdate'), value: 'update' },
  { label: t('system.roles.permDelete'), value: 'delete' }
]

// 选中的菜单和权限
const selectedMenus = ref([])
const menuPermissions = ref({})

// Mock数据
const mockRoles = [
  { id: 1, name: '超级管理员', code: 'admin', description: '拥有系统所有权限', userCount: 3, status: 'active', createdAt: '2024-01-01' },
  { id: 2, name: '系统管理员', code: 'sys_admin', description: '系统配置和用户管理权限', userCount: 5, status: 'active', createdAt: '2024-01-15' },
  { id: 3, name: '部门经理', code: 'dept_manager', description: '部门人员和合同审批权限', userCount: 12, status: 'active', createdAt: '2024-02-01' },
  { id: 4, name: '合同管理员', code: 'contract_admin', description: '合同创建、编辑和管理权限', userCount: 8, status: 'active', createdAt: '2024-02-10' },
  { id: 5, name: '法务人员', code: 'legal', description: '合同法务审核权限', userCount: 6, status: 'active', createdAt: '2024-02-15' },
  { id: 6, name: '财务人员', code: 'finance', description: '合同财务审批权限', userCount: 4, status: 'active', createdAt: '2024-02-20' },
  { id: 7, name: '普通员工', code: 'user', description: '基本查看和申请权限', userCount: 120, status: 'active', createdAt: '2024-03-01' },
  { id: 8, name: '访客', code: 'guest', description: '仅查看权限', userCount: 20, status: 'inactive', createdAt: '2024-03-05' }
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getRoles({ page: pagination.page, size: pagination.size })
    tableData.value = res.data?.list || res.data || mockRoles
    pagination.total = res.data?.total || mockRoles.length

    // 更新统计
    stats.total = tableData.value.length
    stats.active = tableData.value.filter(r => r.status === 'active').length
    stats.userCount = tableData.value.reduce((sum, r) => sum + (r.userCount || 0), 0)
  } catch (error) {
    // 使用mock数据
    const start = (pagination.page - 1) * pagination.size
    const end = start + pagination.size
    tableData.value = mockRoles.slice(start, end)
    pagination.total = mockRoles.length
    stats.total = mockRoles.length
    stats.active = mockRoles.filter(r => r.status === 'active').length
    stats.userCount = mockRoles.reduce((sum, r) => sum + (r.userCount || 0), 0)
  } finally {
    loading.value = false
  }
}

function handleAdd() {
  isEdit.value = false
  form.id = null
  form.name = ''
  form.code = ''
  form.description = ''
  form.status = 'active'
  dialogVisible.value = true
}

function handleEdit(row) {
  isEdit.value = true
  form.id = row.id
  form.name = row.name
  form.code = row.code
  form.description = row.description
  form.status = row.status
  dialogVisible.value = true
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(t('system.roles.deleteConfirm', { name: row.name }), t('common.confirmDelete'), { type: 'warning' })
    await deleteRole(row.id)
    ElMessage.success(t('common.deleteSuccess'))
    fetchData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
}

function handleSubmit() {
  if (!form.name || !form.code) {
    ElMessage.warning(t('system.roles.fillRequired'))
    return
  }

  const action = isEdit.value ? updateRole : createRole
  const data = {
    name: form.name,
    code: form.code,
    description: form.description,
    status: form.status
  }

  const request = isEdit.value ? action(form.id, data) : action(data)

  request
    .then(() => {
      ElMessage.success(isEdit.value ? t('common.updateSuccess') : t('common.addSuccess'))
      dialogVisible.value = false
      fetchData()
    })
    .catch(() => {
      ElMessage.error(isEdit.value ? t('common.updateFailed') : t('common.createFailed'))
    })
}

// 处理菜单勾选
function handleMenuCheck(data, checked) {
  const checkedKeys = treeRef.value?.getCheckedKeys() || []
  selectedMenus.value = checkedKeys

  // 如果菜单被选中但没有权限，默认为查看权限
  if (checked.checkedKeys.includes(data.id) && !menuPermissions.value[data.id]) {
    menuPermissions.value[data.id] = ['view']
  }
}

async function handlePermission(row) {
  currentRole.value = row
  permissionVisible.value = true

  try {
    // 获取所有菜单
    const menusRes = await getAllMenus()
    allMenus.value = menusRes.data || menusRes || []

    // 获取角色已有权限
    const roleMenusRes = await getRoleMenus(row.id)
    const roleMenus = roleMenusRes.data || roleMenusRes || []

    // 处理选中的菜单
    selectedMenus.value = roleMenus.map(m => m.menuId || m.id)

    // 处理每个菜单的权限
    menuPermissions.value = {}
    roleMenus.forEach(m => {
      menuPermissions.value[m.menuId || m.id] = m.permissions || []
    })
  } catch (error) {
    ElMessage.error(t('system.roles.loadPermissionsFailed'))
  }
}

async function handlePermissionSubmit() {
  if (!currentRole.value) return

  try {
    // 构建菜单权限数据
    const menuData = selectedMenus.value.map(menuId => ({
      menuId,
      permissions: menuPermissions.value[menuId] || ['view']
    }))

    await assignMenus(currentRole.value.id, { menus: menuData })
    ElMessage.success(t('system.roles.permissionSaveSuccess'))
    permissionVisible.value = false
  } catch (error) {
    ElMessage.error(t('system.roles.permissionSaveFailed'))
  }
}

function handleSizeChange(size) {
  pagination.size = size
  fetchData()
}

function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.roles-page {
  max-width: 1400px;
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

.btn-add {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: linear-gradient(135deg, #135bec, #1e40af);
  cursor: pointer;
}

.btn-add svg { width: 16px; height: 16px; }
.btn-add:hover { background: linear-gradient(135deg, #1e40af, #1e3a8a); }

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
.stat-icon.active { background: #dcfce7; color: #22c55e; }
.stat-icon.user { background: #fef3c7; color: #f59e0b; }

.stat-info { display: flex; flex-direction: column; }
.stat-value { font-size: 24px; font-weight: 700; color: #1e293b; }
.stat-label { font-size: 13px; color: #94a3b8; }

.roles-table {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  margin-bottom: 24px;
}

.role-name-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.role-name {
  font-weight: 500;
  color: #1e293b;
}

.status-tag {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.active { background: #dcfce7; color: #16a34a; }
.status-tag.inactive { background: #f1f5f9; color: #64748b; }

.action-buttons {
  display: flex;
  gap: 8px;
}

.btn-action {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-action svg { width: 14px; height: 14px; color: #64748b; }
.btn-action:hover { background: #e0e7ff; }
.btn-action:hover svg { color: #135bec; }
.btn-action.delete:hover { background: #fee2e2; }
.btn-action.delete:hover svg { color: #ef4444; }

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}

.permission-tree {
  padding: 10px;
}

.permission-config {
  max-height: 500px;
  overflow-y: auto;
}

.permission-header {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.role-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.menu-permission-list {
  padding: 8px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 0;
}

.menu-name {
  font-size: 14px;
  color: #475569;
}

.menu-permissions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.menu-permissions :deep(.el-checkbox-button) {
  margin-right: 0;
}

.menu-permissions :deep(.el-checkbox-button__inner) {
  padding: 4px 8px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .stats-cards { grid-template-columns: 1fr; }
}
</style>
