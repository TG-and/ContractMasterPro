/**
 * 平台通用 API —— 币种主数据、用户本地化偏好。
 * 底座能力，不含合同业务字样。
 */
import request from '@/utils/request'

// ==================== 币种主数据（sys_currency） ====================

/** 查询币种列表 */
export const getCurrencies = (params) => request.get('/system/currencies', { params })

/** 启用中的币种（下拉用） */
export const getEnabledCurrencies = () => request.get('/system/currencies/enabled')

/** 新增币种 */
export const createCurrency = (data) => request.post('/system/currencies', data)

/** 更新币种 */
export const updateCurrency = (id, data) => request.put('/system/currencies/' + id, data)

/** 删除币种 */
export const deleteCurrency = (id) => request.delete('/system/currencies/' + id)

// ==================== 用户本地化偏好 ====================

/** 更新当前用户语言/时区/默认币种偏好 */
export const updateUserPreferences = (data) => request.put('/system/profile/preferences', data)

// ==================== 审批矩阵（sys_approval_matrix_rule） ====================

/** 规则列表（含有序审批链） */
export const getApprovalMatrixRules = (params) => request.get('/platform/approval-matrix', { params })

/** 规则详情 */
export const getApprovalMatrixRule = (id) => request.get('/platform/approval-matrix/' + id)

/** 新增规则 */
export const createApprovalMatrixRule = (data) => request.post('/platform/approval-matrix', data)

/** 修改规则 */
export const updateApprovalMatrixRule = (id, data) => request.put('/platform/approval-matrix/' + id, data)

/** 启用/停用规则 */
export const updateApprovalMatrixStatus = (id, status) =>
  request.put('/platform/approval-matrix/' + id + '/status', { status })

/** 删除规则 */
export const deleteApprovalMatrixRule = (id) => request.delete('/platform/approval-matrix/' + id)
