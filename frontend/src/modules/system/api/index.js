/**
 * 系统管理模块 - API接口封装
 * 包含用户管理、角色管理、部门管理、系统配置等接口
 */
import request from '@/api/auth'

// Mock用户数据
const mockUsers = [
  { id: 1, name: '张三', username: 'zhangsan', department: '技术研发部', role: '管理员', email: 'zhangsan@company.com' },
  { id: 2, name: '李四', username: 'lisi', department: '市场部', role: '业务人员', email: 'lisi@company.com' },
  { id: 3, name: '王五', username: 'wangwu', department: '财务部', role: '审批人', email: 'wangwu@company.com' },
  { id: 4, name: '赵六', username: 'zhaoliu', department: '法务部', role: '法务专员', email: 'zhaoliu@company.com' },
  { id: 5, name: '孙七', username: 'sunqi', department: '技术研发部', role: '开发工程师', email: 'sunqi@company.com' }
]

/**
 * 获取用户列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getUserList = async (params) => {
  try {
    return await request.get('/system/users', { params })
  } catch (error) {
    console.log('[System API] 使用Mock数据 - getUserList')
    const page = params?.page || 0
    const size = params?.size || 20
    const start = page * size
    const end = start + size
    return {
      data: {
        list: mockUsers.slice(start, end),
        total: mockUsers.length
      }
    }
  }
}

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

// 别名
export const getRoles = getRoleList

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
 * 获取角色菜单（角色详情）
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const getRoleMenus = (id) => request.get(`/system/roles/${id}/menus`)

/**
 * 获取所有菜单
 * @returns {Promise}
 */
export const getAllMenus = () => request.get('/system/menus')

/**
 * 分配菜单给角色
 * @param {number|string} id - 角色ID
 * @param {Array} menuIds - 菜单ID数组
 * @returns {Promise}
 */
export const assignMenus = (id, menuIds) => request.post(`/system/roles/${id}/menus`, { menuIds })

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
