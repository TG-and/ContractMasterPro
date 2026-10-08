// frontend/src/api/system.js
// 注意：request（axios）的 baseURL 已是 '/api'，这里的路径必须以 '/'
// 开头但不能再带 '/api'，否则会拼成 '/api/api/...'，落到静态资源处理器上，
// GET 表现为 404 / “No static resource”，POST/PUT 表现为 405。
import request from '@/utils/request'

// 配置相关
export const getConfig = () => request.get('/system/config')
export const getConfigByKey = (key) => request.get('/system/config/' + key)
export const updateConfig = (key, data) => request.put('/system/config/' + key, data)
export const createConfig = (data) => request.post('/system/config', data)
export const deleteConfig = (id) => request.delete('/system/config/' + id)

// 权限相关
export const getMenuTree = () => request.get('/menus/tree')
export const getAllMenus = () => request.get('/menus')
export const getRoleMenus = (roleId) => request.get('/roles/' + roleId + '/menus/tree')
export const getButtonPermissions = () => request.get('/system/permissions/button')
export const assignRoleMenus = (roleId, data) => request.post('/roles/' + roleId + '/menus', data)
export const updateRoleDataScope = (roleId, data) => request.put('/roles/' + roleId + '/data-scope', data)

// 角色相关
export const getRoles = () => request.get('/roles')
export const getRole = (id) => request.get('/roles/' + id)
export const createRole = (data) => request.post('/roles', data)
export const updateRole = (id, data) => request.put('/roles/' + id, data)
export const deleteRole = (id) => request.delete('/roles/' + id)
export const getRoleDataScopeOptions = () => request.get('/roles/data-scope/options')

// 用户相关（后端 CRUD 实际挂在 /api/system/users，/api/users 仅有 /legal-members）
export const getUsers = (params) => request.get('/system/users', { params })
export const getUser = (id) => request.get('/system/users/' + id)
export const createUser = (data) => request.post('/system/users', data)
export const updateUser = (id, data) => request.put('/system/users/' + id, data)
export const deleteUser = (id) => request.delete('/system/users/' + id)
export const resetUserPassword = (id) => request.post('/system/users/' + id + '/reset-password')

// 部门相关（后端实际路径为 /api/depts，不是 /api/departments）
export const getDepartmentList = () => request.get('/depts')
export const getDepartments = () => request.get('/depts')
export const getDepartment = (id) => request.get('/depts/' + id)
export const createDepartment = (data) => request.post('/depts', data)
export const updateDepartment = (id, data) => request.put('/depts/' + id, data)
export const deleteDepartment = (id) => request.delete('/depts/' + id)

// 菜单相关
export const getMenus = () => request.get('/menus')
export const getMenu = (id) => request.get('/menus/' + id)
export const createMenu = (data) => request.post('/menus', data)
export const updateMenu = (id, data) => request.put('/menus/' + id, data)
export const deleteMenu = (id) => request.delete('/menus/' + id)
