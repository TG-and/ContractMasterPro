<template>
  <div class="contract-edit-page">
    <!-- Loading overlay -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <span>加载中...</span>
    </div>

    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          返回
        </button>
        <h1 class="page-title">{{ isEdit ? '编辑合同' : '创建合同' }}</h1>
        <span v-if="templateName" class="template-badge">来自模板: {{ templateName }}</span>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="handleSaveDraft" :disabled="submitting">
          {{ submitting ? '保存中...' : '保存草稿' }}
        </button>
        <button class="btn-primary" @click="handleSubmit" :disabled="submitting">
          {{ submitting ? '提交中...' : '提交审批' }}
        </button>
      </div>
    </div>

    <!-- 步骤条 -->
    <div class="steps-bar" v-if="!isEdit">
      <div :class="['step', { active: currentStep === 1, completed: currentStep > 1 }]">
        <div class="step-num">1</div>
        <span>选择创建方式</span>
      </div>
      <div class="step-line" :class="{ active: currentStep > 1 }"></div>
      <div :class="['step', { active: currentStep === 2, completed: currentStep > 2 }]">
        <div class="step-num">2</div>
        <span>填写合同信息</span>
      </div>
      <div class="step-line" :class="{ active: currentStep > 2 }"></div>
      <div :class="['step', { active: currentStep === 3 }]">
        <div class="step-num">3</div>
        <span>上传附件</span>
      </div>
    </div>

    <!-- 步骤1: 选择创建方式 -->
    <div v-if="!isEdit && currentStep === 1" class="create-method-section">
      <div class="section-card">
        <div class="card-header">
          <h2 class="card-title">选择创建方式</h2>
        </div>
        <div class="method-options">
          <div :class="['method-card', { selected: createMethod === 'template' }]" @click="createMethod = 'template'">
            <div class="method-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <h3>从模板创建</h3>
            <p>选择公司标准模板，快速创建合同</p>
          </div>
          <div :class="['method-card', { selected: createMethod === 'import' }]" @click="createMethod = 'import'">
            <div class="method-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <path d="M12 18v-6"/>
                <path d="m9 15 3 3 3-3"/>
              </svg>
            </div>
            <h3>Word导入</h3>
            <p>上传已有的Word文档快速创建合同</p>
          </div>
          <div :class="['method-card', { selected: createMethod === 'blank' }]" @click="createMethod = 'blank'">
            <div class="method-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="12" y1="11" x2="12" y2="17"/>
                <line x1="9" y1="14" x2="15" y2="14"/>
              </svg>
            </div>
            <h3>空白合同</h3>
            <p>从零开始手动填写合同内容</p>
          </div>
        </div>
        <div class="method-actions">
          <button v-if="createMethod === 'template'" class="btn-primary" @click="showTemplateSelector = true">
            选择模板
          </button>
          <button v-else-if="createMethod === 'import'" class="btn-primary" @click="handleWordImport">
            上传Word文件
          </button>
          <button v-else class="btn-primary" @click="currentStep = 2">
            继续
          </button>
        </div>

        <!-- Word文件上传区域 -->
        <div v-if="createMethod === 'import'" class="word-import-area">
          <input
            ref="wordFileInput"
            type="file"
            accept=".docx,.doc"
            style="display: none"
            @change="handleWordFileChange"
          />
          <div v-if="importedFile" class="imported-file">
            <div class="file-icon docx">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
            </div>
            <div class="file-info">
              <span class="file-name">{{ importedFile.name }}</span>
              <span class="file-size">{{ formatFileSize(importedFile.size) }}</span>
            </div>
            <button class="btn-remove-import" @click="removeImportedFile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div v-else class="import-placeholder" @click="$refs.wordFileInput.click()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17,8 12,3 7,8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <p>点击上传Word文件</p>
            <span>支持 .docx, .doc 格式</span>
          </div>
        </div>
      </div>

      <!-- 模板选择弹窗 -->
      <el-dialog v-model="showTemplateSelector" title="选择合同模板" width="900px">
        <div class="template-selector">
          <!-- Loading state -->
          <div v-if="templateLoading" class="template-loading">
            <div class="loading-spinner"></div>
            <span>加载模板中...</span>
          </div>
          <!-- Empty state -->
          <div v-else-if="templateList.length === 0" class="template-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            <p>暂无可用模板</p>
            <span>请先在模板库创建模板</span>
          </div>
          <div v-else class="template-grid">
            <div
              v-for="tpl in templateList"
              :key="tpl.id"
              :class="['template-option', { selected: selectedTemplate?.id === tpl.id }]"
              @click="selectedTemplate = tpl"
            >
              <div class="template-cover">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
              </div>
              <div class="template-info">
                <span class="template-name">{{ tpl.name }}</span>
                <span class="template-category">{{ tpl.category }}</span>
              </div>
            </div>
          </div>
        </div>
        <template #footer>
          <el-button @click="showTemplateSelector = false">取消</el-button>
          <el-button type="primary" @click="confirmTemplate" :disabled="!selectedTemplate || templateLoading">
            {{ templateLoading ? '加载中...' : '确认选择' }}
          </el-button>
        </template>
      </el-dialog>
    </div>

    <!-- 步骤2: 填写合同信息 -->
    <div v-if="currentStep >= 2" class="form-wrapper">
      <div class="form-main">
        <!-- 基本信息 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">基本信息</h2>
          </div>
          <div class="form-content">
            <div class="form-group">
              <label class="form-label">合同标题 <span class="required">*</span></label>
              <input
                v-model="formData.title"
                type="text"
                class="form-input"
                placeholder="请输入合同标题"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">合同编号</label>
                <input
                  v-model="formData.contractNo"
                  type="text"
                  class="form-input"
                  placeholder="系统自动生成"
                  disabled
                />
              </div>
              <div class="form-group">
                <label class="form-label">合同类型 <span class="required">*</span></label>
                <select v-model="formData.type" class="form-select">
                  <option value="">请选择类型</option>
                  <option value="采购合同">采购合同</option>
                  <option value="服务合同">服务合同</option>
                  <option value="租赁合同">租赁合同</option>
                  <option value="劳动合同">劳动合同</option>
                  <option value="其他合同">其他合同</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">甲方 <span class="required">*</span></label>
                <input
                  v-model="formData.partyA"
                  type="text"
                  class="form-input"
                  placeholder="请输入甲方名称"
                />
              </div>
              <div class="form-group">
                <label class="form-label">乙方 <span class="required">*</span></label>
                <input
                  v-model="formData.partyB"
                  type="text"
                  class="form-input"
                  placeholder="请输入乙方名称"
                />
              </div>
              <div class="form-group">
                <label class="form-label">丙方（可选）</label>
                <input
                  v-model="formData.partyC"
                  type="text"
                  class="form-input"
                  placeholder="如有丙方请输入"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">合同金额 <span class="required">*</span></label>
                <div class="amount-input">
                  <input
                    v-model="formData.amount"
                    type="number"
                    class="form-input"
                    placeholder="0.00"
                  />
                  <select v-model="formData.currency" class="currency-select">
                    <option value="CNY">人民币</option>
                    <option value="USD">美元</option>
                    <option value="EUR">欧元</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">签订日期</label>
                <input
                  v-model="formData.signDate"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">合同开始日期 <span class="required">*</span></label>
                <input
                  v-model="formData.startDate"
                  type="date"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label class="form-label">合同结束日期 <span class="required">*</span></label>
                <input
                  v-model="formData.endDate"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">审批流程</label>
              <select v-model="formData.workflowId" class="form-select">
                <option :value="null">不使用流程</option>
                <option
                  v-for="wf in workflowList"
                  :key="wf.id"
                  :value="wf.id"
                >
                  {{ wf.name }}
                </option>
              </select>
              <p class="form-help">选择合同提交后将使用的审批流程</p>
            </div>
          </div>
        </div>

        <!-- 合同内容 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">合同内容</h2>
          </div>
          <div class="form-content">
            <textarea
              v-model="formData.content"
              class="form-textarea"
              placeholder="请输入合同正文内容..."
              rows="15"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- 右侧：模板变量（如果从模板创建） -->
      <div class="form-side" v-if="templateVariables.length > 0">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">模板变量</h2>
          </div>
          <div class="form-content">
            <div class="var-fill-form">
              <div class="form-group" v-for="v in templateVariables" :key="v.name">
                <label class="form-label">{{ v.label }} <span v-if="v.required" class="required">*</span></label>
                <input
                  v-model="variableValues[v.name]"
                  type="text"
                  class="form-input"
                  :placeholder="v.default || '请输入'"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 步骤3: 上传附件 -->
    <div v-if="currentStep >= 3 || isEdit" class="form-wrapper">
      <div class="form-main">
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">合同附件</h2>
          </div>
          <div class="form-content">
            <div class="upload-area" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
              <input ref="fileInput" type="file" accept=".docx,.doc,.pdf" style="display: none" @change="handleFileChange" />
              <div v-if="attachments.length === 0" class="upload-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17,8 12,3 7,8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p>点击或拖拽上传文件</p>
                <span>支持 .docx, .doc, .pdf 格式</span>
              </div>
              <div v-else class="file-list">
                <div v-for="(file, index) in attachments" :key="index" class="file-item">
                  <div class="file-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                    </svg>
                  </div>
                  <div class="file-info">
                    <span class="file-name">{{ file.name }}</span>
                    <span class="file-size">{{ formatFileSize(file.size) }}</span>
                  </div>
                  <button class="btn-remove" @click.stop="removeFile(index)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
                <div class="add-more" @click.stop="triggerUpload">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  <span>继续添加</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getWorkflowList } from '@/modules/workflow/api'
