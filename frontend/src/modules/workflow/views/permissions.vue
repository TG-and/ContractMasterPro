<template>
  <div class="permissions-page">
    <div class="page-header">
      <h1 class="page-title">操作级权限设计</h1>
      <p class="page-desc">配置不同角色的操作权限，控制用户对功能模块的访问和操作</p>
    </div>

    <!-- 角色权限配置 -->
    <div class="content-wrapper">
      <!-- 左侧：角色列表 -->
      <div class="roles-panel">
        <div class="panel-header">
          <h3>角色列表</h3>
          <el-button type="primary" link>
            <el-icon><Plus /></el-icon>
            新增角色
          </el-button>
        </div>
        <div class="roles-list">
          <div
            v-for="role in roles"
            :key="role.id"
            :class="['role-item', { active: selectedRole?.id === role.id }]"
            @click="selectRole(role)"
          >
            <div class="role-info">
              <el-icon><User /></el-icon>
              <span class="role-name">{{ role.name }}</span>
            </div>
            <el-tag size="small" :type="role.type">{{ role.typeText }}</el-tag>
          </div>
        </div>
      </div>

      <!-- 右侧：权限配置 -->
      <div class="permissions-panel">
        <div class="panel-header">
          <h3>权限配置 - {{ selectedRole?.name || '请选择角色' }}</h3>
          <el-button type="primary" @click="savePermissions" :disabled="!selectedRole">
            <el-icon><Check /></el-icon>
            保存配置
          </el-button>
        </div>

        <div class="permissions-content" v-if="selectedRole">
          <div v-for="module in permissionModules" :key="module.key" class="permission-module">
            <div class="module-header">
              <el-checkbox
                v-model="module.allChecked"
                :indeterminate="module.indeterminate"
                @change="handleModuleCheck(module)"
              >
                <span class="module-name">{{ module.name }}</span>
              </el-checkbox>
            </div>
            <div class="module-actions">
              <el-checkbox
                v-for="action in module.actions"
                :key="action.key"
                v-model="action.checked"
                @change="handleActionChange(module)"
              >
                {{ action.label }}
              </el-checkbox>
            </div>
          </div>
        </div>

        <div class="empty-state" v-else>
          <el-icon :size="48"><Lock /></el-icon>
          <p>请选择一个角色进行权限配置</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Plus, User, Check, Lock } from '@element-plus/icons-vue'

const { t } = useI18n()

// 角色列表
const roles = ref([
  { id: 1, name: '系统管理员', type: 'admin', typeText: '超级管理员' },
  { id: 2, name: '法务专员', type: 'legal', typeText: '业务角色' },
  { id: 3, name: '业务人员', type: 'business', typeText: '业务角色' },
  { id: 4, name: '审批人', type: 'approver', typeText: '业务角色' },
  { id: 5, name: '普通员工', type: 'staff', typeText: '普通角色' }
])

// 当前选中的角色
const selectedRole = ref(roles.value[0])

// 权限模块配置
const permissionModules = reactive([
  {
    key: 'contract',
    name: '合同管理',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'contract:view', label: '查看合同', checked: true },
      { key: 'contract:create', label: '创建合同', checked: true },
      { key: 'contract:edit', label: '编辑合同', checked: true },
      { key: 'contract:delete', label: '删除合同', checked: false },
      { key: 'contract:export', label: '导出合同', checked: true }
    ]
  },
  {
    key: 'approval',
    name: '审批管理',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'approval:view', label: '查看审批', checked: true },
      { key: 'approval:approve', label: '审批通过', checked: false },
      { key: 'approval:reject', label: '审批驳回', checked: false },
      { key: 'approval:delegate', label: '委托审批', checked: false }
    ]
  },
  {
    key: 'ai',
    name: 'AI审核',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'ai:review', label: 'AI审核', checked: true },
      { key: 'ai:history', label: '审核历史', checked: true },
      { key: 'ai:export', label: '导出报告', checked: true }
    ]
  },
  {
    key: 'template',
    name: '模板管理',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'template:view', label: '查看模板', checked: true },
      { key: 'template:create', label: '创建模板', checked: false },
      { key: 'template:edit', label: '编辑模板', checked: false },
      { key: 'template:delete', label: '删除模板', checked: false }
    ]
  },
  {
    key: 'system',
    name: '系统管理',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'system:user', label: '用户管理', checked: false },
      { key: 'system:role', label: '角色管理', checked: false },
      { key: 'system:menu', label: '菜单管理', checked: false },
      { key: 'system:log', label: '日志管理', checked: false }
    ]
  },
  {
    key: 'workflow',
    name: '流程设计',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'workflow:design', label: '流程设计', checked: false },
      { key: 'workflow:publish', label: '发布流程', checked: false },
      { key: 'workflow:monitor', label: '流程监控', checked: false }
    ]
  }
])

