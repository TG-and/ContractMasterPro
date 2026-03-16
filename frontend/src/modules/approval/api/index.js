/**
 * 审批管理API封装
 * 提供审批流程相关的所有HTTP请求接口
 */
import request from '@/utils/request'

/**
 * 获取待办任务列表
 * @param {Object} params - 查询参数，包含page、size、keyword等分页和搜索信息
 * @returns {Promise} 返回待办任务列表数据
 */
export const getTodoList = (params) => request.get('/approval/todo', { params })

/**
 * 获取已办任务列表
 * @param {Object} params - 查询参数，包含page、size、keyword、result等分页和筛选信息
 * @returns {Promise} 返回已办任务列表数据
 */
export const getDoneList = (params) => request.get('/approval/done', { params })

/**
 * 获取待办任务数量
 * @param {string} assignee - 处理人ID
 * @returns {Promise} 返回待办任务数量
 */
export const getTodoCount = (assignee) => request.get('/approval/todo/count', { params: { assignee } })

/**
 * 获取所有审批任务列表
 * @param {Object} params - 查询参数，包含page、size、keyword、status等分页和筛选信息
 * @returns {Promise} 返回所有审批任务列表数据
 */
export const getAllTasks = (params) => request.get('/approval/tasks', { params })

/**
 * 获取审批详情
 * @param {string|number} id - 审批任务ID
 * @returns {Promise} 返回审批详情数据
 */
export const getApprovalDetail = (id) => request.get(`/approval/tasks/${id}`)

/**
 * 审批通过
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 审批数据，包含userId和comment
 * @returns {Promise} 返回审批通过结果
 */
export const approve = (id, data) => request.post(`/approval/tasks/${id}/approve`, data)

/**
 * 审批驳回
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 驳回数据，包含userId和comment
 * @returns {Promise} 返回审批驳回结果
 */
export const reject = (id, data) => request.post(`/approval/tasks/${id}/reject`, data)

/**
 * 转办
 * @param {string|number} id - 审批任务ID
 * @param {Object} data - 转办数据，包含userId、toUserId和comment
 * @returns {Promise} 返回转办结果
 */
export const transfer = (id, data) => request.post(`/approval/tasks/${id}/transfer`, data)
