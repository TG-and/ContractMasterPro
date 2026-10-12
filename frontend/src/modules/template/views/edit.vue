<template>
  <div class="template-edit-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {{ t('common.back') }}
        </button>
        <h1 class="page-title">{{ isEdit ? t('template.editTitle') : t('template.createNew') }}</h1>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="handleSaveDraft">{{ t('template.form.saveDraft') }}</button>
        <button class="btn-primary" @click="handleSubmit">{{ t('template.form.savePublish') }}</button>
      </div>
    </div>

    <!-- 表单区域 -->
    <div class="form-wrapper">
      <!-- 左侧：基本信息 -->
      <div class="form-main">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.basicInfo') }}</h2>
          </div>
          <div class="form-content">
            <div class="form-group">
              <label class="form-label">{{ t('template.form.name') }} <span class="required">*</span></label>
              <input
                v-model="formData.name"
                type="text"
                class="form-input"
                :placeholder="t('template.form.namePlaceholder')"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('template.form.category') }} <span class="required">*</span></label>
                <select v-model="formData.category" class="form-select">
                  <option value="">{{ t('template.form.categoryPlaceholder') }}</option>
                  <option value="采购合同">{{ t('template.categories.purchase') }}</option>
                  <option value="服务合同">{{ t('template.categories.service') }}</option>
                  <option value="租赁合同">{{ t('template.categories.rental') }}</option>
                  <option value="劳动合同">{{ t('template.categories.labor') }}</option>
                  <option value="其他合同">{{ t('template.categories.other') }}</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('template.form.description') }}</label>
              <textarea
                v-model="formData.description"
                class="form-textarea"
                :placeholder="t('template.form.descriptionPlaceholder')"
                rows="3"
              ></textarea>
            </div>
          </div>
        </div>

        <!-- 模板内容 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.content') }}</h2>
            <div class="header-tip">
              <span>{{ t('template.form.contentTip') }}</span>
            </div>
          </div>
          <div class="form-content">
            <div class="editor-wrapper">
              <textarea
                v-model="formData.content"
                class="form-textarea editor"
                :placeholder="t('template.form.contentExample')"
                rows="20"
              ></textarea>
            </div>
          </div>
        </div>

        <!-- 模板变量 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.variables') }}</h2>
            <button class="btn-add-var" @click="addVariable">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {{ t('template.form.addVariable') }}
            </button>
          </div>
          <div class="form-content">
            <div class="variable-table">
              <div class="table-header">
                <span class="col-name">{{ t('template.form.varName') }}</span>
                <span class="col-label">{{ t('template.form.varLabel') }}</span>
                <span class="col-type">{{ t('template.form.varType') }}</span>
                <span class="col-default">{{ t('template.form.varDefault') }}</span>
                <span class="col-action">{{ t('template.form.varAction') }}</span>
              </div>
              <div class="table-body">
                <div class="table-row" v-for="(variable, index) in formData.variables" :key="index">
                  <input
                    v-model="variable.name"
                    type="text"
                    class="form-input col-name"
                    :placeholder="t('template.form.varNamePlaceholder')"
                  />
                  <input
                    v-model="variable.label"
                    type="text"
                    class="form-input col-label"
                    :placeholder="t('template.form.varLabelPlaceholder')"
                  />
                  <select v-model="variable.type" class="form-select col-type">
                    <option value="text">{{ t('template.form.varTypes.text') }}</option>
                    <option value="number">{{ t('template.form.varTypes.number') }}</option>
                    <option value="date">{{ t('template.form.varTypes.date') }}</option>
                    <option value="amount">{{ t('template.form.varTypes.amount') }}</option>
                  </select>
                  <input
                    v-model="variable.default"
                    type="text"
                    class="form-input col-default"
                    :placeholder="t('template.form.varDefaultPlaceholder')"
                  />
                  <button class="btn-remove" @click="removeVariable(index)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
                <div v-if="formData.variables.length === 0" class="empty-vars">
                  <p>{{ t('template.form.noVariables') }}</p>
                  <span>{{ t('template.form.noVariablesTip') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：附件 -->
      <div class="form-side">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.attachment') }}</h2>
          </div>
          <div class="form-content">
            <div class="upload-area" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
              <input
                ref="fileInput"
                type="file"
                accept=".docx,.doc"
                style="display: none"
                @change="handleFileChange"
              />
              <div v-if="!formData.file" class="upload-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17,8 12,3 7,8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p>{{ t('template.form.uploadPlaceholder') }}</p>
                <span>{{ t('template.form.uploadFormat') }}</span>
              </div>
              <div v-else class="file-preview">
                <div class="file-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                  </svg>
                </div>
                <div class="file-info">
                  <span class="file-name">{{ formData.file.name }}</span>
                  <span class="file-size">{{ formatFileSize(formData.file.size) }}</span>
                </div>
                <button class="btn-remove-file" @click.stop="removeFile">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
            <p class="upload-tip">{{ t('template.form.attachmentTip') }}</p>
          </div>
        </div>

        <!-- 发布设置 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('template.form.publishSettings') }}</h2>
          </div>
          <div class="form-content">
            <div class="form-group">
              <label class="form-label">{{ t('template.form.status') }}</label>
              <div class="status-options">
                <label class="radio-label">
                  <input type="radio" v-model="formData.status" value="draft" />
                  <span class="radio-custom"></span>
                  {{ t('template.form.draft') }}
                </label>
                <label class="radio-label">
                  <input type="radio" v-model="formData.status" value="published" />
                  <span class="radio-custom"></span>
                  {{ t('template.form.published') }}
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()

