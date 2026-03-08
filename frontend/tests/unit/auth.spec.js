/**
 * 认证Store测试
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

// 模拟 @/api/auth 模块
vi.mock('@/api/auth', () => ({
  login: vi.fn().mockResolvedValue({
    token: 'mock-token-api',
    user: {
      id: 1,
      username: 'admin',
      realName: '管理员',
      email: 'admin@test.com',
      role: 'admin'
    }
  }),
  logout: vi.fn().mockResolvedValue(true)
}))

// 必须在导入 auth store 之前模拟模块
import { useAuthStore } from '@/stores/auth'
import { login as apiLogin, logout as apiLogout } from '@/api/auth'

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  describe('初始状态', () => {
    it('应该正确初始化空token', () => {
      const store = useAuthStore()
      expect(store.token).toBe('')
    })

    it('应该正确初始化空用户信息', () => {
      const store = useAuthStore()
      expect(store.userInfo).toEqual({})
    })

    it('未登录时 isLoggedIn 应为 false', () => {
      const store = useAuthStore()
      expect(store.isLoggedIn).toBe(false)
    })
  })

  describe('mockLogin', () => {
    it('应该使用正确的用户名密码登录成功', () => {
      const store = useAuthStore()
      const result = store.mockLogin('admin', 'admin123')

      expect(result).toBeDefined()
      expect(result.token).toContain('mock-token-')
      expect(result.user.username).toBe('admin')
      expect(result.user.realName).toBe('系统管理员')
    })

    it('应该使用错误的用户名密码登录失败', () => {
      const store = useAuthStore()

      expect(() => {
        store.mockLogin('invalid', 'wrong')
      }).toThrow('用户名或密码错误')
    })

    it('登录成功后应设置 token', () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')

      expect(store.token).toBeTruthy()
      expect(store.isLoggedIn).toBe(true)
    })

    it('登录成功后应设置用户信息', () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')

      expect(store.userInfo.username).toBe('admin')
      expect(store.userInfo.role).toBe('admin')
    })

    it('登录成功后应设置 mockMode 为 true', () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')

      expect(store.isMockMode).toBe(true)
    })

    it('应该支持多个用户登录', () => {
      const store = useAuthStore()

      // 演示用户
      const demoResult = store.mockLogin('demo', 'demo123')
      expect(demoResult.user.username).toBe('demo')
      expect(demoResult.user.realName).toBe('演示用户')

      // 法务用户
      store.logout()
      const legalResult = store.mockLogin('legal', 'legal123')
      expect(legalResult.user.username).toBe('legal')
      expect(legalResult.user.realName).toBe('法务专员')
    })
  })

  describe('login', () => {
    it('在mock模式下应该调用mockLogin', async () => {
      const store = useAuthStore()
      store.enableMockMode()

      const result = await store.login('admin', 'admin123')

      expect(result.user.username).toBe('admin')
      expect(apiLogin).not.toHaveBeenCalled()
    })

    it('在非mock模式下应该调用API登录', async () => {
      const store = useAuthStore()
      // 确保不是mock模式
      store.isMockMode = false

      const result = await store.login('admin', 'admin123')

      expect(apiLogin).toHaveBeenCalledWith({ username: 'admin', password: 'admin123' })
      expect(result.token).toBe('mock-token-api')
    })
  })

  describe('logout', () => {
    it('应该清除token和用户信息', async () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')

      await store.logout()

      expect(store.token).toBe('')
      expect(store.userInfo).toEqual({})
      expect(store.isLoggedIn).toBe(false)
    })

    it('应该清除localStorage', async () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')

      await store.logout()

      expect(localStorage.getItem('token')).toBeNull()
      expect(localStorage.getItem('userInfo')).toBeNull()
    })

    it('在mock模式下不应调用API', async () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')
      store.isMockMode = true

      await store.logout()

      expect(apiLogout).not.toHaveBeenCalled()
    })

    it('在非mock模式下应该调用API', async () => {
      const store = useAuthStore()
      store.mockLogin('admin', 'admin123')
      store.isMockMode = false

      await store.logout()

      expect(apiLogout).toHaveBeenCalled()
    })
  })

  describe('setUserInfo', () => {
    it('应该更新用户信息', () => {
      const store = useAuthStore()
      const newInfo = {
        username: 'test',
        realName: '测试用户',
        email: 'test@test.com'
      }

      store.setUserInfo(newInfo)

      expect(store.userInfo).toEqual(newInfo)
    })

    it('应该保存到localStorage', () => {
      const store = useAuthStore()
      const newInfo = { username: 'test' }

      store.setUserInfo(newInfo)

      expect(localStorage.getItem('userInfo')).toBe(JSON.stringify(newInfo))
    })
  })

  describe('enableMockMode', () => {
    it('应该设置mockMode为true', () => {
      const store = useAuthStore()
      store.enableMockMode()

      expect(store.isMockMode).toBe(true)
    })

    it('应该保存到localStorage', () => {
      const store = useAuthStore()
      store.enableMockMode()

      expect(localStorage.getItem('mockMode')).toBe('true')
    })
  })
})
