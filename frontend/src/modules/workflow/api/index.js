/**
 * 工作流模块 - API接口封装
 * 统一从 @/api/workflow.js 导入所有API函数
 * 并提供Mock数据后备方案
 */
import * as workflowApi from '@/api/workflow'
import request from '@/utils/request'

// Mock数据
const mockWorkflows = [
  {
    id: 1,
    name: '标准审批流程',
    key: 'standard_approval',
    category: '审批流程',
    description: '适用于一般合同的审批流程，包含部门经理、法务、财务等多个节点',
    version: 1,
    status: 1,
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
  }
]

// 处理Mock列表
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

// 包装API函数，添加Mock后备
function withMockBackup(apiFunc, mockHandler) {
  return async (...args) => {
    try {
      return await apiFunc(...args)
    } catch (error) {
      console.log(`[Workflow API] 使用Mock数据 - ${apiFunc.name}`)
      if (mockHandler) {
        return mockHandler(...args)
      }
      return { data: {} }
    }
  }
}

// 导出所有API函数（带Mock后备）
export const getProcessDefinitions = withMockBackup(
  workflowApi.getProcessDefinitions,
  (params) => handleMockList(params, mockWorkflows)
)

export const getProcessDefinition = withMockBackup(
  workflowApi.getProcessDefinition
)

export const deleteProcessDefinition = withMockBackup(
  workflowApi.deleteProcessDefinition,
  () => ({ success: true })
)

export const activateProcessDefinition = withMockBackup(
  workflowApi.activateProcessDefinition,
  () => ({ success: true })
)

export const suspendProcessDefinition = withMockBackup(
  workflowApi.suspendProcessDefinition,
  () => ({ success: true })
)

export const copyProcess = withMockBackup(
  workflowApi.copyProcess,
  (id, data) => ({
    deploymentId: `dep_copy_${Date.now()}`,
    name: data?.newName || '复制流程',
    key: `copied_${Date.now()}`
  })
)

export const getProcessDefinitionBpmnXml = withMockBackup(
  workflowApi.getProcessDefinitionBpmnXml
)

export const convertAndDeployProcess = withMockBackup(
  workflowApi.convertAndDeploy,
  (data) => ({
    deploymentId: `dep_${Date.now()}`,
    name: data.processName,
    key: data.processKey,
    bpmnXml: ''
  })
)

export const getProcessDefinitionVersions = withMockBackup(
  workflowApi.getProcessDefinitionVersions,
  () => ({ data: [] })
)

export const getWorkflows = withMockBackup(
  workflowApi.getProcessDefinitions,
  (params) => handleMockList(params, mockWorkflows)
)

export const getWorkflow = withMockBackup(
  workflowApi.getProcessDefinition
)

export const createWorkflow = withMockBackup(
  workflowApi.deployProcess,
  (data) => ({
    id: Date.now(),
    ...data,
    version: 1,
    status: 0,
    deploymentId: null
  })
)

export const updateWorkflow = withMockBackup(
  workflowApi.deployProcess,
  (id, data) => ({ id, ...data })
)

export const publishWorkflow = withMockBackup(
  workflowApi.deployProcess,
  (id) => ({
    success: true,
    deploymentId: `dep_${Date.now()}`
  })
)

export const getWorkflowList = withMockBackup(
  workflowApi.getProcessDefinitions,
  (params) => {
    let filtered = mockWorkflows
    if (params?.status === 1) {
      filtered = mockWorkflows.filter(w => w.status === 1)
    }
    return handleMockList(params, filtered)
  }
)

// ==================== 流程实例管理API ====================

export const getRunningProcessInstances = withMockBackup(
  workflowApi.getRunningProcessInstances,
  (params) => handleMockList(params, [])
)

export const getProcessInstance = withMockBackup(
  workflowApi.getProcessInstance
)

export const suspendProcessInstance = withMockBackup(
  workflowApi.suspendProcessInstance,
  () => ({ success: true })
)

export const activateProcessInstance = withMockBackup(
  workflowApi.activateProcessInstance,
  () => ({ success: true })
)

export const terminateProcessInstance = withMockBackup(
  workflowApi.terminateProcessInstance,
  () => ({ success: true })
)

export const startProcessInstance = withMockBackup(
  workflowApi.startProcessInstance,
  (data) => ({
    id: `pi_${Date.now()}`,
    processDefinitionId: data.processDefinitionKey,
    businessKey: data.businessKey
  })
)

// ==================== 任务管理API ====================

export const getTasks = withMockBackup(
  workflowApi.getTasks,
  (params) => handleMockList(params, [])
)

// 获取Flowable任务列表（供审批中心使用，不传assignee由后端根据用户角色决定返回内容）
export const getFlowableTasks = withMockBackup(
  () => workflowApi.getTasks(),
  () => ({ tasks: [], total: 0 })
)

export const getUserTasks = withMockBackup(
  workflowApi.getUserTasks,
  () => ({ data: [] })
)

export const claimTask = withMockBackup(
  workflowApi.claimTask,
  () => ({ success: true })
)

export const completeTask = withMockBackup(
  workflowApi.completeTask,
  (taskId) => ({ success: true, taskId })
)

export const approveTask = withMockBackup(
  workflowApi.approveTask,
  (taskId) => ({ success: true, taskId })
)

export const rejectTask = withMockBackup(
  workflowApi.rejectTask,
  (taskId) => ({ success: true, taskId })
)

// ==================== 历史记录API ====================

export const getHistoricProcessInstances = withMockBackup(
  workflowApi.getHistoricProcessInstances,
  (params) => handleMockList(params, [])
)

export const getHistoricTasks = withMockBackup(
  workflowApi.getHistoricTasks,
  () => ({ data: [] })
)

export const getHistoricVariables = withMockBackup(
  workflowApi.getHistoricVariables,
  () => ({ data: {} })
)

// ==================== 部署管理API ====================

export const getDeployments = withMockBackup(
  workflowApi.getDeployments,
  () => ({ data: [] })
)

export const deleteDeployment = withMockBackup(
  workflowApi.deleteDeployment,
  () => ({ success: true })
)

// ==================== 业务流程配置API ====================

// Mock数据
const mockBusinessFlow = [
  {
    id: 1,
    businessKey: 'contract_approval',
    businessName: '合同审批',
    description: '普通合同的审批流程',
    processDefinitionKey: 'contractApproval',
    processDefinitionName: '合同审批流程',
    processDefinitionVersion: 1,
    status: 1
  },
  {
    id: 2,
    businessKey: 'contract_template_approval',
    businessName: '合同模板审批',
    description: '合同模板的审批流程',
    processDefinitionKey: 'templateApproval',
    processDefinitionName: '模板审批流程',
    processDefinitionVersion: 1,
    status: 1
  }
]

export const getBusinessFlowList = withMockBackup(
  () => request.get('/business-flow'),
  () => ({ data: mockBusinessFlow })
)

export const getBusinessFlow = withMockBackup(
  (id) => request.get(`/business-flow/${id}`),
  (id) => ({ data: mockBusinessFlow.find(b => b.id === id) })
)

export const saveBusinessFlow = withMockBackup(
  (id, data) => id ? request.put(`/business-flow/${id}`, data) : request.post('/business-flow', data),
  (id, data) => ({ success: true, data: { id: id || Date.now(), ...data } })
)

export const deleteBusinessFlow = withMockBackup(
  (id) => request.delete(`/business-flow/${id}`),
  () => ({ success: true })
)

export const toggleBusinessFlowStatus = withMockBackup(
  (id, status) => request.put(`/business-flow/${id}/status`, { status }),
  (id, status) => ({ success: true })
)
