// 认证状态管理store
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, logout as apiLogout, getCurrentUser } from '@/api/auth'

// 模拟登录模式标志
const MOCK_MODE = localStorage.getItem('mockMode') === 'true'

// 模拟用户数据 - 带有头像和权限
const MOCK_USERS = [
  {
    username: 'admin',
    password: 'admin123',
    user: {
      id: 1,
      username: 'admin',
      realName: '系统管理员',
      email: 'admin@company.com',
      phone: '13800138000',
      department: '技术研发部',
      role: 'admin',
      roleId: 1,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      permissions: ['*'],
      dataScope: 5,   // 全部数据范围
      dataDeptIds: [],
      deptId: 1,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/templates', name: 'TemplateList', meta: { title: 'menu.templates' } },
        { path: '/approval/todo', name: 'ApprovalTodo', meta: { title: 'approval.todo' } },
        { path: '/approval/done', name: 'ApprovalDone', meta: { title: 'approval.done' } },
        { path: '/reports', name: 'ReportDashboard', meta: { title: 'menu.reports' } },
        // 系统管理菜单
        { path: '/system/users', name: 'SystemUsers', meta: { title: 'system.user' } },
        { path: '/system/roles', name: 'SystemRoles', meta: { title: 'system.role' } },
        { path: '/system/menus', name: 'SystemMenus', meta: { title: 'system.menus' } },
        { path: '/system/departments', name: 'SystemDepartments', meta: { title: 'system.department' } },
        { path: '/system/config', name: 'SystemConfig', meta: { title: 'system.config' } },
        { path: '/system/logs', name: 'SystemLogs', meta: { title: 'system.logs' } },
        // 流程管理菜单
        { path: '/workflow', name: 'WorkflowManage', meta: { title: 'menu.workflow' } },
        { path: '/workflow/designer', name: 'WorkflowDesigner', meta: { title: 'workflow.designer' } },
        { path: '/workflow/permissions', name: 'WorkflowPermissions', meta: { title: 'workflow.permissions' } },
        // AI助手菜单
        { path: '/ai/review', name: 'AIReview', meta: { title: 'ai.review' } },
        { path: '/ai/history', name: 'AIHistory', meta: { title: 'ai.history' } }
      ]
    },
    token: 'mock-token-admin-' + Date.now()
  },
  {
    username: 'demo',
    password: 'demo123',
    user: {
      id: 2,
      username: 'demo',
      realName: '演示用户',
      email: 'demo@company.com',
      phone: '13800138001',
      department: '市场部',
      role: 'business',
      roleId: 2,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
      permissions: ['contract:view', 'contract:create', 'contract:edit', 'approval:view', 'approval:handle'],
      dataScope: 2,   // 本部门及以下
      dataDeptIds: [],
      deptId: 2,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/templates', name: 'TemplateList', meta: { title: 'menu.templates' } },
        { path: '/approval/todo', name: 'ApprovalTodo', meta: { title: 'approval.todo' } },
        { path: '/approval/done', name: 'ApprovalDone', meta: { title: 'approval.done' } },
        { path: '/reports', name: 'ReportDashboard', meta: { title: 'menu.reports' } },
        { path: '/ai/review', name: 'AIReview', meta: { title: 'ai.review' } }
      ]
    },
    token: 'mock-token-demo-' + Date.now()
  },
  {
    username: 'legal',
    password: 'legal123',
    user: {
      id: 3,
      username: 'legal',
      realName: '法务专员',
      email: 'legal@company.com',
      phone: '13800138002',
      department: '法务部',
      role: 'legal',
      roleId: 3,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=legal',
      permissions: ['contract:view', 'approval:view', 'approval:handle'],
      dataScope: 2,   // 本部门及以下
      dataDeptIds: [],
      deptId: 3,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/approval/todo', name: 'ApprovalTodo', meta: { title: 'approval.todo' } },
        { path: '/approval/done', name: 'ApprovalDone', meta: { title: 'approval.done' } }
      ]
    },
    token: 'mock-token-legal-' + Date.now()
  },
  {
    username: 'zhangsan',
    password: '123456',
    user: {
      id: 4,
      username: 'zhangsan',
      realName: '张三',
      email: 'zhangsan@company.com',
      phone: '13800138003',
      department: '销售部',
      role: 'business',
      roleId: 2,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
      permissions: ['contract:view', 'contract:create', 'approval:view'],
      dataScope: 2,   // 本部门及以下
      dataDeptIds: [],
      deptId: 4,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/approval/todo', name: 'ApprovalTodo', meta: { title: 'approval.todo' } }
      ]
    },
    token: 'mock-token-zhangsan-' + Date.now()
  },
  {
    username: 'lisi',
    password: '123456',
    user: {
      id: 5,
      username: 'lisi',
      realName: '李四',
      email: 'lisi@company.com',
      phone: '13800138004',
      department: '财务部',
      role: 'business',
      roleId: 2,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
      permissions: ['contract:view', 'approval:view', 'approval:handle'],
      dataScope: 2,   // 本部门及以下
      dataDeptIds: [],
      deptId: 5,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/approval/todo', name: 'ApprovalTodo', meta: { title: 'approval.todo' } },
        { path: '/approval/done', name: 'ApprovalDone', meta: { title: 'approval.done' } }
      ]
    },
    token: 'mock-token-lisi-' + Date.now()
  },
  {
    username: 'wangwu',
    password: '123456',
    user: {
      id: 6,
      username: 'wangwu',
      realName: '王五',
      email: 'wangwu@company.com',
      phone: '13800138005',
      department: '技术研发部',
      role: 'business',
      roleId: 2,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
      permissions: ['contract:view', 'contract:create', 'contract:edit', 'contract:delete'],
      dataScope: 2,   // 本部门及以下
      dataDeptIds: [],
      deptId: 6,
      menus: [
        { path: '/dashboard', name: 'Dashboard', meta: { title: 'menu.dashboard' } },
        { path: '/contracts', name: 'ContractList', meta: { title: 'menu.contracts' } },
        { path: '/templates', name: 'TemplateList', meta: { title: 'menu.templates' } }
      ]
    },
    token: 'mock-token-wangwu-' + Date.now()
  }
]