const fileInput = ref(null)

const isEdit = computed(() => !!route.params.id)

const formData = ref({
  name: '',
  category: '',
  description: '',
  content: '',
  variables: [],
  file: null,
  status: 'draft'
})

// 模拟编辑时的数据（依赖 locale 重新计算）
const mockEditData = computed(() => ({
  id: 1,
  name: t('template.samples.edit.name'),
  category: '服务合同',
  description: t('template.samples.edit.description'),
  content: t('template.samples.edit.content'),
  variables: [
    { name: '{{project_name}}', label: t('template.samples.varLabels.projectName'), type: 'text', default: '' },
    { name: '{{party_a}}', label: t('template.samples.varLabels.partyA'), type: 'text', default: '' },
    { name: '{{party_b}}', label: t('template.samples.varLabels.partyB'), type: 'text', default: '' },
    { name: '{{amount}}', label: t('template.samples.varLabels.amount'), type: 'amount', default: '0' }
  ]
}))

function fetchTemplate() {
  if (isEdit.value) {
    // 模拟获取模板数据
    formData.value = { ...mockEditData.value }
  }
}

function goBack() {
  router.push('/templates')
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileChange(event) {
  const file = event.target.files[0]
  if (file) {
    formData.value.file = file
    ElMessage.success(t('template.messages.fileUploadSuccess'))
  }
}

function handleDrop(event) {
  const file = event.dataTransfer.files[0]
  if (file && (file.name.endsWith('.docx') || file.name.endsWith('.doc'))) {
    formData.value.file = file
    ElMessage.success(t('template.messages.fileUploadSuccess'))
  } else {
    ElMessage.warning(t('template.messages.invalidFile'))
  }
}

function removeFile() {
  formData.value.file = null
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function addVariable() {
  formData.value.variables.push({
    name: '',
    label: '',
    type: 'text',
    default: ''
  })
}

function removeVariable(index) {
  formData.value.variables.splice(index, 1)
}

function handleSaveDraft() {
  if (!formData.value.name) {
    ElMessage.warning(t('template.messages.nameRequired'))
    return
  }
  if (!formData.value.category) {
    ElMessage.warning(t('template.messages.categoryRequired'))
    return
  }
  formData.value.status = 'draft'
  ElMessage.success(t('template.messages.saveDraft'))
}

function handleSubmit() {
  if (!formData.value.name) {
    ElMessage.warning(t('template.messages.nameRequired'))
    return
  }
  if (!formData.value.category) {
    ElMessage.warning(t('template.messages.categoryRequired'))
    return
  }
  formData.value.status = 'published'
  ElMessage.success(t('template.messages.publishSuccess'))
  router.push('/templates')
}

onMounted(() => {
  fetchTemplate()
})
</script>

<style scoped>
.template-edit-page {
  max-width: 1400px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header-left {
  display: flex;
  align-items: center;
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

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn-secondary {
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

.btn-secondary:hover {
  border-color: #135bec;
  color: #135bec;
}

.btn-primary {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: #1e40af;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: #1e3a8a;
}

/* 表单区域 */
.form-wrapper {
  display: grid;
  grid-template-columns: 1fr 360px;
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

.header-tip span {
  font-size: 12px;
  color: #94a3b8;
}

.form-content {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 8px;
}

.required {
  color: #ef4444;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  border-color: #135bec;
}

.form-textarea {
  resize: vertical;
  line-height: 1.6;
}

.form-textarea.editor {
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.8;
  min-height: 400px;
}

/* 变量表格 */
.btn-add-var {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: #eff6ff;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-add-var svg {
  width: 14px;
  height: 14px;
}

.btn-add-var:hover {
  background: #dbeafe;
}

.variable-table {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
}

.table-row {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid #f1f5f9;
}

.table-row:last-child {
  border-bottom: none;
}

.col-name { width: 160px; }
.col-label { flex: 1; }
.col-type { width: 100px; margin: 0 12px; }
.col-default { width: 140px; }
.col-action { width: 40px; }

.table-row .form-input,
.table-row .form-select {
  padding: 8px 10px;
  font-size: 13px;
}

.btn-remove {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-remove svg {
  width: 16px;
  height: 16px;
  color: #94a3b8;
}

.btn-remove:hover {
  background: #fee2e2;
}

.btn-remove:hover svg {
  color: #ef4444;
}

.empty-vars {
  padding: 32px;
  text-align: center;
}

.empty-vars p {
  font-size: 14px;
  color: #64748b;
  margin: 0 0 4px 0;
}

.empty-vars span {
  font-size: 12px;
  color: #94a3b8;
}

/* 上传区域 */
.upload-area {
  border: 2px dashed #e2e8f0;
  border-radius: 8px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover {
  border-color: #135bec;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.upload-placeholder svg {
  width: 40px;
  height: 40px;
  color: #94a3b8;
}

.upload-placeholder p {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.upload-placeholder span {
  font-size: 12px;
  color: #94a3b8;
}

.file-preview {
  display: flex;
  align-items: center;
  gap: 12px;
}

.file-icon {
  width: 40px;
  height: 40px;
  background: #eff6ff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon svg {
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

.btn-remove-file {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.btn-remove-file svg {
  width: 16px;
  height: 16px;
  color: #94a3b8;
}

.btn-remove-file:hover {
  background: #fee2e2;
}

.btn-remove-file:hover svg {
  color: #ef4444;
}

.upload-tip {
  font-size: 12px;
  color: #94a3b8;
  margin: 12px 0 0 0;
}

/* 单选框 */
.status-options {
  display: flex;
  gap: 20px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #1e293b;
  cursor: pointer;
}

.radio-label input {
  display: none;
}

.radio-custom {
  width: 18px;
  height: 18px;
  border: 2px solid #e2e8f0;
  border-radius: 50%;
  position: relative;
  transition: all 0.2s;
}

.radio-label input:checked + .radio-custom {
  border-color: #135bec;
}

.radio-label input:checked + .radio-custom::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 8px;
  height: 8px;
  background: #135bec;
  border-radius: 50%;
}

/* 响应式 */
@media (max-width: 1200px) {
  .form-wrapper {
    grid-template-columns: 1fr;
  }

  .form-side {
    order: -1;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }

  .header-actions {
    width: 100%;
  }

  .header-actions button {
    flex: 1;
  }

  .table-header {
    display: none;
  }

  .table-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .col-name,
  .col-label,
  .col-type,
  .col-default,
  .col-action {
    width: 100%;
  }
}
</style>
