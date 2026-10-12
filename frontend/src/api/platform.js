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

// ==================== 设置中心 - 系统参数（/api/platform/settings/configs） ====================

/** 参数列表（可按 group / type 过滤） */
export const getSettingConfigs = (params) => request.get('/platform/settings/configs', { params })

/** 参数分组列表 */
export const getSettingConfigGroups = () => request.get('/platform/settings/configs/groups')

/** 新增参数 */
export const createSettingConfig = (data) => request.post('/platform/settings/configs', data)

/** 修改参数 */
export const updateSettingConfig = (id, data) => request.put('/platform/settings/configs/' + id, data)

/** 删除参数（内置参数后端会拒绝） */
export const deleteSettingConfig = (id) => request.delete('/platform/settings/configs/' + id)

// ==================== 设置中心 - 通知模板（/api/platform/settings/templates） ====================

/** 模板列表（可按 locale 过滤） */
export const getNotificationTemplates = (params) => request.get('/platform/settings/templates', { params })

/** 新增模板 */
export const createNotificationTemplate = (data) => request.post('/platform/settings/templates', data)

/** 修改模板 */
export const updateNotificationTemplate = (id, data) => request.put('/platform/settings/templates/' + id, data)

/** 删除模板 */
export const deleteNotificationTemplate = (id) => request.delete('/platform/settings/templates/' + id)

/** 渲染预览任意模板内容（占位符替换） */
export const renderNotificationTemplate = (data) => request.post('/platform/settings/templates/render', data)
