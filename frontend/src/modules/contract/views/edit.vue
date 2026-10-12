<template>
  <div class="contract-edit-page">
    <!-- Loading overlay -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <span>{{ t('contract.messages.loading') }}</span>
    </div>

    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {{ t('contract.actions.back') }}
        </button>
        <h1 class="page-title">{{ isEdit ? t('contract.form.editTitle') : t('contract.form.createTitle') }}</h1>
        <span v-if="templateName" class="template-badge">{{ t('contract.form.fromTemplate', { name: templateName }) }}</span>
      </div>
      <div class="header-actions">
        <button class="btn-secondary" @click="handleSaveDraft" :disabled="submitting">
          {{ submitting ? t('contract.form.savingDraft') : t('contract.actions.saveDraft') }}
        </button>
        <button class="btn-primary" @click="handleSubmit" :disabled="submitting">
          {{ submitting ? t('contract.form.submitting') : t('contract.actions.submit') }}
        </button>
      </div>
    </div>

    <!-- 合同编辑表单 - 左右两栏布局 -->
    <div class="form-wrapper">
      <!-- 左栏：基本信息 -->
      <div class="form-left">
        <!-- 基本信息 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.form.basicInfo') }}</h2>
          </div>
          <div class="form-content">
            <!-- 合同编号生成组件 -->
            <div class="contract-no-wrapper">
              <ContractNoGenerator v-model="formData.contractNo" />
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.title') }} <span class="required">*</span></label>
              <input
                v-model="formData.title"
                type="text"
                class="form-input"
                :placeholder="t('contract.form.titlePlaceholder')"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('contract.type') }} <span class="required">*</span></label>
                <select v-model="formData.type" class="form-select">
                  <option value="">{{ t('contract.form.selectType') }}</option>
                  <option value="采购合同">{{ t('contract.types.purchase') }}</option>
                  <option value="服务合同">{{ t('contract.types.service') }}</option>
                  <option value="租赁合同">{{ t('contract.types.lease') }}</option>
                  <option value="劳动合同">{{ t('contract.types.labor') }}</option>
                  <option value="其他合同">{{ t('contract.types.other') }}</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('contract.partyA') }} <span class="required">*</span></label>
                <input
                  v-model="formData.partyA"
                  type="text"
                  class="form-input"
                  :placeholder="t('contract.form.partyAPlaceholder')"
                />
              </div>
              <div class="form-group">
                <label class="form-label">{{ t('contract.partyB') }} <span class="required">*</span></label>
                <input
                  v-model="formData.partyB"
                  type="text"
                  class="form-input"
                  :placeholder="t('contract.form.partyBPlaceholder')"
                />
              </div>
              <div class="form-group">
                <label class="form-label">{{ t('contract.form.partyCOptional') }}</label>
                <input
                  v-model="formData.partyC"
                  type="text"
                  class="form-input"
                  :placeholder="t('contract.form.partyCPlaceholder')"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('contract.amount') }} <span class="required">*</span></label>
                <div class="amount-input">
                  <input
                    v-model="formData.amount"
                    type="number"
                    class="form-input"
                    placeholder="0.00"
                  />
                  <select v-model="formData.currency" class="currency-select">
                    <option v-for="item in currencyOptions" :key="item.code" :value="item.code">
                      {{ item.code }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">{{ t('contract.form.signDate') }}</label>
                <input
                  v-model="formData.signDate"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('contract.form.startDateLabel') }} <span class="required">*</span></label>
                <input
                  v-model="formData.startDate"
                  type="date"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label class="form-label">{{ t('contract.form.endDateLabel') }} <span class="required">*</span></label>
                <input
                  v-model="formData.endDate"
                  type="date"
                  class="form-input"
                />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.form.workflow') }}</label>
              <select v-model="formData.workflowId" class="form-select">
                <option :value="null">{{ t('contract.form.noWorkflow') }}</option>
                <option
                  v-for="wf in workflowList"
                  :key="wf.key || wf.id"
                  :value="wf.key || wf.id"
                >
                  {{ wf.name }}
                </option>
              </select>
              <p class="form-help">{{ t('contract.form.workflowHelp') }}</p>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.form.legalApprover') }}</label>
              <select v-model="formData.assignedLegalUser" class="form-select">
                <option value="">{{ t('contract.form.autoAssign') }}</option>
                <option
                  v-for="member in legalMembers"
                  :key="member.username"
                  :value="member.username"
                >
                  {{ member.realName }} ({{ member.role === 'legal_director' ? t('contract.form.legalDirector') : t('contract.form.legalSpecialist') }})
                </option>
              </select>
              <p class="form-help">{{ t('contract.form.legalApproverHelp') }}</p>
            </div>
          </div>
        </div>

      </div>

      <!-- 右栏：附件 + 模板变量 -->
      <div class="form-right">
        <!-- 合同附件 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.form.attachments') }}</h2>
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
                <p>{{ t('contract.form.uploadHint') }}</p>
                <span>{{ t('contract.form.uploadFormats') }}</span>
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
                  <span>{{ t('contract.form.addMore') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 模板变量（如果从模板创建） -->
        <div class="section-card" v-if="templateVariables.length > 0">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.form.templateVariables') }}</h2>
          </div>
          <div class="form-content">
            <div class="var-fill-form">
              <div class="form-group" v-for="v in templateVariables" :key="v.name">
                <label class="form-label">{{ v.label }} <span v-if="v.required" class="required">*</span></label>
                <input
                  v-model="variableValues[v.name]"
                  type="text"
                  class="form-input"
                  :placeholder="v.default || t('contract.form.enterValue')"
                />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { getWorkflowList } from '@/modules/workflow/api'
import { getTemplateById } from '@/modules/template/api'
import { createContract, updateContract, getContractById, submitContract, submitContractWithProcess, getLegalMembers } from '../api'
import ContractNoGenerator from '../components/ContractNoGenerator.vue'
import { useLocaleStore } from '@/stores/locale'
import { FALLBACK_CURRENCIES } from '@/utils/format'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const localeStore = useLocaleStore()

// 币种下拉：来自平台币种主数据（sys_currency），带兜底
const currencyOptions = computed(() => {
  const list = localeStore.currencies && localeStore.currencies.length
    ? localeStore.currencies
    : FALLBACK_CURRENCIES
  return list.filter((c) => c.enabled !== false)
})

const fileInput = ref(null)
const loading = ref(false)
const submitting = ref(false)

const isEdit = computed(() => !!route.params.id)
const templateName = computed(() => selectedTemplate.value?.name || '')

const selectedTemplate = ref(null)
const templateDetail = ref(null)

const templateVariables = ref([])
const variableValues = ref({})

const attachments = ref([])

// AI识别状态
const aiStatus = ref('idle') // idle | loading | success | error
const recognizedCount = ref(0)

const workflowList = ref([])
const loadingWorkflows = ref(false)

// 法务成员列表
const legalMembers = ref([])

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
  status: 'draft',
  assignedLegalUser: ''
})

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
        { name: 'project_name', label: t('contract.variables.projectName'), required: true },
        { name: 'party_a', label: t('contract.variables.partyAName'), required: true },
        { name: 'party_b', label: t('contract.variables.partyBName'), required: true },
        { name: 'amount', label: t('contract.variables.amount'), required: true },
        { name: 'start_date', label: t('contract.variables.startDate'), required: false },
        { name: 'end_date', label: t('contract.variables.endDate'), required: false }
      ]
    }
  } catch (error) {
    console.error('获取模板详情失败:', error)
    // Use default variables
    templateVariables.value = [
      { name: 'project_name', label: t('contract.variables.projectName'), required: true },
      { name: 'party_a', label: t('contract.variables.partyAName'), required: true },
      { name: 'party_b', label: t('contract.variables.partyBName'), required: true },
      { name: 'amount', label: t('contract.variables.amount'), required: true },
      { name: 'start_date', label: t('contract.variables.startDate'), required: false },
      { name: 'end_date', label: t('contract.variables.endDate'), required: false }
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
      ElMessage.error(t('contract.messages.loadContractFailed'))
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
      { id: 1, key: 'contractApproval', name: '合同审批流程(4级)' },
      { id: 2, key: 'contractApproval2Level', name: '合同审批流程(2级)' },
      { id: 3, key: 'contractApproval3Level', name: '合同审批流程(3级)' }
    ]
  } finally {
    loadingWorkflows.value = false
  }
}

