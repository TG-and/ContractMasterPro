/**
 * 合同管理API封装
 * 提供合同相关的所有HTTP请求接口
 */
import request from '@/api/auth'

/**
 * 获取合同列表
 * @param {Object} params - 查询参数，包含page、size等分页信息
 * @returns {Promise} 返回合同列表数据
 */
export const getContractList = (params) => request.get('/contracts', { params })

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
 * @returns {Promise} 返回提交结果
 */
export const submitContract = (id) => request.post(`/contracts/${id}/submit`)

/**
 * 搜索合同
 * @param {string} keyword - 搜索关键词
 * @returns {Promise} 返回搜索结果
 */
export const searchContracts = (keyword) => request.get('/contracts/search', { params: { keyword } })
