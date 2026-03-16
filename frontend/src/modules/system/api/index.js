/**
 * 系统管理模块 - API接口封装
 * 包含用户管理、角色管理、部门管理、系统配置等接口
 */
import request from '@/utils/request'

// Mock用户数据
const mockUsers = [
  { id: 1, name: '张三', username: 'zhangsan', department: '技术研发部', role: '管理员', email: 'zhangsan@company.com' },
  { id: 2, name: '李四', username: 'lisi', department: '市场部', role: '业务人员', email: 'lisi@company.com' },
  { id: 3, name: '王五', username: 'wangwu', department: '财务部', role: '审批人', email: 'wangwu@company.com' },
  { id: 4, name: '赵六', username: 'zhaoliu', department: '法务部', role: '法务专员', email: 'zhaoliu@company.com' },
  { id: 5, name: '孙七', username: 'sunqi', department: '技术研发部', role: '开发工程师', email: 'sunqi@company.com' }
]

// ========== 用户管理 API ==========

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
 * 启用/禁用用户
 * @param {number|string} id - 用户ID
 * @param {number} status - 状态 (0-禁用, 1-启用)
 * @returns {Promise}
 */
export const updateUserStatus = (id, status) => request.put(`/system/users/${id}/status`, { status })

/**
 * 重置用户密码
 * @param {number|string} id - 用户ID
 * @returns {Promise}
 */
export const resetUserPassword = (id) => request.post(`/system/users/${id}/reset-password`)

/**
 * 分配用户角色
 * @param {number|string} id - 用户ID
 * @param {number} roleId - 角色ID
 * @returns {Promise}
 */
export const assignUserRole = (id, roleId) => request.post(`/system/users/${id}/role`, { roleId })

/**
 * 分配用户部门
 * @param {number|string} id - 用户ID
 * @param {number} deptId - 部门ID
 * @returns {Promise}
 */
export const assignUserDept = (id, deptId) => request.post(`/system/users/${id}/dept`, { deptId })

/**
 * 获取用户统计数据
 * @returns {Promise}
 */
export const getUserStats = () => request.get('/system/users/stats')

// ========== 角色管理 API ==========

/**
 * 获取角色列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getRoleList = (params) => request.get('/roles', { params })

// 别名
export const getRoles = getRoleList

/**
 * 获取所有启用的角色
 * @returns {Promise}
 */
export const getEnabledRoles = () => request.get('/roles/enabled')

/**
 * 创建角色
 * @param {Object} data - 角色数据
 * @returns {Promise}
 */
export const createRole = (data) => request.post('/roles', data)

/**
 * 更新角色
 * @param {number|string} id - 角色ID
 * @param {Object} data - 角色数据
 * @returns {Promise}
 */
export const updateRole = (id, data) => request.put(`/roles/${id}`, data)

/**
 * 删除角色
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const deleteRole = (id) => request.delete(`/roles/${id}`)

/**
 * 启用/禁用角色
 * @param {number|string} id - 角色ID
 * @param {number} status - 状态 (0-禁用, 1-启用)
 * @returns {Promise}
 */
export const updateRoleStatus = (id, status) => request.put(`/roles/${id}/status`, { status })

/**
 * 获取角色菜单（树形）
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const getRoleMenus = (id) => request.get(`/roles/${id}/menus/tree`)

/**
 * 获取角色菜单权限
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const getRoleMenuPermissions = (id) => request.get(`/roles/${id}/menus`)

/**
 * 分配菜单给角色
 * @param {number|string} id - 角色ID
 * @param {Array} menuIds - 菜单ID数组
 * @param {Array} permissions - 权限数组
 * @returns {Promise}
 */
export const assignRoleMenus = (id, menuIds, permissions) => request.post(`/roles/${id}/menus`, { menuIds, permissions })

// 角色菜单分配（别名）
export const assignMenus = assignRoleMenus

/**
 * 获取数据范围选项
 * @returns {Promise}
 */
export const getDataScopeOptions = () => request.get('/roles/data-scope/options')

// ========== 菜单管理 API ==========

/**
 * 获取菜单列表
 * @param {boolean} flat - 是否扁平列表
 * @returns {Promise}
 */
export const getMenuList = (flat = false) => request.get('/menus', { params: { flat } })

/**
 * 获取菜单树
 * @returns {Promise}
 */
export const getMenuTree = () => request.get('/menus/tree')

/**
 * 获取所有菜单（扁平列表）
 * @returns {Promise}
 */
export const getAllMenus = () => request.get('/menus', { params: { flat: true } })