// 获取法务部成员列表
async function fetchLegalMembers() {
  try {
    const res = await getLegalMembers()
    legalMembers.value = res.data || []
  } catch (error) {
    console.warn('获取法务成员列表失败:', error)
    legalMembers.value = []
  }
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
    ElMessage.warning(t('contract.messages.fileTooLarge'))
    return
  }
  attachments.value.push(file)
  ElMessage.success(t('contract.messages.fileAdded'))
  // Trigger AI recognition after file upload
  performAIRecognition(file)
}

function removeFile(index) {
  attachments.value.splice(index, 1)
}

// AI识别功能
async function performAIRecognition(file) {
  aiStatus.value = 'loading'
  recognizedCount.value = 0

  try {
    // Mock API call for AI recognition
    // In production, this would be: POST /api/contracts/{id}/ai-recognition
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay

    // Mock recognized data
    const recognizedData = {
      partyA: '甲方科技有限公司',
      partyB: '乙方集团有限公司',
      amount: 500000,
      signDate: '2026-03-01',
      startDate: '2026-04-01',
      endDate: '2027-03-31',
      type: '服务合同',
      content: '本合同由甲乙双方本着平等互利原则协商签订...'
    }

    // Check for differences between recognized data and already-filled fields
    const differences = []

    if (formData.partyA && recognizedData.partyA !== formData.partyA) {
      differences.push(t('contract.partyA'))
    }
    if (formData.partyB && recognizedData.partyB !== formData.partyB) {
      differences.push(t('contract.partyB'))
    }
    if (formData.amount && recognizedData.amount !== formData.amount) {
      differences.push(t('contract.amount'))
    }
    if (formData.signDate && recognizedData.signDate !== formData.signDate) {
      differences.push(t('contract.form.signDate'))
    }
    if (formData.startDate && recognizedData.startDate !== formData.startDate) {
      differences.push(t('contract.startDate'))
    }
    if (formData.endDate && recognizedData.endDate !== formData.endDate) {
      differences.push(t('contract.endDate'))
    }
    if (formData.type && recognizedData.type !== formData.type) {
      differences.push(t('contract.type'))
    }

    // Function to apply recognized data to form
    const applyRecognizedData = () => {
      let count = 0

      if (recognizedData.partyA) { formData.partyA = recognizedData.partyA; count++ }
      if (recognizedData.partyB) { formData.partyB = recognizedData.partyB; count++ }
      if (recognizedData.amount) { formData.amount = recognizedData.amount; count++ }
      if (recognizedData.signDate) { formData.signDate = recognizedData.signDate; count++ }
      if (recognizedData.startDate) { formData.startDate = recognizedData.startDate; count++ }
      if (recognizedData.endDate) { formData.endDate = recognizedData.endDate; count++ }
      if (recognizedData.type) { formData.type = recognizedData.type; count++ }

      recognizedCount.value = count
      aiStatus.value = 'success'
      ElMessage.success(t('contract.messages.aiRecognized', { count }))
    }

    // If there are differences, show confirmation dialog
    if (differences.length > 0) {
      aiStatus.value = 'idle' // Reset status during confirmation
      try {
        await ElMessageBox.confirm(
          t('contract.messages.aiDiffConfirm', { fields: differences.join(t('contract.messages.listSeparator')) }),
          t('contract.messages.confirmOverwriteTitle'),
          {
            confirmButtonText: t('contract.messages.overwrite'),
            cancelButtonText: t('contract.actions.cancel'),
            type: 'warning'
          }
        )
        // User confirmed, apply recognized data
        applyRecognizedData()
      } catch (cancelAction) {
        // User cancelled, keep original values
        aiStatus.value = 'idle'
        ElMessage.info(t('contract.messages.aiCancelled'))
        return
      }
    } else {
      // No differences, directly apply
      applyRecognizedData()
    }
  } catch (error) {
    console.error('AI识别失败:', error)
    aiStatus.value = 'error'
    ElMessage.error(t('contract.messages.aiFailed'))
  }
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

// Validate for draft save - only title is required
function validateForDraft() {
  if (!formData.title) {
    ElMessage.warning(t('contract.messages.titleRequired'))
    return false
  }
  return true
}

// Validate for submit approval - all required fields
function validateForSubmit() {
  const missingFields = []

  if (!formData.title) missingFields.push(t('contract.title'))
  if (!formData.type) missingFields.push(t('contract.type'))
  if (!formData.partyA) missingFields.push(t('contract.partyA'))
  if (!formData.partyB) missingFields.push(t('contract.partyB'))
  if (!formData.amount) missingFields.push(t('contract.amount'))
  if (!formData.signDate) missingFields.push(t('contract.form.signDate'))
  if (!formData.startDate) missingFields.push(t('contract.startDate'))
  if (!formData.endDate) missingFields.push(t('contract.endDate'))

  // Validate template variables if any required
  for (const v of templateVariables.value) {
    if (v.required && !variableValues.value[v.name]) {
      missingFields.push(t('contract.messages.templateVariableMissing', { label: v.label }))
    }
  }

  if (missingFields.length > 0) {
    ElMessage.warning(t('contract.messages.requiredFields', { fields: missingFields.join(t('contract.messages.listSeparator')) }))
    return false
  }

  return true
}

async function handleSaveDraft() {
  if (!validateForDraft()) return

  submitting.value = true
  try {
    const submitData = {
      ...formData,
      amount: formData.amount ? Number(formData.amount) : null,
      status: 'draft',
      attachments: attachments.value.map((file, index) => ({
        name: file.name,
        size: file.size,
        url: file.url || `mock_url_${index}`
      })),
      templateVariables: variableValues.value
    }

    if (isEdit.value) {
      await updateContract(route.params.id, submitData)
      ElMessage.success(t('contract.messages.draftSaved'))
    } else {
      const res = await createContract(submitData)
      // 获得新创建的合同ID，跳转到编辑页
      const newId = res.data?.id || res.id
      if (newId) {
        router.replace(`/contracts/${newId}/edit`)
        ElMessage.success(t('contract.messages.draftSaved'))
      } else {
        ElMessage.error(t('contract.messages.saveFailed'))
      }
    }
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(t('contract.messages.saveFailedDetail', { message: error.message || t('contract.messages.unknownError') }))
  } finally {
    submitting.value = false
  }
}

async function handleSubmit() {
  if (!validateForSubmit()) return

  submitting.value = true
  try {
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

    let contractId = route.params.id

    // 如果是新合同，先创建
    if (!isEdit.value) {
      const res = await createContract(submitData)
      contractId = res.data?.id || res.id
      if (!contractId) {
        throw new Error(t('contract.messages.createFailed'))
      }
    } else {
      await updateContract(route.params.id, submitData)
    }

    // 提交审批：若选择了流程定义则按指定流程提交，否则走默认流程
    const submitPayload = {
      assignedLegalUser: formData.assignedLegalUser || null
    }
    const selectedProcessKey = formData.workflowId
    if (selectedProcessKey) {
      await submitContractWithProcess(contractId, selectedProcessKey, submitPayload)
    } else {
      await submitContract(contractId, submitPayload)
    }

    ElMessage.success(t('contract.messages.submitSuccess'))
    router.push('/contracts')
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error(error.message || t('contract.messages.submitFailed'))
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchContract()
  fetchLegalMembers()
  localeStore.loadCurrencies()

  // 新建合同时使用用户默认币种
  if (!isEdit.value) {
    formData.currency = localeStore.defaultCurrency || 'CNY'
  }

  // If has templateId in query, load template directly
  if (route.query.templateId) {
    selectedTemplate.value = { id: route.query.templateId, name: route.query.templateName || t('contract.messages.templateContract') }
    formData.templateId = route.query.templateId
    fetchTemplateDetail(route.query.templateId)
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
  color: var(--color-text-secondary);
  font-size: 14px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border-light);
  border-top-color: var(--color-primary);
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
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  font-size: 14px;
  color: var(--color-text-secondary);
  background: var(--color-bg-overlay);
  cursor: pointer;
  transition: all 0.2s;
}

.btn-back svg { width: 16px; height: 16px; }
.btn-back:hover { border-color: var(--color-primary); color: var(--color-primary); }

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.template-badge {
  padding: 4px 12px;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-size: 13px;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn-secondary {
  padding: 10px 20px;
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
  background: #f8fafc;
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.btn-primary {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: var(--color-primary);
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
}
.btn-primary:disabled { background: #94a3b8; cursor: not-allowed; }

/* 步骤条 */
.steps-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  margin-bottom: 24px;
  background: var(--color-bg-overlay);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-light);
}

.step {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text-placeholder);
}

.step.active { color: var(--color-primary); }
.step.completed { color: var(--color-success); }

.step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-bg-page);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.step.active .step-num { background: var(--color-primary); color: white; }
.step.completed .step-num { background: var(--color-success); color: white; }

.step-line {
  width: 80px;
  height: 2px;
  background: var(--color-border-light);
  margin: 0 16px;
}

.step-line.active { background: var(--color-success); }

/* 创建方式选择 */
.method-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.method-card {
  padding: 32px;
  border: 2px solid var(--color-border-light);
  border-radius: var(--radius-lg);
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.method-card:hover { border-color: var(--color-primary); }
.method-card.selected { border-color: var(--color-primary); background: var(--color-primary-light); }

.method-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 16px;
  background: var(--color-bg-page);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.method-card.selected .method-icon { background: var(--color-primary-light); }
.method-icon svg { width: 28px; height: 28px; color: var(--color-text-secondary); }
.method-card.selected .method-icon svg { color: var(--color-primary); }

.method-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 8px 0;
}

.method-card p {
  font-size: 14px;
  color: var(--color-text-secondary);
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
  border: 2px dashed var(--color-border-light);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.2s;
}

.import-placeholder:hover { border-color: var(--color-primary); background: var(--color-bg-page); }

.import-placeholder svg { width: 40px; height: 40px; color: var(--color-text-placeholder); margin-bottom: 12px; }
.import-placeholder p { font-size: 14px; color: var(--color-text-secondary); margin: 0 0 4px 0; }
.import-placeholder span { font-size: 12px; color: var(--color-text-placeholder); }

.imported-file {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--color-bg-page);
  border-radius: var(--radius-lg);
}

