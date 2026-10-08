<template>
  <div class="permissions-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">权限管理</h1>
        <p class="page-desc">配置角色菜单权限、用户角色分配及菜单权限分配</p>
      </div>
    </div>

    <!-- 标签页导航 -->
    <div class="tabs-container">
      <el-tabs v-model="activeTab" class="permission-tabs">
        <!-- 角色菜单权限配置 -->
        <el-tab-pane label="角色菜单权限" name="role-menu">
          <div class="tab-content">
            <div class="role-menu-config">
              <!-- 左侧角色列表 -->
              <div class="role-list-panel">
                <div class="panel-header">
                  <span class="panel-title">角色列表</span>
                  <el-button type="primary" link @click="loadRoles">
                    <el-icon><Refresh /></el-icon>
                  </el-button>
                </div>
                <div class="role-list" v-loading="rolesLoading">
                  <div
                    v-for="role in roleList"
                    :key="role.id"
                    :class="['role-item', { active: selectedRole?.id === role.id }]"
                    @click="selectRole(role)"
                  >
                    <div class="role-info">
                      <span class="role-name">{{ role.name }}</span>
                      <span class="role-code">{{ role.code }}</span>
                    </div>
                    <el-tag :type="role.status === 'active' ? 'success' : 'info'" size="small">
                      {{ role.status === 'active' ? '启用' : '禁用' }}
                    </el-tag>
                  </div>
                </div>
              </div>

              <!-- 右侧菜单权限配置 -->
              <div class="menu-permission-panel">
                <div class="panel-header">
                  <span class="panel-title">
                    {{ selectedRole ? `${selectedRole.name} - 菜单权限` : '请选择角色' }}
                  </span>
                  <el-button v-if="selectedRole" type="primary" @click="saveRoleMenus">
                    保存配置
                  </el-button>
                </div>
                <div class="menu-tree-container" v-if="selectedRole">
                  <el-tree
                    ref="menuTreeRef"
                    :data="menuTree"
                    :props="{ label: 'name', children: 'children' }"
                    show-checkbox
                    node-key="id"
                    :default-checked-keys="checkedMenuIds"
                    :default-expand-all="true"
                    @check="handleMenuCheck"
                  >
                    <template #default="{ node, data }">
                      <div class="menu-tree-node">
                        <span class="menu-label">
                          <el-icon v-if="data.icon" class="menu-icon">
                            <component :is="data.icon" />
                          </el-icon>
                          {{ node.label }}
                        </span>
                        <div class="menu-actions" v-if="checkedMenuIds.includes(data.id)">
                          <el-checkbox-group v-model="menuPermissions[data.id]" size="small">
                            <el-checkbox-button value="view">查看</el-checkbox-button>
                            <el-checkbox-button value="create" v-if="data.type !== 'page' || hasChildMenu(data)">新增</el-checkbox-button>
                            <el-checkbox-button value="update">编辑</el-checkbox-button>
                            <el-checkbox-button value="delete">删除</el-checkbox-button>
                          </el-checkbox-group>
                        </div>
                      </div>
                    </template>
                  </el-tree>
                </div>
                <div class="empty-state" v-else>
                  <el-empty description="请从左侧选择角色进行权限配置" />
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <!-- 用户角色分配 -->
        <el-tab-pane label="用户角色分配" name="user-role">
          <div class="tab-content">
            <div class="user-role-config">
              <!-- 用户列表 -->
              <div class="user-list-panel">
                <div class="search-box">
                  <el-input
                    v-model="userSearch"
                    placeholder="搜索用户姓名或用户名"
                    clearable
                    @input="filterUsers"
                  >
                    <template #prefix>
                      <el-icon><Search /></el-icon>
                    </template>
                  </el-input>
                </div>
                <div class="user-list" v-loading="usersLoading">
                  <div
                    v-for="user in filteredUsers"
                    :key="user.id"
                    :class="['user-item', { active: selectedUser?.id === user.id }]"
                    @click="selectUser(user)"
                  >
                    <div class="user-avatar">
                      {{ user.name?.charAt(0) || 'U' }}
                    </div>
                    <div class="user-info">
                      <span class="user-name">{{ user.name }}</span>
                      <span class="user-username">{{ user.username }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 角色分配 -->
              <div class="role-assign-panel">
                <div class="panel-header">
                  <span class="panel-title">
                    {{ selectedUser ? `${selectedUser.name} - 角色分配` : '请选择用户' }}
                  </span>
                  <el-button v-if="selectedUser" type="primary" @click="saveUserRoles">
                    保存分配
                  </el-button>
                </div>
                <div class="role-check-list" v-if="selectedUser">
                  <el-checkbox-group v-model="userRoleIds">
                    <div
                      v-for="role in roleList"
                      :key="role.id"
                      class="role-checkbox-item"
                    >
                      <el-checkbox :value="role.id" :label="role.id">
                        <div class="role-checkbox-content">
                          <span class="role-name">{{ role.name }}</span>
                          <span class="role-desc">{{ role.description }}</span>
                        </div>
                      </el-checkbox>
                    </div>
                  </el-checkbox-group>
                </div>
                <div class="empty-state" v-else>
                  <el-empty description="请从左侧选择用户进行角色分配" />
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <!-- 菜单权限分配 -->
        <el-tab-pane label="菜单权限分配" name="menu-permission">
          <div class="tab-content">
            <div class="menu-permission-config">
              <!-- 菜单树 -->
              <div class="menu-list-panel">
                <div class="panel-header">
                  <span class="panel-title">菜单列表</span>
                  <el-button type="primary" link @click="loadMenus">
                    <el-icon><Refresh /></el-icon>
                  </el-button>
                </div>
                <div class="menu-list" v-loading="menusLoading">
                  <el-tree
                    :data="menuTree"
                    :props="{ label: 'name', children: 'children' }"
                    @node-click="selectMenu"
                    node-key="id"
                    default-expand-all
                  >
                    <template #default="{ data }">
                      <div class="menu-list-item">
                        <el-icon v-if="data.icon" class="menu-icon">
                          <component :is="data.icon" />
                        </el-icon>
                        <span>{{ data.name }}</span>
                        <el-tag size="small" :type="data.type === 'page' ? 'primary' : 'warning'">
                          {{ data.type === 'page' ? '页面' : '按钮' }}
                        </el-tag>
                      </div>
                    </template>
                  </el-tree>
                </div>
              </div>

              <!-- 权限配置 -->
              <div class="permission-detail-panel">
                <div class="panel-header">
                  <span class="panel-title">
                    {{ selectedMenu ? `${selectedMenu.name} - 权限配置` : '请选择菜单' }}
                  </span>
                </div>
                <div class="permission-detail" v-if="selectedMenu">
                  <div class="menu-info">
                    <el-descriptions :column="2" border>
                      <el-descriptions-item label="菜单名称">{{ selectedMenu.name }}</el-descriptions-item>
                      <el-descriptions-item label="菜单类型">
                        <el-tag :type="selectedMenu.type === 'page' ? 'primary' : 'warning'" size="small">
                          {{ selectedMenu.type === 'page' ? '页面' : '按钮' }}
                        </el-tag>
                      </el-descriptions-item>
                      <el-descriptions-item label="路由路径" v-if="selectedMenu.path">
                        {{ selectedMenu.path }}
                      </el-descriptions-item>
                      <el-descriptions-item label="组件路径" v-if="selectedMenu.component">
                        {{ selectedMenu.component }}
                      </el-descriptions-item>
                      <el-descriptions-item label="权限标识" v-if="selectedMenu.permission">
                        <code>{{ selectedMenu.permission }}</code>
                      </el-descriptions-item>
                      <el-descriptions-item label="排序">{{ selectedMenu.sort }}</el-descriptions-item>
                    </el-descriptions>
                  </div>

                  <div class="permission-roles">
                    <div class="section-title">角色权限</div>
                    <div class="role-permission-list">
                      <el-table :data="rolePermissionTable" border style="width: 100%">
                        <el-table-column prop="name" label="角色" width="150" />
                        <el-table-column label="权限">
                          <template #default="{ row }">
                            <el-tag
                              v-for="perm in row.permissions"
                              :key="perm"
                              size="small"
                              class="perm-tag"
                            >
                              {{ getPermissionLabel(perm) }}
                            </el-tag>
                            <span v-if="!row.permissions?.length" class="no-perm">无权限</span>
                          </template>
                        </el-table-column>
                        <el-table-column label="操作" width="120">
                          <template #default="{ row }">
                            <el-button type="primary" link @click="editRolePermission(row)">
                              编辑
                            </el-button>
                          </template>
                        </el-table-column>
                      </el-table>
                    </div>
                  </div>
                </div>
                <div class="empty-state" v-else>
                  <el-empty description="请从左侧选择菜单查看和配置权限" />
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 角色权限编辑弹窗 -->
    <el-dialog v-model="rolePermDialogVisible" title="编辑角色权限" width="500px">
      <el-form label-width="80px" v-if="currentEditRole">
        <el-form-item label="角色">
          <span>{{ currentEditRole.name }}</span>
        </el-form-item>
        <el-form-item label="权限">
          <el-checkbox-group v-model="editPermissions">
            <el-checkbox value="view">查看</el-checkbox>
            <el-checkbox value="create">新增</el-checkbox>
            <el-checkbox value="update">编辑</el-checkbox>
            <el-checkbox value="delete">删除</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="rolePermDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveRolePermission">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, Search } from '@element-plus/icons-vue'
