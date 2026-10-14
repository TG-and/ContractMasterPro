// Vue Router 路由配置文件
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// 路由配置数组
const routes = [
  // 登录页 - 不需要认证
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { requiresAuth: false }
  },
  // 主布局页 - 需要认证
  {
    path: '/',
    component: () => import('@/views/layout/index.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      // ==================== 核心业务路由 ====================
      // 工作台
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: 'menu.dashboard' }
      },
      // 个人中心
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/modules/profile/views/index.vue'),
        meta: { title: 'menu.profile' }
      },
      // 消息通知
      {
        path: 'messages',
        name: 'MessageList',
        component: () => import('@/modules/message/views/list.vue'),
        meta: { title: 'menu.messages' }
      },

      // ==================== 合同模块 ====================
      {
        path: 'contracts',
        name: 'ContractList',
        component: () => import('@/modules/contract/views/list.vue'),
        meta: { title: 'menu.contracts' }
      },
      {
        path: 'contracts/create',
        name: 'ContractCreate',
        component: () => import('@/modules/contract/views/edit.vue'),
        meta: { title: 'contract.create' }
      },
      {
        path: 'contracts/:id',
        name: 'ContractDetail',
        component: () => import('@/modules/contract/views/detail.vue'),
        meta: { title: 'contract.detail' }
      },
      {
        path: 'contracts/:id/edit',
        name: 'ContractEdit',
        component: () => import('@/modules/contract/views/edit.vue'),
        meta: { title: 'contract.edit' }
      },

      // ==================== 合同模板 ====================
      {
        path: 'templates',
        name: 'TemplateList',
        component: () => import('@/modules/template/views/list.vue'),
        meta: { title: 'menu.templates' }
      },
      {
        path: 'templates/create',
        name: 'TemplateCreate',
        component: () => import('@/modules/template/views/edit.vue'),
        meta: { title: 'template.create' }
      },
      {
        path: 'templates/:id',
        name: 'TemplateDetail',
        component: () => import('@/modules/template/views/detail.vue'),
        meta: { title: 'template.detail' }
      },
      {
        path: 'templates/:id/edit',
        name: 'TemplateEdit',
        component: () => import('@/modules/template/views/edit.vue'),
        meta: { title: 'template.edit' }
      },

      // ==================== 审批中心 ====================
      {
        path: 'approval',
        redirect: '/approval/todo'
      },
      {
        path: 'approval/todo',
        name: 'ApprovalTodo',
        component: () => import('@/modules/approval/views/todo.vue'),
        meta: { title: 'approval.todo' }
      },
      {
        path: 'approval/done',
        name: 'ApprovalDone',
        component: () => import('@/modules/approval/views/done.vue'),
        meta: { title: 'approval.done' }
      },
      {
        path: 'approval/tasks',
        name: 'ApprovalTasks',
        component: () => import('@/modules/approval/views/tasks.vue'),
        meta: { title: 'approval.tasks' }
      },

      // ==================== AI助手 ====================
      {
        path: 'ai',
        redirect: '/ai/review'
      },
      {
        path: 'ai/review',
        name: 'AIReview',
        component: () => import('@/modules/ai-assistant/views/review.vue'),
        meta: { title: 'ai.review' }
      },
      {
        path: 'ai/history',
        name: 'AIHistory',
        component: () => import('@/modules/ai-assistant/views/history.vue'),
        meta: { title: 'ai.history' }
      },

      // ==================== 统计报表 ====================
      {
        path: 'reports',
        name: 'ReportDashboard',
        component: () => import('@/modules/report/views/dashboard.vue'),
        meta: { title: 'menu.reports' }
      },
      {
        path: 'reports/designer',
        name: 'ReportDesigner',
        component: () => import('@/modules/report/views/designer.vue'),
        meta: { title: 'menu.reportDesigner' }
      },
      {
        path: 'reports/designer/:id',
        name: 'ReportDesignerEdit',
        component: () => import('@/modules/report/views/designer.vue'),
        meta: { title: 'menu.reportDesigner' }
      },

      // ==================== 系统管理 ====================
      {
        path: 'system',
        redirect: '/system/users'
      },
      {
        path: 'system/users',
        name: 'SystemUsers',
        component: () => import('@/modules/system/views/users.vue'),
        meta: { title: 'system.user' }
      },
      {
        path: 'system/roles',
        name: 'SystemRoles',
        component: () => import('@/modules/system/views/roles.vue'),
        meta: { title: 'system.role' }
      },
      {
        path: 'system/departments',
        name: 'SystemDepartments',
        component: () => import('@/modules/system/views/departments.vue'),
        meta: { title: 'system.department' }
      },
      {
        path: 'system/menus',
        name: 'SystemMenus',
        component: () => import('@/modules/system/views/menus.vue'),
        meta: { title: 'system.menu', permission: 'system:menu' }
      },
      {
        path: 'system/permissions',
        name: 'SystemPermissions',
        component: () => import('@/modules/system/views/permissions.vue'),
        meta: { title: 'menu.permissions', permission: 'system:permission' }
      },
      {
        path: 'system/logs',
        name: 'SystemLogs',
        component: () => import('@/modules/system/views/logs.vue'),
        meta: { title: 'system.logs' }
      },
      {
        path: 'system/config',
        name: 'SystemConfig',
        component: () => import('@/modules/system/views/config.vue'),
        meta: { title: 'system.config' }
      },
      {
        path: 'system/posts',
        name: 'SystemPosts',
        component: () => import('@/modules/system/views/posts.vue'),
        meta: { title: 'menu.posts', permission: 'system:post' }
      },

      // ==================== 流程管理 ====================
      {
        path: 'workflow',
        redirect: '/workflow/designer'
      },
      {
        path: 'workflow/manage',
        name: 'WorkflowManage',
        component: () => import('@/modules/workflow/views/manage.vue'),
        meta: { title: 'menu.workflow' }
      },
      {
        path: 'workflow/designer',
        name: 'WorkflowDesigner',
        component: () => import('@/modules/workflow/views/bpmn-designer.vue'),
        meta: { title: 'workflow.designer' }
      },
      {
        path: 'workflow/designer/:id',
        name: 'WorkflowDesignerEdit',
        component: () => import('@/modules/workflow/views/bpmn-designer.vue'),
        meta: { title: 'workflow.designer' }
      },
      {
        path: 'workflow/business-flow',
        name: 'WorkflowBusinessFlow',
        component: () => import('@/modules/workflow/views/business-flow.vue'),
        meta: { title: 'menu.workflowBusinessFlow' }
      },

      // ==================== 平台管理 ====================
      {
        path: 'platform',
        redirect: '/platform/dict'
      },
      {
        path: 'platform/dict',
        name: 'PlatformDict',
        component: () => import('@/modules/platform/views/dict-manager.vue'),
        meta: { title: 'menu.dict' }
      },
      {
        path: 'platform/settings',
        name: 'PlatformSettings',
        component: () => import('@/modules/platform/views/settings.vue'),
        meta: { title: 'menu.settingsCenter' }
      },
      {
        path: 'platform/form-designer',
        name: 'PlatformFormDesigner',
        component: () => import('@/modules/platform/views/form-designer.vue'),
        meta: { title: 'menu.formDesigner' }
      },
      {
        path: 'platform/approval-matrix',
        name: 'PlatformApprovalMatrix',
        component: () => import('@/@platform/components/approval-matrix/ApprovalMatrixManager.vue'),
        meta: { title: 'menu.approvalMatrix' }
      },
      {
        path: 'platform/process-mapping',
        name: 'PlatformProcessMapping',
        component: () => import('@/@platform/components/process-mapping/ProcessMappingManager.vue'),
        meta: { title: 'menu.processMapping' }
      },
      {
        path: 'platform/clauses',
        name: 'PlatformClauses',
        component: () => import('@/@platform/components/clause-library/ClauseLibrary.vue'),
        meta: { title: 'menu.clauses' }
      },
      {
        path: 'platform/templates',
        name: 'PlatformTemplates',
        component: () => import('@/@platform/components/template-management/TemplateManagement.vue'),
        meta: { title: 'menu.templateMgmt' }
      }
    ]
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫 - 权限控制
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // 需要认证但未登录，跳转到登录页
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && authStore.isLoggedIn) {
    // 已登录但访问登录页，跳转到首页
    next('/')
  } else if (to.meta.permission) {
    // 检查页面权限
    const userPermissions = authStore.userInfo.permissions || []
    // admin角色拥有所有权限 (* 表示全部权限)
    const hasPermission = userPermissions.includes('*') ||
      (Array.isArray(to.meta.permission)
        ? to.meta.permission.some(perm => userPermissions.includes(perm))
        : userPermissions.includes(to.meta.permission))

    if (hasPermission) {
      next()
    } else {
      // 没有权限，跳转到首页
      next('/')
    }
  } else {
    next()
  }
})

export default router