import { getTemplateList, getTemplateById } from '@/modules/template/api'
import { createContract, updateContract, getContractById, submitContract } from '../api'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()

const fileInput = ref(null)
const loading = ref(false)
const submitting = ref(false)

const isEdit = computed(() => !!route.params.id)
const templateName = computed(() => selectedTemplate.value?.name || '')

const currentStep = ref(1)
const createMethod = ref('template')
const showTemplateSelector = ref(false)
const selectedTemplate = ref(null)
const templateDetail = ref(null)

const templateList = ref([])
const templateLoading = ref(false)

const templateVariables = ref([])
const variableValues = ref({})

const attachments = ref([])
const uploadingFiles = ref(false)
const wordFileInput = ref(null)
const importedFile = ref(null)

const workflowList = ref([])
const loadingWorkflows = ref(false)

const formData = reactive({
  title: '',
  contractNo: '',
  type: '',
  partyA: '',
  partyB: '',
  partyC: '',
  amount: '',
  currency: 'CNY',
  signDate: '',
  startDate: '',
  endDate: '',
  content: '',
  workflowId: null,
  templateId: null,
  status: 'draft'
})

// Fetch templates from API
async function fetchTemplates() {
  templateLoading.value = true
  try {
    const res = await getTemplateList({ status: 1, size: 100 })
    templateList.value = res.content || res.data?.content || []
  } catch (error) {
    console.error('获取模板列表失败:', error)
    // Mock data fallback
    templateList.value = [
      { id: 1, name: '软件开发服务合同', category: '服务合同' },
      { id: 2, name: '办公设备采购合同', category: '采购合同' },
      { id: 3, name: '办公楼租赁合同', category: '租赁合同' },
      { id: 4, name: '劳动合同模板', category: '劳动合同' }
    ]
  } finally {
    templateLoading.value = false
  }
}