/**
 * 获取菜单详情
 * @param {number|string} id - 菜单ID
 * @returns {Promise}
 */
export const getMenuById = (id) => request.get(`/menus/${id}`)

/**
 * 创建菜单
 * @param {Object} data - 菜单数据
 * @returns {Promise}
 */
export const createMenu = (data) => request.post('/menus', data)

/**
 * 更新菜单
 * @param {number|string} id - 菜单ID
 * @param {Object} data - 菜单数据
 * @returns {Promise}
 */
export const updateMenu = (id, data) => request.put(`/menus/${id}`, data)

/**
 * 删除菜单
 * @param {number|string} id - 菜单ID
 * @returns {Promise}
 */
export const deleteMenu = (id) => request.delete(`/menus/${id}`)

/**
 * 启用/禁用菜单
 * @param {number|string} id - 菜单ID
 * @param {number} status - 状态 (0-禁用, 1-启用)
 * @returns {Promise}
 */
export const updateMenuStatus = (id, status) => request.put(`/menus/${id}/status`, { status })

/**
 * 获取角色按钮权限
 * @param {number|string} id - 角色ID
 * @returns {Promise}
 */
export const getRolePermissions = (id) => request.get(`/roles/${id}/permissions`)

/**
 * 获取菜单类型选项
 * @returns {Promise}
 */
export const getMenuTypeOptions = () => request.get('/menus/type/options')

// ========== 部门管理 API ==========

/**
 * 获取部门列表
 * @param {boolean} flat - 是否扁平列表
 * @returns {Promise}
 */
export const getDepartmentList = (flat = false) => request.get('/depts', { params: { flat } })

/**
 * 获取部门树
 * @returns {Promise}
 */
export const getDeptTree = () => request.get('/depts/tree')

/**
 * 获取部门详情
 * @param {number|string} id - 部门ID
 * @returns {Promise}
 */
export const getDeptById = (id) => request.get(`/depts/${id}`)

/**
 * 创建部门
 * @param {Object} data - 部门数据
 * @returns {Promise}
 */
export const createDepartment = (data) => request.post('/depts', data)

/**
 * 更新部门
 * @param {number|string} id - 部门ID
 * @param {Object} data - 部门数据
 * @returns {Promise}
 */
export const updateDepartment = (id, data) => request.put(`/depts/${id}`, data)

/**
 * 删除部门
 * @param {number|string} id - 部门ID
 * @returns {Promise}
 */
export const deleteDepartment = (id) => request.delete(`/depts/${id}`)

/**
 * 获取启用的部门列表
 * @returns {Promise}
 */
export const getEnabledDepts = () => request.get('/depts/enabled')

/**
 * 获取部门及其子部门ID
 * @param {number|string} id - 部门ID
 * @returns {Promise}
 */
export const getDeptAndChildren = (id) => request.get(`/depts/${id}/children`)

// ========== 系统配置 API ==========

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

// ========== 日志管理 API ==========

