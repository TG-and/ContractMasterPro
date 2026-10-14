<template>
  <div class="clause-library" data-testid="clause-page">
    <div class="clause-library__header">
      <div>
        <h3 class="clause-library__title">{{ t('clause.title') }}</h3>
        <p class="clause-library__desc">{{ t('clause.desc') }}</p>
      </div>
      <div class="clause-library__actions">
        <el-button :icon="Refresh" @click="reloadAll">{{ t('clause.refresh') }}</el-button>
        <el-button type="primary" :icon="Plus" data-testid="clause-add" @click="openCreate">
          {{ t('clause.add') }}
        </el-button>
      </div>
    </div>

    <div class="clause-library__body">
      <!-- 左侧分类树 -->
      <aside class="clause-library__aside">
        <div class="clause-library__aside-head">
          <span class="clause-library__aside-title">{{ t('clause.categoryManage') }}</span>
          <el-button link type="primary" :icon="Plus" data-testid="clause-category-add" @click="openCategoryCreate">
            {{ t('clause.addCategory') }}
          </el-button>
        </div>
        <el-tree
          ref="treeRef"
          class="clause-tree"
          data-testid="clause-tree"
          node-key="id"
          :data="treeData"
          :props="treeProps"
          :expand-on-click-node="false"
          highlight-current
          default-expand-all
          @node-click="onCategorySelect"
        >
          <template #default="{ data }">
            <span class="clause-tree-node">
              <span class="clause-tree-node__label">{{ data.name }}</span>
              <span v-if="data.id !== 0" class="clause-tree-node__actions">
                <el-button link type="primary" class="clause-tree-edit" @click.stop="openCategoryEdit(data)">
                  {{ t('clause.edit') }}
                </el-button>
                <el-button link type="danger" class="clause-tree-delete" @click.stop="removeCategory(data)">
                  {{ t('clause.delete') }}
                </el-button>
              </span>
            </span>
          </template>
        </el-tree>
      </aside>

      <!-- 右侧条款列表 -->
      <section class="clause-library__main">
        <div class="clause-filters">
          <div class="clause-filter clause-filter-keyword">
            <el-input
              v-model="filters.keyword"
              :placeholder="t('clause.keywordPlaceholder')"
              clearable
              @keyup.enter="applyFilters"
            />
          </div>
          <div class="clause-filter clause-filter-locale">
            <el-select v-model="filters.locale" :placeholder="t('clause.locale')" clearable @change="applyFilters">
              <el-option v-for="item in LOCALE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </div>
          <div class="clause-filter clause-filter-jurisdiction">
            <el-select
              v-model="filters.jurisdiction"
              :placeholder="t('clause.jurisdiction')"
              clearable
              @change="applyFilters"
            >
              <el-option v-for="code in JURISDICTIONS" :key="code" :label="code" :value="code" />
            </el-select>
          </div>
          <div class="clause-filter clause-filter-status">
            <el-select v-model="filters.status" :placeholder="t('clause.status')" clearable @change="applyFilters">
              <el-option :label="t('clause.enabled')" :value="1" />
              <el-option :label="t('clause.disabled')" :value="0" />
            </el-select>
          </div>
          <el-button type="primary" data-testid="clause-search" @click="applyFilters">{{ t('clause.search') }}</el-button>
          <el-button data-testid="clause-reset" @click="resetFilters">{{ t('clause.reset') }}</el-button>
        </div>

        <el-table
          :data="list"
          v-loading="loading"
          border
          stripe
          class="clause-table"
          data-testid="clause-table"
        >
          <el-table-column prop="clauseNo" :label="t('clause.clauseNo')" width="150" show-overflow-tooltip />
          <el-table-column prop="title" :label="t('clause.titleField')" min-width="180" show-overflow-tooltip />
          <el-table-column :label="t('clause.category')" width="130">
            <template #default="{ row }">{{ categoryName(row.categoryId) }}</template>
          </el-table-column>
          <el-table-column :label="t('clause.locale')" width="110" align="center">
            <template #default="{ row }">
              <el-tag size="small" type="info">{{ row.locale }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column :label="t('clause.jurisdiction')" width="110" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.jurisdiction" size="small" type="warning">{{ row.jurisdiction }}</el-tag>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column :label="t('clause.version')" width="80" align="center">
            <template #default="{ row }">v{{ row.versionNo }}</template>
          </el-table-column>
          <el-table-column :label="t('clause.status')" width="100" align="center">
            <template #default="{ row }">
              <span class="clause-status-cell">
                <el-switch
                  class="clause-status-switch"
                  :model-value="row.status === 1"
                  @change="toggleStatus(row, $event)"
                />
              </span>
            </template>
          </el-table-column>
          <el-table-column :label="t('clause.actions')" width="240" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" class="clause-edit" @click="openEdit(row)">{{ t('clause.edit') }}</el-button>
              <el-button link type="primary" class="clause-copy" @click="copyVersion(row)">{{ t('clause.copy') }}</el-button>
              <el-button link type="danger" class="clause-delete" @click="removeClause(row)">{{ t('clause.delete') }}</el-button>
            </template>
          </el-table-column>
          <template #empty>{{ t('clause.empty') }}</template>
        </el-table>

        <div class="clause-pagination">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 50]"
            :total="total"
            layout="total, sizes, prev, pager, next"
            @current-change="loadClauses"
            @size-change="onSizeChange"
          />
        </div>
      </section>
    </div>

    <!-- 条款新增/编辑抽屉 -->
    <el-drawer
      v-model="drawerVisible"
      :title="isEdit ? t('clause.edit') : t('clause.add')"
      size="560px"
      data-testid="clause-drawer"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="110px">
        <el-form-item class="clause-form-no" :label="t('clause.clauseNo')" prop="clauseNo">
          <el-input v-model="form.clauseNo" :placeholder="t('clause.clauseNoPlaceholder')" maxlength="50" />
        </el-form-item>
        <el-form-item class="clause-form-title" :label="t('clause.titleField')" prop="title">
          <el-input v-model="form.title" :placeholder="t('clause.titlePlaceholder')" maxlength="300" />
        </el-form-item>
        <el-form-item class="clause-form-content" :label="t('clause.content')" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="6"
            :placeholder="t('clause.contentPlaceholder')"
          />
        </el-form-item>
        <el-form-item class="clause-form-category" :label="t('clause.category')" prop="categoryId">
          <el-select v-model="form.categoryId" clearable :placeholder="t('clause.category')" style="width: 100%">
            <el-option v-for="item in flatCategories" :key="item.id" :label="item.label" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item class="clause-form-locale" :label="t('clause.locale')" prop="locale">
          <el-select v-model="form.locale" style="width: 100%">
            <el-option v-for="item in LOCALE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item class="clause-form-jurisdiction" :label="t('clause.jurisdiction')" prop="jurisdiction">
          <el-select v-model="form.jurisdiction" clearable :placeholder="t('clause.jurisdiction')" style="width: 100%">
            <el-option v-for="code in JURISDICTIONS" :key="code" :label="code" :value="code" />
          </el-select>
        </el-form-item>
        <el-form-item class="clause-form-tags" :label="t('clause.tags')" prop="tags">
          <el-input v-model="form.tags" :placeholder="t('clause.tagsPlaceholder')" maxlength="500" />
        </el-form-item>
        <el-form-item class="clause-form-applicable" :label="t('clause.applicableTypes')" prop="applicableTypes">
          <el-input
            v-model="form.applicableTypes"
            :placeholder="t('clause.applicableTypesPlaceholder')"
            maxlength="500"
          />
        </el-form-item>
        <el-form-item class="clause-form-remark" :label="t('clause.remark')" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="2" maxlength="500" />
        </el-form-item>
        <el-form-item class="clause-form-status" :label="t('clause.status')" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="drawerVisible = false">{{ t('clause.cancel') }}</el-button>
        <el-button type="primary" :loading="saving" data-testid="clause-submit" @click="submit">
          {{ t('clause.confirm') }}
        </el-button>
      </template>
    </el-drawer>

    <!-- 分类新增/编辑对话框 -->
    <el-dialog
      v-model="categoryDialogVisible"
      :title="isCategoryEdit ? t('clause.editCategory') : t('clause.addCategory')"
      width="460px"
      data-testid="clause-category-dialog"
    >
      <el-form ref="categoryFormRef" :model="categoryForm" :rules="categoryRules" label-width="100px">
        <el-form-item class="clause-category-name-item" :label="t('clause.categoryName')" prop="name">
          <el-input
            v-model="categoryForm.name"
            :placeholder="t('clause.categoryNamePlaceholder')"
            maxlength="100"
          />
        </el-form-item>
        <el-form-item class="clause-category-parent-item" :label="t('clause.parentCategory')" prop="parentId">
          <el-select v-model="categoryForm.parentId" style="width: 100%">
            <el-option :label="t('clause.rootCategory')" :value="0" />
            <el-option
              v-for="item in flatCategories"
              :key="item.id"
              :label="item.label"
              :value="item.id"
              :disabled="item.id === editingCategoryId"
            />
          </el-select>
        </el-form-item>
        <el-form-item class="clause-category-sort-item" :label="t('clause.sortOrder')" prop="sortOrder">
          <el-input-number v-model="categoryForm.sortOrder" :min="0" :controls="false" style="width: 100%" />
        </el-form-item>
        <el-form-item class="clause-category-enabled-item" :label="t('clause.enabledLabel')" prop="enabled">
          <el-switch v-model="categoryForm.enabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="categoryDialogVisible = false">{{ t('clause.cancel') }}</el-button>
        <el-button type="primary" :loading="categorySaving" data-testid="clause-category-submit" @click="submitCategory">
          {{ t('clause.confirm') }}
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
  copyClause,
  createClause,
  createClauseCategory,
  deleteClause,
  deleteClauseCategory,
  getClauseCategories,
  getClauses,
  updateClauseCategory,
  updateClause,
  updateClauseStatus
} from '@/api/platform'