// Fetch template details with variables
async function fetchTemplateDetail(templateId) {
  try {
    const res = await getTemplateById(templateId)
    templateDetail.value = res
    // Extract variables from template
    if (res.variables && res.variables.length > 0) {
      templateVariables.value = res.variables
    } else {
      // Default variables if none defined
      templateVariables.value = [
        { name: 'project_name', label: '项目名称', required: true },
        { name: 'party_a', label: '甲方名称', required: true },
        { name: 'party_b', label: '乙方名称', required: true },
        { name: 'amount', label: '合同金额', required: true },
        { name: 'start_date', label: '开始日期', required: false },
        { name: 'end_date', label: '结束日期', required: false }
      ]
    }
  } catch (error) {
    console.error('获取模板详情失败:', error)
    // Use default variables
    templateVariables.value = [
      { name: 'project_name', label: '项目名称', required: true },
      { name: 'party_a', label: '甲方名称', required: true },
      { name: 'party_b', label: '乙方名称', required: true },
      { name: 'amount', label: '合同金额', required: true },
      { name: 'start_date', label: '开始日期', required: false },
      { name: 'end_date', label: '结束日期', required: false }
    ]
  }
}

async function fetchContract() {
  if (isEdit.value) {
    loading.value = true
    try {
      const res = await getContractById(route.params.id)
      Object.assign(formData, res)
      // If contract has template, set selected template
      if (res.templateId) {
        await fetchTemplateDetail(res.templateId)
        selectedTemplate.value = { id: res.templateId, name: res.templateName }
      }
    } catch (error) {
      console.error('获取合同详情失败:', error)
      ElMessage.error('获取合同详情失败')
    } finally {
      loading.value = false
    }
  }
  fetchWorkflows()
}

