<template>
  <div class="sidebar">
    <!-- Logo区域 -->
    <div class="sidebar-logo">
      <div class="logo-content">
        <svg viewBox="0 0 40 40" class="logo-icon">
          <rect x="4" y="8" width="32" height="24" rx="2" fill="#409EFF"/>
          <path d="M12 16h16M12 20h10M12 24h14" stroke="white" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span class="logo-text">{{ $t('nav.appName') }}</span>
      </div>
    </div>

    <!-- 导航菜单 -->
    <el-menu
      :default-active="activeMenu"
      :default-openeds="defaultOpeneds"
      :router="true"
      class="sidebar-menu"
      :collapse="isCollapse"
      background-color="#1e293b"
      text-color="#94a3b8"
      active-text-color="#409EFF"
    >
      <!-- 工作台 -->
      <el-menu-item index="/dashboard">
        <el-icon><Odometer /></el-icon>
        <template #title>{{ $t('menu.dashboard') }}</template>
      </el-menu-item>

      <!-- 合同库 -->
      <el-menu-item index="/contracts">
        <el-icon><Document /></el-icon>
        <template #title>{{ $t('menu.contracts') }}</template>
      </el-menu-item>

      <!-- 合同模板 -->
      <el-menu-item index="/templates">
        <el-icon><DocumentCopy /></el-icon>
        <template #title>{{ $t('menu.templates') }}</template>
      </el-menu-item>

      <!-- 审批中心 -->
      <el-sub-menu index="approval">
        <template #title>
          <el-icon><Check /></el-icon>
          <span>{{ $t('menu.approval') }}</span>
        </template>
        <el-menu-item index="/approval/todo">{{ $t('approval.todo') }}</el-menu-item>
        <el-menu-item index="/approval/done">{{ $t('approval.done') }}</el-menu-item>
      </el-sub-menu>

      <!-- AI助手 -->
      <el-sub-menu index="ai">
        <template #title>
          <el-icon><MagicStick /></el-icon>
          <span>{{ $t('menu.aiAssistant') }}</span>
        </template>
        <el-menu-item index="/ai/review">{{ $t('ai.review') }}</el-menu-item>
        <el-menu-item index="/ai/history">{{ $t('menu.aiHistory') }}</el-menu-item>
      </el-sub-menu>

      <!-- 报表中心 -->
      <el-menu-item index="/reports">
        <el-icon><DataAnalysis /></el-icon>
        <span>{{ $t('menu.reports') }}</span>
      </el-menu-item>

      <!-- 系统管理 -->
      <el-sub-menu v-if="hasSystemPermission" index="system">
        <template #title>
          <el-icon><Setting /></el-icon>
          <span>{{ $t('menu.system') }}</span>
        </template>

        <!-- 用户管理 -->
        <el-menu-item index="/system/users">
          <el-icon><User /></el-icon>
          <span>{{ $t('menu.users') }}</span>
        </el-menu-item>

        <!-- 角色权限 (带子菜单) -->
        <el-sub-menu index="system-roles">
          <template #title>
            <el-icon><Key /></el-icon>
            <span>{{ $t('nav.rolePermissions') }}</span>
          </template>
          <el-menu-item index="/system/roles">{{ $t('menu.roles') }}</el-menu-item>
          <el-menu-item index="/system/roles/permissions">{{ $t('nav.permissionAssign') }}</el-menu-item>
        </el-sub-menu>

        <!-- 组织架构 -->
        <el-sub-menu index="system-org">
          <template #title>
            <el-icon><Office /></el-icon>
            <span>{{ $t('nav.organization') }}</span>
          </template>
          <el-menu-item index="/system/departments">{{ $t('menu.departments') }}</el-menu-item>
          <el-menu-item index="/system/posts">{{ $t('menu.posts') }}</el-menu-item>
        </el-sub-menu>

        <!-- 菜单管理 -->
        <el-menu-item index="/system/menus">
          <el-icon><Menu /></el-icon>
          <span>{{ $t('menu.menus') }}</span>
        </el-menu-item>

        <el-divider content-position="right" style="margin: 8px 0" />

        <!-- 系统配置 (带子菜单) -->
        <el-sub-menu index="system-config">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>{{ $t('nav.systemConfig') }}</span>
          </template>
          <el-menu-item index="/system/config/ai">{{ $t('nav.aiServiceConfig') }}</el-menu-item>
          <el-menu-item index="/system/config/approval">{{ $t('nav.approvalRuleConfig') }}</el-menu-item>
          <el-menu-item index="/system/config/file">{{ $t('nav.fileStorageConfig') }}</el-menu-item>
          <el-menu-item index="/system/config/notification">{{ $t('nav.notificationConfig') }}</el-menu-item>
          <el-menu-item index="/system/config">{{ $t('nav.basicConfig') }}</el-menu-item>
        </el-sub-menu>

        <!-- 操作日志 -->
        <el-menu-item index="/system/logs">
          <el-icon><Document /></el-icon>
          <span>{{ $t('nav.operationLogs') }}</span>
        </el-menu-item>
      </el-sub-menu>

      <!-- 流程管理 -->
      <el-sub-menu v-if="hasWorkflowPermission" index="workflow">
        <template #title>
          <el-icon><Operation /></el-icon>
          <span>{{ $t('menu.workflow') }}</span>
        </template>
        <el-menu-item v-if="hasMenuPermission('/workflow')" index="/workflow">{{ $t('nav.processMonitor') }}</el-menu-item>
        <el-menu-item v-if="hasMenuPermission('/workflow/designer')" index="/workflow/designer">{{ $t('nav.processDesigner') }}</el-menu-item>
        <el-menu-item v-if="hasMenuPermission('/workflow/business-flow')" index="/workflow/business-flow">{{ $t('nav.businessFlowConfig') }}</el-menu-item>
        <el-menu-item v-if="hasMenuPermission('/workflow/permissions')" index="/workflow/permissions">{{ $t('nav.operationPermissionDesign') }}</el-menu-item>
      </el-sub-menu>
    </el-menu>

    <!-- 折叠按钮 -->
    <div class="sidebar-collapse" @click="toggleCollapse">
      <el-icon>
        <DArrowLeft v-if="!isCollapse" />
        <DArrowRight v-else />
      </el-icon>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  Odometer,
  Document,
  DocumentCopy,
  Check,
  MagicStick,
  Setting,
  DArrowLeft,
  DArrowRight,
  DataAnalysis,
  Operation,
  User,
  Key,
  Office,
  Menu
} from '@element-plus/icons-vue'