.imported-file .file-icon.docx {
  width: 48px;
  height: 48px;
  background: var(--color-primary-light);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.imported-file .file-icon.docx svg { width: 24px; height: 24px; color: var(--color-primary); }

.imported-file .file-info { flex: 1; }
.imported-file .file-name { display: block; font-size: 14px; font-weight: 500; color: var(--color-text-primary); }
.imported-file .file-size { font-size: 12px; color: var(--color-text-placeholder); }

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

.btn-remove-import svg { width: 16px; height: 16px; color: var(--color-text-placeholder); }
.btn-remove-import:hover { background: var(--color-danger); }
.btn-remove-import:hover svg { color: white; }

/* 模板选择器 */
.template-selector { padding: 10px; }

.template-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: var(--color-text-secondary);
  gap: 12px;
}

.template-loading .el-icon {
  font-size: 32px;
  color: var(--color-primary);
}

.template-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  color: var(--color-text-placeholder);
  gap: 8px;
}

.template-empty svg {
  width: 48px;
  height: 48px;
  margin-bottom: 8px;
}

.template-empty p {
  font-size: 16px;
  color: var(--color-text-secondary);
  margin: 0;
}

.template-empty span {
  font-size: 14px;
  color: var(--color-text-placeholder);
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.template-option {
  padding: 16px;
  border: 2px solid var(--color-border-light);
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s;
}

.template-option:hover { border-color: var(--color-primary); }
.template-option.selected { border-color: var(--color-primary); background: var(--color-primary-light); }

.template-cover {
  width: 48px;
  height: 48px;
  background: var(--color-bg-page);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.template-option.selected .template-cover { background: var(--color-primary-light); }
.template-cover svg { width: 24px; height: 24px; color: var(--color-text-secondary); }
.template-option.selected .template-cover svg { color: var(--color-primary); }

.template-info { display: flex; flex-direction: column; gap: 4px; }
.template-name { font-size: 14px; font-weight: 500; color: var(--color-text-primary); }
.template-category { font-size: 12px; color: var(--color-text-secondary); }

/* 表单 */
.form-wrapper {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
  align-items: start;
}

.form-left {
  grid-column: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-right {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-border-lighter);
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.form-content { padding: 20px; }

.contract-no-wrapper {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--color-border-light);
}

.form-group { margin-bottom: 20px; }
.form-group:last-child { margin-bottom: 0; }

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.required { color: var(--color-danger); }

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: #f8fafc;
  outline: none;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  background: white;
  border-color: var(--color-primary);
  outline: none;
}
.form-input:disabled { background: #f8fafc; color: #94a3b8; }

.form-input::placeholder,
.form-textarea::placeholder {
  color: #94a3b8;
}

.form-textarea {
  resize: vertical;
  min-height: 200px;
  line-height: 1.6;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 16px;
}

.form-row:last-child {
  margin-bottom: 0;
}

.amount-input { display: flex; gap: 8px; }
.amount-input .form-input { flex: 1; }
.currency-select {
  width: 100px;
  padding: 10px;
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  font-size: 14px;
}

.form-help {
  font-size: 12px;
  color: var(--color-text-placeholder);
  margin-top: 4px;
}

/* 上传 */
.upload-area {
  border: 2px dashed var(--color-border-light);
  border-radius: var(--radius-md);
  padding: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover { border-color: var(--color-primary); }

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.upload-placeholder svg { width: 40px; height: 40px; color: var(--color-text-placeholder); }
.upload-placeholder p { font-size: 14px; color: var(--color-text-secondary); margin: 0; }
.upload-placeholder span { font-size: 12px; color: var(--color-text-placeholder); }

.file-list { display: flex; flex-direction: column; gap: 12px; }

.file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-bg-page);
  border-radius: var(--radius-md);
}

.file-icon {
  width: 40px;
  height: 40px;
  background: var(--color-primary-light);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon svg { width: 20px; height: 20px; color: var(--color-primary); }

.file-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.file-name { font-size: 14px; color: var(--color-text-primary); }
.file-size { font-size: 12px; color: var(--color-text-placeholder); }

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

.btn-remove svg { width: 16px; height: 16px; color: var(--color-text-placeholder); }
.btn-remove:hover { background: var(--color-danger); }
.btn-remove:hover svg { color: white; }

.add-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1px dashed var(--color-border-light);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: 14px;
  cursor: pointer;
}

.add-more:hover { border-color: var(--color-primary); color: var(--color-primary); }
.add-more svg { width: 16px; height: 16px; }

@media (max-width: 1200px) {
  .form-wrapper {
    grid-template-columns: 1fr;
  }
  .form-left {
    grid-column: 1;
  }
  .form-right {
    grid-column: 1;
  }
}

@media (max-width: 768px) {
  .page-header { flex-direction: column; gap: 16px; align-items: flex-start; }
  .header-actions { width: 100%; }
  .header-actions button { flex: 1; }
  .form-row { grid-template-columns: 1fr; }
}
</style>
