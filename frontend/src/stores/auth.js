// 认证状态管理store
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, logout as apiLogout } from '@/api/auth'

// 模拟登录模式标志
const MOCK_MODE = localStorage.getItem('mockMode') === 'true'

// 模拟用户数据 - 带有头像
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo'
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=legal'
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan'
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi'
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
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu'
    },
    token: 'mock-token-wangwu-' + Date.now()
  }
]

export const useAuthStore = defineStore('auth', () => {
  // 从localStorage获取token和用户信息
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))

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
    // 如果是模拟模式或者API调用失败，使用模拟登录
    if (isMockMode.value) {
      return mockLogin(username, password)
    }

    try {
      // 尝试调用真实API
      const res = await apiLogin({ username, password })
      token.value = res.token
      userInfo.value = res.user
      localStorage.setItem('token', res.token)
      localStorage.setItem('userInfo', JSON.stringify(res.user))
      return res
    } catch (error) {
      // API调用失败，尝试模拟登录（用于开发预览）
      console.warn('API调用失败，使用模拟登录模式')
      const mockResult = mockLogin(username, password)
      if (mockResult) {
        return mockResult
      }
      throw error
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

  return {
    token,
    userInfo,
    isLoggedIn,
    isMockMode,
    login,
    mockLogin,
    logout,
    setUserInfo,
    enableMockMode
  }
})
