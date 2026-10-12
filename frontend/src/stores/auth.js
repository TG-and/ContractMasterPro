// 认证状态管理store
//
// 说明：登录**只走真实后端 API**。历史版本在 API 失败时会退回本地 mock 会话，
// 那会产生「进得去系统、但所有 /api 都 401」的假登录（UX 缺陷 + e2e 大量失败）。
// 现已彻底移除 mock 会话路径：登录失败即抛错，由页面提示用户。
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin, logout as apiLogout, getCurrentUser } from '@/api/auth'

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

  // 计算属性：是否已登录
  const isLoggedIn = computed(() => !!token.value)

  /**
   * 真实登录：调用后端 /api/auth/login，成功后持久化真实 JWT。
   * 失败时直接抛错（不再回退到本地假会话）。
   * @param {string} username - 用户名
   * @param {string} password - 密码
   */
  async function login(username, password) {
    const res = await apiLogin({ username, password })
    // 适配后端响应格式 {success: true, data: {token, user: {menus, permissions, ...}}}
    const responseData = res.data || res
    if (!responseData || !responseData.token) {
      throw new Error('登录失败：服务端未返回有效令牌')
    }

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

    // 应用用户的语言/时区/币种偏好
    applyLocalePreferences(fullUserInfo)

    return res
  }

  /**
   * 应用后端返回的本地化偏好（语言/时区/默认币种）。
   * 延迟 import 以避免 store 之间循环依赖。
   */
  function applyLocalePreferences(info) {
    if (!info || typeof info !== 'object') return
    if (!info.locale && !info.timezone && !info.defaultCurrency) return
    import('@/stores/locale').then(({ useLocaleStore }) => {
      useLocaleStore().applyUserPreferences({
        locale: info.locale,
        timezone: info.timezone,
        defaultCurrency: info.defaultCurrency
      })
    }).catch(() => { /* ignore */ })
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
        locale: resData.locale || userInfo.value.locale,
        timezone: resData.timezone || userInfo.value.timezone,
        defaultCurrency: resData.defaultCurrency || userInfo.value.defaultCurrency,
        menus: menus,
        permissions: resData.permissions || []
      }
      userInfo.value = fullInfo
      localStorage.setItem('userInfo', JSON.stringify(fullInfo))
      applyLocalePreferences(fullInfo)
    } catch (error) {
      console.warn('获取用户完整信息失败:', error)
    }
  }

  /**
   * 登出方法
   */
  async function logout() {
    try {
      await apiLogout()
    } catch (e) {
      // 忽略登出错误
    }

    token.value = ''
    userInfo.value = {}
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
    login,
    logout,
    setUserInfo,
    setPermissions,
    setDataScope,
    fetchUserFullInfo
  }
})