const { t } = useI18n()

/** 语言选项（语言名以其自身语言呈现） */
const LOCALE_OPTIONS = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en-US', label: 'English' },
  { value: 'de-DE', label: 'Deutsch' },
  { value: 'ja-JP', label: '日本語' },
  { value: 'fr-FR', label: 'Français' }
]

/** 辖区选项 */
const JURISDICTIONS = ['CN', 'SG', 'US', 'DE', 'AE', 'UK', 'EU']

const treeProps = { label: 'name', children: 'children' }
const treeRef = ref(null)

const list = ref([])
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const selectedCategoryId = ref(null)
const filters = reactive({ keyword: '', locale: null, jurisdiction: null, status: null })

const categories = ref([])

/** 分类树：附加一个虚拟「全部分类」根节点(id=0) */
const treeData = computed(() => {
  const root = { id: 0, name: t('clause.allCategories'), children: [] }
  const map = new Map()
  map.set(0, root)
  categories.value.forEach((category) => map.set(category.id, { id: category.id, name: category.name, children: [] }))
  categories.value.forEach((category) => {
    const node = map.get(category.id)
    const parent = map.get(category.parentId != null ? category.parentId : 0) || root
    if (node && parent) {
      parent.children.push(node)
    }
  })
  return [root]
})

/** 扁平分类（带缩进），供下拉选择使用 */
const flatCategories = computed(() => {
  const result = []
  const walk = (nodes, depth) => {
    nodes.forEach((node) => {
      if (node.id !== 0) {
        result.push({ id: node.id, label: '　'.repeat(depth) + node.name })
        if (node.children && node.children.length) {
          walk(node.children, depth + 1)
        }
      } else if (node.children && node.children.length) {
        walk(node.children, depth)
      }
    })
  }
  walk(treeData.value, 0)
  return result
})

