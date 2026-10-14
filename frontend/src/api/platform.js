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

// ==================== 流程映射（/api/platform/process） ====================

/** 已部署流程定义列表（key/名称/版本/部署ID/挂起状态/部署时间） */
export const getProcessDefinitions = () => request.get('/platform/process/definitions')

/** 按流程定义 ID 查看 BPMN XML（只读预览） */
export const getProcessDefinitionBpmnXml = (processDefinitionId) =>
  request.get('/platform/process/definitions/' + encodeURIComponent(processDefinitionId) + '/bpmn-xml')

/** 部署 BPMN XML（后端会先做合法性校验） */
export const deployProcessDefinition = (data) => request.post('/platform/process/definitions/deploy', data)

/** 挂起流程定义 */
export const suspendProcessDefinition = (processDefinitionId) =>
  request.post('/platform/process/definitions/' + encodeURIComponent(processDefinitionId) + '/suspend')

/** 激活流程定义 */
export const activateProcessDefinition = (processDefinitionId) =>
  request.post('/platform/process/definitions/' + encodeURIComponent(processDefinitionId) + '/activate')

/** 业务映射列表 */
export const getProcessMappings = () => request.get('/platform/process/mappings')

/** 新增业务映射 */
export const createProcessMapping = (data) => request.post('/platform/process/mappings', data)

/** 修改业务映射 */
export const updateProcessMapping = (id, data) => request.put('/platform/process/mappings/' + id, data)

/** 删除业务映射 */
export const deleteProcessMapping = (id) => request.delete('/platform/process/mappings/' + id)

/** 启用/停用业务映射 */
export const updateProcessMappingStatus = (id, status) =>
  request.put('/platform/process/mappings/' + id + '/status', { status })

/** 设为默认映射（同 bizType 已有默认映射时后端明确报错） */
export const setProcessMappingDefault = (id) => request.put('/platform/process/mappings/' + id + '/default')

/** 取消默认标记 */
export const clearProcessMappingDefault = (id) => request.delete('/platform/process/mappings/' + id + '/default')

/** 按业务类型解析应使用的流程定义 Key */
export const resolveProcessMapping = (bizType) =>
  request.get('/platform/process/resolve', { params: { bizType } })

// ==================== 条款库（/api/platform/clauses + /clause-categories） ====================

/** 条款分页查询（keyword/categoryId/locale/jurisdiction/status） */
export const getClauses = (params) => request.get('/platform/clauses', { params })

/** 条款详情 */
export const getClause = (id) => request.get('/platform/clauses/' + id)

/** 新增条款 */
export const createClause = (data) => request.post('/platform/clauses', data)

/** 修改条款 */
export const updateClause = (id, data) => request.put('/platform/clauses/' + id, data)

/** 启用/停用条款 */
export const updateClauseStatus = (id, status) =>
  request.put('/platform/clauses/' + id + '/status', { status })

/** 复制条款为新版本 */
export const copyClause = (id) => request.post('/platform/clauses/' + id + '/copy')

/** 删除条款（逻辑删除） */
export const deleteClause = (id) => request.delete('/platform/clauses/' + id)

/** 条款分类列表（扁平，前端组装树） */
export const getClauseCategories = () => request.get('/platform/clause-categories')

/** 新增条款分类 */
export const createClauseCategory = (data) => request.post('/platform/clause-categories', data)

/** 修改条款分类 */
export const updateClauseCategory = (id, data) => request.put('/platform/clause-categories/' + id, data)

/** 删除条款分类（被引用时后端拒绝） */
export const deleteClauseCategory = (id) => request.delete('/platform/clause-categories/' + id)

// ==================== 主模板 + locale 变体（/api/platform/templates + /template-variants） ====================

/** 主模板分页查询（keyword/category/status） */
export const getTemplateMasters = (params) => request.get('/platform/templates', { params })

/** 主模板详情 */
export const getTemplateMaster = (id) => request.get('/platform/templates/' + id)

/** 新增主模板 */
export const createTemplateMaster = (data) => request.post('/platform/templates', data)

/** 修改主模板 */
export const updateTemplateMaster = (id, data) => request.put('/platform/templates/' + id, data)

/** 启用/停用主模板 */
export const updateTemplateMasterStatus = (id, status) =>
  request.put('/platform/templates/' + id + '/status', { status })

/** 删除主模板（逻辑删除并级联其下变体） */
export const deleteTemplateMaster = (id) => request.delete('/platform/templates/' + id)

/** 某主模板下的 locale 变体列表 */
export const getTemplateVariants = (templateId) =>
  request.get('/platform/templates/' + templateId + '/variants')

/** 新增 locale 变体 */
export const createTemplateVariant = (templateId, data) =>
  request.post('/platform/templates/' + templateId + '/variants', data)

/** 解析：给定主模板 + locale，返回最终使用的内容（含 fallback 标识） */
export const resolveTemplate = (templateId, locale) =>
  request.get('/platform/templates/' + templateId + '/resolve', { params: { locale } })

/** 修改变体（保存即生成历史快照并递增版本号） */
export const updateTemplateVariant = (id, data) =>
  request.put('/platform/template-variants/' + id, data)

/** 启用/停用/置草稿 */
export const updateTemplateVariantStatus = (id, status) =>
  request.put('/platform/template-variants/' + id + '/status', { status })

/** 删除变体（逻辑删除） */
export const deleteTemplateVariant = (id) => request.delete('/platform/template-variants/' + id)

/** 变体历史版本列表（版本号倒序） */
export const getTemplateVariantVersions = (id) =>
  request.get('/platform/template-variants/' + id + '/versions')

/** 查看指定历史版本内容 */
export const getTemplateVariantVersion = (id, versionNo) =>
  request.get('/platform/template-variants/' + id + '/versions/' + versionNo)

/** 回滚到指定历史版本（生成新版本，历史不变） */
export const rollbackTemplateVariant = (id, versionNo) =>
  request.post('/platform/template-variants/' + id + '/versions/' + versionNo + '/rollback')
