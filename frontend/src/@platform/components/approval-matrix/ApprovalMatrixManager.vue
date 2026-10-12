<template>
  <div class="approval-matrix">
    <div class="approval-matrix__header">
      <div>
        <h3 class="approval-matrix__title">{{ t('approvalMatrix.title') }}</h3>
        <p class="approval-matrix__desc">{{ t('approvalMatrix.desc') }}</p>
      </div>
      <div class="approval-matrix__actions">
        <el-button :icon="Refresh" @click="load">{{ t('common.refresh') }}</el-button>
        <el-button type="primary" :icon="Plus" data-testid="approval-matrix-add" @click="openCreate">
          {{ t('approvalMatrix.add') }}
        </el-button>
      </div>
    </div>

    <el-table :data="list" v-loading="loading" border stripe data-testid="approval-matrix-table">
      <el-table-column prop="name" :label="t('approvalMatrix.name')" min-width="160" show-overflow-tooltip />
      <el-table-column :label="t('approvalMatrix.condition')" min-width="280">
        <template #default="{ row }">
          <div class="approval-matrix__conditions">
            <el-tag size="small" type="info">{{ row.bizType || t('approvalMatrix.anyBizType') }}</el-tag>
            <el-tag size="small" type="info">{{ amountText(row) }}</el-tag>
            <el-tag size="small" type="info">
              {{ row.deptId != null ? t('approvalMatrix.deptSummary', { id: row.deptId }) : t('approvalMatrix.anyDept') }}
            </el-tag>
            <el-tag size="small" type="info">{{ row.jurisdiction || t('approvalMatrix.anyJurisdiction') }}</el-tag>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="priority" :label="t('approvalMatrix.priority')" width="110" align="center" />
      <el-table-column :label="t('approvalMatrix.nodeCount')" width="100" align="center">
        <template #default="{ row }">{{ (row.nodes || []).length }}</template>
      </el-table-column>
      <el-table-column :label="t('common.status')" width="120" align="center">
        <template #default="{ row }">
          <el-switch
            :model-value="row.status === 1"
            :data-testid="`approval-matrix-status-${row.id}`"
            @change="toggleStatus(row, $event)"
          />
        </template>
      </el-table-column>
      <el-table-column :label="t('common.actions')" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">{{ t('common.edit') }}</el-button>
          <el-button link type="danger" @click="remove(row)">{{ t('common.delete') }}</el-button>
        </template>
      </el-table-column>
      <template #empty>{{ t('common.noData') }}</template>
    </el-table>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? t('approvalMatrix.edit') : t('approvalMatrix.add')"
      width="860px"
      data-testid="approval-matrix-dialog"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.name')" prop="name">
              <el-input v-model="form.name" :placeholder="t('approvalMatrix.namePlaceholder')" maxlength="200" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.bizType')" prop="bizType">
              <el-input v-model="form.bizType" :placeholder="t('approvalMatrix.bizTypePlaceholder')" maxlength="100" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.deptId')" prop="deptId">
              <el-input-number
                v-model="form.deptId"
                :min="1"
                :controls="false"
                :placeholder="t('approvalMatrix.deptPlaceholder')"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.jurisdiction')" prop="jurisdiction">
              <el-input v-model="form.jurisdiction" :placeholder="t('approvalMatrix.jurisdictionPlaceholder')" maxlength="100" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.amountMin')" prop="amountMin">
              <el-input-number v-model="form.amountMin" :min="0" :precision="2" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.amountMax')" prop="amountMax">
              <el-input-number v-model="form.amountMax" :min="0" :precision="2" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('approvalMatrix.priority')" prop="priority">
              <el-input-number v-model="form.priority" :min="0" :max="9999" :controls="false" style="width: 100%" />
              <span class="approval-matrix__tip">{{ t('approvalMatrix.priorityTip') }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('common.status')" prop="status">
              <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item :label="t('common.description')" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" maxlength="500" />
        </el-form-item>

        <el-divider content-position="left">{{ t('approvalMatrix.nodes') }}</el-divider>
        <div class="approval-matrix__nodes" data-testid="approval-matrix-nodes">
          <div v-for="(node, index) in form.nodes" :key="index" class="approval-matrix__node-row">
            <span class="approval-matrix__seq">{{ index + 1 }}</span>
            <el-select v-model="node.approverType" style="width: 150px">
              <el-option :label="t('approvalMatrix.typeRole')" value="ROLE" />
              <el-option :label="t('approvalMatrix.typeUser')" value="USER" />
              <el-option :label="t('approvalMatrix.typeDeptLeader')" value="DEPT_LEADER" />
            </el-select>
            <el-input
              v-model="node.approverValue"
              class="approval-matrix__node-value"
              :placeholder="node.approverType === 'DEPT_LEADER'
                ? t('approvalMatrix.deptPlaceholder')
                : t('approvalMatrix.approverValuePlaceholder')"
              maxlength="100"
            />
            <el-input
              v-model="node.displayName"
              style="width: 160px"
              :placeholder="t('approvalMatrix.displayNamePlaceholder')"
              maxlength="200"
            />
            <el-button link :disabled="index === 0" @click="moveNode(index, -1)">{{ t('approvalMatrix.moveUp') }}</el-button>
            <el-button
              link
              :disabled="index === form.nodes.length - 1"
              @click="moveNode(index, 1)"
            >{{ t('approvalMatrix.moveDown') }}</el-button>
            <el-button link type="danger" @click="removeNode(index)">{{ t('common.delete') }}</el-button>
          </div>
          <el-button link type="primary" :icon="Plus" data-testid="approval-matrix-add-node" @click="addNode">
            {{ t('approvalMatrix.addNode') }}
          </el-button>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" :loading="saving" data-testid="approval-matrix-submit" @click="submit">
          {{ t('common.confirm') }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh } from '@element-plus/icons-vue'
import {
  createApprovalMatrixRule,
  deleteApprovalMatrixRule,
  getApprovalMatrixRules,
  updateApprovalMatrixRule,
  updateApprovalMatrixStatus
} from '@/api/platform'

const { t } = useI18n()

const list = ref([])
const loading = ref(false)
const saving = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const formRef = ref(null)

const emptyNode = () => ({ approverType: 'ROLE', approverValue: '', displayName: '' })

const form = reactive({
  name: '',
  bizType: '',
  deptId: null,
  amountMin: null,
  amountMax: null,
  jurisdiction: '',
  priority: 100,
  status: 1,
  description: '',
  nodes: [emptyNode()]
})

const rules = computed(() => ({
  name: [{ required: true, message: t('approvalMatrix.nameRequired'), trigger: 'blur' }],
  amountMax: [
    {
      validator: (rule, value, callback) => {
        if (form.amountMin != null && value != null && Number(form.amountMin) > Number(value)) {
          callback(new Error(t('approvalMatrix.amountRangeInvalid')))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}))

async function load() {
  loading.value = true
  try {
    const data = await getApprovalMatrixRules()
    list.value = Array.isArray(data) ? data : (data && data.content) || []
  } catch (e) {
    ElMessage.error(t('approvalMatrix.loadFailed'))
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.name = ''
  form.bizType = ''
  form.deptId = null
  form.amountMin = null
  form.amountMax = null
  form.jurisdiction = ''
  form.priority = 100
  form.status = 1
  form.description = ''
  form.nodes = [emptyNode()]
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  editingId.value = row.id
  form.name = row.name || ''
  form.bizType = row.bizType || ''
  form.deptId = row.deptId != null ? Number(row.deptId) : null
  form.amountMin = row.amountMin != null ? Number(row.amountMin) : null
  form.amountMax = row.amountMax != null ? Number(row.amountMax) : null
  form.jurisdiction = row.jurisdiction || ''
  form.priority = row.priority != null ? Number(row.priority) : 100
  form.status = row.status != null ? Number(row.status) : 1
  form.description = row.description || ''
  form.nodes = (row.nodes || []).map((node) => ({
    approverType: node.approverType || 'ROLE',
    approverValue: node.approverValue || '',
    displayName: node.displayName || ''
  }))
  if (form.nodes.length === 0) {
    form.nodes = [emptyNode()]
  }
  dialogVisible.value = true
}

function addNode() {
  form.nodes.push(emptyNode())
}

function removeNode(index) {
  if (form.nodes.length <= 1) {
    ElMessage.warning(t('approvalMatrix.atLeastOneNode'))
    return
  }
  form.nodes.splice(index, 1)
}

function moveNode(index, delta) {
  const target = index + delta
  if (target < 0 || target >= form.nodes.length) return
  const [node] = form.nodes.splice(index, 1)
  form.nodes.splice(target, 0, node)
}

function validateNodes() {
  if (!form.nodes.length) {
    ElMessage.warning(t('approvalMatrix.atLeastOneNode'))
    return false
  }
  for (const node of form.nodes) {
    if (node.approverType !== 'DEPT_LEADER' && (!node.approverValue || !node.approverValue.trim())) {
      ElMessage.warning(t('approvalMatrix.approverValueRequired'))
      return false
    }
  }
  return true
}

function buildPayload() {
  return {
    name: form.name.trim(),
    bizType: form.bizType ? form.bizType.trim() : null,
    deptId: form.deptId || null,
    amountMin: form.amountMin,
    amountMax: form.amountMax,
    jurisdiction: form.jurisdiction ? form.jurisdiction.trim() : null,
    priority: form.priority == null ? 100 : form.priority,
    status: form.status,
    description: form.description ? form.description.trim() : null,
    nodes: form.nodes.map((node, index) => ({
      seq: index + 1,
      approverType: node.approverType,
      approverValue: node.approverValue ? node.approverValue.trim() : null,
      displayName: node.displayName ? node.displayName.trim() : null
    }))
  }
}

async function submit() {
  if (saving.value || !formRef.value) return
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  if (!validateNodes()) return

  saving.value = true
  try {
    const payload = buildPayload()
    if (isEdit.value) {
      await updateApprovalMatrixRule(editingId.value, payload)
      ElMessage.success(t('approvalMatrix.updateSuccess'))
    } else {
      await createApprovalMatrixRule(payload)
      ElMessage.success(t('approvalMatrix.createSuccess'))
    }
    dialogVisible.value = false
    await load()
  } catch (e) {
    /* 错误消息已由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row, enabled) {
  try {
    await updateApprovalMatrixStatus(row.id, enabled ? 1 : 0)
    row.status = enabled ? 1 : 0
    ElMessage.success(t('approvalMatrix.statusUpdateSuccess'))
  } catch (e) {
    await load()
  }
}

async function remove(row) {
  try {
    await ElMessageBox.confirm(
      t('approvalMatrix.deleteConfirm', { name: row.name }),
      t('common.warning'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteApprovalMatrixRule(row.id)
    ElMessage.success(t('approvalMatrix.deleteSuccess'))
    await load()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

function amountText(row) {
  if (row.amountMin == null && row.amountMax == null) {
    return t('approvalMatrix.anyAmount')
  }
  const min = row.amountMin == null ? t('approvalMatrix.unlimited') : row.amountMin
  const max = row.amountMax == null ? t('approvalMatrix.unlimited') : row.amountMax
  return `${min} ~ ${max}`
}

onMounted(load)

defineExpose({ load })
</script>

<style scoped>
.approval-matrix {
  padding: 4px 0;
}

.approval-matrix__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.approval-matrix__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.approval-matrix__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  max-width: 720px;
}

.approval-matrix__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.approval-matrix__conditions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.approval-matrix__tip {
  margin-left: 12px;
  font-size: 12px;
  color: #94a3b8;
}

.approval-matrix__nodes {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.approval-matrix__node-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.approval-matrix__node-value {
  flex: 1;
  min-width: 140px;
}

.approval-matrix__seq {
  width: 22px;
  text-align: center;
  color: #64748b;
  font-size: 13px;
}
</style>
