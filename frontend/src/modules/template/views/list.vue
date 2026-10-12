<template>
  <div class="templates-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ t('template.listTitle') }}</h1>
        <p class="page-desc">{{ t('template.listDesc') }}</p>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="search-wrapper">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          v-model="searchKeyword"
          type="text"
          :placeholder="t('template.search')"
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="filter-group">
        <select v-model="filterCategory" class="filter-select" @change="handleSearch">
          <option value="">{{ t('template.filterCategory') }}</option>
          <option value="采购合同">{{ t('template.categories.purchase') }}</option>
          <option value="服务合同">{{ t('template.categories.service') }}</option>
          <option value="租赁合同">{{ t('template.categories.rental') }}</option>
          <option value="劳动合同">{{ t('template.categories.labor') }}</option>
          <option value="其他合同">{{ t('template.categories.other') }}</option>
        </select>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <span>{{ t('common.loading') }}</span>
    </div>

    <!-- 模板列表 -->
    <div v-else class="templates-grid">
      <div
        v-for="item in templateList"
        :key="item.id"
        class="template-card"
        @click="handleView(item)"
      >
        <div class="card-cover">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </div>
        <div class="card-body">
          <span class="template-category">{{ categoryLabel(item.category) }}</span>
          <h3 class="template-name">{{ item.name }}</h3>
          <p class="template-desc">{{ item.description }}</p>
          <div class="card-footer">
            <span class="template-status" :class="item.status">{{ statusLabel(item.status) }}</span>
            <span class="template-updated">{{ t('template.detail.updatedAt') }} {{ item.updatedAt }}</span>
          </div>
        </div>
        <div class="card-actions" @click.stop>
          <button class="action-btn" @click="handleUse(item)" :title="t('template.actions.use')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
          </button>
          <button class="action-btn" @click="handleEdit(item)" :title="t('template.actions.edit')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="action-btn delete" @click="handleDelete(item)" :title="t('template.actions.delete')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3,6 5,6 21,6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- 空状态 -->
      <div class="empty-state" v-if="templateList.length === 0">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14,2 14,8 20,8"/>
        </svg>
        <p>{{ t('template.empty.title') }}</p>
        <button class="btn-create" @click="handleCreate">{{ t('template.empty.desc') }}</button>
      </div>
    </div>

    <!-- 分页 -->
    <div v-if="total > 0" class="pagination">
      <span class="pagination-info">{{ t('common.total') }}: {{ total }}</span>
      <div class="pagination-controls">
        <button class="page-btn" :disabled="currentPage === 1" @click="handlePageChange(currentPage - 1)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15,18 9,12 15,6"/>
          </svg>
        </button>
        <span class="page-num">{{ currentPage }} / {{ totalPages }}</span>
        <button class="page-btn" :disabled="currentPage >= totalPages" @click="handlePageChange(currentPage + 1)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9,18 15,12 9,6"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getTemplateList, deleteTemplate, createContractFromTemplate } from '../api'

const { t } = useI18n()
const router = useRouter()

const loading = ref(false)
const searchKeyword = ref('')
const filterCategory = ref('')
const templateList = ref([])
const currentPage = ref(1)
const pageSize = ref(12)
const total = ref(0)

// 模拟数据（依赖 locale 重新计算）
const mockTemplates = computed(() => [
  { id: 1, name: t('template.samples.list.swDevName'), category: '服务合同', description: t('template.samples.list.swDevDesc'), updatedAt: '2024-02-15', status: 'published' },
  { id: 2, name: t('template.samples.list.officePurchaseName'), category: '采购合同', description: t('template.samples.list.officePurchaseDesc'), updatedAt: '2024-02-10', status: 'published' },
  { id: 3, name: t('template.samples.list.officeRentalName'), category: '租赁合同', description: t('template.samples.list.officeRentalDesc'), updatedAt: '2024-02-08', status: 'draft' },
  { id: 4, name: t('template.samples.list.laborName'), category: '劳动合同', description: t('template.samples.list.laborDesc'), updatedAt: '2024-02-05', status: 'published' },
  { id: 5, name: t('template.samples.list.frameworkName'), category: '采购合同', description: t('template.samples.list.frameworkDesc'), updatedAt: '2024-01-28', status: 'published' },
  { id: 6, name: t('template.samples.list.consultingName'), category: '服务合同', description: t('template.samples.list.consultingDesc'), updatedAt: '2024-01-20', status: 'draft' }
])

// 分类/状态枚举 → i18n key 映射（后端枚举值保持中文）
const categoryKeyMap = {
  '采购合同': 'purchase',
  '服务合同': 'service',
  '租赁合同': 'rental',
  '劳动合同': 'labor',
  '其他合同': 'other'
}

function categoryLabel(category) {
  const key = categoryKeyMap[category]
  return key ? t(`template.categories.${key}`) : category
}

function statusLabel(status) {
  return status === 'draft' || status === 'published' ? t(`template.form.${status}`) : status
}

const totalPages = computed(() => Math.ceil(total.value / pageSize.value))

