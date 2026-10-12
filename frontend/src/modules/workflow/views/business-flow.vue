<template>
  <div class="business-flow-config">
    <div class="page-header">
      <h2>{{ $t('workflow.businessFlow.title') }}</h2>
      <div class="header-actions">
        <el-button @click="handleInitDefault" :loading="initializing">
          <el-icon><Setting /></el-icon>
          {{ $t('workflow.businessFlow.initDefault') }}
        </el-button>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          {{ $t('workflow.businessFlow.addBusiness') }}
        </el-button>
      </div>
    </div>

    <!-- 说明卡片 -->
    <el-alert
      :title="$t('workflow.businessFlow.alertTitle')"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 16px"
    >
      <template #default>
        {{ $t('workflow.businessFlow.alertDesc') }}
      </template>
    </el-alert>

    <!-- 业务-流程映射表格 -->
    <el-table :data="businessList" v-loading="loading" stripe>
      <el-table-column prop="businessKey" :label="$t('workflow.businessFlow.businessKey')" min-width="150">
        <template #default="{ row }">
          <el-tag type="info">{{ row.businessKey }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="businessName" :label="$t('workflow.businessFlow.businessName')" min-width="150" />
      <el-table-column prop="description" :label="$t('workflow.messages.description')" min-width="200" show-overflow-tooltip />
      <el-table-column :label="$t('workflow.businessFlow.relatedProcess')" min-width="200">
        <template #default="{ row }">
          <el-tag v-if="row.processDefinitionName" type="success">
            {{ row.processDefinitionName }}
          </el-tag>
          <el-tag v-else type="danger"> {{ $t('workflow.messages.notConfigured') }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('workflow.businessFlow.processVersion')" width="100">
        <template #default="{ row }">
          <span v-if="row.processDefinitionVersion">V{{ row.processDefinitionVersion }}</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('workflow.messages.status')" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? $t('workflow.messages.enabled') : $t('workflow.messages.disabled') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('workflow.messages.actions')" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)"> {{ $t('workflow.messages.edit') }}</el-button>
          <el-button
            :type="row.status === 1 ? 'warning' : 'success'"
            link
            @click="handleToggleStatus(row)"
          >
            {{ row.status === 1 ? $t('workflow.businessFlow.disable') : $t('workflow.businessFlow.enable') }}
          </el-button>
          <el-button type="danger" link @click="handleDelete(row)"> {{ $t('workflow.messages.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? $t('workflow.businessFlow.editTitle') : $t('workflow.businessFlow.addTitle')"
      width="600px"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item :label="$t('workflow.businessFlow.businessKey')" prop="businessKey">
          <el-input v-model="form.businessKey" :placeholder="$t('workflow.businessFlow.businessKeyPlaceholder')" :disabled="isEdit" />
          <div class="form-tip">{{ $t('workflow.businessFlow.businessKeyTip') }}</div>
        </el-form-item>
        <el-form-item :label="$t('workflow.businessFlow.businessName')" prop="businessName">
          <el-input v-model="form.businessName" :placeholder="$t('workflow.businessFlow.businessNamePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('workflow.messages.description')" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" :placeholder="$t('workflow.businessFlow.descriptionPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('workflow.businessFlow.relatedProcess')" prop="processDefinitionId">
          <el-select
            v-model="form.processDefinitionId"
            :placeholder="$t('workflow.businessFlow.selectProcess')"
            filterable
            style="width: 100%"
            @focus="loadProcessDefinitions"
          >
            <el-option
              v-for="proc in processList"
              :key="proc.id"
              :label="proc.name"
              :value="proc.id"
            >
              <span>{{ proc.name }}</span>
              <span style="color: #999; font-size: 12px; margin-left: 10px">V{{ proc.version }}</span>
            </el-option>
          </el-select>
          <div class="form-tip">{{ $t('workflow.businessFlow.selectProcessTip') }}</div>
        </el-form-item>
        <el-form-item :label="$t('workflow.businessFlow.processVariables')" prop="processVariables">
          <el-input
            v-model="form.processVariables"
            type="textarea"
            :rows="3"
            :placeholder="$t('workflow.businessFlow.processVariablesPlaceholder')"
          />
          <div class="form-tip">{{ $t('workflow.businessFlow.processVariablesTip') }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false"> {{ $t('workflow.messages.cancel') }}</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting"> {{ $t('workflow.messages.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Setting } from '@element-plus/icons-vue'
import { getBusinessFlowList, saveBusinessFlow, deleteBusinessFlow, toggleBusinessFlowStatus, getProcessDefinitions } from '../api/index'

const { t } = useI18n()

const businessList = ref([])
const loading = ref(false)
const initializing = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitting = ref(false)
const processList = ref([])
const formRef = ref(null)

// 常用业务类型定义
const defaultBusinessTypes = [
  { businessKey: 'contract_approval', businessName: t('workflow.businessFlow.defaultTypes.contractApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractApproval.description') },
  { businessKey: 'contract_template_approval', businessName: t('workflow.businessFlow.defaultTypes.contractTemplateApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractTemplateApproval.description') },
  { businessKey: 'purchase_approval', businessName: t('workflow.businessFlow.defaultTypes.purchaseApproval.name'), description: t('workflow.businessFlow.defaultTypes.purchaseApproval.description') },
  { businessKey: 'payment_approval', businessName: t('workflow.businessFlow.defaultTypes.paymentApproval.name'), description: t('workflow.businessFlow.defaultTypes.paymentApproval.description') },
  { businessKey: 'expense_approval', businessName: t('workflow.businessFlow.defaultTypes.expenseApproval.name'), description: t('workflow.businessFlow.defaultTypes.expenseApproval.description') },
  { businessKey: 'leave_approval', businessName: t('workflow.businessFlow.defaultTypes.leaveApproval.name'), description: t('workflow.businessFlow.defaultTypes.leaveApproval.description') },
  { businessKey: 'overtime_approval', businessName: t('workflow.businessFlow.defaultTypes.overtimeApproval.name'), description: t('workflow.businessFlow.defaultTypes.overtimeApproval.description') },
  { businessKey: 'contract_renewal_approval', businessName: t('workflow.businessFlow.defaultTypes.contractRenewalApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractRenewalApproval.description') },
  { businessKey: 'contract_termination_approval', businessName: t('workflow.businessFlow.defaultTypes.contractTerminationApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractTerminationApproval.description') }
]

const form = reactive({
  id: null,
  businessKey: '',
  businessName: '',
  description: '',
  processDefinitionId: '',
  processVariables: '',
  status: 1
})

const rules = {
  businessKey: [
    { required: true, message: t('workflow.businessFlow.businessKeyRequired'), trigger: 'blur' },
    { pattern: /^[a-z_][a-z0-9_]*$/, message: t('workflow.businessFlow.businessKeyPattern'), trigger: 'blur' }
  ],
  businessName: [
    { required: true, message: t('workflow.businessFlow.businessNameRequired'), trigger: 'blur' }
  ],
  processDefinitionId: [
    { required: true, message: t('workflow.businessFlow.processRequired'), trigger: 'change' }
  ]
}

// 加载业务列表
const loadBusinessList = async () => {
  loading.value = true
  try {
    const res = await getBusinessFlowList()
    businessList.value = res.data || res || []
  } catch (error) {
    console.error('加载业务列表失败:', error)
    businessList.value = []
  } finally {
    loading.value = false
  }
}

// 加载流程定义列表
const loadProcessDefinitions = async () => {
  if (processList.value.length > 0) return
  try {
    const res = await getProcessDefinitions()
    processList.value = res.data || res || []
  } catch (error) {
    console.error('加载流程定义失败:', error)
    processList.value = []
  }
}

// 初始化常用业务类型
const handleInitDefault = async () => {
  try {
    await ElMessageBox.confirm(
      t('workflow.businessFlow.initConfirm'),
      t('workflow.businessFlow.initConfirmTitle'),
      { confirmButtonText: t('workflow.messages.confirm'), cancelButtonText: t('workflow.messages.cancel'), type: 'info' }
    )

    initializing.value = true
    let addedCount = 0

    for (const biz of defaultBusinessTypes) {
      // 检查是否已存在
      const exists = businessList.value.some(b => b.businessKey === biz.businessKey)
      if (!exists) {
        try {
          await saveBusinessFlow(null, {
            ...biz,
            processDefinitionId: '',
            processVariables: '',
            status: 0
          })
          addedCount++
        } catch (e) {
          console.error(`创建业务类型失败: ${biz.businessKey}`, e)
        }
      }
    }

    await loadBusinessList()
    ElMessage.success(t('workflow.businessFlow.initSuccess', { count: addedCount }))
  } catch (error) {
    if (error !== 'cancel') {
      console.error('初始化失败:', error)
    }
  } finally {
    initializing.value = false
  }
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  Object.assign(form, {
    id: null,
    businessKey: '',
    businessName: '',
    description: '',
    processDefinitionId: '',
    processVariables: '',
    status: 1
  })
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(form, {
    id: row.id,
    businessKey: row.businessKey,
    businessName: row.businessName,
    description: row.description || '',
    processDefinitionId: row.processDefinitionId,
    processVariables: row.processVariables || '',
    status: row.status
  })
  dialogVisible.value = true
}

// 提交
const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  submitting.value = true
  try {
    const data = {
      businessKey: form.businessKey,
      businessName: form.businessName,
      description: form.description,
      processDefinitionId: form.processDefinitionId,
      processVariables: form.processVariables,
      status: form.status
    }

    await saveBusinessFlow(form.id, data)
    ElMessage.success(isEdit.value ? t('workflow.messages.saveSuccess') : t('workflow.messages.addSuccess'))
    dialogVisible.value = false
    loadBusinessList()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(t('workflow.messages.saveFailed'))
  } finally {
    submitting.value = false
  }
}

// 切换状态
const handleToggleStatus = async (row) => {
  const disabling = row.status === 1
  try {
    await ElMessageBox.confirm(
      disabling ? t('workflow.businessFlow.disableConfirm') : t('workflow.businessFlow.enableConfirm'),
      t('workflow.messages.prompt'),
      {
        confirmButtonText: t('workflow.messages.confirm'),
        cancelButtonText: t('workflow.messages.cancel'),
        type: 'warning'
      }
    )
    await toggleBusinessFlowStatus(row.id, disabling ? 0 : 1)
    ElMessage.success(disabling ? t('workflow.businessFlow.disableSuccess') : t('workflow.businessFlow.enableSuccess'))
    loadBusinessList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('操作失败:', error)
    }
  }
}

// 删除
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(t('workflow.businessFlow.deleteConfirm'), t('workflow.messages.prompt'), {
      confirmButtonText: t('workflow.messages.confirm'),
      cancelButtonText: t('workflow.messages.cancel'),
      type: 'warning'
    })
    await deleteBusinessFlow(row.id)
    ElMessage.success(t('workflow.messages.deleteSuccess'))
    loadBusinessList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
    }
  }
}

onMounted(() => {
  loadBusinessList()
})
</script>

<style scoped>
.business-flow-config {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