export const useAuthStore = defineStore('auth', () => {
  // 从localStorage获取token和用户信息
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref((() => {
    try {
      const item = localStorage.getItem('userInfo')
      const info = item ? JSON.parse(item) : {}
      // 添加数据范围字段默认值，确保 menus 和 permissions 存在
      return {
        ...info,
        menus: info.menus || [],
        permissions: info.permissions || [],
        dataScope: info.dataScope || 1,
        dataDeptIds: info.dataDeptIds || [],
        deptId: info.deptId || null
      }
    } catch (e) {
      return {
        menus: [],
        permissions: []
      }
    }
  })())

  // 判断是否为模拟登录模式
  const isMockMode = ref(MOCK_MODE)

  // 计算属性：是否已登录
  const isLoggedIn = computed(() => !!token.value)

  /**
   * 登录方法 - 支持真实API和模拟登录
   * @param {string} username - 用户名
   * @param {string} password - 密码
   */
  async function login(username, password) {
    // 真实登录时清除模拟模式
    isMockMode.value = false
    localStorage.removeItem('mockMode')

    try {
      // 尝试调用真实API
      const res = await apiLogin({ username, password })
      // 适配新的后端响应格式 {success: true, data: {token, user: {menus, permissions, ...}}}
      const responseData = res.data || res
      token.value = responseData.token
      
      // 用户信息中已包含 menus 和 permissions
      const userData = responseData.user || {}
      const fullUserInfo = {
        ...userData,
        menus: userData.menus || [],
        permissions: userData.permissions || []
      }
      
      userInfo.value = fullUserInfo
      localStorage.setItem('token', responseData.token)
      localStorage.setItem('userInfo', JSON.stringify(fullUserInfo))

      return res
    } catch (error) {
      // API调用失败，尝试模拟登录（用于开发预览）
      console.warn('API调用失败，使用模拟登录模式', error)
      const mockResult = mockLogin(username, password)
      if (mockResult) {
        return mockResult
      }
      throw error
    }
  }

  /**
   * 将后端菜单格式转换为前端格式
   * @param {Array} backendMenus - 后端返回的菜单数组
   * @returns {Array} 转换后的前端菜单格式
   */
  function transformBackendMenus(backendMenus) {
    if (!backendMenus || !Array.isArray(backendMenus)) {
      return []
    }

    return backendMenus.map(menu => {
      const transformed = {
        path: menu.path || menu.url || '',
        name: menu.name || menu.title || '',
        meta: {
          title: menu.title || menu.name || '',
          icon: menu.icon || ''
        }
      }

      // 处理子菜单
      if (menu.children && menu.children.length > 0) {
        transformed.children = transformBackendMenus(menu.children)
      }

      return transformed
    })
  }

  /**
   * 获取完整的用户信息（包含菜单和权限）
   */
  async function fetchUserFullInfo() {
    try {
      const res = await getCurrentUser()
      // 适配新的后端响应格式 {success: true, data: {...}}
      const resData = res.data || res
      // 转换后端菜单格式为前端格式
      const menus = transformBackendMenus(resData.menus || [])
      // 合并用户信息，保留原有的基础信息并添加菜单和权限
      const fullInfo = {
        ...userInfo.value,
        role: resData.role,
        roleId: resData.roleId,
        dataScope: resData.dataScope || 1,
        dataDeptIds: resData.dataDeptIds || [],
        menus: menus,
        permissions: resData.permissions || []
      }
      userInfo.value = fullInfo
      localStorage.setItem('userInfo', JSON.stringify(fullInfo))
    } catch (error) {
      console.warn('获取用户完整信息失败:', error)
    }
  }

  /**
   * 模拟登录 - 用于开发预览
   */
  function mockLogin(username, password) {
    const mockUser = MOCK_USERS.find(
      u => u.username === username && u.password === password
    )

    if (!mockUser) {
      throw new Error('用户名或密码错误')
    }

    // 生成新的token
    mockUser.token = 'mock-token-' + Date.now()

    token.value = mockUser.token
    userInfo.value = mockUser.user
    isMockMode.value = true

    // 保存到localStorage
    localStorage.setItem('mockMode', 'true')
    localStorage.setItem('token', token.value)
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))

    return {
      token: mockUser.token,
      user: mockUser.user
    }
  }

  /**
   * 登出方法
   */
  async function logout() {
    if (!isMockMode.value) {
      try {
        await apiLogout()
      } catch (e) {
        // 忽略登出错误
      }
    }

    token.value = ''
    userInfo.value = {}
    isMockMode.value = false
    localStorage.removeItem('mockMode')
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  /**
   * 更新用户信息
   */
  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  /**
   * 切换到模拟登录模式
   */
  function enableMockMode() {
    isMockMode.value = true
    localStorage.setItem('mockMode', 'true')
  }

  /**
   * 设置用户权限
   * @param {string[]} permissions - 权限数组
   */
  function setPermissions(permissions) {
    userInfo.value.permissions = permissions
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  /**
   * 设置用户数据范围
   * @param {number} dataScope - 数据范围类型
   * @param {number[]} deptIds - 可访问的部门ID列表
   */
  function setDataScope(dataScope, deptIds) {
    userInfo.value.dataScope = dataScope
    userInfo.value.dataDeptIds = deptIds
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    isMockMode,
    login,
    mockLogin,
    logout,
    setUserInfo,
    setPermissions,
    setDataScope,
    enableMockMode,
    fetchUserFullInfo
  }
})