/**
 * 获取操作日志
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getOperationLogs = async (params) => {
  try {
    return await request.get('/system/logs', { params })
  } catch (error) {
    console.log('[System API] 使用Mock数据 - getOperationLogs')
    // 返回模拟数据
    const mockLogs = [
      { id: 1, createdAt: '2026-03-16 14:30:25', username: 'admin', realName: '系统管理员', module: 'contract', action: 'create', description: '创建合同：软件开发服务合同（CT-20260316-001）', ipAddress: '192.168.1.100', status: 'success' },
      { id: 2, createdAt: '2026-03-16 14:28:10', username: 'lisi', realName: '李四', module: 'approval', action: 'approve', description: '审批通过合同：办公设备采购合同', ipAddress: '192.168.1.101', status: 'success' },
      { id: 3, createdAt: '2026-03-16 14:25:45', username: 'wangwu', realName: '王五', module: 'template', action: 'edit', description: '更新模板：软件开发服务合同', ipAddress: '192.168.1.102', status: 'success' },
      { id: 4, createdAt: '2026-03-16 14:20:30', username: 'zhaoliu', realName: '赵六', module: 'auth', action: 'login', description: '用户登录系统', ipAddress: '192.168.1.103', status: 'success' },
      { id: 5, createdAt: '2026-03-16 14:18:15', username: 'lisi', realName: '李四', module: 'contract', action: 'delete', description: '删除合同草稿', ipAddress: '192.168.1.101', status: 'success' },
      { id: 6, createdAt: '2026-03-16 14:15:00', username: 'sunqi', realName: '孙七', module: 'contract', action: 'create', description: '创建合同：办公楼租赁合同', ipAddress: '192.168.1.104', status: 'failed' },
      { id: 7, createdAt: '2026-03-16 14:10:20', username: 'admin', realName: '系统管理员', module: 'approval', action: 'approve', description: '审批驳回合同：劳动合同', ipAddress: '192.168.1.100', status: 'success' },
      { id: 8, createdAt: '2026-03-16 14:05:55', username: 'zhouba', realName: '周八', module: 'auth', action: 'login', description: '用户登录系统', ipAddress: '192.168.1.105', status: 'success' },
      { id: 9, createdAt: '2026-03-16 13:50:30', username: 'wujiu', realName: '吴九', module: 'contract', action: 'create', description: '创建合同：云计算服务合同', ipAddress: '192.168.1.106', status: 'success' },
      { id: 10, createdAt: '2026-03-16 13:45:20', username: 'zhengshi', realName: '郑十', module: 'template', action: 'create', description: '创建模板：采购合同模板', ipAddress: '192.168.1.107', status: 'success' }
    ]

    // 分页处理
    const page = params?.page || 0
    const size = params?.size || 20
    const start = page * size
    const end = start + size

    // 筛选处理
    let filteredLogs = mockLogs

    if (params?.module) {
      filteredLogs = filteredLogs.filter(log => log.module === params.module)
    }
    if (params?.action) {
      filteredLogs = filteredLogs.filter(log => log.action === params.action)
    }
    if (params?.status) {
      filteredLogs = filteredLogs.filter(log => log.status === params.status)
    }
    if (params?.username) {
      filteredLogs = filteredLogs.filter(log =>
        log.username?.toLowerCase().includes(params.username.toLowerCase()) ||
        log.realName?.toLowerCase().includes(params.username.toLowerCase())
      )
    }

    return {
      content: filteredLogs.slice(start, end),
      totalElements: filteredLogs.length,
      totalPages: Math.ceil(filteredLogs.length / size),
      number: page,
      size: size
    }
  }
}

/**
 * 获取日志详情
 * @param {number|string} id - 日志ID
 * @returns {Promise}
 */
export const getLogById = (id) => request.get(`/system/logs/${id}`)

/**
 * 获取日志统计
 * @returns {Promise}
 */
export const getLogStats = () => request.get('/system/logs/stats')

/**
 * 删除日志
 * @param {number|string} id - 日志ID
 * @returns {Promise}
 */
export const deleteLog = (id) => request.delete(`/system/logs/${id}`)

/**
 * 批量删除日志
 * @param {Array} ids - 日志ID数组
 * @returns {Promise}
 */
export const deleteLogs = (ids) => request.delete('/system/logs/batch', { data: ids })

/**
 * 清空日志
 * @returns {Promise}
 */
export const clearLogs = () => request.delete('/system/logs/clear')

// ========== 权限管理 API ==========

/**
 * 获取角色菜单权限列表
 * @param {number|string} roleId - 角色ID
 * @returns {Promise}
 */
export const getRoleMenuPermissionsList = (roleId) => request.get(`/roles/${roleId}/menu-permissions`)

/**
 * 批量分配角色菜单权限
 * @param {number|string} roleId - 角色ID
 * @param {Object} data - 权限数据 { menus: [{ menuId, permissions: [] }] }
 * @returns {Promise}
 */
export const batchAssignRoleMenus = (roleId, data) => request.post(`/roles/${roleId}/menus/batch`, data)

/**
 * 获取用户角色列表
 * @param {number|string} userId - 用户ID
 * @returns {Promise}
 */
export const getUserRoles = (userId) => request.get(`/users/${userId}/roles`)

/**
 * 分配用户角色
 * @param {number|string} userId - 用户ID
 * @param {Array} roleIds - 角色ID数组
 * @returns {Promise}
 */
export const assignUserRoles = (userId, roleIds) => request.post(`/users/${userId}/roles`, { roleIds })

/**
 * 获取菜单权限配置
 * @param {number|string} menuId - 菜单ID
 * @returns {Promise}
 */
export const getMenuPermissionConfig = (menuId) => request.get(`/menus/${menuId}/permissions`)

/**
 * 更新菜单权限配置
 * @param {number|string} menuId - 菜单ID
 * @param {Object} data - 权限配置数据
 * @returns {Promise}
 */
export const updateMenuPermissionConfig = (menuId, data) => request.put(`/menus/${menuId}/permissions`, data)

/**
 * 获取权限统计
 * @returns {Promise}
 */
export const getPermissionStats = () => request.get('/permissions/stats')
