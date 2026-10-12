<template>
  <div class="notification-template">
    <div class="notification-template__toolbar">
      <el-select
        v-model="localeFilter"
        class="notification-template__locale-filter"
        clearable
        :placeholder="t('platform.settings.template.allLocales')"
        data-testid="settings-template-locale-filter"
        @change="load"
      >
        <el-option label="zh-CN" value="zh-CN" />
        <el-option label="en-US" value="en-US" />
      </el-select>
      <div class="notification-template__actions">
        <el-button :icon="Refresh" @click="load">{{ t('common.refresh') }}</el-button>
        <el-button
          type="primary"
          :icon="Plus"
          data-testid="settings-template-add"
          @click="openCreate"
        >
          {{ t('platform.settings.template.add') }}
        </el-button>
      </div>
    </div>

    <el-table
      :data="list"
      v-loading="loading"
      border
      stripe
      data-testid="settings-template-table"
    >
      <el-table-column prop="templateKey" :label="t('platform.settings.template.key')" min-width="180" show-overflow-tooltip />
      <el-table-column :label="t('platform.settings.template.locale')" width="100" align="center">
        <template #default="{ row }">
          <el-tag size="small" type="info">{{ row.locale }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="titleTemplate" :label="t('platform.settings.template.titleTemplate')" min-width="200" show-overflow-tooltip />
      <el-table-column :label="t('platform.settings.template.placeholders')" min-width="180">
        <template #default="{ row }">
          <el-tag
            v-for="placeholder in row.placeholders || []"
            :key="placeholder"
            size="small"
            class="notification-template__placeholder"
          >
            {{ placeholder }}
          </el-tag>
          <span v-if="!row.placeholders || row.placeholders.length === 0" class="notification-template__muted">
            {{ t('platform.settings.template.noPlaceholders') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column :label="t('common.status')" width="90" align="center">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? t('common.enabled') : t('common.disabled') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('common.actions')" width="150" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">{{ t('common.edit') }}</el-button>
          <el-button link type="danger" @click="remove(row)">{{ t('common.delete') }}</el-button>
        </template>
      </el-table-column>
      <template #empty>{{ t('platform.settings.template.empty') }}</template>
    </el-table>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? t('platform.settings.template.edit') : t('platform.settings.template.add')"
      width="720px"
      data-testid="settings-template-dialog"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.template.key')" prop="templateKey">
              <el-input
                v-model="form.templateKey"
                :placeholder="t('platform.settings.template.keyPlaceholder')"
                maxlength="100"
                data-testid="settings-template-key"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item :label="t('platform.settings.template.locale')" prop="locale">
              <el-select
                v-model="form.locale"
                class="notification-template__full"
                data-testid="settings-template-locale"
              >
                <el-option label="zh-CN" value="zh-CN" />
                <el-option label="en-US" value="en-US" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item :label="t('platform.settings.template.titleTemplate')" prop="titleTemplate">
          <el-input
            v-model="form.titleTemplate"
            :placeholder="t('platform.settings.template.titlePlaceholder')"
            maxlength="500"
            data-testid="settings-template-title"
          />
        </el-form-item>
        <el-form-item :label="t('platform.settings.template.bodyTemplate')" prop="bodyTemplate">
          <el-input
            v-model="form.bodyTemplate"
            type="textarea"
            :rows="4"
            :placeholder="t('platform.settings.template.bodyPlaceholder')"
            data-testid="settings-template-body"
          />
        </el-form-item>
        <el-form-item :label="t('platform.settings.template.placeholders')">
          <div class="notification-template__placeholder-list" data-testid="settings-template-placeholders">
            <el-tag
              v-for="placeholder in usedPlaceholders"
              :key="placeholder"
              size="small"
              class="notification-template__placeholder"
            >
              {{ placeholder }}
            </el-tag>
            <span v-if="usedPlaceholders.length === 0" class="notification-template__muted">
              {{ t('platform.settings.template.noPlaceholders') }}
            </span>
          </div>
        </el-form-item>
        <el-divider content-position="left">{{ t('platform.settings.template.preview') }}</el-divider>
        <el-form-item :label="t('platform.settings.template.previewVariables')">
          <el-input
            v-model="previewVariables"
            type="textarea"
            :rows="3"
            data-testid="settings-template-preview-variables"
          />
        </el-form-item>
        <el-form-item :label="t('platform.settings.template.previewResult')">
          <div class="notification-template__preview" data-testid="settings-template-preview-result">
            <template v-if="previewResult">
              <div class="notification-template__preview-title">{{ previewResult.title }}</div>
              <div class="notification-template__preview-body">{{ previewResult.body }}</div>
            </template>
            <span v-else class="notification-template__muted">-</span>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button
            :loading="previewing"
            data-testid="settings-template-preview-btn"
            @click="preview"
          >
            {{ t('platform.settings.template.preview') }}
          </el-button>
        </el-form-item>
        <el-form-item :label="t('common.status')" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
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
          data-testid="settings-template-submit"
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
  createNotificationTemplate,
  deleteNotificationTemplate,
  getNotificationTemplates,
  renderNotificationTemplate,
  updateNotificationTemplate
} from '@/api/platform'

const { t } = useI18n()

const DEFAULT_PREVIEW_VARIABLES = JSON.stringify(
  { businessKey: '示例业务', amount: '1000' },
  null,
  2
)

const list = ref([])
const localeFilter = ref('')
const loading = ref(false)
const saving = ref(false)
const previewing = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const formRef = ref(null)
const previewVariables = ref(DEFAULT_PREVIEW_VARIABLES)
const previewResult = ref(null)

const emptyForm = () => ({
  templateKey: '',
  locale: 'zh-CN',
  titleTemplate: '',
  bodyTemplate: '',
  description: '',
  status: 1
})

const form = reactive(emptyForm())

const rules = computed(() => ({
  templateKey: [{ required: true, message: t('platform.settings.template.keyRequired'), trigger: 'blur' }],
  locale: [{ required: true, message: t('platform.settings.template.localeRequired'), trigger: 'change' }],
  titleTemplate: [{ required: true, message: t('platform.settings.template.titleRequired'), trigger: 'blur' }],
  bodyTemplate: [{ required: true, message: t('platform.settings.template.bodyRequired'), trigger: 'blur' }]
}))

/** 客户端占位符提取（与后端 TemplateRenderer 语法一致） */
const usedPlaceholders = computed(() => {
  const keys = new Set()
  const template = (content) => {
    if (!content) return
    const regex = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g
    let match
    while ((match = regex.exec(content)) !== null) {
      keys.add(match[1])
    }
  }
  template(form.titleTemplate)
  template(form.bodyTemplate)
  return Array.from(keys)
})

async function load() {
  loading.value = true
  try {
    const params = localeFilter.value ? { locale: localeFilter.value } : {}
    const data = await getNotificationTemplates(params)
    list.value = Array.isArray(data) ? data : (data && data.content) || []
  } catch (e) {
    ElMessage.error(t('platform.settings.template.loadFailed'))
  } finally {
    loading.value = false
  }
}

function resetForm() {
  Object.assign(form, emptyForm())
  previewVariables.value = DEFAULT_PREVIEW_VARIABLES
  previewResult.value = null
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
  form.templateKey = row.templateKey || ''
  form.locale = row.locale || 'zh-CN'
  form.titleTemplate = row.titleTemplate || ''
  form.bodyTemplate = row.bodyTemplate || ''
  form.description = row.description || ''
  form.status = row.status === 0 ? 0 : 1
  previewVariables.value = DEFAULT_PREVIEW_VARIABLES
  previewResult.value = null
  dialogVisible.value = true
}

async function preview() {
  let variables
  try {
    variables = previewVariables.value ? JSON.parse(previewVariables.value) : {}
  } catch (e) {
    ElMessage.warning(t('platform.settings.template.variablesInvalid'))
    return
  }
  previewing.value = true
  try {
    const data = await renderNotificationTemplate({
      titleTemplate: form.titleTemplate,
      bodyTemplate: form.bodyTemplate,
      variables
    })
    previewResult.value = data || null
  } catch (e) {
    ElMessage.error(t('platform.settings.template.previewFailed'))
  } finally {
    previewing.value = false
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
      templateKey: form.templateKey.trim(),
      locale: form.locale,
      titleTemplate: form.titleTemplate.trim(),
      bodyTemplate: form.bodyTemplate,
      description: form.description ? form.description.trim() : null,
      status: form.status
    }
    if (isEdit.value) {
      await updateNotificationTemplate(editingId.value, payload)
      ElMessage.success(t('platform.settings.template.updateSuccess'))
    } else {
      await createNotificationTemplate(payload)
      ElMessage.success(t('platform.settings.template.createSuccess'))
    }
    dialogVisible.value = false
    await load()
  } catch (e) {
    /* 错误消息由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function remove(row) {
  try {
    await ElMessageBox.confirm(
      t('platform.settings.template.deleteConfirm', { key: row.templateKey }),
      t('common.warning'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteNotificationTemplate(row.id)
    ElMessage.success(t('platform.settings.template.deleteSuccess'))
    await load()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

onMounted(load)

defineExpose({ load })
</script>

<style scoped>
.notification-template__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.notification-template__locale-filter {
  width: 200px;
}

.notification-template__actions {
  display: flex;
  gap: 8px;
}

.notification-template__full {
  width: 100%;
}

.notification-template__placeholder {
  margin-right: 6px;
}

.notification-template__placeholder-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.notification-template__muted {
  color: #94a3b8;
}

.notification-template__preview {
  width: 100%;
  min-height: 48px;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #f8fafc;
}

.notification-template__preview-title {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 6px;
}

.notification-template__preview-body {
  color: #475569;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