async function fetchWorkflows() {
  loadingWorkflows.value = true
  try {
    const res = await getWorkflowList({ status: 1 })
    workflowList.value = res.data?.content || res.content || res || []
  } catch (error) {
    console.error('获取流程列表失败:', error)
    workflowList.value = [
      { id: 1, name: '标准审批流程' },
      { id: 2, name: '简易审批流程' },
      { id: 3, name: '多级审批流程' }
    ]
  } finally {
    loadingWorkflows.value = false
  }
}

function confirmTemplate() {
  if (selectedTemplate.value) {
    templateName.value = selectedTemplate.value.name
    formData.templateId = selectedTemplate.value.id
    fetchTemplateDetail(selectedTemplate.value.id)
    showTemplateSelector.value = false
    currentStep.value = 2
  }
}

function handleWordImport() {
  wordFileInput.value?.click()
}

function handleWordFileChange(event) {
  const file = event.target.files[0]
  if (file) {
    importedFile.value = file
    ElMessage.success('Word文件导入成功，请继续填写基本信息')
    currentStep.value = 2
  }
}

function removeImportedFile() {
  importedFile.value = null
}

function goBack() {
  router.push('/contracts')
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileChange(event) {
  const file = event.target.files[0]
  if (file) addFile(file)
}

function handleDrop(event) {
  const file = event.dataTransfer.files[0]
  if (file) addFile(file)
}

function addFile(file) {
  // Check file size (max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    ElMessage.warning('文件大小不能超过10MB')
    return
  }
  attachments.value.push(file)
  ElMessage.success('文件添加成功')
}

