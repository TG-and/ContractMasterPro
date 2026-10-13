<template>
  <div class="process-mapping">
    <div class="process-mapping__header">
      <div>
        <h3 class="process-mapping__title">{{ t('processMapping.title') }}</h3>
        <p class="process-mapping__desc">{{ t('processMapping.desc') }}</p>
      </div>
      <div class="process-mapping__actions">
        <el-button :icon="Refresh" @click="loadAll">{{ t('common.refresh') }}</el-button>
      </div>
    </div>

    <el-row :gutter="16">
      <!-- 已部署流程定义 -->
      <el-col :xs="24" :lg="10">
        <el-card shadow="never" class="process-mapping__card">
          <template #header>
            <span class="process-mapping__card-title">{{ t('processMapping.definitions') }}</span>
          </template>
          <el-table
            :data="definitions"
            v-loading="defLoading"
            border
            stripe
            data-testid="process-definitions-table"
          >
            <el-table-column prop="key" :label="t('processMapping.definitionKey')" min-width="150" show-overflow-tooltip />
            <el-table-column prop="name" :label="t('processMapping.definitionName')" min-width="140" show-overflow-tooltip />
            <el-table-column prop="version" :label="t('processMapping.version')" width="80" align="center" />
            <el-table-column :label="t('processMapping.deployedStatus')" width="110" align="center">
              <template #default="{ row }">
                <el-tag :type="row.suspended ? 'warning' : 'success'" size="small">
                  {{ row.suspended ? t('processMapping.suspended') : t('processMapping.active') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="t('common.actions')" width="170" fixed="right">
              <template #default="{ row }">
                <el-button link type="primary" @click="previewXml(row)">{{ t('processMapping.viewXml') }}</el-button>
                <el-button
                  link
                  :type="row.suspended ? 'success' : 'warning'"
                  @click="toggleDefinition(row)"
                >
                  {{ row.suspended ? t('processMapping.activate') : t('processMapping.suspend') }}
                </el-button>
              </template>
            </el-table-column>
            <template #empty>{{ t('processMapping.emptyDefinitions') }}</template>
          </el-table>
        </el-card>
      </el-col>

      <!-- 业务映射 -->
      <el-col :xs="24" :lg="14">
        <el-card shadow="never" class="process-mapping__card">
          <template #header>
            <div class="process-mapping__card-header">
              <span class="process-mapping__card-title">{{ t('processMapping.mappings') }}</span>
              <el-button type="primary" :icon="Plus" data-testid="process-mapping-add" @click="openCreate">
                {{ t('processMapping.add') }}
              </el-button>
            </div>
          </template>
          <el-table
            :data="mappings"
            v-loading="loading"
            border
            stripe
            data-testid="process-mapping-table"
          >
            <el-table-column prop="bizType" :label="t('processMapping.bizType')" min-width="110" />
            <el-table-column prop="name" :label="t('processMapping.name')" min-width="140" show-overflow-tooltip />
            <el-table-column :label="t('processMapping.processDefinition')" min-width="170">
              <template #default="{ row }">
                <div class="process-mapping__key">{{ row.processDefinitionKey }}</div>
                <el-tag v-if="row.processDefinitionDeployed" size="small" type="info">
                  {{ t('processMapping.version') }} {{ row.processDefinitionVersion }}
                </el-tag>
                <el-tag v-else size="small" type="danger">{{ t('processMapping.notDeployed') }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="t('processMapping.defaultFlag')" width="110" align="center">
              <template #default="{ row }">
                <el-tag v-if="row.defaultFlag" type="success" size="small">
                  {{ t('processMapping.isDefault') }}
                </el-tag>
                <el-button
                  v-else
                  link
                  type="primary"
                  :data-testid="`process-mapping-setdefault-${row.id}`"
                  @click="setDefault(row)"
                >
                  {{ t('processMapping.setDefault') }}
                </el-button>
              </template>
            </el-table-column>
            <el-table-column :label="t('common.status')" width="100" align="center">
              <template #default="{ row }">
                <el-switch
                  :model-value="row.status === 1"
                  :data-testid="`process-mapping-status-${row.id}`"
                  @change="toggleStatus(row, $event)"
                />
              </template>
            </el-table-column>
            <el-table-column :label="t('common.actions')" width="130" fixed="right">
              <template #default="{ row }">
                <el-button link type="primary" @click="openEdit(row)">{{ t('common.edit') }}</el-button>
                <el-button link type="danger" @click="remove(row)">{{ t('common.delete') }}</el-button>
              </template>
            </el-table-column>
            <template #empty>{{ t('processMapping.emptyMappings') }}</template>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <!-- 映射编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? t('processMapping.edit') : t('processMapping.add')"
      width="640px"
      data-testid="process-mapping-dialog"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="130px">
        <el-form-item :label="t('processMapping.bizType')" prop="bizType">
          <el-input
            v-model="form.bizType"
            :placeholder="t('processMapping.bizTypePlaceholder')"
            maxlength="100"
            data-testid="process-mapping-biztype"
          />
        </el-form-item>
        <el-form-item :label="t('processMapping.name')" prop="name">
          <el-input
            v-model="form.name"
            :placeholder="t('processMapping.namePlaceholder')"
            maxlength="200"
            data-testid="process-mapping-name"
          />
        </el-form-item>
        <el-form-item :label="t('processMapping.processDefinition')" prop="processDefinitionKey">
          <el-select
            v-model="form.processDefinitionKey"
            :placeholder="t('processMapping.selectProcessDefinition')"
            style="width: 100%"
            data-testid="process-mapping-definition"
          >
            <el-option
              v-for="option in definitionOptions"
              :key="option.key"
              :label="option.label"
              :value="option.key"
            />
          </el-select>
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('processMapping.priority')" prop="priority">
              <el-input-number v-model="form.priority" :min="0" :max="9999" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('processMapping.defaultFlag')" prop="defaultFlag">
              <el-switch v-model="form.defaultFlag" data-testid="process-mapping-default" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('common.status')" prop="status">
              <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <span class="process-mapping__tip">{{ t('processMapping.priorityTip') }}</span>
          </el-col>
        </el-row>
        <el-form-item :label="t('common.description')" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" maxlength="500" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" :loading="saving" data-testid="process-mapping-submit" @click="submit">
          {{ t('common.confirm') }}
        </el-button>
      </template>
    </el-dialog>

    <!-- BPMN XML 只读预览 -->
    <el-dialog
      v-model="xmlVisible"
      :title="t('processMapping.xmlTitle')"
      width="760px"
      data-testid="process-mapping-xml-dialog"
    >
      <div v-loading="xmlLoading">
        <pre v-if="xmlContent" class="process-mapping__xml" data-testid="process-mapping-xml">{{ xmlContent }}</pre>
        <el-empty v-else :description="t('processMapping.xmlEmpty')" />
      </div>
      <template #footer>
        <el-button @click="xmlVisible = false">{{ t('common.close') }}</el-button>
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
  activateProcessDefinition,
  createProcessMapping,
  deleteProcessMapping,
  getProcessDefinitions,
  getProcessDefinitionBpmnXml,
  getProcessMappings,
  setProcessMappingDefault,
  suspendProcessDefinition,
  updateProcessMapping,
  updateProcessMappingStatus
} from '@/api/platform'

const { t } = useI18n()

const definitions = ref([])
const defLoading = ref(false)
const mappings = ref([])
const loading = ref(false)
const saving = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const formRef = ref(null)

const xmlVisible = ref(false)
const xmlLoading = ref(false)
const xmlContent = ref('')

const form = reactive({
  bizType: '',
  name: '',
  processDefinitionKey: '',
  description: '',
  priority: 100,
  defaultFlag: false,
  status: 1
})

/** 已部署流程定义按 key 去重（列表已按版本降序，首个即最新），供下拉选择 */
const definitionOptions = computed(() => {
  const seen = new Set()
  const options = []
  for (const def of definitions.value) {
    if (!def || !def.key || seen.has(def.key)) continue
    seen.add(def.key)
    options.push({ key: def.key, label: `${def.key} (v${def.version})` })
  }
  return options
})

/** 同一 bizType 下是否已有其它默认映射 */
function findDefaultConflict() {
  if (!form.defaultFlag) return null
  const biz = (form.bizType || '').trim().toLowerCase()
  if (!biz) return null
  return (
    mappings.value.find(
      (item) =>
        item.defaultFlag &&
        (item.bizType || '').trim().toLowerCase() === biz &&
        item.id !== editingId.value
    ) || null
  )
}

const rules = computed(() => ({
  bizType: [{ required: true, message: t('processMapping.bizTypeRequired'), trigger: 'blur' }],
  name: [{ required: true, message: t('processMapping.nameRequired'), trigger: 'blur' }],
  processDefinitionKey: [
    { required: true, message: t('processMapping.processDefinitionRequired'), trigger: 'change' }
  ],
  defaultFlag: [
    {
      validator: (rule, value, callback) => {
        if (findDefaultConflict()) {
          callback(new Error(t('processMapping.defaultConflict')))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}))

async function loadDefinitions() {
  defLoading.value = true
  try {
    const data = await getProcessDefinitions()
    definitions.value = Array.isArray(data) ? data : (data && data.content) || []
  } catch (e) {
    ElMessage.error(t('processMapping.definitionLoadFailed'))
  } finally {
    defLoading.value = false
  }
}

async function loadMappings() {
  loading.value = true
  try {
    const data = await getProcessMappings()
    mappings.value = Array.isArray(data) ? data : (data && data.content) || []
  } catch (e) {
    ElMessage.error(t('processMapping.loadFailed'))
  } finally {
    loading.value = false
  }
}

async function loadAll() {
  await Promise.all([loadDefinitions(), loadMappings()])
}

function resetForm() {
  form.bizType = ''
  form.name = ''
  form.processDefinitionKey = ''
  form.description = ''
  form.priority = 100
  form.defaultFlag = false
  form.status = 1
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
  form.bizType = row.bizType || ''
  form.name = row.name || ''
  form.processDefinitionKey = row.processDefinitionKey || ''
  form.description = row.description || ''
  form.priority = row.priority != null ? Number(row.priority) : 100
  form.defaultFlag = !!row.defaultFlag
  form.status = row.status != null ? Number(row.status) : 1
  dialogVisible.value = true
}

async function submit() {
  if (saving.value || !formRef.value) return
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  const conflict = findDefaultConflict()
  if (conflict) {
    ElMessage.error(t('processMapping.defaultConflict'))
    return
  }

  saving.value = true
  try {
    const payload = {
      bizType: form.bizType.trim(),
      name: form.name.trim(),
      processDefinitionKey: form.processDefinitionKey,
      description: form.description ? form.description.trim() : null,
      priority: form.priority == null ? 100 : form.priority,
      defaultFlag: form.defaultFlag,
      status: form.status
    }
    if (isEdit.value) {
      await updateProcessMapping(editingId.value, payload)
      ElMessage.success(t('processMapping.updateSuccess'))
    } else {
      await createProcessMapping(payload)
      ElMessage.success(t('processMapping.createSuccess'))
    }
    dialogVisible.value = false
    await loadMappings()
  } catch (e) {
    /* 错误消息已由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row, enabled) {
  try {
    await updateProcessMappingStatus(row.id, enabled ? 1 : 0)
    row.status = enabled ? 1 : 0
    ElMessage.success(t('processMapping.statusUpdateSuccess'))
  } catch (e) {
    await loadMappings()
  }
}

async function setDefault(row) {
  try {
    await setProcessMappingDefault(row.id)
    ElMessage.success(t('processMapping.setDefaultSuccess'))
    await loadMappings()
  } catch (e) {
    /* 冲突提示由请求拦截器给出 */
  }
}

async function remove(row) {
  try {
    await ElMessageBox.confirm(
      t('processMapping.deleteConfirm', { name: row.name }),
      t('common.warning'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteProcessMapping(row.id)
    ElMessage.success(t('processMapping.deleteSuccess'))
    await loadMappings()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

async function previewXml(row) {
  xmlVisible.value = true
  xmlLoading.value = true
  xmlContent.value = ''
  try {
    const data = await getProcessDefinitionBpmnXml(row.id)
    xmlContent.value = (data && data.bpmnXml) || ''
  } catch (e) {
    xmlVisible.value = false
  } finally {
    xmlLoading.value = false
  }
}

async function toggleDefinition(row) {
  try {
    if (row.suspended) {
      await activateProcessDefinition(row.id)
      ElMessage.success(t('processMapping.activateSuccess'))
    } else {
      await suspendProcessDefinition(row.id)
      ElMessage.success(t('processMapping.suspendSuccess'))
    }
    await loadDefinitions()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

onMounted(loadAll)

defineExpose({ loadAll })
</script>

<style scoped>
.process-mapping {
  padding: 4px 0;
}

.process-mapping__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.process-mapping__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.process-mapping__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  max-width: 760px;
}

.process-mapping__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.process-mapping__card {
  margin-bottom: 16px;
}

.process-mapping__card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.process-mapping__card-title {
  font-weight: 600;
  color: #1e293b;
}

.process-mapping__key {
  margin-bottom: 4px;
  word-break: break-all;
}

.process-mapping__tip {
  font-size: 12px;
  color: #94a3b8;
}

.process-mapping__xml {
  margin: 0;
  max-height: 480px;
  overflow: auto;
  padding: 12px;
  background: #0f172a;
  color: #e2e8f0;
  border-radius: 6px;
  font-size: 12px;
  line-height: 1.5;
  white-space: pre;
}
</style>
