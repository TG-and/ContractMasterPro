<template>
  <div class="ai-history-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <div class="header-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        </div>
        <div>
          <h1 class="page-title">{{ $t('ai.history') }}</h1>
          <p class="page-desc">{{ $t('ai.historyPage.desc') }}</p>
        </div>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-item">
        <el-date-picker
          v-model="filterDateRange"
          type="daterange"
          :range-separator="$t('common.to')"
          :start-placeholder="$t('common.startDate')"
          :end-placeholder="$t('common.endDate')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          clearable
          style="width: 280px"
        />
      </div>
      <div class="filter-item">
        <el-input
          v-model="searchKeyword"
          :placeholder="$t('ai.historyPage.searchPlaceholder')"
          clearable
          style="width: 220px"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
      <div class="filter-item">
        <el-select
          v-model="filterReviewer"
          :placeholder="$t('ai.historyPage.reviewerPlaceholder')"
          clearable
          style="width: 150px"
        >
          <el-option :label="$t('common.all')" value="" />
          <el-option :label="$t('ai.historyPage.reviewerOptions.ai')" value="AI审核" />
          <el-option :label="$t('ai.historyPage.reviewerOptions.zhangSan')" value="张三" />
          <el-option :label="$t('ai.historyPage.reviewerOptions.liSi')" value="李四" />
        </el-select>
      </div>
      <div class="filter-actions">
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          {{ $t('common.search') }}
        </el-button>
        <el-button @click="handleReset">{{ $t('common.reset') }}</el-button>
      </div>
    </div>

    <!-- 历史记录表格 -->
    <div class="table-container">
      <el-table
        :data="tableData"
        v-loading="loading"
        stripe
        border
        style="width: 100%"
      >
        <el-table-column prop="contractNo" :label="$t('ai.historyPage.columns.contractNo')" width="180" />
        <el-table-column prop="contractType" :label="$t('ai.historyPage.columns.contractType')" width="120" />
        <el-table-column prop="focusPoints" :label="$t('ai.historyPage.columns.focusPoints')" min-width="200" show-overflow-tooltip />
        <el-table-column prop="riskLevel" :label="$t('ai.riskLevel')" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getRiskTagType(row.riskLevel)" effect="plain">
              {{ getRiskText(row.riskLevel) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reviewTime" :label="$t('ai.historyPage.columns.reviewTime')" width="180" />
        <el-table-column prop="reviewer" :label="$t('ai.historyPage.columns.reviewer')" width="100" />
        <el-table-column :label="$t('common.actions')" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="table-actions">
              <el-button type="primary" link @click="handleView(row)">
                <el-icon><View /></el-icon>
                {{ $t('common.detail') }}
              </el-button>
              <el-button
                v-if="row.reportUrl"
                type="success"
                link
                @click="handleDownloadReport(row)"
              >
                <el-icon><Download /></el-icon>
                {{ $t('ai.historyPage.downloadReport') }}
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 详情对话框 -->
    <el-dialog
      v-model="detailVisible"
      :title="$t('ai.historyPage.detailTitle')"
      width="800px"
      destroy-on-close
      :close-on-click-modal="false"
    >
      <div class="detail-content" v-if="currentItem">
        <div class="detail-header">
          <div class="detail-info">
            <span class="contract-no">{{ currentItem.contractNo }}</span>
            <el-tag :type="getRiskTagType(currentItem.riskLevel)" effect="plain">
              {{ getRiskText(currentItem.riskLevel) }}
            </el-tag>
          </div>
          <span class="review-time">{{ currentItem.reviewTime }}</span>
        </div>

        <el-descriptions :column="2" border class="detail-descriptions">
          <el-descriptions-item :label="$t('ai.historyPage.contractName')">{{ currentItem.title }}</el-descriptions-item>
          <el-descriptions-item :label="$t('ai.historyPage.columns.contractType')">{{ currentItem.contractType }}</el-descriptions-item>
          <el-descriptions-item :label="$t('ai.historyPage.columns.reviewer')">{{ currentItem.reviewer }}</el-descriptions-item>
          <el-descriptions-item :label="$t('ai.historyPage.columns.reviewTime')">{{ currentItem.reviewTime }}</el-descriptions-item>
        </el-descriptions>

        <div class="detail-section">
          <h4 class="section-title">{{ $t('ai.reviewResult') }}</h4>
          <p class="result-text">{{ currentItem.summary }}</p>
        </div>

        <div class="detail-section" v-if="currentItem.risks && currentItem.risks.length > 0">
          <h4 class="section-title">
            <el-icon><Warning /></el-icon>
            {{ $t('ai.historyPage.risksFound', { count: currentItem.risks.length }) }}
          </h4>
          <div class="risk-list">
            <div
              v-for="(risk, idx) in currentItem.risks"
              :key="idx"
              class="risk-item"
              :class="risk.level"
            >
              <div class="risk-header">
                <el-tag :type="getRiskTagType(risk.level)" size="small">
                  {{ getRiskText(risk.level) }}
                </el-tag>
                <span class="risk-title">{{ risk.title }}</span>
              </div>
              <p class="risk-desc">{{ risk.description }}</p>
              <div class="risk-suggestion" v-if="risk.suggestion">
                <strong>{{ $t('ai.historyPage.suggestionLabel') }}</strong>{{ risk.suggestion }}
              </div>
            </div>
          </div>
        </div>

        <div class="detail-section" v-if="currentItem.suggestions && currentItem.suggestions.length > 0">
          <h4 class="section-title">
            <el-icon><Edit /></el-icon>
            {{ $t('ai.suggestions') }}
          </h4>
          <ul class="suggestion-list">
            <li v-for="(suggestion, idx) in currentItem.suggestions" :key="idx">
              {{ suggestion }}
            </li>
          </ul>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button
            v-if="currentItem && currentItem.reportUrl"
            type="success"
            @click="handleDownloadReport(currentItem)"
          >
            <el-icon><Download /></el-icon>
            {{ $t('ai.historyPage.downloadWordReport') }}
          </el-button>
          <el-button @click="detailVisible = false">{{ $t('common.close') }}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Search, View, Download, Warning, Edit } from '@element-plus/icons-vue'
import * as aiApi from '../api'

const { t } = useI18n()
const loading = ref(false)
const searchKeyword = ref('')
const filterDateRange = ref([])
const filterReviewer = ref('')
const tableData = ref([])
const detailVisible = ref(false)
const currentItem = ref(null)

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

async function fetchData() {
  loading.value = true
  try {
    // 调用后端API获取审核历史
    const response = await aiApi.getReviewHistory({
      page: pagination.page - 1,
      size: pagination.size
    })

    // 处理返回数据
    const records = response.data.content || response.data.records || []
    pagination.total = response.data.totalElements || response.data.total || records.length

    // 转换数据格式以匹配UI
    tableData.value = records.map(record => {
      let issues = []
      let suggestions = []
      try {
        if (record.result) {
          const resultObj = typeof record.result === 'string' ? JSON.parse(record.result) : record.result
          issues = resultObj.issues || []
          suggestions = resultObj.suggestions || []
        }
      } catch (e) {
        console.warn('解析审核结果失败:', e)
      }

      return {
        id: record.id,
        contractNo: record.contractNo || record.contractId || '-',
        title: record.contractType || t('ai.historyPage.defaultTitle'),
        contractType: record.contractType || '-',
        focusPoints: record.focusPoints || '-',
        riskLevel: record.riskLevel || 'low',
        reviewTime: record.createdAt ? formatDate(record.createdAt) : '-',
        reviewer: record.reviewerName || t('ai.review'),
        summary: suggestions || '',
        risks: issues,
        suggestions: Array.isArray(suggestions) ? suggestions : [suggestions],
        fileUrl: record.fileUrl || ''
      }
    })
  } catch (error) {
    console.error('获取审核历史失败:', error)
    ElMessage.error(t('ai.historyPage.messages.fetchFailed'))
    tableData.value = []
    pagination.total = 0
  } finally {
    loading.value = false
  }
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

function handleSearch() {
  pagination.page = 1
  fetchData()
}

function handleReset() {
  searchKeyword.value = ''
  filterDateRange.value = []
  filterReviewer.value = ''
  pagination.page = 1
  fetchData()
}

function handleView(row) {
  currentItem.value = row
  detailVisible.value = true
}

function handleDownloadReport(row) {
  // 模拟下载Word报告
  ElMessage.success(t('ai.historyPage.messages.downloading', { contractNo: row.contractNo }))
  // 实际项目中，这里应该调用API下载文件
  // window.open(row.reportUrl, '_blank')
}

function handleSizeChange(size) {
  pagination.size = size
  fetchData()
}

function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

function getRiskText(level) {
  const texts = { high: t('ai.high'), medium: t('ai.medium'), low: t('ai.low') }
  return texts[level] || level
}

function getRiskTagType(level) {
  const types = { high: 'danger', medium: 'warning', low: 'success' }
  return types[level] || 'info'
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.ai-history-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  margin-bottom: 24px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  border-radius: 12px;
}

.header-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-icon svg {
  width: 24px;
  height: 24px;
  color: white;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin: 0 0 8px 0;
}

.page-header .page-desc {
  color: rgba(255, 255, 255, 0.85);
}

.page-desc {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
}

/* 筛选栏 */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  margin-bottom: 20px;
  align-items: center;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.filter-item {
  display: flex;
  align-items: center;
}

.filter-actions {
  display: flex;
  gap: 12px;
  margin-left: auto;
}

/* 表格容器 */
.table-container {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.table-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
}

/* 详情对话框 */
.detail-content {
  padding: 10px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.detail-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.contract-no {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.review-time {
  font-size: 14px;
  color: #64748b;
}

.detail-descriptions {
  margin-bottom: 24px;
}

.detail-section {
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 16px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.result-text {
  font-size: 14px;
  color: #334155;
  line-height: 1.8;
  margin: 0;
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
}

/* 风险列表 */
.risk-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.risk-item {
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
  border-left: 4px solid #e2e8f0;
}

.risk-item.high {
  border-left-color: #ef4444;
  background: #fef2f2;
}

.risk-item.medium {
  border-left-color: #f59e0b;
  background: #fffbeb;
}

.risk-item.low {
  border-left-color: #22c55e;
  background: #f0fdf4;
}

.risk-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.risk-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.risk-desc {
  font-size: 13px;
  color: #64748b;
  margin: 0 0 12px 0;
  line-height: 1.6;
}

.risk-suggestion {
  font-size: 13px;
  color: #334155;
  margin: 0;
  padding: 12px;
  background: white;
  border-radius: 6px;
  line-height: 1.6;
}

/* 修改建议 */
.suggestion-list {
  margin: 0;
  padding-left: 20px;
}

.suggestion-list li {
  font-size: 14px;
  color: #334155;
  line-height: 2;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* 响应式 */
@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-item {
    width: 100%;
  }

  .filter-item :deep(.el-date-picker),
  .filter-item :deep(.el-input),
  .filter-item :deep(.el-select) {
    width: 100% !important;
  }

  .filter-actions {
    margin-left: 0;
    justify-content: flex-end;
  }
}
</style>
