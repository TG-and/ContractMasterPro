// 系统管理API
import request from '@/utils/request'

// ==================== 用户管理 ====================

// 获取用户列表
export function getUserList(params) {
  return request({
    url: '/api/system/users',
    method: 'get',
    params
  })
}

// 获取用户详情
export function getUser(id) {
  return request({
    url: `/api/system/users/${id}`,
    method: 'get'
  })
}

// 创建用户
export function createUser(data) {
  return request({
    url: '/api/system/users',
    method: 'post',
    data
  })
}

// 更新用户
export function updateUser(id, data) {
  return request({
    url: `/api/system/users/${id}`,
    method: 'put',
    data
  })
}

// 删除用户
export function deleteUser(id) {
  return request({
    url: `/api/system/users/${id}`,
    method: 'delete'
  })
}

// 重置密码
export function resetPassword(id) {
  return request({
    url: `/api/system/users/${id}/reset-password`,
    method: 'post'
  })
}

// 修改密码
export function changePassword(data) {
  return request({
    url: '/api/system/users/change-password',
    method: 'post',
    data
  })
}

// 获取当前用户信息
export function getCurrentUser() {
  return request({
    url: '/api/auth/me',
    method: 'get'
  })
}

// ==================== 角色管理 ====================

// 获取角色列表
export function getRoleList() {
  return request({
    url: '/api/roles',
    method: 'get'
  })
}

// 获取角色详情
export function getRole(id) {
  return request({
    url: `/api/roles/${id}`,
    method: 'get'
  })
}

// 创建角色
export function createRole(data) {
  return request({
    url: '/api/roles',
    method: 'post',
    data
  })
}

// 更新角色
export function updateRole(id, data) {
  return request({
    url: `/api/roles/${id}`,
    method: 'put',
    data
  })
}

// 删除角色
export function deleteRole(id) {
  return request({
    url: `/api/roles/${id}`,
    method: 'delete'
  })
}

// ==================== 菜单管理 ====================

// 获取菜单列表
export function getMenuList(params) {
  return request({
    url: '/api/menus',
    method: 'get',
    params
  })
}

// 获取菜单树
export function getMenuTree() {
  return request({
    url: '/api/menus/tree',
    method: 'get'
  })
}

// 获取菜单详情
export function getMenu(id) {
  return request({
    url: `/api/menus/${id}`,
    method: 'get'
  })
}

// 创建菜单
export function createMenu(data) {
  return request({
    url: '/api/menus',
    method: 'post',
    data
  })
}

// 更新菜单
export function updateMenu(id, data) {
  return request({
    url: `/api/menus/${id}`,
    method: 'put',
    data
  })
}

// 删除菜单
export function deleteMenu(id) {
  return request({
    url: `/api/menus/${id}`,
    method: 'delete'
  })
}

// 获取角色菜单权限
export function getRoleMenus(roleId) {
  return request({
    url: `/api/roles/${roleId}/menus`,
    method: 'get'
  })
}

// 分配角色菜单
export function assignRoleMenus(roleId, data) {
  return request({
    url: `/api/roles/${roleId}/menus`,
    method: 'post',
    data
  })
}

// ==================== 部门管理 ====================

// 获取部门列表
export function getDepartmentList() {
  return request({
    url: '/api/departments',
    method: 'get'
  })
}

// 获取部门详情
export function getDepartment(id) {
  return request({
    url: `/api/departments/${id}`,
    method: 'get'
  })
}

// 创建部门
export function createDepartment(data) {
  return request({
    url: '/api/departments',
    method: 'post',
    data
  })
}

// 更新部门
export function updateDepartment(id, data) {
  return request({
    url: `/api/departments/${id}`,
    method: 'put',
    data
  })
}

// 删除部门
export function deleteDepartment(id) {
  return request({
    url: `/api/departments/${id}`,
    method: 'delete'
  })
}

// 获取部门（兼容别名）
export function getDepartments() {
  return getDepartmentList()
}

// ==================== 系统配置 ====================

// 获取系统配置
export function getConfig(key) {
  return request({
    url: '/api/config',
    method: 'get',
    params: { key }
  })
}

// 更新系统配置
export function updateConfig(key, value) {
  return request({
    url: '/api/config',
    method: 'put',
    data: { key, value }
  })
}

// ==================== 日志管理 ====================

// 获取日志列表
export function getLogList(params) {
  return request({
    url: '/api/logs',
    method: 'get',
    params
  })
}