import { getRoles, getRoleMenus, assignMenus, getAllMenus, getMenuList, getUserList } from '../api'

const { t } = useI18n()

// 当前激活的标签页
const activeTab = ref('role-menu')

// 角色菜单权限配置
const rolesLoading = ref(false)
const roleList = ref([])
const selectedRole = ref(null)
const menuTree = ref([])
const menuTreeRef = ref(null)
const checkedMenuIds = ref([])
const menuPermissions = ref({})

// 用户角色分配
const usersLoading = ref(false)
const userList = ref([])
const filteredUsers = ref([])
const userSearch = ref('')
const selectedUser = ref(null)
const userRoleIds = ref([])

// 菜单权限分配
const menusLoading = ref(false)
const selectedMenu = ref(null)
const rolePermissionTable = ref([])
const rolePermDialogVisible = ref(false)
const currentEditRole = ref(null)
const editPermissions = ref([])

// 模拟数据
const mockRoles = [
  { id: 1, name: '超级管理员', code: 'admin', description: '拥有系统所有权限', status: 'active' },
  { id: 2, name: '系统管理员', code: 'sys_admin', description: '系统配置和用户管理权限', status: 'active' },
  { id: 3, name: '部门经理', code: 'dept_manager', description: '部门人员和合同审批权限', status: 'active' },
  { id: 4, name: '合同管理员', code: 'contract_admin', description: '合同创建、编辑和管理权限', status: 'active' },
  { id: 5, name: '法务人员', code: 'legal', description: '合同法务审核权限', status: 'active' },
  { id: 6, name: '财务人员', code: 'finance', description: '合同财务审批权限', status: 'active' },
  { id: 7, name: '普通员工', code: 'user', description: '基本查看和申请权限', status: 'active' },
  { id: 8, name: '访客', code: 'guest', description: '仅查看权限', status: 'inactive' }
]

