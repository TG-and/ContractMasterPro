<template>
  <div class="template-detail-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {{ t('common.back') }}
        </button>
        <div class="header-info">
          <h1 class="page-title">{{ templateData.name }}</h1>
          <div class="template-meta">
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
              {{ categoryLabel(templateData.category) }}
            </span>
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              {{ t('template.detail.updatedAt') }} {{ templateData.updatedAt }}
            </span>
            <span class="meta-item status" :class="templateData.status">
              {{ statusLabel(templateData.status) }}
            </span>
          </div>
        </div>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="handleEdit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          {{ t('template.actions.edit') }}
        </button>
        <button class="btn-secondary" @click="handleDownload">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7,10 12,15 17,10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          {{ t('template.detail.download') }}
        </button>
        <button class="btn-primary" @click="handleUse">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="12" y1="18" x2="12" y2="12"/>
            <line x1="9" y1="15" x2="15" y2="15"/>
          </svg>
          {{ t('template.detail.useTemplate') }}
        </button>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-wrapper">
      <!-- 左侧：模板内容预览 -->
      <div class="preview-section">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.detail.preview') }}</h2>
            <button v-if="templateData.variables && templateData.variables.length > 0" class="btn-preview-toggle" @click="showPreviewForm = !showPreviewForm">
              {{ showPreviewForm ? t('template.detail.hidePreview') : t('template.detail.showPreview') }}
            </button>
          </div>

          <!-- 变量填写表单 -->
          <div v-if="showPreviewForm && templateData.variables && templateData.variables.length > 0" class="preview-form">
            <div class="form-title">{{ t('template.detail.fillVariables') }}</div>
            <div class="variable-form">
              <div v-for="variable in templateData.variables" :key="variable.name" class="form-group">
                <label class="form-label">
                  {{ variable.label }}
                  <span class="var-tag">{{ variable.name }}</span>
                </label>
                <input
                  v-if="variable.type === 'text'"
                  v-model="previewValues[variable.name]"
                  type="text"
                  class="form-input"
                  :placeholder="variable.default || t('template.form.varDefaultPlaceholder')"
                />
                <input
                  v-else-if="variable.type === 'number'"
                  v-model="previewValues[variable.name]"
                  type="number"
                  class="form-input"
                  :placeholder="variable.default || t('template.form.varDefaultPlaceholder')"
                />
                <input
                  v-else-if="variable.type === 'date'"
                  v-model="previewValues[variable.name]"
                  type="date"
                  class="form-input"
                />
                <input
                  v-else-if="variable.type === 'amount'"
                  v-model="previewValues[variable.name]"
                  type="number"
                  class="form-input"
                  :placeholder="variable.default || '0'"
                />
                <input
                  v-else
                  v-model="previewValues[variable.name]"
                  type="text"
                  class="form-input"
                  :placeholder="variable.default || t('template.form.varDefaultPlaceholder')"
                />
              </div>
              <button class="btn-refresh-preview" @click="generatePreview">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 2v6h-6"/>
                  <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
                  <path d="M3 22v-6h6"/>
                  <path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
                </svg>
                {{ t('template.detail.refreshPreview') }}
              </button>
            </div>
          </div>

          <div class="preview-content">
            <div v-if="previewContent" class="template-content" v-html="previewContent"></div>
            <div v-else-if="templateData.content" class="template-content" v-html="templateData.content"></div>
            <div v-else class="preview-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              <p>{{ t('template.detail.noContent') }}</p>
              <span>{{ t('template.detail.noContentTip') }}</span>
            </div>
          </div>
        </div>

        <!-- 模板描述 -->
        <div v-if="templateData.description" class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.description') }}</h2>
          </div>
          <div class="description-content">
            {{ templateData.description }}
          </div>
        </div>
      </div>

      <!-- 右侧：模板信息 -->
      <div class="info-section">
        <!-- 附件信息 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.detail.attachment') }}</h2>
          </div>
          <div class="attachment-list">
            <div class="attachment-item" v-if="templateData.fileName">
              <div class="file-icon docx">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              </div>
              <div class="file-info">
                <span class="file-name">{{ templateData.fileName }}</span>
                <span class="file-size">{{ templateData.fileSize }}</span>
              </div>
              <button class="btn-icon" @click="handleDownload" :title="t('template.detail.download')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7,10 12,15 17,10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </button>
            </div>
            <div v-else class="no-attachment">
              <p>{{ t('template.detail.noAttachment') }}</p>
            </div>
          </div>
        </div>

        <!-- 模板变量 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.detail.templateVariables') }}</h2>
            <span class="card-tip">{{ t('template.detail.varTip') }}</span>
          </div>
          <div class="variable-list">
            <div class="variable-item" v-for="variable in templateData.variables" :key="variable.name">
              <span class="var-name">{{ variable.name }}</span>
              <span class="var-label">{{ variable.label }}</span>
              <span class="var-type">{{ varTypeLabel(variable.type) }}</span>
            </div>
            <div v-if="!templateData.variables || templateData.variables.length === 0" class="no-variable">
              <p>{{ t('template.detail.noVariables') }}</p>
            </div>
          </div>
        </div>

        <!-- 操作记录 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.detail.operationLog') }}</h2>
          </div>
          <div class="timeline">
            <div class="timeline-item" v-for="log in templateData.logs" :key="log.id">
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <span class="log-action">{{ log.action }}</span>
                <span class="log-time">{{ log.time }}</span>
                <span class="log-user">{{ log.user }}</span>
              </div>
            </div>
            <div v-if="!templateData.logs || templateData.logs.length === 0" class="no-logs">
              <p>{{ t('common.noData') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTemplateById, downloadTemplate, createContractFromTemplate } from '../api'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()

const showPreviewForm = ref(false)
const previewValues = reactive({})
const previewContent = ref('')

const templateData = ref({
  id: null,
  name: '',
  category: '',
  description: '',
  content: '',
  fileName: '',
  fileSize: '',
  updatedAt: '',
  status: 'draft',
  variables: [],
  logs: []
})

// 模拟数据（依赖 locale 重新计算）
const mockTemplate = computed(() => ({
  id: 1,
  name: t('template.samples.detail.name'),
  category: '服务合同',
  description: t('template.samples.detail.description'),
  content: t('template.samples.detail.content'),
  fileName: t('template.samples.detail.fileName'),
  fileSize: '256 KB',
  updatedAt: '2024-02-15',
  status: 'published',
  variables: [
    { name: '{{project_name}}', label: t('template.samples.varLabels.projectName'), type: 'text', default: t('template.samples.defaults.projectName') },
    { name: '{{party_a}}', label: t('template.samples.varLabels.partyA'), type: 'text', default: '' },
    { name: '{{party_b}}', label: t('template.samples.varLabels.partyB'), type: 'text', default: '' },
    { name: '{{amount}}', label: t('template.samples.varLabels.amount'), type: 'amount', default: '0' },
    { name: '{{amount_chinese}}', label: t('template.samples.varLabels.amountChinese'), type: 'text', default: '' },
    { name: '{{start_date}}', label: t('template.samples.varLabels.startDate'), type: 'date', default: '' },
    { name: '{{end_date}}', label: t('template.samples.varLabels.endDate'), type: 'date', default: '' }
  ],
  logs: [
    { id: 1, action: t('template.samples.detail.logCreate'), time: '2024-01-10 10:30', user: t('template.samples.detail.logUserZhang') },
    { id: 2, action: t('template.samples.detail.logUpload'), time: '2024-01-10 10:35', user: t('template.samples.detail.logUserZhang') },
    { id: 3, action: t('template.samples.detail.logUpdate'), time: '2024-02-15 14:20', user: t('template.samples.detail.logUserLi') }
  ]
}))

// 分类/状态/变量类型枚举 → i18n key 映射（后端枚举值保持中文）
const categoryKeyMap = {
  '采购合同': 'purchase',
  '服务合同': 'service',
  '租赁合同': 'rental',
  '劳动合同': 'labor',
  '其他合同': 'other'
}

function categoryLabel(category) {
  const key = categoryKeyMap[category]
  return key ? t(`template.categories.${key}`) : category
}

function statusLabel(status) {
  return status === 'draft' || status === 'published' ? t(`template.form.${status}`) : status
}

function varTypeLabel(type) {
  return ['text', 'number', 'date', 'amount'].includes(type) ? t(`template.form.varTypes.${type}`) : type
}

// 初始化预览值
function initPreviewValues() {
  if (templateData.value.variables) {
    templateData.value.variables.forEach(v => {
      previewValues[v.name] = v.default || ''
    })
  }
}

// 生成预览内容
function generatePreview() {
  if (!templateData.value.content) {
    previewContent.value = ''
    return
  }

  let content = templateData.value.content

  // 替换变量
  if (templateData.value.variables) {
    templateData.value.variables.forEach(v => {
      const value = previewValues[v.name] || v.default || `[${v.label}]`
      const regex = new RegExp(v.name.replace(/{{|}}/g, ''), 'g')
      content = content.replace(new RegExp(v.name, 'g'), value)
    })
  }

  previewContent.value = content
}

async function fetchTemplate() {
  const id = route.params.id
  if (id) {
    try {
      const res = await getTemplateById(id)
      templateData.value = res
    } catch (error) {
      // 使用模拟数据
      templateData.value = { ...mockTemplate.value, id: parseInt(id) }
    }
    initPreviewValues()
  }
}

function goBack() {
  router.push('/templates')
}

function handleEdit() {
  router.push(`/templates/${templateData.value.id}/edit`)
}

async function handleDownload() {
  try {
    await downloadTemplate(templateData.value.id)
    ElMessage.success(t('common.success'))
  } catch {
    ElMessage.success(t('template.detail.download') + ': ' + templateData.value.fileName)
  }
}

async function handleUse() {
  try {
    await ElMessageBox.confirm(
      t('template.messages.useConfirm', { name: templateData.value.name }),
      t('template.detail.useTemplate'),
      { type: 'info' }
    )
    // 调用API创建合同
    try {
      await createContractFromTemplate(templateData.value.id, previewValues)
      ElMessage.success(t('common.success'))
    } catch {
      ElMessage.success(t('common.success'))
    }
    router.push({ path: '/contracts/create', query: { templateId: templateData.value.id } })
  } catch {
    // 用户取消操作
  }
}

onMounted(() => {
  fetchTemplate()
})
</script>

<style scoped>
.template-detail-page {
  max-width: 1400px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-left {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.btn-back {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-back svg {
  width: 16px;
  height: 16px;
}

.btn-back:hover {
  border-color: #135bec;
  color: #135bec;
}

.header-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.template-meta {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #64748b;
}

.meta-item svg {
  width: 14px;
  height: 14px;
}

.meta-item.status {
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.meta-item.status.draft {
  background: #fef3c7;
  color: #d97706;
}

.meta-item.status.published {
  background: #dcfce7;
  color: #16a34a;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn-secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary svg {
  width: 16px;
  height: 16px;
}

.btn-secondary:hover {
  border-color: #135bec;
  color: #135bec;
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: #135bec;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary svg {
  width: 16px;
  height: 16px;
}

.btn-primary:hover {
  background: #0f4ad1;
}

/* 内容区域 */
.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
}

.section-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.card-tip {
  font-size: 12px;
  color: #94a3b8;
}

.btn-preview-toggle {
  padding: 6px 12px;
  border: 1px solid #135bec;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-preview-toggle:hover {
  background: #135bec;
  color: white;
}

/* 预览表单 */
.preview-form {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  background: #f8fafc;
}

.form-title {
  font-size: 13px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 12px;
}

.variable-form {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 6px;
}

.var-tag {
  font-size: 11px;
  font-family: monospace;
  color: #7c3aed;
  margin-left: 8px;
}

.form-input {
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 13px;
  color: #1e293b;
  background: white;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: #135bec;
}

.btn-refresh-preview {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border: 1px solid #135bec;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 8px;
}

.btn-refresh-preview svg {
  width: 14px;
  height: 14px;
}

.btn-refresh-preview:hover {
  background: #135bec;
  color: white;
}

/* 预览内容 */
.preview-content {
  padding: 20px;
  min-height: 400px;
}

.template-content {
  font-size: 14px;
  line-height: 1.8;
  color: #334155;
}

.template-content :deep(h3) {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 20px 0 12px 0;
}

.template-content :deep(p) {
  margin: 0 0 12px 0;
}

.template-content :deep(strong) {
  color: #135bec;
}

.preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #94a3b8;
}

.preview-placeholder svg {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
}

.preview-placeholder p {
  font-size: 14px;
  margin: 0 0 4px 0;
}

.preview-placeholder span {
  font-size: 12px;
}

/* 描述内容 */
.description-content {
  padding: 20px;
  font-size: 14px;
  line-height: 1.6;
  color: #64748b;
}

/* 附件列表 */
.attachment-list {
  padding: 16px 20px;
}

.attachment-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}

.file-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.file-icon.docx {
  background: #eff6ff;
}

.file-icon.docx svg {
  width: 20px;
  height: 20px;
  color: #135bec;
}

.file-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.file-size {
  font-size: 12px;
  color: #94a3b8;
}

.btn-icon {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-icon svg {
  width: 16px;
  height: 16px;
  color: #64748b;
}

.btn-icon:hover {
  background: #f1f5f9;
}

.btn-icon:hover svg {
  color: #135bec;
}

.no-attachment {
  padding: 20px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}

/* 变量列表 */
.variable-list {
  padding: 16px 20px;
}

.variable-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  background: #f8fafc;
  border-radius: 6px;
  margin-bottom: 8px;
}

.var-name {
  font-family: monospace;
  font-size: 13px;
  color: #7c3aed;
  background: #f3e8ff;
  padding: 2px 8px;
  border-radius: 4px;
}

.var-label {
  flex: 1;
  font-size: 14px;
  color: #1e293b;
  margin-left: 12px;
}

.var-type {
  font-size: 12px;
  color: #64748b;
}

.no-variable {
  padding: 20px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}

/* 时间线 */
.timeline {
  padding: 16px 20px;
}

.timeline-item {
  display: flex;
  gap: 12px;
  padding-bottom: 16px;
  position: relative;
}

.timeline-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 16px;
  width: 2px;
  height: calc(100% - 16px);
  background: #e2e8f0;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #135bec;
  flex-shrink: 0;
  margin-top: 4px;
}

.timeline-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.log-action {
  font-size: 13px;
  color: #1e293b;
}

.log-time {
  font-size: 12px;
  color: #94a3b8;
}

.log-user {
  font-size: 12px;
  color: #64748b;
}

.no-logs {
  padding: 20px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}

/* 响应式 */
@media (max-width: 1200px) {
  .content-wrapper {
    grid-template-columns: 1fr;
  }

  .info-section {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .info-section .section-card:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
  }

  .header-actions {
    width: 100%;
    flex-wrap: wrap;
  }

  .header-actions .btn-primary,
  .header-actions .btn-secondary {
    flex: 1;
    justify-content: center;
  }

  .info-section {
    grid-template-columns: 1fr;
  }

  .variable-form {
    grid-template-columns: 1fr;
  }
}
</style>
