// 工作流API
import request from '@/utils/request'

// ==================== 流程定义管理 ====================

// 获取所有流程定义（支持分页）
export function getProcessDefinitions(params) {
  return request({
    url: '/api/workflow/process-definitions',
    method: 'get',
    params
  })
}

// 获取流程定义详情
export function getProcessDefinition(processDefinitionId) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}`,
    method: 'get'
  })
}

// 部署流程定义
export function deployProcess(data) {
  return request({
    url: '/api/workflow/process-definitions/deploy',
    method: 'post',
    data
  })
}

// 删除流程定义
export function deleteProcessDefinition(processDefinitionId, cascade = false) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}`,
    method: 'delete',
    params: { cascade }
  })
}

// 激活流程定义
export function activateProcessDefinition(processDefinitionId) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}/activate`,
    method: 'post'
  })
}

// 挂起流程定义
export function suspendProcessDefinition(processDefinitionId) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}/suspend`,
    method: 'post'
  })
}

// 获取流程定义BPMN XML
export function getProcessDefinitionBpmnXml(processDefinitionId) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}/bpmn-xml`,
    method: 'get'
  })
}

// 获取流程定义BPMN XML（通过Key）
export function getProcessDefinitionBpmnXmlByKey(processDefinitionKey) {
  return request({
    url: `/api/workflow/process-definitions/key/${processDefinitionKey}/bpmn-xml`,
    method: 'get'
  })
}

// 转换并部署流程
export function convertAndDeploy(data) {
  return request({
    url: '/api/workflow/process-definitions/convert-and-deploy',
    method: 'post',
    data
  })
}

// 获取流程版本列表
export function getProcessDefinitionVersions(processDefinitionKey) {
  return request({
    url: `/api/workflow/process-definitions/versions/${processDefinitionKey}`,
    method: 'get'
  })
}

// 复制流程
export function copyProcess(processDefinitionId, data) {
  return request({
    url: `/api/workflow/process-definitions/${processDefinitionId}/copy`,
    method: 'post',
    data
  })
}

// ==================== 流程实例管理 ====================

// 启动流程实例
export function startProcessInstance(data) {
  return request({
    url: '/api/workflow/instances',
    method: 'post',
    data
  })
}

// 获取运行中的流程实例
export function getRunningProcessInstances(processDefinitionKey) {
  return request({
    url: '/api/workflow/instances',
    method: 'get',
    params: { processDefinitionKey }
  })
}

// 获取流程实例详情
export function getProcessInstance(processInstanceId) {
  return request({
    url: `/api/workflow/instances/${processInstanceId}`,
    method: 'get'
  })
}

// 终止流程实例
export function terminateProcessInstance(processInstanceId, reason) {
  return request({
    url: `/api/workflow/instances/${processInstanceId}`,
    method: 'delete',
    params: { reason }
  })
}

// 暂停流程实例
export function suspendProcessInstance(processInstanceId) {
  return request({
    url: `/api/workflow/instances/${processInstanceId}/suspend`,
    method: 'post'
  })
}

// 激活流程实例
export function activateProcessInstance(processInstanceId) {
  return request({
    url: `/api/workflow/instances/${processInstanceId}/activate`,
    method: 'post'
  })
}

// 获取历史流程实例
export function getHistoricProcessInstances(params) {
  return request({
    url: '/api/workflow/instances/history',
    method: 'get',
    params
  })
}

// ==================== 任务管理 ====================

// 获取待办任务列表
export function getTasks(params) {
  return request({
    url: '/api/workflow/tasks',
    method: 'get',
    params
  })
}

// 获取用户可参与的任务（包括角色组任务）
export function getUserTasks(userId) {
  return request({
    url: '/api/workflow/tasks',
    method: 'get',
    params: { userId }
  })
}

// 获取角色组任务
export function getGroupTasks(groupId) {
  return request({
    url: '/api/workflow/tasks',
    method: 'get',
    params: { groupId }
  })
}

// 获取流程实例的任务列表
export function getProcessInstanceTasks(processInstanceId) {
  return request({
    url: `/api/workflow/tasks/process/${processInstanceId}`,
    method: 'get'
  })
}

// 获取任务详情
export function getTask(taskId) {
  return request({
    url: `/api/workflow/tasks/${taskId}`,
    method: 'get'
  })
}

// 认领任务
export function claimTask(taskId, userId) {
  return request({
    url: `/api/workflow/tasks/${taskId}/claim`,
    method: 'post',
    data: { userId }
  })
}

// 取消认领任务
export function unclaimTask(taskId) {
  return request({
    url: `/api/workflow/tasks/${taskId}/unclaim`,
    method: 'post'
  })
}

// 委派任务
export function delegateTask(taskId, userId) {
  return request({
    url: `/api/workflow/tasks/${taskId}/delegate`,
    method: 'post',
    data: { userId }
  })
}

// 转办任务
export function transferTask(taskId, userId) {
  return request({
    url: `/api/workflow/tasks/${taskId}/transfer`,
    method: 'post',
    data: { userId }
  })
}

// 完成任务
export function completeTask(taskId, variables) {
  return request({
    url: `/api/workflow/tasks/${taskId}/complete`,
    method: 'post',
    data: { variables }
  })
}

// 审批通过
export function approveTask(taskId, data) {
  return request({
    url: `/api/workflow/tasks/${taskId}/approve`,
    method: 'post',
    data
  })
}

// 审批驳回
export function rejectTask(taskId, data) {
  return request({
    url: `/api/workflow/tasks/${taskId}/reject`,
    method: 'post',
    data
  })
}

// 获取任务数量
export function getTaskCount(assignee) {
  return request({
    url: '/api/workflow/tasks/count',
    method: 'get',
    params: { assignee }
  })
}

// 获取历史任务
export function getHistoricTasks(processInstanceId) {
  return request({
    url: `/api/workflow/tasks/history/${processInstanceId}`,
    method: 'get'
  })
}

// 获取历史流程变量
export function getHistoricVariables(processInstanceId) {
  return request({
    url: `/api/workflow/variables/${processInstanceId}`,
    method: 'get'
  })
}

// ==================== 部署管理 ====================

// 获取部署列表
export function getDeployments(processDefinitionKey) {
  return request({
    url: '/api/workflow/deployments',
    method: 'get',
    params: { processDefinitionKey }
  })
}

// 删除部署
export function deleteDeployment(deploymentId, cascade = false) {
  return request({
    url: `/api/workflow/deployments/${deploymentId}`,
    method: 'delete',
    params: { cascade }
  })
}