function categoryName(categoryId) {
  if (categoryId == null) return t('clause.uncategorized')
  const found = categories.value.find((category) => category.id === categoryId)
  return found ? found.name : t('clause.uncategorized')
}

// ==================== 数据加载 ====================

async function loadCategories() {
  try {
    const data = await getClauseCategories()
    categories.value = Array.isArray(data) ? data : []
  } catch (e) {
    ElMessage.error(t('clause.categoryLoadFailed'))
  }
}

async function loadClauses() {
  loading.value = true
  try {
    const data = await getClauses({
      page: currentPage.value - 1,
      size: pageSize.value,
      keyword: filters.keyword ? filters.keyword.trim() : undefined,
      categoryId: selectedCategoryId.value != null ? selectedCategoryId.value : undefined,
      locale: filters.locale || undefined,
      jurisdiction: filters.jurisdiction || undefined,
      status: filters.status != null ? filters.status : undefined
    })
    list.value = (data && data.content) || []
    total.value = (data && data.totalElements) || 0
  } catch (e) {
    ElMessage.error(t('clause.loadFailed'))
  } finally {
    loading.value = false
  }
}

async function reloadAll() {
  await loadCategories()
  await loadClauses()
}

function applyFilters() {
  currentPage.value = 1
  loadClauses()
}