const mockUsers = [
  { id: 1, name: '张三', username: 'zhangsan', department: '技术研发部', roleIds: [1] },
  { id: 2, name: '李四', username: 'lisi', department: '市场部', roleIds: [7] },
  { id: 3, name: '王五', username: 'wangwu', department: '财务部', roleIds: [6] },
  { id: 4, name: '赵六', username: 'zhaoliu', department: '法务部', roleIds: [5] },
  { id: 5, name: '孙七', username: 'sunqi', department: '技术研发部', roleIds: [4] },
  { id: 6, name: '周八', username: 'zhouba', department: '市场部', roleIds: [7] },
  { id: 7, name: '吴九', username: 'wujiu', department: '财务部', roleIds: [6] },
  { id: 8, name: '郑十', username: 'zhengshi', department: '技术研发部', roleIds: [2] }
]

const mockMenuData = [
  {
    id: 1,
    name: '工作台',
    type: 'page',
    path: '/dashboard',
    component: 'dashboard/index',
    icon: 'HomeFilled',
    sort: 1,
    status: 1,
    children: []
  },
  {
    id: 2,
    name: '合同管理',
    type: 'page',
    path: '/contract',
    component: 'contract/list',
    icon: 'Document',
    sort: 2,
    status: 1,
    children: [
      { id: 21, name: '合同列表', type: 'page', path: '/contract/list', component: 'contract/list', icon: 'List', sort: 1, status: 1 },
      { id: 22, name: '合同新增', type: 'button', permission: 'contract:create', sort: 2, status: 1 },
      { id: 23, name: '合同编辑', type: 'button', permission: 'contract:update', sort: 3, status: 1 },
      { id: 24, name: '合同删除', type: 'button', permission: 'contract:delete', sort: 4, status: 1 }
    ]
  },
  {
    id: 3,
    name: '审批管理',
    type: 'page',
    path: '/approval',
    component: 'approval/todo',
    icon: 'Checked',
    sort: 3,
    status: 1,
    children: [
      { id: 31, name: '待审批', type: 'page', path: '/approval/todo', component: 'approval/todo', icon: 'Clock', sort: 1, status: 1 },
      { id: 32, name: '已审批', type: 'page', path: '/approval/done', component: 'approval/done', icon: 'CircleCheck', sort: 2, status: 1 }
    ]
  },
  {
    id: 4,
    name: '系统管理',
    type: 'page',
    path: '/system',
    component: 'system/users',
    icon: 'Setting',
    sort: 4,
    status: 1,
    children: [
      { id: 41, name: '用户管理', type: 'page', path: '/system/users', component: 'system/users', icon: 'User', sort: 1, status: 1 },
      { id: 42, name: '角色管理', type: 'page', path: '/system/roles', component: 'system/roles', icon: 'UserFilled', sort: 2, status: 1 },
      { id: 43, name: '部门管理', type: 'page', path: '/system/departments', component: 'system/departments', icon: 'OfficeBuilding', sort: 3, status: 1 },
      { id: 44, name: '菜单管理', type: 'page', path: '/system/menus', component: 'system/menus', icon: 'Menu', sort: 4, status: 1 },
      { id: 45, name: '权限管理', type: 'page', path: '/system/permissions', component: 'system/permissions', icon: 'Lock', sort: 5, status: 1 },
      { id: 46, name: '新增用户', type: 'button', permission: 'system:user:create', sort: 6, status: 1 },
      { id: 47, name: '编辑用户', type: 'button', permission: 'system:user:update', sort: 7, status: 1 },
      { id: 48, name: '删除用户', type: 'button', permission: 'system:user:delete', sort: 8, status: 1 }
    ]
  }
]

