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
        meta: { title: '个人中心' }
      },
      // 合同模块路由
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
      // 合同模板路由
      {
        path: 'templates',
        name: 'TemplateList',
        component: () => import('@/modules/template/views/list.vue'),
        meta: { title: 'menu.templates' }
      },
      // 消息通知路由
      {
        path: 'messages',
        name: 'MessageList',
        component: () => import('@/modules/message/views/list.vue'),
        meta: { title: 'menu.messages' }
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
      // 审批模块路由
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
      // AI助手模块路由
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
      // 报表模块路由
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
        meta: { title: '报表设计', requiresAuth: true }
      },
      {
        path: 'reports/designer/:id',
        name: 'ReportDesignerEdit',
        component: () => import('@/modules/report/views/designer.vue'),
        meta: { title: '编辑报表', requiresAuth: true }
      },
      // 系统管理模块路由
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
        path: 'system/config',
        name: 'SystemConfig',
        component: () => import('@/modules/system/views/config.vue'),
        meta: { title: 'system.config' }
      },
      {
        path: 'system/logs',
        name: 'SystemLogs',
        component: () => import('@/modules/system/views/logs.vue'),
        meta: { title: 'system.logs' }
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
        meta: { title: '权限管理', permission: 'system:permission' }
      },
      {
        path: 'workflow',
        name: 'WorkflowManage',
        component: () => import('@/modules/workflow/views/manage.vue'),
        meta: { title: 'menu.workflow' }
      },
      {
        path: 'workflow/designer',
        name: 'WorkflowDesigner',
        component: () => import('@/modules/workflow/views/designer.vue'),
        meta: { title: 'workflow.designer', permission: 'workflow:design' }
      },
      {
        path: 'workflow/designer/:id',
        name: 'WorkflowDesignerEdit',
        component: () => import('@/modules/workflow/views/designer.vue'),
        meta: { title: 'workflow.designer', permission: 'workflow:design' }
      },
      {
        path: 'workflow/permissions',
        name: 'WorkflowPermissions',
        component: () => import('@/modules/workflow/views/permissions.vue'),
        meta: { title: 'workflow.permissions', permission: 'workflow:design' }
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
    // admin角色拥有所有权限
    const hasPermission = userPermissions.includes('*') ||
      userPermissions.includes(to.meta.permission)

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
