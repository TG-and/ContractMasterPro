/**
 * 合同管理API封装
 * 提供合同相关的所有HTTP请求接口
 * 包含Mock数据后备方案
 */
import request from '@/utils/request'

// Mock合同数据
const mockContracts = [
  { id: 1, contractNo: 'CTR-20260227001', title: '软件开发服务合同', type: '服务合同', partyA: '阿里巴巴（中国）有限公司', partyB: '杭州科技有限公司', amount: 500000, currency: 'CNY', status: 'approved', endDate: '2026-12-31' },
  { id: 2, contractNo: 'CTR-20260227002', title: '办公设备采购合同', type: '采购合同', partyA: '上海分公司', partyB: '京东集团', amount: 128000, currency: 'CNY', status: 'pending', endDate: '2026-06-30' },
  { id: 3, contractNo: 'CTR-20260227003', title: '办公楼租赁合同', type: '租赁合同', partyA: '北京万达广场', partyB: '某某科技有限公司', amount: 3600000, currency: 'CNY', status: 'draft', endDate: '2027-02-28' }
]

// Mock统计数据
const mockStats = {
  total: 156,
  pending: 8,
  approved: 124,
  expiring: 5,
  typeDistribution: [
    { name: '服务合同', value: 45 },
    { name: '采购合同', value: 38 },
    { name: '租赁合同', value: 28 },
    { name: '劳动合同', value: 18 }
  ]
}

/**
 * 获取合同列表
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回合同列表数据
 */
export const getContractList = async (params) => {
  try {
    return await request.get('/contracts', { params })
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getContractList')
    const page = params?.page || 0
    const size = params?.size || 20
    const start = page * size
    const end = start + size
    return {
      content: mockContracts.slice(start, end),
      totalElements: mockContracts.length,
      totalPages: Math.ceil(mockContracts.length / size),
      number: page,
      size: size
    }
  }
}

/**
 * 获取合同详情
 * @param {string|number} id - 合同ID
 * @returns {Promise} 返回合同详情数据
 */
export const getContractById = (id) => request.get(`/contracts/${id}`)

/**
 * 创建合同
 * @param {Object} data - 合同数据
 * @returns {Promise} 返回创建结果
 */
export const createContract = (data) => request.post('/contracts', data)

/**
 * 更新合同
 * @param {string|number} id - 合同ID
 * @param {Object} data - 更新的合同数据
 * @returns {Promise} 返回更新结果
 */
export const updateContract = (id, data) => request.put(`/contracts/${id}`, data)

/**
 * 删除合同
 * @param {string|number} id - 合同ID
 * @returns {Promise} 返回删除结果
 */
export const deleteContract = (id) => request.delete(`/contracts/${id}`)

/**
 * 提交合同审批
 * @param {string|number} id - 合同ID
 * @param {Object} data - 提交数据，包含assignedLegalUser等
 * @returns {Promise} 返回提交结果
 */
export const submitContract = (id, data) => request.post(`/contracts/${id}/submit`, data || {})

/**
 * 按指定流程定义提交合同审批
 * @param {string|number} id - 合同ID
 * @param {string} processDefinitionKey - Flowable 流程定义Key（BusinessFlow.processDefinitionKey）
 * @param {Object} data - 其他提交数据，如 assignedLegalUser、userId
 * @returns {Promise} 返回提交结果
 */
export const submitContractWithProcess = (id, processDefinitionKey, data = {}) =>
  request.post(`/contract-approval/submit/${id}/with-process`, {
    processDefinitionKey,
    ...data
  })

/**
 * 取消合同审批
 * @param {string|number} id - 合同ID
 * @param {string} reason - 取消原因
 * @returns {Promise} 返回取消结果
 */
export const cancelContractApproval = (id, reason = '') => request.post(`/approval/cancel/${id}`, { reason })

/**
 * 搜索合同
 * @param {string} keyword - 搜索关键词
 * @returns {Promise} 返回搜索结果
 */
export const searchContracts = (keyword) => request.get('/contracts/search', { params: { keyword } })

/**
 * 高级搜索（分页）
 * @param {Object} params - 搜索参数
 * @returns {Promise} 返回分页搜索结果
 */