function onSizeChange() {
  currentPage.value = 1
  loadClauses()
}

function resetFilters() {
  filters.keyword = ''
  filters.locale = null
  filters.jurisdiction = null
  filters.status = null
  selectedCategoryId.value = null
  if (treeRef.value) {
    treeRef.value.setCurrentKey(0)
  }
  currentPage.value = 1
  loadClauses()
}

function onCategorySelect(data) {
  selectedCategoryId.value = data && data.id !== 0 ? data.id : null
  currentPage.value = 1
  loadClauses()
}

// ==================== 条款表单 ====================

const drawerVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const saving = ref(false)
const formRef = ref(null)

const form = reactive({
  clauseNo: '',
  title: '',
  content: '',
  categoryId: null,
  locale: 'zh-CN',
  jurisdiction: null,
  tags: '',
  applicableTypes: '',
  remark: '',
  status: 1
})

const rules = computed(() => ({
  clauseNo: [{ required: true, message: t('clause.validation.clauseNoRequired'), trigger: 'blur' }],
  title: [{ required: true, message: t('clause.validation.titleRequired'), trigger: 'blur' }],
  content: [{ required: true, message: t('clause.validation.contentRequired'), trigger: 'blur' }],
  locale: [{ required: true, message: t('clause.validation.localeRequired'), trigger: 'change' }]
}))

function resetForm() {
  form.clauseNo = ''
  form.title = ''
  form.content = ''
  form.categoryId = selectedCategoryId.value
  form.locale = 'zh-CN'
  form.jurisdiction = null
  form.tags = ''
  form.applicableTypes = ''
  form.remark = ''
  form.status = 1
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  drawerVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  editingId.value = row.id
  form.clauseNo = row.clauseNo || ''
  form.title = row.title || ''
  form.content = row.content || ''
  form.categoryId = row.categoryId != null ? row.categoryId : null
  form.locale = row.locale || 'zh-CN'
  form.jurisdiction = row.jurisdiction || null
  form.tags = row.tags || ''
  form.applicableTypes = row.applicableTypes || ''
  form.remark = row.remark || ''
  form.status = row.status != null ? row.status : 1
  drawerVisible.value = true
}

