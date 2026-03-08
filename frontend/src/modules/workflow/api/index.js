/**
 * 工作流模块 - API接口封装
 * 包含流程定义、流程实例等接口
 * 包含Mock数据实现，用于后端API不可用时的后备方案
 */
import request from '@/api/auth'

// Mock工作流数据
const mockWorkflows = [
  {
    id: 1,
    name: '标准审批流程',
    key: 'standard_approval',
    category: '审批流程',
    description: '适用于一般合同的审批流程，包含部门经理、法务、财务等多个节点',
    version: 1,
    status: 1, // 1: 已发布, 0: 未发布
    deploymentId: 'dep_001',
    deploymentTime: '2026-01-10 10:00:00',
    nodes: [
      { id: 'start', name: '开始', type: 'start' },
      { id: 'manager_review', name: '部门经理审批', type: 'userTask', assigneeType: 'manager' },
      { id: 'legal_review', name: '法务审核', type: 'userTask', assigneeType: 'role', assignee: 'legal' },
      { id: 'finance_review', name: '财务审批', type: 'userTask', assigneeType: 'role', assignee: 'finance' },
      { id: 'end', name: '结束', type: 'end' }
    ]
  },
  {
    id: 2,
    name: '简易审批流程',
    key: 'simple_approval',
    category: '审批流程',
    description: '适用于小额合同的简易审批流程',
    version: 1,
    status: 1,
    deploymentId: 'dep_002',
    deploymentTime: '2026-01-15 14:30:00',
    nodes: [
      { id: 'start', name: '开始', type: 'start' },
      { id: 'manager_review', name: '部门经理审批', type: 'userTask', assigneeType: 'manager' },
      { id: 'end', name: '结束', type: 'end' }
    ]
  },
  {
    id: 3,
    name: '多级审批流程',
    key: 'multi_approval',
    category: '审批流程',
    description: '适用于大额合同的多级审批流程',
    version: 1,
    status: 1,
    deploymentId: 'dep_003',
    deploymentTime: '2026-01-20 09:00:00',
    nodes: [
      { id: 'start', name: '开始', type: 'start' },
      { id: 'dept_review', name: '部门审批', type: 'userTask', assigneeType: 'manager' },
      { id: 'legal_review', name: '法务审核', type: 'userTask', assigneeType: 'role', assignee: 'legal' },
      { id: 'finance_review', name: '财务审批', type: 'userTask', assigneeType: 'role', assignee: 'finance' },
      { id: 'gm_review', name: '总经理审批', type: 'userTask', assigneeType: 'role', assignee: 'general_manager' },
      { id: 'end', name: '结束', type: 'end' }
    ]
  },
  {
    id: 4,
    name: '采购合同流程',
    key: 'purchase_approval',
    category: '采购流程',
    description: '专门用于采购合同的审批流程',
    version: 1,
    status: 0,
    deploymentId: null,
    deploymentTime: null,
    nodes: [
      { id: 'start', name: '开始', type: 'start' },
      { id: 'purchase_review', name: '采购审批', type: 'userTask', assigneeType: 'department' },
      { id: 'finance_review', name: '财务审批', type: 'userTask', assigneeType: 'role', assignee: 'finance' },
      { id: 'end', name: '结束', type: 'end' }
    ]
  }
]

let workflowIdCounter = 5

/**
 * 获取流程列表
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getWorkflows = async (params) => {
  try {
    return await request.get('/api/workflows', { params })
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - getWorkflows')
    return handleMockList(params, mockWorkflows)
  }
}

/**
 * 获取流程详情
 * @param {number|string} id - 流程ID
 * @returns {Promise}
 */
export const getWorkflow = async (id) => {
  try {
    return await request.get(`/api/workflows/${id}`)
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - getWorkflow', id)
    const workflow = mockWorkflows.find(w => w.id === Number(id))
    if (!workflow) {
      throw new Error('流程不存在')
    }
    return workflow
  }
}

/**
 * 创建流程
 * @param {Object} data - 流程数据
 * @returns {Promise}
 */
export const createWorkflow = async (data) => {
  try {
    return await request.post('/api/workflows', data)
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - createWorkflow')
    const newWorkflow = {
      ...data,
      id: workflowIdCounter++,
      version: 1,
      status: 0,
      deploymentId: null,
      deploymentTime: null,
      createdAt: new Date().toISOString()
    }
    mockWorkflows.unshift(newWorkflow)
    return newWorkflow
  }
}

/**
 * 更新流程
 * @param {number|string} id - 流程ID
 * @param {Object} data - 流程数据
 * @returns {Promise}
 */
export const updateWorkflow = async (id, data) => {
  try {
    return await request.put(`/api/workflows/${id}`, data)
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - updateWorkflow', id)
    const index = mockWorkflows.findIndex(w => w.id === Number(id))
    if (index === -1) {
      throw new Error('流程不存在')
    }
    mockWorkflows[index] = {
      ...mockWorkflows[index],
      ...data,
      updatedAt: new Date().toISOString()
    }
    return mockWorkflows[index]
  }
}

/**
 * 删除流程
 * @param {number|string} id - 流程ID
 * @returns {Promise}
 */
export const deleteWorkflow = async (id) => {
  try {
    return await request.delete(`/api/workflows/${id}`)
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - deleteWorkflow', id)
    const index = mockWorkflows.findIndex(w => w.id === Number(id))
    if (index === -1) {
      throw new Error('流程不存在')
    }
    mockWorkflows.splice(index, 1)
    return { success: true, message: '删除成功' }
  }
}

/**
 * 发布流程
 * @param {number|string} id - 流程ID
 * @returns {Promise}
 */
export const publishWorkflow = async (id) => {
  try {
    return await request.post(`/api/workflows/${id}/publish`)
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - publishWorkflow', id)
    const index = mockWorkflows.findIndex(w => w.id === Number(id))
    if (index === -1) {
      throw new Error('流程不存在')
    }
    mockWorkflows[index].status = 1
    mockWorkflows[index].deploymentId = `dep_${Date.now()}`
    mockWorkflows[index].deploymentTime = new Date().toLocaleString('zh-CN')
    return { success: true, message: '发布成功' }
  }
}

/**
 * 获取流程列表（带分页）
 * @param {Object} params - 查询参数
 * @returns {Promise}
 */
export const getWorkflowList = async (params) => {
  try {
    return await request.get('/api/workflows', { params })
  } catch (error) {
    console.log('[Workflow API] 使用Mock数据 - getWorkflowList')
    // 筛选已发布的流程
    let filteredWorkflows = mockWorkflows
    if (params?.status === 1) {
      filteredWorkflows = mockWorkflows.filter(w => w.status === 1)
    }
    return handleMockList(params, filteredWorkflows)
  }
}

// 统一的Mock列表处理函数
function handleMockList(params, data) {
  const page = params?.page || 0
  const size = params?.size || 20
  const start = page * size
  const end = start + size

  return {
    data: {
      content: data.slice(start, end),
      totalElements: data.length,
      totalPages: Math.ceil(data.length / size),
      number: page,
      size: size
    }
  }
}
