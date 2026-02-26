/**
 * 系统管理模块 - API接口封装
 * 包含用户管理、角色管理、部门管理、系统配置等接口
 */
import request from '@/api/auth'

/**
 * 获取用户列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getUserList = (params) => request.get('/system/users', { params })

/**
 * 获取用户详情
 * @param {number|string} id - 用户ID
 * @returns {Promise}
 */
export const getUserById = (id) => request.get(`/system/users/${id}`)

/**
 * 创建用户
 * @param {Object} data - 用户数据
 * @returns {Promise}
 */
export const createUser = (data) => request.post('/system/users', data)

/**
 * 更新用户
 * @param {number|string} id - 用户ID
 * @param {Object} data - 用户数据
 * @returns {Promise}
 */
export const updateUser = (id, data) => request.put(`/system/users/${id}`, data)

/**
 * 删除用户
 * @param {number|string} id - 用户ID
 * @returns {Promise}
 */
export const deleteUser = (id) => request.delete(`/system/users/${id}`)

/**
 * 获取角色列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getRoleList = (params) => request.get('/system/roles', { params })

/**
 * 创建角色
 * @param {Object} data - 角色数据
 * @returns {Promise}
 */
export const createRole = (data) => request.post('/system/roles', data)

/**
 * 更新角色
 * @param {number|string} id - 角色ID
 * @param {Object} data - 角色数据
 * @returns {Promise}
 */
export const updateRole = (id, data) => request.put(`/system/roles/${id}`, data)

/**
 * 删除角色
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const deleteRole = (id) => request.delete(`/system/roles/${id}`)

/**
 * 获取部门列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getDepartmentList = (params) => request.get('/system/departments', { params })

/**
 * 创建部门
 * @param {Object} data - 部门数据
 * @returns {Promise}
 */
export const createDepartment = (data) => request.post('/system/departments', data)

/**
 * 更新部门
 * @param {number|string} id - 部门ID
 * @param {Object} data - 部门数据
 * @returns {Promise}
 */
export const updateDepartment = (id, data) => request.put(`/system/departments/${id}`, data)

/**
 * 删除部门
 * @param {number|string} id - 部门ID
 * @returns {Promise}
 */
export const deleteDepartment = (id) => request.delete(`/system/departments/${id}`)

/**
 * 获取系统配置
 * @returns {Promise}
 */
export const getSystemConfig = () => request.get('/system/config')

/**
 * 更新系统配置
 * @param {Object} data - 配置数据
 * @returns {Promise}
 */
export const updateSystemConfig = (data) => request.put('/system/config', data)

/**
 * 获取操作日志
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getOperationLogs = (params) => request.get('/system/logs', { params })
