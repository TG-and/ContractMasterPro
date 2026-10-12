<template>
  <div class="permissions-page">
    <div class="page-header">
      <h1 class="page-title">{{ $t('workflow.permissions.title') }}</h1>
      <p class="page-desc">{{ $t('workflow.permissions.subtitle') }}</p>
    </div>

    <!-- 角色权限配置 -->
    <div class="content-wrapper">
      <!-- 左侧：角色列表 -->
      <div class="roles-panel">
        <div class="panel-header">
          <h3>{{ $t('workflow.permissions.roleList') }}</h3>
          <el-button type="primary" link>
            <el-icon><Plus /></el-icon>
            {{ $t('workflow.permissions.addRole') }}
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
              <span class="role-name">{{ $t(role.nameKey) }}</span>
            </div>
            <el-tag size="small" :type="role.type">{{ $t(role.typeTextKey) }}</el-tag>
          </div>
        </div>
      </div>

      <!-- 右侧：权限配置 -->
      <div class="permissions-panel">
        <div class="panel-header">
          <h3>{{ selectedRole ? $t('workflow.permissions.configTitle', { name: $t(selectedRole.nameKey) }) : $t('workflow.permissions.selectRolePlaceholder') }}</h3>
          <el-button type="primary" @click="savePermissions" :disabled="!selectedRole">
            <el-icon><Check /></el-icon>
            {{ $t('workflow.permissions.saveConfig') }}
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
                <span class="module-name">{{ $t(module.nameKey) }}</span>
              </el-checkbox>
            </div>
            <div class="module-actions">
              <el-checkbox
                v-for="action in module.actions"
                :key="action.key"
                v-model="action.checked"
                @change="handleActionChange(module)"
              >
                {{ $t(action.labelKey) }}
              </el-checkbox>
            </div>
          </div>
        </div>

        <div class="empty-state" v-else>
          <el-icon :size="48"><Lock /></el-icon>
          <p>{{ $t('workflow.permissions.emptyTip') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Plus, User, Check, Lock } from '@element-plus/icons-vue'

const { t } = useI18n()

// 角色列表
const roles = computed(() => [
  { id: 1, nameKey: 'workflow.permissions.roles.admin.name', type: 'admin', typeTextKey: 'workflow.permissions.roles.admin.type' },
  { id: 2, nameKey: 'workflow.permissions.roles.legal.name', type: 'legal', typeTextKey: 'workflow.permissions.roles.legal.type' },
  { id: 3, nameKey: 'workflow.permissions.roles.business.name', type: 'business', typeTextKey: 'workflow.permissions.roles.business.type' },
  { id: 4, nameKey: 'workflow.permissions.roles.approver.name', type: 'approver', typeTextKey: 'workflow.permissions.roles.approver.type' },
  { id: 5, nameKey: 'workflow.permissions.roles.staff.name', type: 'staff', typeTextKey: 'workflow.permissions.roles.staff.type' }
])

// 当前选中的角色
const selectedRole = ref(roles.value[0])

// 权限模块配置
const permissionModules = reactive([
  {
    key: 'contract',
    nameKey: 'workflow.permissions.modules.contract.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'contract:view', labelKey: 'workflow.permissions.modules.contract.view', checked: true },
      { key: 'contract:create', labelKey: 'workflow.permissions.modules.contract.create', checked: true },
      { key: 'contract:edit', labelKey: 'workflow.permissions.modules.contract.edit', checked: true },
      { key: 'contract:delete', labelKey: 'workflow.permissions.modules.contract.delete', checked: false },
      { key: 'contract:export', labelKey: 'workflow.permissions.modules.contract.export', checked: true }
    ]
  },
  {
    key: 'approval',
    nameKey: 'workflow.permissions.modules.approval.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'approval:view', labelKey: 'workflow.permissions.modules.approval.view', checked: true },
      { key: 'approval:approve', labelKey: 'workflow.permissions.modules.approval.approve', checked: false },
      { key: 'approval:reject', labelKey: 'workflow.permissions.modules.approval.reject', checked: false },
      { key: 'approval:delegate', labelKey: 'workflow.permissions.modules.approval.delegate', checked: false }
    ]
  },
  {
    key: 'ai',
    nameKey: 'workflow.permissions.modules.ai.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'ai:review', labelKey: 'workflow.permissions.modules.ai.review', checked: true },
      { key: 'ai:history', labelKey: 'workflow.permissions.modules.ai.history', checked: true },
      { key: 'ai:export', labelKey: 'workflow.permissions.modules.ai.export', checked: true }
    ]
  },
  {
    key: 'template',
    nameKey: 'workflow.permissions.modules.template.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'template:view', labelKey: 'workflow.permissions.modules.template.view', checked: true },
      { key: 'template:create', labelKey: 'workflow.permissions.modules.template.create', checked: false },
      { key: 'template:edit', labelKey: 'workflow.permissions.modules.template.edit', checked: false },
      { key: 'template:delete', labelKey: 'workflow.permissions.modules.template.delete', checked: false }
    ]
  },
  {
    key: 'system',
    nameKey: 'workflow.permissions.modules.system.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'system:user', labelKey: 'workflow.permissions.modules.system.user', checked: false },
      { key: 'system:role', labelKey: 'workflow.permissions.modules.system.role', checked: false },
      { key: 'system:menu', labelKey: 'workflow.permissions.modules.system.menu', checked: false },
      { key: 'system:log', labelKey: 'workflow.permissions.modules.system.log', checked: false }
    ]
  },
  {
    key: 'workflow',
    nameKey: 'workflow.permissions.modules.workflow.name',
    allChecked: false,
    indeterminate: false,
    actions: [
      { key: 'workflow:design', labelKey: 'workflow.permissions.modules.workflow.design', checked: false },
      { key: 'workflow:publish', labelKey: 'workflow.permissions.modules.workflow.publish', checked: false },
      { key: 'workflow:monitor', labelKey: 'workflow.permissions.modules.workflow.monitor', checked: false }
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
  ElMessage.success(t('workflow.permissions.saveSuccess'))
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
