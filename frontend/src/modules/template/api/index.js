/**
 * 合同模板API封装
 */
import request from '@/utils/request'

/**
 * 获取模板列表
 * @param {Object} params - 查询参数
 * @param {string} params.keyword - 搜索关键字
 * @param {string} params.category - 模板分类
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页条数
 */
export const getTemplateList = (params) => request.get('/templates', { params })

/**
 * 获取模板详情
 * @param {number|string} id - 模板ID
 */
export const getTemplateById = (id) => request.get(`/templates/${id}`)

/**
 * 创建模板
 * @param {Object} data - 模板数据
 */
export const createTemplate = (data) => request.post('/templates', data)

/**
 * 更新模板
 * @param {number|string} id - 模板ID
 * @param {Object} data - 模板数据
 */
export const updateTemplate = (id, data) => request.put(`/templates/${id}`, data)

/**
 * 删除模板
 * @param {number|string} id - 模板ID
 */
export const deleteTemplate = (id) => request.delete(`/templates/${id}`)

/**
 * 从模板创建合同
 * @param {number|string} templateId - 模板ID
 * @param {Object} data - 合同数据
 */
export const createContractFromTemplate = (templateId, data) => request.post(`/templates/${templateId}/create`, data)

/**
 * 下载模板
 * @param {number|string} id - 模板ID
 */
export const downloadTemplate = (id) => request.get(`/templates/${id}/download`, { responseType: 'blob' })

/**
 * 获取模板分类列表
 */
export const getTemplateCategories = () => request.get('/templates/categories')

/**
 * 上传模板附件
 * @param {File} file - 附件文件
 */
export const uploadTemplateAttachment = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return request.post('/templates/attachments', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

/**
 * 获取模板预览
 * @param {number|string} id - 模板ID
 * @param {Object} variables - 变量值
 */
export const getTemplatePreview = (id, variables) => request.post(`/templates/${id}/preview`, variables)
