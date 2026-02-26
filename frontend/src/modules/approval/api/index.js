/**
 * 审批管理API封装
 * 提供审批流程相关的所有HTTP请求接口
 */
import request from '@/api/auth'

/**
 * 获取待办任务列表
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回待办任务列表数据
 */
export const getTodoList = (params) => request.get('/approval/todo', { params })

/**
 * 获取已办任务列表
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回已办任务列表数据
 */
export const getDoneList = (params) => request.get('/approval/done', { params })

/**
 * 获取审批详情
 * @param {string|number} id - 审批任务ID
 * @returns {Promise} 返回审批详情数据
 */
export const getApprovalDetail = (id) => request.get(`/approval/${id}`)

/**
 * 审批通过
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 审批意见数据
 * @returns {Promise} 返回审批通过结果
 */
export const approve = (id, data) => request.post(`/approval/${id}/approve`, data)

/**
 * 审批驳回
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 驳回原因数据
 * @returns {Promise} 返回审批驳回结果
 */
export const reject = (id, data) => request.post(`/approval/${id}/reject`, data)

/**
 * 转办
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 转办数据，包含目标处理人信息
 * @returns {Promise} 返回转办结果
 */
export const transfer = (id, data) => request.post(`/approval/${id}/transfer`, data)