// 选择角色
function selectRole(role) {
  selectedRole.value = role
  // 模拟加载该角色的权限
  loadRolePermissions(role)
}

// 加载角色权限
function loadRolePermissions(role) {
  // 根据角色设置不同的权限
  const permissions = {
    1: { // 管理员 - 全部权限
      contract: [true, true, true, true, true],
      approval: [true, true, true, true],
      ai: [true, true, true],
      template: [true, true, true, true],
      system: [true, true, true, true],
      workflow: [true, true, true]
    },
    2: { // 法务
      contract: [true, false, false, false, true],
      approval: [true, true, true, false],
      ai: [true, true, true],
      template: [true, true, true, false],
      system: [false, false, false, false],
      workflow: [false, false, false]
    },
    3: { // 业务
      contract: [true, true, true, false, true],
      approval: [true, false, false, false],
      ai: [true, true, true],
      template: [true, false, false, false],
      system: [false, false, false, false],
      workflow: [false, false, false]
    },
    4: { // 审批人
      contract: [true, false, false, false, true],
      approval: [true, true, true, true],
      ai: [true, true, false],
      template: [true, false, false, false],
      system: [false, false, false, false],
      workflow: [false, false, false]
    },
    5: { // 普通员工
      contract: [true, false, false, false, false],
      approval: [true, false, false, false],
      ai: [false, true, false],
      template: [true, false, false, false],
      system: [false, false, false, false],
      workflow: [false, false, false]
    }
  }

  const perms = permissions[role.id]
  if (perms) {
    permissionModules.forEach(module => {
      const modulePerms = perms[module.key]
      if (modulePerms) {
        module.actions.forEach((action, idx) => {
          action.checked = modulePerms[idx]
        })
        updateModuleState(module)
      }
    })
  }
}

// 更新模块的全选状态
function updateModuleState(module) {
  const checkedCount = module.actions.filter(a => a.checked).length
  module.allChecked = checkedCount === module.actions.length
  module.indeterminate = checkedCount > 0 && checkedCount < module.actions.length
}

// 处理模块全选
function handleModuleCheck(module) {
  module.actions.forEach(action => {
    action.checked = module.allChecked
  })
  module.indeterminate = false
}

// 处理单个权限变更
function handleActionChange(module) {
  updateModuleState(module)
}

// 保存权限配置
function savePermissions() {
  const permissions = {}
  permissionModules.forEach(module => {
    permissions[module.key] = module.actions
      .filter(a => a.checked)
      .map(a => a.key)
  })
  console.log('保存权限配置:', permissions)
  ElMessage.success('权限配置保存成功')
}

// 初始化
loadRolePermissions(selectedRole.value)
</script>

<style scoped>
.permissions-page {
  max-width: 1400px;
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
  color: #94a3b8;
  margin: 0;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
}

.roles-panel,
.permissions-panel {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.panel-header h3 {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.roles-list {
  padding: 12px;
}

.role-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 4px;
}

.role-item:hover {
  background: #f8fafc;
}

.role-item.active {
  background: #eff6ff;
  border: 1px solid #135bec;
}

.role-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.role-name {
  font-size: 14px;
  color: #1e293b;
}

.permissions-content {
  padding: 20px;
}

.permission-module {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f1f5f9;
}

.permission-module:last-child {
  border-bottom: none;
}

.module-header {
  margin-bottom: 12px;
}

.module-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.module-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding-left: 24px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #94a3b8;
}

.empty-state p {
  margin-top: 12px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }
}
</style>
