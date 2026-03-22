import { useAuthStore } from '@/stores/auth'

/**
 * 检查用户是否有指定权限
 * @param {string|string[]} permission - 权限码或权限码数组
 * @returns {boolean}
 */
export function hasPermission(permission) {
  const authStore = useAuthStore()
  const { permissions } = authStore.userInfo || {}

  if (!permissions || permissions.length === 0) {
    return false
  }

  // 超级管理员权限
  if (permissions.includes('*')) {
    return true
  }

  const requiredPermissions = Array.isArray(permission)
    ? permission
    : [permission]

  return requiredPermissions.some(perm => permissions.includes(perm))
}

/**
 * 检查用户是否有指定角色
 * @param {string|string[]} role - 角色码或角色码数组
 * @returns {boolean}
 */
export function hasRole(role) {
  const authStore = useAuthStore()
  const { role: userRole, roleId } = authStore.userInfo || {}

  if (!userRole && !roleId) {
    return false
  }

  // admin角色拥有所有权限
  if (userRole === 'admin' || userRole === '管理员' || roleId === 1) {
    return true
  }

  const requiredRoles = Array.isArray(role) ? role : [role]
  return requiredRoles.some(r => r === userRole || r === roleId)
}

/**
 * 获取用户数据范围
 * @returns {object} { dataScope: number, deptIds: number[] }
 */
export function getDataScope() {
  const authStore = useAuthStore()
  const { dataScope, dataDeptIds, deptId } = authStore.userInfo || {}

  return {
    dataScope: dataScope || 1,
    deptIds: dataDeptIds ? JSON.parse(dataDeptIds) : [],
    deptId: deptId || null
  }
}