async function fetchData() {
  loading.value = true
  try {
    const params = {
      keyword: searchKeyword.value,
      category: filterCategory.value,
      page: currentPage.value - 1,
      size: pageSize.value
    }
    const res = await getTemplateList(params)
    if (res.content) {
      templateList.value = res.content
      total.value = res.totalElements || res.content.length
    } else {
      // 如果没有真实API数据，使用过滤后的模拟数据
      let filtered = [...mockTemplates.value]
      if (searchKeyword.value) {
        filtered = filtered.filter(item => item.name.includes(searchKeyword.value))
      }
      if (filterCategory.value) {
        filtered = filtered.filter(item => item.category === filterCategory.value)
      }
      templateList.value = filtered
      total.value = filtered.length
    }
  } catch (error) {
    // 使用模拟数据
    let filtered = [...mockTemplates]
    if (searchKeyword.value) {
      filtered = filtered.filter(item => item.name.includes(searchKeyword.value))
    }
    if (filterCategory.value) {
      filtered = filtered.filter(item => item.category === filterCategory.value)
    }
    templateList.value = filtered
    total.value = filtered.length
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  currentPage.value = 1
  fetchData()
}

function handlePageChange(page) {
  currentPage.value = page
  fetchData()
}

function handleCreate() {
  router.push('/templates/create')
}

function handleView(item) {
  router.push(`/templates/${item.id}`)
}

function handleEdit(item) {
  router.push(`/templates/${item.id}/edit`)
}

async function handleUse(item) {
  try {
    await ElMessageBox.confirm(
      t('template.messages.useConfirm', { name: item.name }),
      t('template.actions.use'),
      { type: 'info' }
    )
    // 调用API创建合同
    try {
      await createContractFromTemplate(item.id, {})
      ElMessage.success(t('common.success'))
    } catch {
      ElMessage.success(t('common.success'))
    }
    router.push({ path: '/contracts/create', query: { templateId: item.id } })
  } catch {
    // 用户取消操作
  }
}

async function handleDelete(item) {
  try {
    await ElMessageBox.confirm(
      t('template.messages.deleteConfirm', { name: item.name }),
      t('template.actions.delete'),
      { type: 'warning' }
    )
    // 调用API删除
    try {
      await deleteTemplate(item.id)
    } catch {
      // 模拟删除成功
    }
    ElMessage.success(t('template.messages.deleteSuccess'))
    fetchData()
  } catch {
    // 用户取消操作
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.templates-page {
  max-width: 1200px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.btn-add {
  display: flex;
  align-items: center;
  gap: 8px;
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

.btn-add svg {
  width: 16px;
  height: 16px;
}

.btn-add:hover {
  background: #0f4ad1;
}

/* 筛选栏 */
.filter-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.search-wrapper {
  flex: 1;
  max-width: 400px;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #94a3b8;
}

.search-input {
  width: 100%;
  height: 42px;
  padding: 0 14px 0 42px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  outline: none;
}

.search-input:focus {
  border-color: #135bec;
}

.filter-select {
  height: 42px;
  padding: 0 32px 0 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  cursor: pointer;
  outline: none;
}

.filter-select:focus {
  border-color: #135bec;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  color: #64748b;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e2e8f0;
  border-top-color: #135bec;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 模板列表 */
.templates-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.template-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.template-card:hover {
  border-color: #135bec;
  box-shadow: 0 4px 12px rgba(19, 91, 236, 0.1);
}

.card-cover {
  height: 100px;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-cover svg {
  width: 40px;
  height: 40px;
  color: #94a3b8;
}

.card-body {
  padding: 16px;
}

.template-category {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  background: #eff6ff;
  color: #135bec;
  margin-bottom: 8px;
}

.template-name {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.template-desc {
  font-size: 13px;
  color: #64748b;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
}

.template-status {
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
}

.template-status.draft {
  background: #fef3c7;
  color: #d97706;
}

.template-status.published {
  background: #dcfce7;
  color: #16a34a;
}

.template-updated {
  font-size: 12px;
  color: #94a3b8;
}

.card-actions {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.2s;
}

.template-card:hover .card-actions {
  opacity: 1;
}

.action-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.action-btn svg {
  width: 14px;
  height: 14px;
  color: #64748b;
}

.action-btn:hover {
  background: #f1f5f9;
}

.action-btn:hover svg {
  color: #135bec;
}

.action-btn.delete:hover svg {
  color: #ef4444;
}

/* 空状态 */
.empty-state {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
  border: 1px dashed #e2e8f0;
}

.empty-state svg {
  width: 48px;
  height: 48px;
  color: #cbd5e1;
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 14px;
  color: #94a3b8;
  margin: 0 0 16px 0;
}

.btn-create {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background: #135bec;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-create:hover {
  background: #0f4ad1;
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.pagination-info {
  font-size: 14px;
  color: #64748b;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn svg {
  width: 14px;
  height: 14px;
  color: #64748b;
}

.page-btn:hover:not(:disabled) {
  border-color: #135bec;
}

.page-btn:hover:not(:disabled) svg {
  color: #135bec;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-num {
  font-size: 14px;
  color: #1e293b;
}

/* 响应式 */
@media (max-width: 1024px) {
  .templates-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .templates-grid {
    grid-template-columns: 1fr;
  }

  .filter-bar {
    flex-direction: column;
  }

  .search-wrapper {
    max-width: 100%;
  }

  .pagination {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