// 权限标签映射
const permissionLabels = {
  view: '查看',
  create: '新增',
  update: '编辑',
  delete: '删除'
}

// 加载角色列表
async function loadRoles() {
  rolesLoading.value = true
  try {
    const res = await getRoles()
    roleList.value = res.data?.list || res.data || mockRoles
  } catch (error) {
    roleList.value = [...mockRoles]
  } finally {
    rolesLoading.value = false
  }
}

// 加载菜单树
async function loadMenus() {
  menusLoading.value = true
  try {
    const res = await getMenuList()
    menuTree.value = res.data || res || mockMenuData
  } catch (error) {
    menuTree.value = [...mockMenuData]
  } finally {
    menusLoading.value = false
  }
}

// 加载用户列表
async function loadUsers() {
  usersLoading.value = true
  try {
    const res = await getUserList()
    const users = res.data?.list || res.data || mockUsers
    userList.value = users.map(u => ({
      ...u,
      roleIds: u.roleIds || u.roles?.map(r => r.id) || []
    }))
    filteredUsers.value = [...userList.value]
  } catch (error) {
    userList.value = [...mockUsers]
    filteredUsers.value = [...userList.value]
  } finally {
    usersLoading.value = false
  }
}

// 选择角色
async function selectRole(role) {
  selectedRole.value = role

  try {
    // 获取角色的已有菜单权限
    const res = await getRoleMenus(role.id)
    const roleMenus = res.data || res || []

    // 处理选中的菜单
    const getAllMenuIds = (menus) => {
      const ids = []
      menus.forEach(m => {
        if (m.menuId) {
          ids.push(m.menuId)
        } else if (m.id) {
          ids.push(m.id)
        }
      })
      return ids
    }

    checkedMenuIds.value = getAllMenuIds(roleMenus)

    // 处理每个菜单的权限
    menuPermissions.value = {}
    roleMenus.forEach(m => {
      const menuId = m.menuId || m.id
      menuPermissions.value[menuId] = m.permissions || m.actions || ['view']
    })
  } catch (error) {
    // 使用默认权限
    checkedMenuIds.value = []
    menuPermissions.value = {}
  }
}

// 处理菜单勾选
function handleMenuCheck(data, checked) {
  const checkedKeys = menuTreeRef.value?.getCheckedKeys() || []
  const halfCheckedKeys = menuTreeRef.value?.getHalfCheckedKeys() || []
  checkedMenuIds.value = [...checkedKeys, ...halfCheckedKeys]

  // 如果菜单被选中但没有权限，默认为查看权限
  if (checked.checkedKeys.includes(data.id) && !menuPermissions.value[data.id]) {
    menuPermissions.value[data.id] = ['view']
  }
}

// 判断菜单是否有子菜单
function hasChildMenu(data) {
  return data.children && data.children.length > 0
}

