<template>
  <div class="system-config">
    <div class="system-config__toolbar">
      <div class="system-config__filters">
        <el-select
          v-model="groupFilter"
          class="system-config__group-filter"
          clearable
          :placeholder="t('platform.settings.config.allGroups')"
          data-testid="settings-config-group-filter"
          @change="load"
        >
          <el-option v-for="group in groups" :key="group" :label="group" :value="group" />
        </el-select>
      </div>
      <div class="system-config__actions">
        <el-button :icon="Refresh" @click="reload">{{ t('common.refresh') }}</el-button>
        <el-button
          type="primary"
          :icon="Plus"
          data-testid="settings-config-add"
          @click="openCreate"
        >
          {{ t('platform.settings.config.add') }}
        </el-button>
      </div>
    </div>

    <el-table
      :data="list"
      v-loading="loading"
      border
      stripe
      data-testid="settings-config-table"
    >
      <el-table-column prop="configGroup" :label="t('platform.settings.config.group')" width="130" show-overflow-tooltip />
      <el-table-column prop="configKey" :label="t('platform.settings.config.key')" min-width="180" show-overflow-tooltip />
      <el-table-column prop="configName" :label="t('platform.settings.config.name')" min-width="140" show-overflow-tooltip />
      <el-table-column :label="t('platform.settings.config.value')" min-width="180">
        <template #default="{ row }">
          <span class="system-config__value">{{ displayValue(row) }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="t('platform.settings.config.valueType')" width="110" align="center">
        <template #default="{ row }">
          <el-tag size="small" type="info">{{ typeLabel(row.configType) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('platform.settings.config.builtin')" width="90" align="center">
        <template #default="{ row }">
          <el-tag v-if="row.builtin" size="small" data-testid="settings-config-builtin-tag">
            {{ t('platform.settings.config.builtin') }}
          </el-tag>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column :label="t('common.actions')" width="150" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">{{ t('common.edit') }}</el-button>
          <el-button link type="danger" @click="remove(row)">{{ t('common.delete') }}</el-button>
        </template>
      </el-table-column>
      <template #empty>{{ t('platform.settings.config.empty') }}</template>
    </el-table>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? t('platform.settings.config.edit') : t('platform.settings.config.add')"
      width="620px"
      data-testid="settings-config-dialog"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="110px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.config.key')" prop="configKey">
              <el-input
                v-model="form.configKey"
                :disabled="isEdit"
                maxlength="100"
                data-testid="settings-config-key"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.config.name')" prop="configName">
              <el-input
                v-model="form.configName"
                maxlength="200"
                data-testid="settings-config-name"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.config.group')" prop="configGroup">
              <el-select
                v-model="form.configGroup"
                filterable
                allow-create
                default-first-option
                class="system-config__full"
                :placeholder="t('platform.settings.config.groupPlaceholder')"
                data-testid="settings-config-group"
              >
                <el-option v-for="group in groups" :key="group" :label="group" :value="group" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.config.valueType')" prop="configType">
              <el-select
                v-model="form.configType"
                class="system-config__full"
                data-testid="settings-config-type"
                @change="handleTypeChange"
              >
                <el-option :label="t('platform.settings.config.typeString')" value="string" />
                <el-option :label="t('platform.settings.config.typeNumber')" value="number" />
                <el-option :label="t('platform.settings.config.typeBoolean')" value="boolean" />
                <el-option :label="t('platform.settings.config.typeJson')" value="json" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item :label="t('platform.settings.config.value')" prop="configValue">
          <el-switch
            v-if="form.configType === 'boolean'"
            v-model="form.configValue"
            active-value="true"
            inactive-value="false"
            data-testid="settings-config-value"
          />
          <el-input
            v-else-if="form.configType === 'json'"
            v-model="form.configValue"
            type="textarea"
            :rows="4"
            :placeholder="t('platform.settings.config.jsonPlaceholder')"
            data-testid="settings-config-value"
          />
          <el-input
            v-else
            v-model="form.configValue"
            :placeholder="t('platform.settings.config.valuePlaceholder')"
            data-testid="settings-config-value"
          />
        </el-form-item>
        <el-form-item :label="t('platform.settings.config.builtin')" prop="builtin">
          <el-switch v-model="form.builtin" :disabled="isEdit && originalBuiltin" />
        </el-form-item>
        <el-form-item :label="t('common.description')" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" maxlength="500" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button
          type="primary"
          :loading="saving"
          data-testid="settings-config-submit"
          @click="submit"
        >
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
  createSettingConfig,
  deleteSettingConfig,
  getSettingConfigGroups,
  getSettingConfigs,
  updateSettingConfig
} from '@/api/platform'

const { t } = useI18n()

const list = ref([])
const groups = ref([])
const groupFilter = ref('')
const loading = ref(false)
const saving = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const originalBuiltin = ref(false)
const formRef = ref(null)

const emptyForm = () => ({
  configKey: '',
  configName: '',
  configGroup: 'general',
  configType: 'string',
  configValue: '',
  description: '',
  builtin: false
})

const form = reactive(emptyForm())

const rules = computed(() => ({
  configKey: [{ validator: validateKey, trigger: 'blur' }],
  configName: [{ required: true, message: t('platform.settings.config.nameRequired'), trigger: 'blur' }],
  configValue: [{ validator: validateValue, trigger: ['blur', 'change'] }]
}))

function validateKey(rule, value, callback) {
  const key = (value || '').trim()
  if (!key) {
    callback(new Error(t('platform.settings.config.keyRequired')))
    return
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(key)) {
    callback(new Error(t('platform.settings.config.keyInvalid')))
    return
  }
  const duplicated = list.value.some((item) => item.configKey === key && item.id !== editingId.value)
  if (duplicated) {
    callback(new Error(t('platform.settings.config.keyExists')))
    return
  }
  callback()
}

function validateValue(rule, value, callback) {
  const raw = value === undefined || value === null ? '' : String(value).trim()
  if (!raw) {
    callback(new Error(t('platform.settings.config.valueRequired')))
    return
  }
  if (form.configType === 'number' && Number.isNaN(Number(raw))) {
    callback(new Error(t('platform.settings.config.numberInvalid')))
    return
  }
  if (form.configType === 'boolean' && raw !== 'true' && raw !== 'false') {
    callback(new Error(t('platform.settings.config.booleanInvalid')))
    return
  }
  if (form.configType === 'json') {
    try {
      JSON.parse(raw)
    } catch (e) {
      callback(new Error(t('platform.settings.config.jsonInvalid')))
      return
    }
  }
  callback()
}

function typeLabel(type) {
  switch ((type || '').toLowerCase()) {
    case 'number':
      return t('platform.settings.config.typeNumber')
    case 'boolean':
      return t('platform.settings.config.typeBoolean')
    case 'json':
      return t('platform.settings.config.typeJson')
    default:
      return t('platform.settings.config.typeString')
  }
}

function displayValue(row) {
  if (row.configValue === null || row.configValue === undefined || row.configValue === '') {
    return '-'
  }
  return row.configValue
}

async function loadGroups() {
  try {
    const data = await getSettingConfigGroups()
    groups.value = Array.isArray(data) ? data : []
  } catch (e) {
    groups.value = []
  }
}

async function load() {
  loading.value = true
  try {
    const params = groupFilter.value ? { group: groupFilter.value } : {}
    const data = await getSettingConfigs(params)
    list.value = Array.isArray(data) ? data : (data && data.content) || []
  } catch (e) {
    ElMessage.error(t('platform.settings.config.loadFailed'))
  } finally {
    loading.value = false
  }
}

async function reload() {
  await Promise.all([load(), loadGroups()])
}

function resetForm() {
  Object.assign(form, emptyForm())
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  originalBuiltin.value = false
  resetForm()
  dialogVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  editingId.value = row.id
  originalBuiltin.value = !!row.builtin
  form.configKey = row.configKey || ''
  form.configName = row.configName || ''
  form.configGroup = row.configGroup || 'general'
  form.configType = (row.configType || 'string').toLowerCase()
  form.configValue = row.configValue === null || row.configValue === undefined ? '' : String(row.configValue)
  form.description = row.description || ''
  form.builtin = !!row.builtin
  dialogVisible.value = true
}

function handleTypeChange(type) {
  if (type === 'boolean') {
    form.configValue = form.configValue === 'true' ? 'true' : 'false'
  } else if (type === 'json') {
    form.configValue = ''
  } else {
    form.configValue = ''
  }
}

async function submit() {
  if (saving.value || !formRef.value) return
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  saving.value = true
  try {
    const payload = {
      configKey: form.configKey.trim(),
      configName: form.configName.trim(),
      configGroup: form.configGroup ? form.configGroup.trim() : 'general',
      configType: form.configType,
      configValue: form.configValue,
      description: form.description ? form.description.trim() : null,
      builtin: form.builtin,
      status: 1
    }
    if (isEdit.value) {
      await updateSettingConfig(editingId.value, payload)
      ElMessage.success(t('platform.settings.config.updateSuccess'))
    } else {
      await createSettingConfig(payload)
      ElMessage.success(t('platform.settings.config.createSuccess'))
    }
    dialogVisible.value = false
    await reload()
  } catch (e) {
    /* 错误消息由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function remove(row) {
  if (row.builtin) {
    ElMessage.warning(t('platform.settings.config.builtinCannotDelete'))
    return
  }
  try {
    await ElMessageBox.confirm(
      t('platform.settings.config.deleteConfirm', { key: row.configKey }),
      t('common.warning'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteSettingConfig(row.id)
    ElMessage.success(t('platform.settings.config.deleteSuccess'))
    await reload()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

onMounted(reload)

defineExpose({ reload })
</script>

<style scoped>
.system-config__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.system-config__filters {
  display: flex;
  gap: 8px;
}

.system-config__group-filter {
  width: 220px;
}

.system-config__actions {
  display: flex;
  gap: 8px;
}

.system-config__full {
  width: 100%;
}

.system-config__value {
  word-break: break-all;
  color: #475569;
}
</style>
