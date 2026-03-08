/**
 * 权限指令
 * 用于控制按钮级权限
 */
import { useAuthStore } from '@/stores/auth'

const permission = {
  mounted(el, binding) {
    const authStore = useAuthStore()
    const requiredPermission = binding.value

    // 如果没有权限要求，直接显示
    if (!requiredPermission) {
      return
    }

    // 获取用户权限
    const userPermissions = authStore.userInfo.permissions || []

    // 检查是否有权限
    if (!hasPermission(requiredPermission, userPermissions)) {
      el.parentNode?.removeChild(el)
    }
  },
  updated(el, binding) {
    const authStore = useAuthStore()
    const requiredPermission = binding.value

    if (!requiredPermission) {
      return
    }

    const userPermissions = authStore.userInfo.permissions || []

    if (!hasPermission(requiredPermission, userPermissions)) {
      el.parentNode?.removeChild(el)
    }
  }
}

/**
 * 检查是否有权限
 * @param {string|string[]} required - 需要的权限
 * @param {string[]} userPermissions - 用户拥有的权限
 * @returns {boolean}
 */
function hasPermission(required, userPermissions) {
  // 如果是数组，检查是否有任意一个权限
  if (Array.isArray(required)) {
    return required.some(permission => userPermissions.includes(permission))
  }

  // 如果是字符串，直接检查
  return userPermissions.includes(required)
}

export default permission
