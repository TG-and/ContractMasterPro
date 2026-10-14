<template>
  <div class="template-mgmt" data-testid="template-page">
    <div class="template-mgmt__header">
      <div>
        <h3 class="template-mgmt__title">{{ t('templateMgmt.title') }}</h3>
        <p class="template-mgmt__desc">{{ t('templateMgmt.desc') }}</p>
      </div>
      <div class="template-mgmt__actions">
        <el-button :icon="Refresh" @click="reloadAll">{{ t('templateMgmt.refresh') }}</el-button>
        <el-button type="primary" :icon="Plus" data-testid="template-add" @click="openMasterCreate">
          {{ t('templateMgmt.addMaster') }}
        </el-button>
      </div>
    </div>

    <div class="template-mgmt__body">
      <!-- 左侧：主模板列表 -->
      <aside class="template-mgmt__aside">
        <div class="template-master-filters">
          <el-input
            v-model="masterFilters.keyword"
            class="template-master-keyword"
            :placeholder="t('templateMgmt.keywordPlaceholder')"
            clearable
            @keyup.enter="applyMasterFilters"
          />
          <el-button type="primary" data-testid="template-master-search" @click="applyMasterFilters">
            {{ t('templateMgmt.search') }}
          </el-button>
          <el-button data-testid="template-master-reset" @click="resetMasterFilters">
            {{ t('templateMgmt.reset') }}
          </el-button>
        </div>

        <el-table
          :data="masters"
          v-loading="masterLoading"
          border
          stripe
          highlight-current-row
          class="template-master-table"
          data-testid="template-master-table"
          @current-change="onMasterSelect"
        >
          <el-table-column prop="code" :label="t('templateMgmt.code')" width="150" show-overflow-tooltip />
          <el-table-column prop="name" :label="t('templateMgmt.name')" min-width="150" show-overflow-tooltip />
          <el-table-column
            prop="category"
            :label="t('templateMgmt.category')"
            width="110"
            show-overflow-tooltip
          />
          <el-table-column :label="t('templateMgmt.baselineVersion')" width="90" align="center">
            <template #default="{ row }">v{{ row.baselineVersionNo }}</template>
          </el-table-column>
          <el-table-column :label="t('templateMgmt.status')" width="90" align="center">
            <template #default="{ row }">
              <el-switch
                class="template-master-status-switch"
                :model-value="row.status === 1"
                @click.stop
                @change="toggleMasterStatus(row, $event)"
              />
            </template>
          </el-table-column>
          <el-table-column :label="t('templateMgmt.actions')" width="150" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" class="template-master-edit" @click.stop="openMasterEdit(row)">
                {{ t('templateMgmt.editMaster') }}
              </el-button>
              <el-button link type="danger" class="template-master-delete" @click.stop="removeMaster(row)">
                {{ t('templateMgmt.deleteMaster') }}
              </el-button>
            </template>
          </el-table-column>
          <template #empty>{{ t('templateMgmt.mastersEmpty') }}</template>
        </el-table>

        <div class="template-mgmt__pagination">
          <el-pagination
            v-model:current-page="masterPage"
            v-model:page-size="masterPageSize"
            :page-sizes="[10, 20, 50]"
            :total="masterTotal"
            layout="total, prev, pager, next"
            @current-change="loadMasters"
          />
        </div>
      </aside>

      <!-- 右侧：locale 变体 + 解析预览 -->
      <section class="template-mgmt__main">
        <div v-if="!selectedMaster" class="template-mgmt__placeholder" data-testid="template-select-hint">
          <el-empty :description="t('templateMgmt.selectMasterHint')" />
        </div>

        <template v-else>
          <div class="template-variant__head">
            <div class="template-variant__title">
              <span>{{ t('templateMgmt.variantsTitle') }}</span>
              <el-tag size="small" type="info">{{ selectedMaster.code }}</el-tag>
            </div>
            <el-button type="primary" :icon="Plus" data-testid="template-variant-add" @click="openVariantCreate">
              {{ t('templateMgmt.addVariant') }}
            </el-button>
          </div>

          <el-table
            :data="variants"
            v-loading="variantLoading"
            border
            stripe
            class="template-variant-table"
            data-testid="template-variant-table"
          >
            <el-table-column :label="t('templateMgmt.locale')" width="110" align="center">
              <template #default="{ row }">
                <el-tag size="small" type="info">{{ row.locale }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="title" :label="t('templateMgmt.variantTitle')" min-width="180" show-overflow-tooltip />
            <el-table-column :label="t('templateMgmt.status')" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="statusTagType(row.status)" size="small">{{ statusLabel(row.status) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="t('templateMgmt.version')" width="80" align="center">
              <template #default="{ row }">v{{ row.versionNo }}</template>
            </el-table-column>
            <el-table-column :label="t('templateMgmt.updateTime')" width="170" align="center">
              <template #default="{ row }">{{ formatTime(row.updateTime) }}</template>
            </el-table-column>
            <el-table-column :label="t('templateMgmt.actions')" width="260" fixed="right">
              <template #default="{ row }">
                <el-button link type="primary" class="template-variant-edit" @click="openVariantEdit(row)">
                  {{ t('templateMgmt.editVariant') }}
                </el-button>
                <el-button
                  v-if="row.status !== 1"
                  link
                  type="success"
                  class="template-variant-enable"
                  @click="changeVariantStatus(row, 1)"
                >
                  {{ t('templateMgmt.enable') }}
                </el-button>
                <el-button
                  v-else
                  link
                  type="warning"
                  class="template-variant-disable"
                  @click="changeVariantStatus(row, 0)"
                >
                  {{ t('templateMgmt.disable') }}
                </el-button>
                <el-button link type="primary" class="template-variant-history" @click="openHistory(row)">
                  {{ t('templateMgmt.history') }}
                </el-button>
                <el-button link type="danger" class="template-variant-delete" @click="removeVariant(row)">
                  {{ t('templateMgmt.deleteVariant') }}
                </el-button>
              </template>
            </el-table-column>
            <template #empty>{{ t('templateMgmt.variantsEmpty') }}</template>
          </el-table>

          <!-- 解析预览 -->
          <div class="template-resolver">
            <div class="template-resolver__head">
              <span class="template-resolver__title">{{ t('templateMgmt.resolverTitle') }}</span>
              <span class="template-resolver__desc">{{ t('templateMgmt.resolverDesc') }}</span>
            </div>
            <div class="template-resolver__controls">
              <el-select
                v-model="resolverLocale"
                class="template-resolve-locale"
                :placeholder="t('templateMgmt.resolverLocale')"
                style="width: 180px"
              >
                <el-option v-for="item in LOCALE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
              <el-button type="primary" data-testid="template-resolve-btn" @click="doResolve">
                {{ t('templateMgmt.resolverAction') }}
              </el-button>
            </div>

            <div v-if="resolveResult" class="template-resolver__result" data-testid="template-resolve-result">
              <el-alert
                :type="resolveResult.fallback ? 'warning' : 'success'"
                :closable="false"
                show-icon
                data-testid="template-resolve-fallback"
                :title="resolveResult.fallback ? t('templateMgmt.resolverFallbackYes') : t('templateMgmt.resolverFallbackNo')"
              />
              <div class="template-resolver__meta">
                <span>
                  {{ t('templateMgmt.resolverSource') }}:
                  <el-tag size="small" :type="resolveResult.fallback ? 'info' : 'success'">
                    {{ resolveResult.fallback ? t('templateMgmt.resolverSourceBaseline') : t('templateMgmt.resolverSourceVariant') }}
                  </el-tag>
                </span>
                <span>{{ t('templateMgmt.resolverVersion') }}: v{{ resolveResult.versionNo }}</span>
                <span>{{ t('templateMgmt.locale') }}: {{ resolveResult.locale }}</span>
              </div>
              <div class="template-resolver__content">
                <div class="template-resolver__content-label">{{ t('templateMgmt.resolverContent') }}</div>
                <div class="template-resolver__content-title">{{ resolveResult.title }}</div>
                <pre class="template-resolver__content-body">{{ resolveResult.content }}</pre>
              </div>
            </div>
          </div>
        </template>
      </section>
    </div>

    <!-- 主模板新增/编辑抽屉 -->
    <el-drawer
      v-model="masterDrawerVisible"
      :title="masterIsEdit ? t('templateMgmt.editMaster') : t('templateMgmt.addMaster')"
      size="520px"
      data-testid="template-master-drawer"
    >
      <el-form ref="masterFormRef" :model="masterForm" :rules="masterRules" label-width="110px">
        <el-form-item class="template-master-form-code" :label="t('templateMgmt.code')" prop="code">
          <el-input v-model="masterForm.code" :placeholder="t('templateMgmt.codePlaceholder')" maxlength="64" />
        </el-form-item>
        <el-form-item class="template-master-form-name" :label="t('templateMgmt.name')" prop="name">
          <el-input v-model="masterForm.name" :placeholder="t('templateMgmt.namePlaceholder')" maxlength="200" />
        </el-form-item>
        <el-form-item class="template-master-form-category" :label="t('templateMgmt.category')" prop="category">
          <el-input v-model="masterForm.category" :placeholder="t('templateMgmt.categoryPlaceholder')" maxlength="100" />
        </el-form-item>
        <el-form-item class="template-master-form-baseline-title" :label="t('templateMgmt.baselineTitle')" prop="baselineTitle">
          <el-input v-model="masterForm.baselineTitle" maxlength="300" />
        </el-form-item>
        <el-form-item class="template-master-form-baseline-content" :label="t('templateMgmt.baselineContent')" prop="baselineContent">
          <el-input v-model="masterForm.baselineContent" type="textarea" :rows="6" />
        </el-form-item>
        <el-form-item class="template-master-form-remark" :label="t('templateMgmt.remark')" prop="remark">
          <el-input v-model="masterForm.remark" type="textarea" :rows="2" maxlength="500" />
        </el-form-item>
        <el-form-item class="template-master-form-status" :label="t('templateMgmt.status')" prop="status">
          <el-switch v-model="masterForm.status" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="masterDrawerVisible = false">{{ t('templateMgmt.cancel') }}</el-button>
        <el-button type="primary" :loading="masterSaving" data-testid="template-master-submit" @click="submitMaster">
          {{ t('templateMgmt.confirm') }}
        </el-button>
      </template>
    </el-drawer>

    <!-- 变体新增/编辑抽屉 -->
    <el-drawer
      v-model="variantDrawerVisible"
      :title="variantIsEdit ? t('templateMgmt.editVariant') : t('templateMgmt.addVariant')"
      size="520px"
      data-testid="template-variant-drawer"
    >
      <el-form ref="variantFormRef" :model="variantForm" :rules="variantRules" label-width="110px">
        <el-form-item class="template-variant-form-locale" :label="t('templateMgmt.locale')" prop="locale">
          <el-select v-model="variantForm.locale" style="width: 100%">
            <el-option v-for="item in LOCALE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item class="template-variant-form-title" :label="t('templateMgmt.variantTitle')" prop="title">
          <el-input v-model="variantForm.title" :placeholder="t('templateMgmt.variantTitlePlaceholder')" maxlength="300" />
        </el-form-item>
        <el-form-item class="template-variant-form-content" :label="t('templateMgmt.variantContent')" prop="content">
          <el-input
            v-model="variantForm.content"
            type="textarea"
            :rows="8"
            :placeholder="t('templateMgmt.variantContentPlaceholder')"
          />
        </el-form-item>
        <el-form-item class="template-variant-form-status" :label="t('templateMgmt.status')" prop="status">
          <el-select v-model="variantForm.status" style="width: 100%">
            <el-option :label="t('templateMgmt.enabled')" :value="1" />
            <el-option :label="t('templateMgmt.disabled')" :value="0" />
            <el-option :label="t('templateMgmt.draft')" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item class="template-variant-form-note" :label="t('templateMgmt.changeNote')" prop="changeNote">
          <el-input v-model="variantForm.changeNote" :placeholder="t('templateMgmt.changeNotePlaceholder')" maxlength="500" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="variantDrawerVisible = false">{{ t('templateMgmt.cancel') }}</el-button>
        <el-button type="primary" :loading="variantSaving" data-testid="template-variant-submit" @click="submitVariant">
          {{ t('templateMgmt.confirm') }}
        </el-button>
      </template>
    </el-drawer>

    <!-- 历史版本抽屉 -->
    <el-drawer
      v-model="historyDrawerVisible"
      :title="t('templateMgmt.historyTitle')"
      size="640px"
      data-testid="template-history-drawer"
    >
      <el-table :data="historyVersions" v-loading="historyLoading" border data-testid="template-history-table">
        <el-table-column :label="t('templateMgmt.historyVersion')" width="90" align="center">
          <template #default="{ row }">
            <span class="template-history-version">v{{ row.versionNo }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="changeType" :label="t('templateMgmt.historyChangeType')" width="110" align="center" />
        <el-table-column prop="changeNote" :label="t('templateMgmt.historyChangeNote')" min-width="150" show-overflow-tooltip />
        <el-table-column prop="operatedBy" :label="t('templateMgmt.historyOperatedBy')" width="110" show-overflow-tooltip />
        <el-table-column :label="t('templateMgmt.historyOperatedTime')" width="160" align="center">
          <template #default="{ row }">{{ formatTime(row.operatedTime) }}</template>
        </el-table-column>
        <el-table-column :label="t('templateMgmt.actions')" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" class="template-history-view" @click="viewHistoryContent(row)">
              {{ t('templateMgmt.historyView') }}
            </el-button>
            <el-button link type="warning" class="template-history-rollback" @click="rollbackVersion(row)">
              {{ t('templateMgmt.historyRollback') }}
            </el-button>
          </template>
        </el-table-column>
        <template #empty>{{ t('templateMgmt.historyEmpty') }}</template>
      </el-table>
    </el-drawer>

    <!-- 历史版本内容查看 -->
    <el-dialog
      v-model="historyContentVisible"
      :title="t('templateMgmt.historyContentTitle')"
      width="560px"
      data-testid="template-history-content-dialog"
    >
      <div v-if="historyPreview" class="template-history-preview">
        <div class="template-history-preview__meta">
          <el-tag size="small">v{{ historyPreview.versionNo }}</el-tag>
          <el-tag size="small" type="info">{{ historyPreview.changeType }}</el-tag>
        </div>
        <div class="template-history-preview__title">{{ historyPreview.title }}</div>
        <pre class="template-history-preview__body">{{ historyPreview.content }}</pre>
      </div>
      <template #footer>
        <el-button @click="historyContentVisible = false">{{ t('templateMgmt.close') }}</el-button>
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
  createTemplateMaster,
  createTemplateVariant,
  deleteTemplateMaster,
  deleteTemplateVariant,
  getTemplateMasters,
  getTemplateVariantVersions,
  getTemplateVariants,
  resolveTemplate,
  rollbackTemplateVariant,
  updateTemplateMaster,
  updateTemplateMasterStatus,
  updateTemplateVariant,
  updateTemplateVariantStatus
} from '@/api/platform'

const { t } = useI18n()

/** 语言选项（语言名以其自身语言呈现） */
const LOCALE_OPTIONS = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en-US', label: 'English' },
  { value: 'de-DE', label: 'Deutsch' }
]

// ==================== 主模板 ====================

const masters = ref([])
const masterLoading = ref(false)
const masterPage = ref(1)
const masterPageSize = ref(10)
const masterTotal = ref(0)
const masterFilters = reactive({ keyword: '' })
const selectedMaster = ref(null)

const masterDrawerVisible = ref(false)
const masterIsEdit = ref(false)
const masterEditingId = ref(null)
const masterSaving = ref(false)
const masterFormRef = ref(null)

const masterForm = reactive({
  code: '',
  name: '',
  category: '',
  baselineTitle: '',
  baselineContent: '',
  remark: '',
  status: 1
})

const masterRules = computed(() => ({
  code: [{ required: true, message: t('templateMgmt.validation.codeRequired'), trigger: 'blur' }],
  name: [{ required: true, message: t('templateMgmt.validation.nameRequired'), trigger: 'blur' }]
}))

async function loadMasters() {
  masterLoading.value = true
  try {
    const data = await getTemplateMasters({
      page: masterPage.value - 1,
      size: masterPageSize.value,
      keyword: masterFilters.keyword ? masterFilters.keyword.trim() : undefined
    })
    masters.value = (data && data.content) || []
    masterTotal.value = (data && data.totalElements) || 0
    if (selectedMaster.value) {
      const stillPresent = masters.value.find((item) => item.id === selectedMaster.value.id)
      selectedMaster.value = stillPresent || null
    }
  } catch (e) {
    ElMessage.error(t('templateMgmt.message.loadMastersFailed'))
  } finally {
    masterLoading.value = false
  }
}

function applyMasterFilters() {
  masterPage.value = 1
  loadMasters()
}

function resetMasterFilters() {
  masterFilters.keyword = ''
  masterPage.value = 1
  loadMasters()
}

function onMasterSelect(row) {
  selectedMaster.value = row || null
  variants.value = []
  resolveResult.value = null
  if (row) {
    loadVariants()
  }
}

function resetMasterForm() {
  masterForm.code = ''
  masterForm.name = ''
  masterForm.category = ''
  masterForm.baselineTitle = ''
  masterForm.baselineContent = ''
  masterForm.remark = ''
  masterForm.status = 1
  if (masterFormRef.value) {
    masterFormRef.value.clearValidate()
  }
}

function openMasterCreate() {
  masterIsEdit.value = false
  masterEditingId.value = null
  resetMasterForm()
  masterDrawerVisible.value = true
}

function openMasterEdit(row) {
  masterIsEdit.value = true
  masterEditingId.value = row.id
  masterForm.code = row.code || ''
  masterForm.name = row.name || ''
  masterForm.category = row.category || ''
  masterForm.baselineTitle = row.baselineTitle || ''
  masterForm.baselineContent = row.baselineContent || ''
  masterForm.remark = row.remark || ''
  masterForm.status = row.status != null ? row.status : 1
  masterDrawerVisible.value = true
}

function buildMasterPayload() {
  return {
    code: masterForm.code ? masterForm.code.trim() : '',
    name: masterForm.name ? masterForm.name.trim() : '',
    category: masterForm.category ? masterForm.category.trim() : null,
    baselineTitle: masterForm.baselineTitle ? masterForm.baselineTitle.trim() : null,
    baselineContent: masterForm.baselineContent || null,
    remark: masterForm.remark ? masterForm.remark.trim() : null,
    status: masterForm.status
  }
}

async function submitMaster() {
  if (masterSaving.value || !masterFormRef.value) return
  try {
    await masterFormRef.value.validate()
  } catch (e) {
    return
  }
  masterSaving.value = true
  try {
    if (masterIsEdit.value) {
      await updateTemplateMaster(masterEditingId.value, buildMasterPayload())
      ElMessage.success(t('templateMgmt.message.updateMasterSuccess'))
    } else {
      await createTemplateMaster(buildMasterPayload())
      ElMessage.success(t('templateMgmt.message.createMasterSuccess'))
    }
    masterDrawerVisible.value = false
    await loadMasters()
  } catch (e) {
    /* 请求拦截器已提示 */
  } finally {
    masterSaving.value = false
  }
}

async function removeMaster(row) {
  try {
    await ElMessageBox.confirm(
      t('templateMgmt.message.deleteMasterConfirm', { name: row.name }),
      t('templateMgmt.message.warningTitle'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteTemplateMaster(row.id)
    ElMessage.success(t('templateMgmt.message.deleteMasterSuccess'))
    if (selectedMaster.value && selectedMaster.value.id === row.id) {
      selectedMaster.value = null
      variants.value = []
    }
    await loadMasters()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

async function toggleMasterStatus(row, enabled) {
  try {
    await updateTemplateMasterStatus(row.id, enabled ? 1 : 0)
    row.status = enabled ? 1 : 0
    ElMessage.success(t('templateMgmt.message.masterStatusSuccess'))
  } catch (e) {
    await loadMasters()
  }
}

// ==================== locale 变体 ====================

const variants = ref([])
const variantLoading = ref(false)

const variantDrawerVisible = ref(false)
const variantIsEdit = ref(false)
const variantEditingId = ref(null)
const variantSaving = ref(false)
const variantFormRef = ref(null)

const variantForm = reactive({
  locale: 'zh-CN',
  title: '',
  content: '',
  status: 2,
  changeNote: ''
})

const variantRules = computed(() => ({
  locale: [{ required: true, message: t('templateMgmt.validation.localeRequired'), trigger: 'change' }],
  title: [{ required: true, message: t('templateMgmt.validation.titleRequired'), trigger: 'blur' }],
  content: [{ required: true, message: t('templateMgmt.validation.contentRequired'), trigger: 'blur' }]
}))

async function loadVariants() {
  if (!selectedMaster.value) return
  variantLoading.value = true
  try {
    const data = await getTemplateVariants(selectedMaster.value.id)
    variants.value = Array.isArray(data) ? data : []
  } catch (e) {
    ElMessage.error(t('templateMgmt.message.loadVariantsFailed'))
  } finally {
    variantLoading.value = false
  }
}

function resetVariantForm() {
  variantForm.locale = 'zh-CN'
  variantForm.title = ''
  variantForm.content = ''
  variantForm.status = 2
  variantForm.changeNote = ''
  if (variantFormRef.value) {
    variantFormRef.value.clearValidate()
  }
}

function openVariantCreate() {
  if (!selectedMaster.value) {
    ElMessage.warning(t('templateMgmt.message.selectMasterFirst'))
    return
  }
  variantIsEdit.value = false
  variantEditingId.value = null
  resetVariantForm()
  variantDrawerVisible.value = true
}

function openVariantEdit(row) {
  variantIsEdit.value = true
  variantEditingId.value = row.id
  variantForm.locale = row.locale || 'zh-CN'
  variantForm.title = row.title || ''
  variantForm.content = row.content || ''
  variantForm.status = row.status != null ? row.status : 2
  variantForm.changeNote = row.changeNote || ''
  variantDrawerVisible.value = true
}

function buildVariantPayload() {
  return {
    locale: variantForm.locale,
    title: variantForm.title ? variantForm.title.trim() : '',
    content: variantForm.content || '',
    status: variantForm.status,
    changeNote: variantForm.changeNote ? variantForm.changeNote.trim() : null
  }
}

async function submitVariant() {
  if (variantSaving.value || !variantFormRef.value) return
  try {
    await variantFormRef.value.validate()
  } catch (e) {
    return
  }
  variantSaving.value = true
  try {
    if (variantIsEdit.value) {
      await updateTemplateVariant(variantEditingId.value, buildVariantPayload())
      ElMessage.success(t('templateMgmt.message.updateVariantSuccess'))
    } else {
      await createTemplateVariant(selectedMaster.value.id, buildVariantPayload())
      ElMessage.success(t('templateMgmt.message.createVariantSuccess'))
    }
    variantDrawerVisible.value = false
    await loadVariants()
  } catch (e) {
    /* 请求拦截器已提示（含同 locale 重复启用的后端错误） */
  } finally {
    variantSaving.value = false
  }
}

async function changeVariantStatus(row, status) {
  try {
    await updateTemplateVariantStatus(row.id, status)
    ElMessage.success(t('templateMgmt.message.variantStatusSuccess'))
    await loadVariants()
  } catch (e) {
    /* 请求拦截器已提示（含同 locale 重复启用的后端错误） */
    await loadVariants()
  }
}

async function removeVariant(row) {
  try {
    await ElMessageBox.confirm(
      t('templateMgmt.message.deleteVariantConfirm', { name: row.title }),
      t('templateMgmt.message.warningTitle'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteTemplateVariant(row.id)
    ElMessage.success(t('templateMgmt.message.deleteVariantSuccess'))
    await loadVariants()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

// ==================== 历史版本 ====================

const historyDrawerVisible = ref(false)
const historyLoading = ref(false)
const historyVersions = ref([])
const historyVariant = ref(null)
const historyContentVisible = ref(false)
const historyPreview = ref(null)

async function openHistory(row) {
  historyVariant.value = row
  historyVersions.value = []
  historyDrawerVisible.value = true
  await loadHistory()
}

async function loadHistory() {
  if (!historyVariant.value) return
  historyLoading.value = true
  try {
    const data = await getTemplateVariantVersions(historyVariant.value.id)
    historyVersions.value = Array.isArray(data) ? data : []
  } catch (e) {
    ElMessage.error(t('templateMgmt.message.loadHistoryFailed'))
  } finally {
    historyLoading.value = false
  }
}

function viewHistoryContent(row) {
  historyPreview.value = row
  historyContentVisible.value = true
}

async function rollbackVersion(row) {
  try {
    await ElMessageBox.confirm(
      t('templateMgmt.historyRollbackConfirm', { version: row.versionNo }),
      t('templateMgmt.message.warningTitle'),
      { type: 'warning', confirmButtonText: t('templateMgmt.confirm'), cancelButtonText: t('templateMgmt.cancel') }
    )
  } catch (e) {
    return
  }
  try {
    await rollbackTemplateVariant(historyVariant.value.id, row.versionNo)
    ElMessage.success(t('templateMgmt.message.rollbackSuccess'))
    await loadHistory()
    await loadVariants()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

// ==================== 解析预览 ====================

const resolverLocale = ref('zh-CN')
const resolveResult = ref(null)

async function doResolve() {
  if (!selectedMaster.value) {
    ElMessage.warning(t('templateMgmt.message.selectMasterFirst'))
    return
  }
  try {
    resolveResult.value = await resolveTemplate(selectedMaster.value.id, resolverLocale.value)
  } catch (e) {
    resolveResult.value = null
    ElMessage.error(t('templateMgmt.message.resolveFailed'))
  }
}

// ==================== 通用 ====================

async function reloadAll() {
  await loadMasters()
  if (selectedMaster.value) {
    await loadVariants()
  }
}

function statusLabel(status) {
  if (status === 1) return t('templateMgmt.enabled')
  if (status === 0) return t('templateMgmt.disabled')
  return t('templateMgmt.draft')
}

function statusTagType(status) {
  if (status === 1) return 'success'
  if (status === 0) return 'info'
  return 'warning'
}

function formatTime(value) {
  if (!value) return '-'
  if (Array.isArray(value)) {
    const [y, m, d, hh = 0, mm = 0, ss = 0] = value
    const pad = (n) => String(n).padStart(2, '0')
    return `${y}-${pad(m)}-${pad(d)} ${pad(hh)}:${pad(mm)}:${pad(ss)}`
  }
  return String(value).replace('T', ' ').slice(0, 19)
}

onMounted(loadMasters)

defineExpose({ loadMasters, loadVariants, doResolve })
</script>

<style scoped>
.template-mgmt {
  padding: 4px 0;
}

.template-mgmt__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.template-mgmt__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.template-mgmt__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  max-width: 760px;
}

.template-mgmt__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.template-mgmt__body {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.template-mgmt__aside {
  flex: 0 0 46%;
  min-width: 0;
}

.template-mgmt__main {
  flex: 1;
  min-width: 0;
}

.template-master-filters {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.template-mgmt__pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.template-mgmt__placeholder {
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  padding: 60px 0;
  background: #fff;
}

.template-variant__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.template-variant__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.template-resolver {
  margin-top: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 14px;
  background: #fff;
}

.template-resolver__head {
  margin-bottom: 10px;
}

.template-resolver__title {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
  margin-right: 8px;
}

.template-resolver__desc {
  font-size: 12px;
  color: #94a3b8;
}

.template-resolver__controls {
  display: flex;
  gap: 8px;
  align-items: center;
}

.template-resolver__result {
  margin-top: 12px;
}

.template-resolver__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 10px 0;
  font-size: 13px;
  color: #475569;
}

.template-resolver__content {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 10px;
  background: #f8fafc;
}

.template-resolver__content-label {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 4px;
}

.template-resolver__content-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 6px;
}

.template-resolver__content-body,
.template-history-preview__body {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: inherit;
  font-size: 13px;
  color: #334155;
}

.template-history-preview__meta {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.template-history-preview__title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
}
</style>