function removeFile(index) {
  attachments.value.splice(index, 1)
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function validateForm() {
  if (!formData.title) { ElMessage.warning('请输入合同标题'); return false }
  if (!formData.type) { ElMessage.warning('请选择合同类型'); return false }
  if (!formData.partyA) { ElMessage.warning('请输入甲方'); return false }
  if (!formData.partyB) { ElMessage.warning('请输入乙方'); return false }
  if (!formData.amount) { ElMessage.warning('请输入合同金额'); return false }
  if (!formData.startDate) { ElMessage.warning('请选择开始日期'); return false }
  if (!formData.endDate) { ElMessage.warning('请选择结束日期'); return false }

  // Validate template variables if any required
  for (const v of templateVariables.value) {
    if (v.required && !variableValues.value[v.name]) {
      ElMessage.warning(`请填写模板变量: ${v.label}`);
      return false
    }
  }

  return true
}

async function handleSaveDraft() {
  if (!validateForm()) return

  submitting.value = true
  try {
    const submitData = {
      ...formData,
      amount: Number(formData.amount),
      status: 'draft',
      attachments: attachments.value.map((file, index) => ({
        name: file.name,
        size: file.size,
        // Note: In production, you'd upload files and get URLs back
        url: file.url || `mock_url_${index}`
      })),
      templateVariables: variableValues.value
    }

    if (isEdit.value) {
      await updateContract(route.params.id, submitData)
      ElMessage.success('草稿保存成功')
    } else {
      await createContract(submitData)
      ElMessage.success('草稿保存成功')
    }
    router.push('/contracts')
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败: ' + (error.message || '未知错误'))
  } finally {
    submitting.value = false
  }
}

async function handleSubmit() {
  if (!validateForm()) return

  submitting.value = true
  try {
    let contractId

    // First save the contract
    const submitData = {
      ...formData,
      amount: Number(formData.amount),
      status: 'pending',
      attachments: attachments.value.map((file, index) => ({
        name: file.name,
        size: file.size,
        url: file.url || `mock_url_${index}`
      })),
      templateVariables: variableValues.value
    }

    if (isEdit.value) {
      await updateContract(route.params.id, submitData)
      contractId = route.params.id
    } else {
      const res = await createContract(submitData)
      contractId = res.id
    }

    // Then submit for approval
    if (formData.workflowId && contractId) {
      await submitContract(contractId)
    }

    ElMessage.success('提交审批成功')
    router.push('/contracts')
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error('提交失败: ' + (error.message || '未知错误'))
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchTemplates()
  fetchContract()
  // If has templateId in query, load template directly
  if (route.query.templateId) {
    selectedTemplate.value = { id: route.query.templateId, name: route.query.templateName || '模板合同' }
    formData.templateId = route.query.templateId
    fetchTemplateDetail(route.query.templateId)
    currentStep.value = 2
  }
})
</script>

<style scoped>
.contract-edit-page {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 100;
  gap: 12px;
  color: #64748b;
  font-size: 14px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e2e8f0;
  border-top-color: #135bec;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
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

.btn-back svg { width: 16px; height: 16px; }
.btn-back:hover { border-color: #135bec; color: #135bec; }

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.template-badge {
  padding: 4px 12px;
  background: #eff6ff;
  color: #135bec;
  border-radius: 12px;
  font-size: 13px;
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
}

.btn-secondary:hover { border-color: #135bec; color: #135bec; }

.btn-primary {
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

.btn-primary:hover { background: #0d47d4; }
.btn-primary:disabled { background: #94a3b8; cursor: not-allowed; }

/* 步骤条 */
.steps-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  margin-bottom: 24px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.step {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #94a3b8;
}

.step.active { color: #135bec; }
.step.completed { color: #10b981; }

.step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.step.active .step-num { background: #135bec; color: white; }
.step.completed .step-num { background: #10b981; color: white; }

.step-line {
  width: 80px;
  height: 2px;
  background: #e2e8f0;
  margin: 0 16px;
}

.step-line.active { background: #10b981; }

/* 创建方式选择 */
.method-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.method-card {
  padding: 32px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.method-card:hover { border-color: #135bec; }
.method-card.selected { border-color: #135bec; background: #eff6ff; }

.method-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 16px;
  background: #f1f5f9;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.method-card.selected .method-icon { background: #dbeafe; }
.method-icon svg { width: 28px; height: 28px; color: #64748b; }
.method-card.selected .method-icon svg { color: #135bec; }

.method-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.method-card p {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.method-actions { text-align: center; }

/* Word导入 */
.word-import-area {
  margin-top: 20px;
  padding: 0 20px 20px;
}

.import-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  border: 2px dashed #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.import-placeholder:hover { border-color: #135bec; background: #f8fafc; }

.import-placeholder svg { width: 40px; height: 40px; color: #94a3b8; margin-bottom: 12px; }
.import-placeholder p { font-size: 14px; color: #64748b; margin: 0 0 4px 0; }
.import-placeholder span { font-size: 12px; color: #94a3b8; }

.imported-file {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
}

.imported-file .file-icon.docx {
  width: 48px;
  height: 48px;
  background: #eff6ff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.imported-file .file-icon.docx svg { width: 24px; height: 24px; color: #135bec; }

.imported-file .file-info { flex: 1; }
.imported-file .file-name { display: block; font-size: 14px; font-weight: 500; color: #1e293b; }
.imported-file .file-size { font-size: 12px; color: #94a3b8; }

.btn-remove-import {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.btn-remove-import svg { width: 16px; height: 16px; color: #94a3b8; }
.btn-remove-import:hover { background: #fee2e2; }
.btn-remove-import:hover svg { color: #ef4444; }

/* 模板选择器 */
.template-selector { padding: 10px; }

.template-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: #64748b;
  gap: 12px;
}

.template-loading .el-icon {
  font-size: 32px;
  color: #135bec;
}

.template-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: #94a3b8;
  gap: 8px;
}

.template-empty svg {
  width: 48px;
  height: 48px;
  margin-bottom: 8px;
}

.template-empty p {
  font-size: 16px;
  color: #64748b;
  margin: 0;
}

.template-empty span {
  font-size: 14px;
  color: #94a3b8;
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.template-option {
  padding: 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s;
}

.template-option:hover { border-color: #135bec; }
.template-option.selected { border-color: #135bec; background: #eff6ff; }

.template-cover {
  width: 48px;
  height: 48px;
  background: #f1f5f9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.template-option.selected .template-cover { background: #dbeafe; }
.template-cover svg { width: 24px; height: 24px; color: #64748b; }
.template-option.selected .template-cover svg { color: #135bec; }

.template-info { display: flex; flex-direction: column; gap: 4px; }
.template-name { font-size: 14px; font-weight: 500; color: #1e293b; }
.template-category { font-size: 12px; color: #64748b; }

/* 表单 */
.form-wrapper {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

.form-main { grid-column: 1 / -1; }

.section-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 20px;
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.form-content { padding: 20px; }

.form-group { margin-bottom: 16px; }
.form-group:last-child { margin-bottom: 0; }

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 8px;
}

.required { color: #ef4444; }

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  outline: none;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus { border-color: #135bec; }
.form-input:disabled { background: #f8fafc; color: #94a3b8; }

.form-textarea {
  resize: vertical;
  min-height: 200px;
  line-height: 1.6;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.amount-input { display: flex; gap: 8px; }
.amount-input .form-input { flex: 1; }
.currency-select {
  width: 100px;
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
}

.form-help {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
}

/* 上传 */
.upload-area {
  border: 2px dashed #e2e8f0;
  border-radius: 8px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover { border-color: #135bec; }

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.upload-placeholder svg { width: 40px; height: 40px; color: #94a3b8; }
.upload-placeholder p { font-size: 14px; color: #64748b; margin: 0; }
.upload-placeholder span { font-size: 12px; color: #94a3b8; }

.file-list { display: flex; flex-direction: column; gap: 12px; }

.file-item {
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
  background: #eff6ff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon svg { width: 20px; height: 20px; color: #135bec; }

.file-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.file-name { font-size: 14px; color: #1e293b; }
.file-size { font-size: 12px; color: #94a3b8; }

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
}

.btn-remove svg { width: 16px; height: 16px; color: #94a3b8; }
.btn-remove:hover { background: #fee2e2; }
.btn-remove:hover svg { color: #ef4444; }

.add-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1px dashed #e2e8f0;
  border-radius: 8px;
  color: #64748b;
  font-size: 14px;
  cursor: pointer;
}

.add-more:hover { border-color: #135bec; color: #135bec; }
.add-more svg { width: 16px; height: 16px; }

@media (max-width: 1200px) {
  .form-wrapper { grid-template-columns: 1fr; }
  .form-side { display: none; }
}

@media (max-width: 768px) {
  .page-header { flex-direction: column; gap: 16px; align-items: flex-start; }
  .header-actions { width: 100%; }
  .header-actions button { flex: 1; }
  .form-row { grid-template-columns: 1fr; }
  .method-options { grid-template-columns: 1fr; }
  .steps-bar { flex-wrap: wrap; gap: 12px; }
  .step-line { display: none; }
}
</style>
