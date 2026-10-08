<template>
  <div class="business-flow-config">
    <div class="page-header">
      <h2>业务流程配置</h2>
      <div class="header-actions">
        <el-button @click="handleInitDefault" :loading="initializing">
          <el-icon><Setting /></el-icon>
          初始化常用业务
        </el-button>
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>
          新增业务
        </el-button>
      </div>
    </div>

    <!-- 说明卡片 -->
    <el-alert
      title="业务流程配置说明"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 16px"
    >
      <template #default>
        在此配置系统中各业务类型对应的审批流程。当业务触发审批时，系统将根据此配置自动选择对应的流程模板。
      </template>
    </el-alert>

    <!-- 业务-流程映射表格 -->
    <el-table :data="businessList" v-loading="loading" stripe>
      <el-table-column prop="businessKey" label="业务标识" min-width="150">
        <template #default="{ row }">
          <el-tag type="info">{{ row.businessKey }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="businessName" label="业务名称" min-width="150" />
      <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
      <el-table-column label="关联流程" min-width="200">
        <template #default="{ row }">
          <el-tag v-if="row.processDefinitionName" type="success">
            {{ row.processDefinitionName }}
          </el-tag>
          <el-tag v-else type="danger">未配置</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="流程版本" width="100">
        <template #default="{ row }">
          <span v-if="row.processDefinitionVersion">V{{ row.processDefinitionVersion }}</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
          <el-button
            :type="row.status === 1 ? 'warning' : 'success'"
            link
            @click="handleToggleStatus(row)"
          >
            {{ row.status === 1 ? '禁用' : '启用' }}
          </el-button>
          <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑业务配置' : '新增业务配置'"
      width="600px"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="业务标识" prop="businessKey">
          <el-input v-model="form.businessKey" placeholder="如: contract_approval" :disabled="isEdit" />
          <div class="form-tip">唯一标识，用于代码中调用</div>
        </el-form-item>
        <el-form-item label="业务名称" prop="businessName">
          <el-input v-model="form.businessName" placeholder="如: 合同审批" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" placeholder="业务描述" />
        </el-form-item>
        <el-form-item label="关联流程" prop="processDefinitionId">
          <el-select
            v-model="form.processDefinitionId"
            placeholder="请选择流程"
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
          <div class="form-tip">选择该业务对应的审批流程</div>
        </el-form-item>
        <el-form-item label="流程变量" prop="processVariables">
          <el-input
            v-model="form.processVariables"
            type="textarea"
            :rows="3"
            placeholder='{"key": "value"} (可选)'
          />
          <div class="form-tip">流程启动时的默认变量，JSON格式</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Setting } from '@element-plus/icons-vue'
import { getBusinessFlowList, saveBusinessFlow, deleteBusinessFlow, toggleBusinessFlowStatus, getProcessDefinitions } from '../api/index'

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
  { businessKey: 'contract_approval', businessName: '合同审批', description: '合同签订前的审批流程' },
  { businessKey: 'contract_template_approval', businessName: '合同模板审批', description: '合同模板的审批流程' },
  { businessKey: 'purchase_approval', businessName: '采购审批', description: '采购申请的审批流程' },
  { businessKey: 'payment_approval', businessName: '付款审批', description: '付款申请的审批流程' },
  { businessKey: 'expense_approval', businessName: '费用报销审批', description: '费用报销的审批流程' },
  { businessKey: 'leave_approval', businessName: '请假审批', description: '员工请假申请的审批流程' },
  { businessKey: 'overtime_approval', businessName: '加班审批', description: '员工加班申请的审批流程' },
  { businessKey: 'contract_renewal_approval', businessName: '合同续签审批', description: '合同到期续签的审批流程' },
  { businessKey: 'contract_termination_approval', businessName: '合同终止审批', description: '合同提前终止的审批流程' }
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
    { required: true, message: '请输入业务标识', trigger: 'blur' },
    { pattern: /^[a-z_][a-z0-9_]*$/, message: '只能包含小写字母、数字、下划线', trigger: 'blur' }
  ],
  businessName: [
    { required: true, message: '请输入业务名称', trigger: 'blur' }
  ],
  processDefinitionId: [
    { required: true, message: '请选择关联流程', trigger: 'change' }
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
      '将自动创建系统中常用的业务类型配置（已存在的不影响）。是否继续？',
      '初始化确认',
      { confirmButtonText: '确定', cancelButtonText: '取消', type: 'info' }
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
    ElMessage.success(`已添加 ${addedCount} 个业务类型配置`)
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
    ElMessage.success(isEdit.value ? '保存成功' : '添加成功')
    dialogVisible.value = false
    loadBusinessList()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
  } finally {
    submitting.value = false
  }
}

// 切换状态
const handleToggleStatus = async (row) => {
  const action = row.status === 1 ? '禁用' : '启用'
  try {
    await ElMessageBox.confirm(`确定要${action}该业务配置吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await toggleBusinessFlowStatus(row.id, row.status === 1 ? 0 : 1)
    ElMessage.success(`${action}成功`)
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
    await ElMessageBox.confirm('确定要删除该业务配置吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteBusinessFlow(row.id)
    ElMessage.success('删除成功')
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
