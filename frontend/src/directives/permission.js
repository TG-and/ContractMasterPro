import { useAuthStore } from '@/stores/auth'

export const hasPermission = (el, binding) => {
  const authStore = useAuthStore()
  const { permissions } = authStore.userInfo || {}

  // 支持单个权限或权限数组
  const requiredPermissions = Array.isArray(binding.value)
    ? binding.value
    : [binding.value]

  const hasAny = requiredPermissions.some(perm =>
    permissions?.includes(perm) || permissions?.includes('*')
  )

  if (!hasAny && el.parentNode) {
    el.parentNode.removeChild(el)
  }
}

export const vPermission = {
  mounted(el, binding) {
    hasPermission(el, binding)
  },
  updated(el, binding) {
    hasPermission(el, binding)
  }
}

export default vPermission
