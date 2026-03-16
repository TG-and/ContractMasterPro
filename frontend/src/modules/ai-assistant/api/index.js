/**
 * AI助手API封装
 * 提供AI智能审核相关的所有HTTP请求接口
 */
import request from '@/utils/request'

/**
 * 提交合同AI审核
 * @param {Object} data - 包含合同编号、合同类型、合同内容的对象
 * @returns {Promise} 返回审核结果
 */
export const reviewContract = (data) => request.post('/ai/review', data)

/**
 * 获取审核结果
 * @param {string|number} contractId - 合同ID
 * @returns {Promise} 返回指定合同的审核结果
 */
export const getReviewResult = (contractId) => request.get(`/ai/review/${contractId}`)

/**
 * 获取审核历史
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回审核历史记录列表
 */
export const getReviewHistory = (params) => request.get('/ai/history', { params })

/**
 * 获取合同审核历史
 * @param {string|number} contractId - 合同ID
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回指定合同的审核历史记录
 */
export const getContractReviewHistory = (contractId, params) =>
  request.get(`/ai/contract/${contractId}/history`, { params })

/**
 * 获取审核详情
 * @param {string|number} id - 审核记录ID
 * @returns {Promise} 返回审核详情
 */
export const getReviewDetail = (id) => request.get(`/ai/history/${id}`)