const route = useRoute()
const authStore = useAuthStore()
const isCollapse = ref(false)

// 检查用户权限
const hasSystemPermission = computed(() => {
  // admin用户(roleId=1)或admin角色有所有权限
  const role = authStore.userInfo?.role
  const roleId = authStore.userInfo?.roleId
  if (role === 'admin' || role === '管理员' || roleId === 1 || authStore.userInfo?.permissions?.includes('*')) {
    return true
  }
  // 检查用户菜单中是否有系统管理相关路径
  const menus = authStore.userInfo?.menus || []
  return menus.some(m => m.path && m.path.startsWith('/system'))
})

const hasWorkflowPermission = computed(() => {
  // admin用户(roleId=1)或admin角色有所有权限
  const role = authStore.userInfo?.role
  const roleId = authStore.userInfo?.roleId
  if (role === 'admin' || role === '管理员' || roleId === 1 || authStore.userInfo?.permissions?.includes('*')) {
    return true
  }
  // 检查用户菜单中是否有工作流相关路径
  const menus = authStore.userInfo?.menus || []
  return menus.some(m => m.path && m.path.startsWith('/workflow'))
})

// 检查用户是否有访问特定菜单的权限
function hasMenuPermission(path) {
  // admin用户(roleId=1)或admin角色有所有权限
  const role = authStore.userInfo?.role
  const roleId = authStore.userInfo?.roleId
  if (role === 'admin' || role === '管理员' || roleId === 1 || authStore.userInfo?.permissions?.includes('*')) {
    return true
  }
  // 检查用户菜单中是否有该路径
  const menus = authStore.userInfo?.menus || []
  return menus.some(m => m.path === path)
}

// 默认展开的菜单
const defaultOpeneds = ref(['approval', 'ai', 'system', 'workflow'])

// 当前激活的菜单项
const activeMenu = computed(() => route.path)

// 切换折叠状态
function toggleCollapse() {
  isCollapse.value = !isCollapse.value
}
</script>

<style scoped>
/* 侧边栏容器 */
.sidebar {
  width: 240px;
  background: #1e293b;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
  position: relative;
}

/* Logo区域 */
.sidebar-logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.logo-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 32px;
  height: 32px;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: white;
  letter-spacing: 2px;
}

/* 菜单样式 */
.sidebar-menu {
  flex: 1;
  border-right: none;
}

.sidebar-menu :deep(.el-menu-item),
.sidebar-menu :deep(.el-sub-menu__title) {
  height: 48px;
  line-height: 48px;
}

.sidebar-menu :deep(.el-menu-item:hover),
.sidebar-menu :deep(.el-sub-menu__title:hover) {
  background: rgba(64, 158, 255, 0.1) !important;
}

.sidebar-menu :deep(.el-menu-item.is-active) {
  background: rgba(64, 158, 255, 0.15) !important;
  color: #409EFF !important;
}

.sidebar-menu :deep(.el-menu-item.is-active)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 3px;
  background: #409EFF;
}

/* 折叠按钮 */
.sidebar-collapse {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s;
}

.sidebar-collapse:hover {
  background: rgba(64, 158, 255, 0.1);
  color: #409EFF;
}
</style>