export const advancedSearch = async (params) => {
  try {
    return await request.get('/contracts/search/advanced', { params })
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - advancedSearch')
    // 返回模拟分页数据
    const page = params?.page || 0
    const size = params?.size || 10
    return {
      content: mockContracts,
      totalElements: mockContracts.length,
      totalPages: Math.ceil(mockContracts.length / size),
      number: page,
      size: size
    }
  }
}

/**
 * 获取合同统计数据
 * @returns {Promise} 返回统计数据，包括总数、待审批、已通过、即将到期等
 */
export const getContractStats = async () => {
  try {
    return await request.get('/contracts/stats')
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getContractStats')
    return mockStats
  }
}

/**
 * 获取合同类型分布
 * @returns {Promise} 返回各类型合同的数量分布
 */
export const getContractTypeDistribution = async () => {
  try {
    return await request.get('/contracts/type-distribution')
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getContractTypeDistribution')
    return mockStats.typeDistribution
  }
}

/**
 * 获取即将到期的合同
 * @param {number} days - 到期天数阈值，默认30天
 * @returns {Promise} 返回即将到期的合同列表
 */
export const getExpiringContracts = async (days = 30) => {
  try {
    return await request.get('/contracts/expiring', { params: { days } })
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getExpiringContracts')
    return [
      { id: 1, title: '办公楼租赁合同', endDate: '2026-03-05', daysLeft: 5 },
      { id: 2, title: '设备维护服务合同', endDate: '2026-03-15', daysLeft: 15 },
      { id: 3, title: '办公用品采购合同', endDate: '2026-03-20', daysLeft: 20 }
    ]
  }
}

// ==================== 里程碑管理 API ====================

// Mock里程碑数据
const mockMilestones = [
  { id: 1, contractId: 1, name: '需求分析完成', plannedDate: '2026-03-15', actualDate: '2026-03-14', status: 'completed', remark: '已完成需求调研' },
  { id: 2, contractId: 1, name: 'UI设计完成', plannedDate: '2026-04-01', actualDate: null, status: 'pending', remark: '' },
  { id: 3, contractId: 1, name: '开发完成', plannedDate: '2026-06-30', actualDate: null, status: 'pending', remark: '' },
  { id: 4, contractId: 1, name: '测试通过', plannedDate: '2026-09-30', actualDate: null, status: 'pending', remark: '' },
  { id: 5, contractId: 1, name: '项目上线', plannedDate: '2026-12-31', actualDate: null, status: 'pending', remark: '' }
]

/**
 * 获取合同下的所有里程碑
 * @param {string|number} contractId - 合同ID
 * @returns {Promise} 返回里程碑列表
 */
export const getMilestones = async (contractId) => {
  try {
    return await request.get(`/contracts/${contractId}/milestones`)
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getMilestones')
    return mockMilestones.filter(m => m.contractId === Number(contractId))
  }
}

/**
 * 获取里程碑详情
 * @param {string|number} contractId - 合同ID
 * @param {string|number} id - 里程碑ID
 * @returns {Promise} 返回里程碑详情
 */
export const getMilestoneById = async (contractId, id) => {
  try {
    return await request.get(`/contracts/${contractId}/milestones/${id}`)
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - getMilestoneById')
    return mockMilestones.find(m => m.id === Number(id))
  }
}

/**
 * 创建里程碑
 * @param {string|number} contractId - 合同ID
 * @param {Object} data - 里程碑数据
 * @returns {Promise} 返回创建结果
 */
export const createMilestone = async (contractId, data) => {
  try {
    return await request.post(`/contracts/${contractId}/milestones`, data)
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - createMilestone')
    const newMilestone = {
      id: Date.now(),
      contractId: Number(contractId),
      ...data,
      status: data.status || 'pending'
    }
    mockMilestones.push(newMilestone)
    return newMilestone
  }
}

/**
 * 更新里程碑
 * @param {string|number} contractId - 合同ID
 * @param {string|number} id - 里程碑ID
 * @param {Object} data - 更新的里程碑数据
 * @returns {Promise} 返回更新结果
 */