function buildPayload() {
  return {
    clauseNo: form.clauseNo ? form.clauseNo.trim() : '',
    title: form.title ? form.title.trim() : '',
    content: form.content || '',
    categoryId: form.categoryId != null ? form.categoryId : null,
    locale: form.locale || 'zh-CN',
    jurisdiction: form.jurisdiction || null,
    tags: form.tags ? form.tags.trim() : null,
    applicableTypes: form.applicableTypes ? form.applicableTypes.trim() : null,
    remark: form.remark ? form.remark.trim() : null,
    status: form.status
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
    if (isEdit.value) {
      await updateClause(editingId.value, buildPayload())
      ElMessage.success(t('clause.message.updateSuccess'))
    } else {
      await createClause(buildPayload())
      ElMessage.success(t('clause.message.createSuccess'))
    }
    drawerVisible.value = false
    await loadClauses()
  } catch (e) {
    /* 错误消息已由请求拦截器提示 */
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row, enabled) {
  try {
    await updateClauseStatus(row.id, enabled ? 1 : 0)
    row.status = enabled ? 1 : 0
    ElMessage.success(t('clause.message.statusSuccess'))
  } catch (e) {
    await loadClauses()
  }
}

async function copyVersion(row) {
  try {
    await copyClause(row.id)
    ElMessage.success(t('clause.message.copySuccess'))
    await loadClauses()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

async function removeClause(row) {
  try {
    await ElMessageBox.confirm(
      t('clause.message.deleteConfirm', { name: row.title }),
      t('clause.message.warningTitle'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteClause(row.id)
    ElMessage.success(t('clause.message.deleteSuccess'))
    await loadClauses()
  } catch (e) {
    /* 请求拦截器已提示 */
  }
}

// ==================== 分类表单 ====================

const categoryDialogVisible = ref(false)
const isCategoryEdit = ref(false)
const editingCategoryId = ref(null)
const categorySaving = ref(false)
const categoryFormRef = ref(null)

const categoryForm = reactive({
  name: '',
  parentId: 0,
  sortOrder: 0,
  enabled: true
})

const categoryRules = computed(() => ({
  name: [{ required: true, message: t('clause.validation.categoryNameRequired'), trigger: 'blur' }]
}))

function resetCategoryForm() {
  categoryForm.name = ''
  categoryForm.parentId = 0
  categoryForm.sortOrder = 0
  categoryForm.enabled = true
  if (categoryFormRef.value) {
    categoryFormRef.value.clearValidate()
  }
}

function openCategoryCreate() {
  isCategoryEdit.value = false
  editingCategoryId.value = null
  resetCategoryForm()
  categoryDialogVisible.value = true
}

function openCategoryEdit(data) {
  isCategoryEdit.value = true
  editingCategoryId.value = data.id
  const found = categories.value.find((category) => category.id === data.id)
  categoryForm.name = found ? found.name : data.name
  categoryForm.parentId = found && found.parentId != null ? found.parentId : 0
  categoryForm.sortOrder = found && found.sortOrder != null ? found.sortOrder : 0
  categoryForm.enabled = found ? found.enabled !== false : true
  categoryDialogVisible.value = true
}

async function submitCategory() {
  if (categorySaving.value || !categoryFormRef.value) return
  try {
    await categoryFormRef.value.validate()
  } catch (e) {
    return
  }

  const payload = {
    name: categoryForm.name ? categoryForm.name.trim() : '',
    parentId: categoryForm.parentId == null ? 0 : categoryForm.parentId,
    sortOrder: categoryForm.sortOrder == null ? 0 : categoryForm.sortOrder,
    enabled: categoryForm.enabled
  }

  categorySaving.value = true
  try {
    if (isCategoryEdit.value) {
      await updateClauseCategory(editingCategoryId.value, payload)
      ElMessage.success(t('clause.message.categoryUpdateSuccess'))
    } else {
      await createClauseCategory(payload)
      ElMessage.success(t('clause.message.categoryCreateSuccess'))
    }
    categoryDialogVisible.value = false
    await loadCategories()
  } catch (e) {
    /* 请求拦截器已提示 */
  } finally {
    categorySaving.value = false
  }
}

async function removeCategory(data) {
  try {
    await ElMessageBox.confirm(
      t('clause.message.categoryDeleteConfirm', { name: data.name }),
      t('clause.message.warningTitle'),
      { type: 'warning' }
    )
  } catch (e) {
    return
  }
  try {
    await deleteClauseCategory(data.id)
    ElMessage.success(t('clause.message.categoryDeleteSuccess'))
    if (selectedCategoryId.value === data.id) {
      selectedCategoryId.value = null
    }
    await loadCategories()
    await loadClauses()
  } catch (e) {
    /* 请求拦截器已提示（含被引用时的后端提示） */
  }
}

onMounted(reloadAll)

defineExpose({ loadClauses, loadCategories })
</script>

<style scoped>
.clause-library {
  padding: 4px 0;
}

.clause-library__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
}

.clause-library__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.clause-library__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  max-width: 720px;
}

.clause-library__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.clause-library__body {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.clause-library__aside {
  width: 240px;
  flex-shrink: 0;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  background: #fff;
  min-height: 420px;
}

.clause-library__aside-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.clause-library__aside-title {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.clause-tree :deep(.el-tree-node__content) {
  height: 32px;
}

.clause-tree-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-right: 6px;
}

.clause-tree-node__label {
  font-size: 13px;
  color: #334155;
}

.clause-tree-node__actions {
  display: none;
  margin-left: 8px;
  white-space: nowrap;
}

.clause-tree-node:hover .clause-tree-node__actions {
  display: inline-block;
}

.clause-library__main {
  flex: 1;
  min-width: 0;
}

.clause-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  align-items: center;
}

.clause-filter {
  width: 180px;
}

.clause-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
</style>
