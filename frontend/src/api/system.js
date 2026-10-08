// frontend/src/api/system.js
import request from '@/utils/request'

// 配置相关
export const getConfig = () => request.get('/api/system/config')
export const getConfigByKey = (key) => request.get('/api/system/config/' + key)
export const updateConfig = (key, data) => request.put('/api/system/config/' + key, data)
export const createConfig = (data) => request.post('/api/system/config', data)
export const deleteConfig = (id) => request.delete('/api/system/config/' + id)

// 权限相关
export const getMenuTree = () => request.get('/api/menus/tree')
export const getAllMenus = () => request.get('/api/menus')
export const getRoleMenus = (roleId) => request.get('/api/roles/' + roleId + '/menus/tree')
export const getButtonPermissions = () => request.get('/api/system/permissions/button')
export const assignRoleMenus = (roleId, data) => request.post('/api/roles/' + roleId + '/menus', data)
export const updateRoleDataScope = (roleId, data) => request.put('/api/roles/' + roleId + '/data-scope', data)

// 角色相关
export const getRoles = () => request.get('/api/roles')
export const getRole = (id) => request.get('/api/roles/' + id)
export const createRole = (data) => request.post('/api/roles', data)
export const updateRole = (id, data) => request.put('/api/roles/' + id, data)
export const deleteRole = (id) => request.delete('/api/roles/' + id)
export const getRoleDataScopeOptions = () => request.get('/api/roles/data-scope/options')

// 用户相关
export const getUsers = (params) => request.get('/api/users', { params })
export const getUser = (id) => request.get('/api/users/' + id)
export const createUser = (data) => request.post('/api/users', data)
export const updateUser = (id, data) => request.put('/api/users/' + id, data)
export const deleteUser = (id) => request.delete('/api/users/' + id)
export const resetUserPassword = (id) => request.post('/api/users/' + id + '/reset-password')

// 部门相关
export const getDepartmentList = () => request.get('/api/departments')
export const getDepartments = () => request.get('/api/departments')
export const getDepartment = (id) => request.get('/api/departments/' + id)
export const createDepartment = (data) => request.post('/api/departments', data)
export const updateDepartment = (id, data) => request.put('/api/departments/' + id, data)
export const deleteDepartment = (id) => request.delete('/api/departments/' + id)

// 菜单相关
export const getMenus = () => request.get('/api/menus')
export const getMenu = (id) => request.get('/api/menus/' + id)
export const createMenu = (data) => request.post('/api/menus', data)
export const updateMenu = (id, data) => request.put('/api/menus/' + id, data)
export const deleteMenu = (id) => request.delete('/api/menus/' + id)