export const updateMilestone = async (contractId, id, data) => {
  try {
    return await request.put(`/contracts/${contractId}/milestones/${id}`, data)
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - updateMilestone')
    const index = mockMilestones.findIndex(m => m.id === Number(id))
    if (index !== -1) {
      mockMilestones[index] = { ...mockMilestones[index], ...data }
      return mockMilestones[index]
    }
    return null
  }
}

/**
 * 删除里程碑
 * @param {string|number} contractId - 合同ID
 * @param {string|number} id - 里程碑ID
 * @returns {Promise} 返回删除结果
 */
export const deleteMilestone = async (contractId, id) => {
  try {
    return await request.delete(`/contracts/${contractId}/milestones/${id}`)
  } catch (error) {
    console.log('[Contract API] 使用Mock数据 - deleteMilestone')
    const index = mockMilestones.findIndex(m => m.id === Number(id))
    if (index !== -1) {
      mockMilestones.splice(index, 1)
    }
    return { success: true }
  }
}

// ==================== 法务成员 API ====================

/**
 * 获取法务部成员列表
 * @returns {Promise} 返回法务部成员列表
 */
export const getLegalMembers = () => request.get('/users/legal-members')

// ==================== 合同义务台账 API ====================

/**
 * 获取合同下的义务列表
 * @param {string|number} contractId - 合同ID
 * @param {Object} params - 过滤参数 { status, type, overdue }
 */
export const getObligations = (contractId, params) =>
  request.get(`/contracts/${contractId}/obligations`, { params })

/** 新增义务 */
export const createObligation = (contractId, data) =>
  request.post(`/contracts/${contractId}/obligations`, data)

/** 义务详情 */
export const getObligationById = (id) => request.get(`/contracts/obligations/${id}`)

/** 修改义务 */
export const updateObligation = (id, data) => request.put(`/contracts/obligations/${id}`, data)

/** 删除义务 */
export const deleteObligation = (id) => request.delete(`/contracts/obligations/${id}`)

/** 标记义务完成（周期性义务会返回下一期） */
export const completeObligation = (id, data) =>
  request.post(`/contracts/obligations/${id}/complete`, data || {})

/** 取消义务 */
export const cancelObligation = (id) => request.post(`/contracts/obligations/${id}/cancel`)

/** 重新打开义务 */
export const reopenObligation = (id) => request.post(`/contracts/obligations/${id}/reopen`)

/** 即将到期义务（默认 30 天） */
export const getUpcomingObligations = (days = 30) =>
  request.get('/contracts/obligations/upcoming', { params: { days } })

/** 已逾期义务 */
export const getOverdueObligations = () => request.get('/contracts/obligations/overdue')

/** 义务统计 */
export const getObligationStats = (days = 30) =>
  request.get('/contracts/obligations/stats', { params: { days } })

/** 按需刷新逾期状态 */
export const refreshOverdueObligations = () => request.post('/contracts/obligations/refresh-overdue')

// ==================== 合同续约管理 API ====================

/** 获取合同下的续约记录 */
export const getRenewals = (contractId, params) =>
  request.get(`/contracts/${contractId}/renewals`, { params })

/** 新增续约配置 */
export const createRenewal = (contractId, data) =>
  request.post(`/contracts/${contractId}/renewals`, data)

/** 续约详情 */
export const getRenewalById = (id) => request.get(`/contracts/renewals/${id}`)

/** 修改续约配置 */
export const updateRenewal = (id, data) => request.put(`/contracts/renewals/${id}`, data)

/** 删除续约配置 */
export const deleteRenewal = (id) => request.delete(`/contracts/renewals/${id}`)

/** 执行续约 */
export const executeRenewal = (id, data) => request.post(`/contracts/renewals/${id}/execute`, data)

/** 续约历史 */
export const getRenewalHistory = (id) => request.get(`/contracts/renewals/${id}/history`)

/** 即将到期合同（已进入提醒窗口） */
export const getUpcomingRenewals = () => request.get('/contracts/renewals/upcoming')

/** 续约统计 */
export const getRenewalStats = () => request.get('/contracts/renewals/stats')