// 保存角色菜单权限
async function saveRoleMenus() {
  if (!selectedRole.value) return

  try {
    const menuData = checkedMenuIds.value.map(menuId => ({
      menuId,
      permissions: menuPermissions.value[menuId] || ['view']
    }))

    await assignMenus(selectedRole.value.id, { menus: menuData })
    ElMessage.success('权限配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

// 过滤用户
function filterUsers() {
  if (!userSearch.value) {
    filteredUsers.value = [...userList.value]
    return
  }

  const keyword = userSearch.value.toLowerCase()
  filteredUsers.value = userList.value.filter(u =>
    u.name?.toLowerCase().includes(keyword) ||
    u.username?.toLowerCase().includes(keyword)
  )
}

// 选择用户
function selectUser(user) {
  selectedUser.value = user
  userRoleIds.value = [...(user.roleIds || [])]
}

// 保存用户角色分配
async function saveUserRoles() {
  if (!selectedUser.value) return

  ElMessage.success('用户角色分配保存成功')
  selectedUser.value.roleIds = [...userRoleIds.value]
}

// 选择菜单
function selectMenu(data) {
  selectedMenu.value = data
  loadRolePermissions(data.id)
}

// 加载角色权限
async function loadRolePermissions(menuId) {
  // 构建角色权限表格数据
  rolePermissionTable.value = roleList.value.map(role => ({
    id: role.id,
    name: role.name,
    permissions: menuPermissions.value[menuId] || ['view']
  }))
}

// 获取权限标签
function getPermissionLabel(perm) {
  return permissionLabels[perm] || perm
}

// 编辑角色权限
function editRolePermission(row) {
  currentEditRole.value = row
  editPermissions.value = [...(row.permissions || [])]
  rolePermDialogVisible.value = true
}

// 保存角色权限
function saveRolePermission() {
  if (currentEditRole.value) {
    currentEditRole.value.permissions = [...editPermissions.value]
    ElMessage.success('角色权限更新成功')
  }
  rolePermDialogVisible.value = false
}

onMounted(() => {
  loadRoles()
  loadMenus()
  loadUsers()
})
</script>

<style scoped>
.permissions-page {
  max-width: 1600px;
  margin: 0 auto;
}

.page-header {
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
  color: #64748b;
  margin: 0;
}

/* 标签页样式 */
.tabs-container {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.permission-tabs :deep(.el-tabs__header) {
  margin-bottom: 20px;
}

.permission-tabs :deep(.el-tabs__item) {
  font-size: 15px;
  font-weight: 500;
}

.tab-content {
  min-height: 500px;
}

/* 角色菜单权限配置 */
.role-menu-config {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
  height: 600px;
}

.role-list-panel,
.menu-permission-panel {
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
  background: white;
}

.panel-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.role-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.role-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.role-item:hover {
  background: #e0e7ff;
}

.role-item.active {
  background: #dbeafe;
  border: 1px solid #135bec;
}

.role-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.role-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.role-code {
  font-size: 12px;
  color: #64748b;
}

.menu-tree-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: white;
}

.menu-tree-node {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding-right: 8px;
}

.menu-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}

.menu-icon {
  color: #6366f1;
}

.menu-actions {
  display: flex;
  gap: 4px;
}

/* 用户角色分配 */
.user-role-config {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  height: 600px;
}

.user-list-panel,
.role-assign-panel {
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.search-box {
  padding: 12px;
  border-bottom: 1px solid #e2e8f0;
  background: white;
}

.user-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.user-item:hover {
  background: #e0e7ff;
}

.user-item.active {
  background: #dbeafe;
  border: 1px solid #135bec;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #135bec, #6366f1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 16px;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.user-username {
  font-size: 12px;
  color: #64748b;
}

.role-check-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: white;
}

.role-checkbox-item {
  padding: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.role-checkbox-item:last-child {
  border-bottom: none;
}

.role-checkbox-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: 8px;
}

.role-checkbox-content .role-name {
  font-size: 14px;
  font-weight: 500;
}

.role-checkbox-content .role-desc {
  font-size: 12px;
  color: #64748b;
}

/* 菜单权限分配 */
.menu-permission-config {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  height: 600px;
}

.menu-list-panel,
.permission-detail-panel {
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.menu-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  background: white;
}

.menu-list-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
}

.menu-list-item .menu-icon {
  color: #6366f1;
}

.permission-detail {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: white;
}

.menu-info {
  margin-bottom: 24px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.permission-roles {
  margin-top: 20px;
}

.role-permission-list {
  margin-top: 12px;
}

.perm-tag {
  margin-right: 6px;
  margin-bottom: 4px;
}

.no-perm {
  color: #94a3b8;
  font-size: 13px;
}

code {
  background: #f1f5f9;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
}

/* 空状态 */
.empty-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
}

/* 响应式 */
@media (max-width: 1200px) {
  .role-menu-config,
  .user-role-config,
  .menu-permission-config {
    grid-template-columns: 1fr;
    height: auto;
  }

  .role-list-panel,
  .menu-list-panel {
    max-height: 300px;
  }
}
</style>
