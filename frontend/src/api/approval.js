// 审批管理API
import request from '@/utils/request'

// ==================== 审批任务 ====================

// 获取当前用户的待办审批任务
export function getTodoList(params) {
  return request({
    url: '/api/approval/todo',
    method: 'get',
    params
  })
}

// 获取当前用户的已办审批任务
export function getDoneList(params) {
  return request({
    url: '/api/approval/done',
    method: 'get',
    params
  })
}

// 获取审批任务详情
export function getApprovalDetail(taskId) {
  return request({
    url: `/api/approval/${taskId}`,
    method: 'get'
  })
}

// 审批通过
export function approve(taskId, data) {
  return request({
    url: `/api/approval/${taskId}/approve`,
    method: 'post',
    data
  })
}

// 审批拒绝
export function reject(taskId, data) {
  return request({
    url: `/api/approval/${taskId}/reject`,
    method: 'post',
    data
  })
}

// 审批退回
export function returnTask(taskId, data) {
  return request({
    url: `/api/approval/${taskId}/return`,
    method: 'post',
    data
  })
}

// 转办任务
export function transfer(taskId, data) {
  return request({
    url: `/api/approval/${taskId}/transfer`,
    method: 'post',
    data
  })
}

// 委派任务
export function delegate(taskId, data) {
  return request({
    url: `/api/approval/${taskId}/delegate`,
    method: 'post',
    data
  })
}

// 获取审批历史
export function getApprovalHistory(businessKey) {
  return request({
    url: `/api/approval/history/${businessKey}`,
    method: 'get'
  })
}

// 获取审批流程图
export function getApprovalProcessDiagram(businessKey) {
  return request({
    url: `/api/approval/process-diagram/${businessKey}`,
    method: 'get'
  })
}

// ==================== 合同审批 ====================

// 提交合同审批
export function submitContract(contractId) {
  return request({
    url: `/api/contract-approval/submit/${contractId}`,
    method: 'post'
  })
}

// 撤销合同审批
export function cancelContract(contractId) {
  return request({
    url: `/api/contract-approval/cancel/${contractId}`,
    method: 'post'
  })
}

// 获取合同审批状态
export function getContractApprovalStatus(contractId) {
  return request({
    url: `/api/contract-approval/status/${contractId}`,
    method: 'get'
  })
}

// ==================== 合同审批流程配置 ====================

// 获取可用的审批流程
export function getApprovalProcesses() {
  return request({
    url: '/api/contract-approval/processes',
    method: 'get'
  })
}

// 设置合同审批流程
export function setApprovalProcess(contractId, processDefinitionKey) {
  return request({
    url: `/api/contract-approval/set-process/${contractId}`,
    method: 'post',
    data: { processDefinitionKey }
  })
}
