<template>
  <div class="ai-review-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>
          <path d="M8.5 8.5v.01"/>
          <path d="M16 15.5v.01"/>
          <path d="M12 12v.01"/>
          <path d="M11 17v.01"/>
          <path d="M7 14v.01"/>
        </svg>
      </div>
      <div class="header-info">
        <h1 class="page-title">{{ $t('ai.reviewPage.title') }}</h1>
        <p class="page-desc">{{ $t('ai.reviewPage.desc') }}</p>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧：输入区 -->
      <div class="input-section">
        <!-- 标签页切换 -->
        <div class="input-tabs">
          <button :class="['tab-btn', { active: inputMode === 'text' }]" @click="inputMode = 'text'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            {{ $t('ai.reviewPage.tabs.text') }}
          </button>
          <button :class="['tab-btn', { active: inputMode === 'word' }]" @click="inputMode = 'word'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <path d="M12 18v-6"/>
              <path d="m9 15 3 3 3-3"/>
            </svg>
            {{ $t('ai.reviewPage.tabs.word') }}
          </button>
          <button :class="['tab-btn', { active: inputMode === 'pdf' }]" @click="inputMode = 'pdf'">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <path d="M10 12h4"/>
              <path d="M10 16h4"/>
            </svg>
            {{ $t('ai.reviewPage.tabs.pdf') }}
          </button>
        </div>

        <!-- 文本输入模式 -->
        <div v-show="inputMode === 'text'" class="section-card">
          <div class="card-header">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              {{ $t('ai.reviewPage.contractContent') }}
            </h3>
            <button class="btn-clear" @click="handleClear">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3,6 5,6 21,6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
              {{ $t('common.clear') }}
            </button>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractNo') }}</label>
            <input
              v-model="form.contractNo"
              type="text"
              :placeholder="$t('ai.reviewPage.contractNoPlaceholder')"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractType') }}</label>
            <select v-model="form.contractType" class="form-select">
              <option value="">{{ $t('ai.reviewPage.contractTypePlaceholder') }}</option>
              <option value="采购合同">{{ $t('ai.reviewPage.contractTypes.purchase') }}</option>
              <option value="服务合同">{{ $t('ai.reviewPage.contractTypes.service') }}</option>
              <option value="租赁合同">{{ $t('ai.reviewPage.contractTypes.rental') }}</option>
              <option value="劳动合同">{{ $t('ai.reviewPage.contractTypes.labor') }}</option>
              <option value="其他">{{ $t('ai.reviewPage.contractTypes.other') }}</option>
            </select>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.focusPoints') }}</label>
            <input
              v-model="focusPoints"
              type="text"
              class="form-input"
              :placeholder="$t('ai.reviewPage.focusPointsPlaceholder')"
            />
            <div class="input-hint">{{ $t('ai.reviewPage.focusPointsHint') }}</div>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractBody') }}</label>
            <textarea
              v-model="form.content"
              class="form-textarea"
              :placeholder="$t('ai.reviewPage.contractBodyPlaceholder')"
              :maxlength="50000"
            ></textarea>
            <div class="word-count">{{ form.content.length }} / 50000</div>
          </div>

          <button class="btn-review" :disabled="loading" @click="handleReview">
            <span v-if="loading" class="loading-spinner"></span>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>
            </svg>
            {{ loading ? $t('ai.reviewPage.analyzing') : $t('ai.reviewPage.startReview') }}
          </button>
        </div>

        <!-- Word上传模式 -->
        <div v-show="inputMode === 'word'" class="section-card">
          <div class="card-header">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
              {{ $t('ai.reviewPage.word.title') }}
            </h3>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractNo') }}</label>
            <input
              v-model="form.contractNo"
              type="text"
              :placeholder="$t('ai.reviewPage.contractNoPlaceholder')"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractType') }}</label>
            <select v-model="form.contractType" class="form-select">
              <option value="">{{ $t('ai.reviewPage.contractTypePlaceholder') }}</option>
              <option value="采购合同">{{ $t('ai.reviewPage.contractTypes.purchase') }}</option>
              <option value="服务合同">{{ $t('ai.reviewPage.contractTypes.service') }}</option>
              <option value="租赁合同">{{ $t('ai.reviewPage.contractTypes.rental') }}</option>
              <option value="劳动合同">{{ $t('ai.reviewPage.contractTypes.labor') }}</option>
              <option value="其他">{{ $t('ai.reviewPage.contractTypes.other') }}</option>
            </select>
          </div>

          <!-- 文件上传区 -->
          <div class="word-upload-area">
            <input
              ref="wordFileInput"
              type="file"
              accept=".docx,.doc"
              style="display: none"
              @change="handleWordFileChange"
            />
            <div v-if="!uploadedFile" class="upload-placeholder" @click="$refs.wordFileInput.click()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17,8 12,3 7,8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <p>{{ $t('ai.reviewPage.word.uploadText') }}</p>
              <span>{{ $t('ai.reviewPage.word.uploadHint') }}</span>
            </div>
            <div v-else class="uploaded-file">
              <div class="file-icon docx">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
              </div>
              <div class="file-info">
                <span class="file-name">{{ uploadedFile.name }}</span>
                <span class="file-size">{{ formatFileSize(uploadedFile.size) }}</span>
              </div>
              <button class="btn-remove" @click="removeUploadedFile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- 审核选项 -->
          <div class="review-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="addComments" />
              <span class="checkbox-custom"></span>
              {{ $t('ai.reviewPage.word.addComments') }}
            </label>
            <label class="checkbox-label">
              <input type="checkbox" v-model="highlightIssues" />
              <span class="checkbox-custom"></span>
              {{ $t('ai.reviewPage.word.highlightIssues') }}
            </label>
          </div>

          <button class="btn-review" :disabled="loading || !uploadedFile" @click="handleWordReview">
            <span v-if="loading" class="loading-spinner"></span>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>
            </svg>
            {{ loading ? $t('ai.reviewPage.analyzing') : $t('ai.reviewPage.word.startReview') }}
          </button>

          <!-- 批注预览说明 -->
          <div class="comment-info" v-if="addComments && uploadedFile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            <span>{{ $t('ai.reviewPage.word.commentInfo') }}</span>
          </div>
        </div>

        <!-- PDF上传模式 -->
        <div v-show="inputMode === 'pdf'" class="section-card">
          <div class="card-header">
            <h3>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
              {{ $t('ai.reviewPage.pdf.title') }}
            </h3>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractNo') }}</label>
            <input
              v-model="form.contractNo"
              type="text"
              :placeholder="$t('ai.reviewPage.contractNoPlaceholder')"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.contractType') }}</label>
            <select v-model="form.contractType" class="form-select">
              <option value="">{{ $t('ai.reviewPage.contractTypePlaceholder') }}</option>
              <option value="采购合同">{{ $t('ai.reviewPage.contractTypes.purchase') }}</option>
              <option value="服务合同">{{ $t('ai.reviewPage.contractTypes.service') }}</option>
              <option value="租赁合同">{{ $t('ai.reviewPage.contractTypes.rental') }}</option>
              <option value="劳动合同">{{ $t('ai.reviewPage.contractTypes.labor') }}</option>
              <option value="其他">{{ $t('ai.reviewPage.contractTypes.other') }}</option>
            </select>
          </div>

          <div class="form-group">
            <label>{{ $t('ai.reviewPage.focusPoints') }}</label>
            <input
              v-model="focusPoints"
              type="text"
              class="form-input"
              :placeholder="$t('ai.reviewPage.focusPointsPlaceholder')"
            />
            <div class="input-hint">{{ $t('ai.reviewPage.focusPointsHint') }}</div>
          </div>

          <!-- PDF文件上传区 -->
          <div class="word-upload-area">
            <input
              ref="pdfFileInput"
              type="file"
              accept=".pdf"
              style="display: none"
              @change="handlePdfFileChange"
            />
            <div v-if="!pdfFile" class="upload-placeholder" @click="$refs.pdfFileInput.click()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17,8 12,3 7,8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <p>{{ $t('ai.reviewPage.pdf.uploadText') }}</p>
              <span>{{ $t('ai.reviewPage.pdf.uploadHint') }}</span>
            </div>
            <div v-else class="uploaded-file">
              <div class="file-icon pdf">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                  <path d="M9 15v-2h2a1 1 0 1 1 0 2H9z"/>
                </svg>
              </div>
              <div class="file-info">
                <span class="file-name">{{ pdfFile.name }}</span>
                <span class="file-size">{{ formatFileSize(pdfFile.size) }}</span>
              </div>
              <button class="btn-remove" @click="removePdfFile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <button class="btn-review" :disabled="loading || !pdfFile" @click="handlePdfReview">
            <span v-if="loading" class="loading-spinner"></span>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>
            </svg>
            {{ loading ? $t('ai.reviewPage.analyzing') : $t('ai.reviewPage.startReview') }}
          </button>
        </div>

        <!-- 提示卡片 -->
        <div class="tips-card" v-if="!result">
          <div class="tips-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </div>
          <div class="tips-content">
            <h4>{{ $t('ai.reviewPage.tips.title') }}</h4>
            <ul>
              <li>{{ $t('ai.reviewPage.tips.item1') }}</li>
              <li>{{ $t('ai.reviewPage.tips.item2') }}</li>
              <li>{{ $t('ai.reviewPage.tips.item3') }}</li>
              <li>{{ $t('ai.reviewPage.tips.item4') }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 右侧：结果区 -->
      <div class="result-section">
        <!-- 风险等级概览 -->
        <div class="result-card" v-if="result">
          <div class="risk-header">
            <div class="risk-level" :class="result.riskLevel">
              <div class="risk-icon">
                <svg v-if="result.riskLevel === 'high'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <svg v-else-if="result.riskLevel === 'medium'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22,4 12,14.01 9,11.01"/>
                </svg>
              </div>
              <div class="risk-info">
                <span class="risk-label">{{ getRiskLabel(result.riskLevel) }}</span>
                <span class="risk-desc">{{ getRiskDesc(result.riskLevel) }}</span>
              </div>
            </div>
            <i18n-t keypath="ai.reviewPage.issueCount" tag="div" class="issue-count">
              <template #count>
                <strong>{{ result.issues?.length || 0 }}</strong>
              </template>
            </i18n-t>
          </div>

          <!-- 风险项列表 -->
          <div class="issues-list" v-if="result.issues && result.issues.length > 0">
            <div
              v-for="(issue, index) in result.issues"
              :key="index"
              class="issue-card"
              :class="issue.severity"
            >
              <div class="issue-header">
                <span class="issue-severity">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                  {{ getSeverityText(issue.severity) }}
                </span>
                <span class="issue-title">{{ issue.title }}</span>
              </div>
              <p class="issue-desc">{{ issue.description }}</p>
              <div class="issue-suggestion" v-if="issue.suggestion">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span>{{ issue.suggestion }}</span>
              </div>
            </div>
          </div>

          <div class="no-issues" v-else>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
            <p>{{ $t('ai.reviewPage.noIssues') }}</p>
          </div>

          <!-- 修改建议 -->
          <div class="suggestions-section" v-if="result.suggestions">
            <h4>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              {{ $t('ai.reviewPage.suggestions') }}
            </h4>
            <div class="suggestions-content">
              {{ result.suggestions }}
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div class="empty-result" v-else>
          <div class="empty-illustration">
            <svg viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
              <circle cx="60" cy="45" r="15" fill="#e0e7ff"/>
              <path d="M45 75 Q60 90 75 75" stroke="#6366f1" stroke-width="3" stroke-linecap="round" fill="none"/>
              <circle cx="40" cy="35" r="4" fill="#f59e0b"/>
              <circle cx="80" cy="35" r="4" fill="#22c55e"/>
            </svg>
          </div>
          <h3>{{ $t('ai.reviewPage.empty.title') }}</h3>
          <p>{{ $t('ai.reviewPage.empty.line1') }}<br/>{{ $t('ai.reviewPage.empty.line2') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import * as aiApi from '../api'
import { reviewContractWithAI, readWordFile, readPdfFile, generateWordWithComments, downloadWord } from '@/services/deepseek'

const { t } = useI18n()

// 加载状态
const loading = ref(false)
// 审核结果
const result = ref(null)

// 输入模式
const inputMode = ref('text')

// 审核关注点
const focusPoints = ref('')

// Word上传相关
const uploadedFile = ref(null)
const addComments = ref(true)
const highlightIssues = ref(true)
const wordFileInput = ref(null)

// PDF上传相关
const pdfFile = ref(null)
const pdfFileInput = ref(null)

// 表单数据
const form = reactive({
  contractNo: '',
  contractType: '',
  content: ''
})

/**
 * 清空表单
 */
function handleClear() {
  form.contractNo = ''
  form.contractType = ''
  form.content = ''
  result.value = null
}

/**
 * 提交审核（文本模式）
 */
async function handleReview() {
  if (!form.content) {
    ElMessage.warning(t('ai.reviewPage.messages.contentRequired'))
    return
  }

  loading.value = true
  result.value = null

  try {
    // 调用AI进行审核
    const aiResult = await reviewContractWithAI({
      text: form.content,
      contractType: form.contractType,
      focusPoints: focusPoints.value
    })
    result.value = aiResult
    ElMessage.success(t('ai.reviewPage.messages.reviewComplete'))

    // 保存审核记录到后端
    try {
      await aiApi.reviewContract({
        contractNo: form.contractNo,
        contractType: form.contractType,
        content: form.content,
        focusPoints: focusPoints.value,
        riskLevel: aiResult.riskLevel || 'low'
      })
    } catch (saveError) {
      console.warn('保存审核记录失败:', saveError)
    }
  } catch (error) {
    console.error('审核失败:', error)
    ElMessage.error(error.message || t('ai.reviewPage.messages.reviewFailed'))
  } finally {
    loading.value = false
  }
}

/**
 * 获取风险等级标签
 */
function getRiskLabel(level) {
  const labels = {
    high: t('ai.high'),
    medium: t('ai.medium'),
    low: t('ai.low')
  }
  return labels[level] || t('ai.pendingAssessment')
}

/**
 * 获取风险等级描述
 */
function getRiskDesc(level) {
  const descs = {
    high: t('ai.reviewPage.riskDesc.high'),
    medium: t('ai.reviewPage.riskDesc.medium'),
    low: t('ai.reviewPage.riskDesc.low')
  }
  return descs[level] || ''
}

/**
 * 获取严重程度文本
 */
function getSeverityText(severity) {
  const texts = {
    high: t('ai.reviewPage.severity.high'),
    medium: t('ai.reviewPage.severity.medium'),
    low: t('ai.reviewPage.severity.low')
  }
  return texts[severity] || ''
}

/**
 * 格式化文件大小
 */
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 处理Word文件选择
 */
function handleWordFileChange(event) {
  const file = event.target.files[0]
  if (!file) return

  // 验证文件类型
  const allowedTypes = ['.docx', '.doc']
  const fileName = file.name.toLowerCase()
  const isValid = allowedTypes.some(type => fileName.endsWith(type))

  if (!isValid) {
    ElMessage.warning(t('ai.reviewPage.messages.invalidWordFile'))
    return
  }

  // 验证文件大小 (最大10MB)
  if (file.size > 10 * 1024 * 1024) {
    ElMessage.warning(t('ai.reviewPage.messages.fileTooLarge'))
    return
  }

  uploadedFile.value = file
  ElMessage.success(t('ai.reviewPage.messages.uploadSuccess', { name: file.name }))
}

/**
 * 移除已上传文件
 */
function removeUploadedFile() {
  uploadedFile.value = null
  if (wordFileInput.value) {
    wordFileInput.value.value = ''
  }
}

/**
 * PDF文件选择
 */
function handlePdfFileChange(event) {
  const file = event.target.files[0]
  if (file) {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      ElMessage.warning(t('ai.reviewPage.messages.invalidPdfFile'))
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      ElMessage.warning(t('ai.reviewPage.messages.fileTooLarge'))
      return
    }
    pdfFile.value = file
    ElMessage.success(t('ai.reviewPage.messages.pdfUploadSuccess'))
  }
}

/**
 * 移除已上传的PDF文件
 */
function removePdfFile() {
  pdfFile.value = null
  if (pdfFileInput.value) {
    pdfFileInput.value.value = ''
  }
}

/**
 * 保存审核记录
 */
async function saveReviewRecord(data) {
  try {
    await aiApi.reviewContract(data)
  } catch (error) {
    console.warn('保存审核记录失败:', error)
  }
}

/**
 * 处理PDF文档审核
 */
async function handlePdfReview() {
  if (!pdfFile.value) {
    ElMessage.warning(t('ai.reviewPage.messages.pdfRequired'))
    return
  }

  loading.value = true
  result.value = null

  try {
    console.log('开始PDF审核，文件:', pdfFile.value.name)
    // 调用AI进行审核
    const aiResult = await reviewContractWithAI({
      file: pdfFile.value,
      contractType: form.contractType,
      focusPoints: focusPoints.value
    })

    console.log('AI审核结果:', aiResult)
    result.value = aiResult
    ElMessage.success(t('ai.reviewPage.messages.pdfReviewComplete'))

    // 保存审核记录
    await saveReviewRecord({
      contractNo: form.contractNo,
      contractType: form.contractType,
      content: aiResult.summary || '',
      riskLevel: aiResult.riskLevel || 'low',
      issues: aiResult.issues || [],
      focusPoints: focusPoints.value,
      fileUrl: ''
    })

    // 清除文件
    removePdfFile()
  } catch (error) {
    console.error('PDF审核失败:', error)
    const errorMsg = error.message || t('ai.reviewPage.messages.reviewFailedRetry')
    ElMessage.error(errorMsg)
  } finally {
    loading.value = false
  }
}

/**
 * 处理Word文档审核
 */
async function handleWordReview() {
  if (!uploadedFile.value) {
    ElMessage.warning(t('ai.reviewPage.messages.wordRequired'))
    return
  }

  loading.value = true
  result.value = null

  try {
    // 先提取原始文本
    const originalText = await readWordFile(uploadedFile.value)

    // 调用AI进行审核
    const aiResult = await reviewContractWithAI({
      file: uploadedFile.value,
      contractType: form.contractType,
      focusPoints: focusPoints.value
    })
    result.value = aiResult

    // 如果选择了添加批注功能，生成带批注的Word文档
    if (addComments.value) {
      const wordBlob = await generateWordWithComments({
        originalFile: uploadedFile.value,
        originalText: originalText,
        reviewResult: aiResult
      })

      // 生成文件名
      const fileName = uploadedFile.value.name.replace('.docx', t('ai.reviewPage.word.reportFileName'))

      // 下载文件
      downloadWord(wordBlob, fileName)

      ElMessage.success(t('ai.reviewPage.messages.wordReviewComplete'))
    } else {
      ElMessage.success(t('ai.reviewPage.messages.reviewComplete'))
    }
  } catch (error) {
    console.error('审核失败:', error)
    ElMessage.error(error.message || t('ai.reviewPage.messages.reviewFailed'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* 页面容器 */
.ai-review-page {
  max-width: 1400px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  margin-bottom: 24px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  border-radius: 12px;
  display: flex;
  align-items: center;
}

.page-header .header-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
}

.page-header .header-icon svg {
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
  margin: 0;
}

/* 主内容区 */
.main-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

/* 输入区 */
.input-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.card-header h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.card-header h3 svg {
  width: 20px;
  height: 20px;
  color: #6366f1;
}

.btn-clear {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 13px;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear svg {
  width: 14px;
  height: 14px;
}

.btn-clear:hover {
  background: #f8fafc;
  color: #1e293b;
}

/* 表单 */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
}

.form-input,
.form-select {
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  color: #1e293b;
  background: #f8fafc;
  transition: all 0.2s;
  outline: none;
  box-sizing: border-box;
}

.form-input:focus,
.form-select:focus {
  border-color: #135bec;
  background: white;
}

.form-textarea {
  width: 100%;
  height: 280px;
  padding: 14px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  color: #1e293b;
  background: #f8fafc;
  resize: none;
  transition: all 0.2s;
  outline: none;
  font-family: inherit;
  line-height: 1.6;
}

.form-textarea:focus {
  border-color: #135bec;
  background: white;
}

.word-count {
  text-align: right;
  font-size: 12px;
  color: #94a3b8;
  margin-top: 8px;
}

.input-hint {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 6px;
}

.btn-review {
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  cursor: pointer;
  transition: all 0.3s;
}

.btn-review svg {
  width: 20px;
  height: 20px;
}

.btn-review:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(19, 91, 236, 0.3);
}

.btn-review:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 提示卡片 */
.tips-card {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 16px;
  border: 1px solid #bae6fd;
}

.tips-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tips-icon svg {
  width: 22px;
  height: 22px;
  color: #0284c7;
}

.tips-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: #0369a1;
  margin: 0 0 8px 0;
}

.tips-content ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  color: #075985;
  line-height: 1.8;
}

/* 结果区 */
.result-section {
  min-height: 500px;
}

.result-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

/* 风险头部 */
.risk-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #f1f5f9;
  margin-bottom: 20px;
}

.risk-level {
  display: flex;
  align-items: center;
  gap: 14px;
}

.risk-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.risk-icon svg {
  width: 26px;
  height: 26px;
}

.risk-level.high .risk-icon {
  background: #fee2e2;
  color: #dc2626;
}

.risk-level.medium .risk-icon {
  background: #fef3c7;
  color: #d97706;
}

.risk-level.low .risk-icon {
  background: #dcfce7;
  color: #16a34a;
}

.risk-info {
  display: flex;
  flex-direction: column;
}

.risk-label {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
}

.risk-desc {
  font-size: 13px;
  color: #64748b;
}

.issue-count {
  font-size: 14px;
  color: #64748b;
}

.issue-count strong {
  color: #135bec;
  font-size: 18px;
}

/* 风险项列表 */
.issues-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.issue-card {
  padding: 18px;
  border-radius: 14px;
  border-left: 4px solid;
}

.issue-card.high {
  background: #fef2f2;
  border-left-color: #dc2626;
}

.issue-card.medium {
  background: #fffbeb;
  border-left-color: #d97706;
}

.issue-card.low {
  background: #f0fdf4;
  border-left-color: #16a34a;
}

.issue-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.issue-severity {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.issue-card.high .issue-severity {
  background: #fee2e2;
  color: #dc2626;
}

.issue-card.medium .issue-severity {
  background: #fef3c7;
  color: #d97706;
}

.issue-card.low .issue-severity {
  background: #dcfce7;
  color: #16a34a;
}

.issue-severity svg {
  width: 12px;
  height: 12px;
}

.issue-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.issue-desc {
  font-size: 13px;
  color: #475569;
  margin: 0 0 12px 0;
  line-height: 1.7;
}

.issue-suggestion {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  background: white;
  border-radius: 10px;
  font-size: 12px;
  color: #0369a1;
  line-height: 1.6;
}

.issue-suggestion svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  margin-top: 2px;
}

/* 无风险 */
.no-issues {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  color: #22c55e;
}

.no-issues svg {
  width: 48px;
  height: 48px;
  margin-bottom: 12px;
}

.no-issues p {
  font-size: 14px;
  margin: 0;
}

/* 建议区域 */
.suggestions-section {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #f1f5f9;
}

.suggestions-section h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 14px 0;
}

.suggestions-section h4 svg {
  width: 18px;
  height: 18px;
  color: #135bec;
}

.suggestions-content {
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  font-size: 13px;
  color: #475569;
  line-height: 2;
  white-space: pre-wrap;
}

/* 空状态 */
.empty-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
  background: white;
  border-radius: 20px;
  border: 1px solid #f1f5f9;
}

.empty-illustration {
  margin-bottom: 20px;
}

.empty-illustration svg {
  width: 120px;
  height: 120px;
}

.empty-result h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.empty-result p {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
  text-align: center;
}

/* 响应式 */
@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}

/* 输入标签页 */
.input-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.tab-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 20px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn svg {
  width: 18px;
  height: 18px;
}

.tab-btn:hover {
  border-color: #135bec;
  color: #135bec;
}

.tab-btn.active {
  border-color: #135bec;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  color: white;
}

/* Word上传区域 */
.word-upload-area {
  margin: 20px 0;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  border: 2px dashed #cbd5e1;
  border-radius: 16px;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-placeholder:hover {
  border-color: #135bec;
  background: #eff6ff;
}

.upload-placeholder svg {
  width: 48px;
  height: 48px;
  color: #94a3b8;
  margin-bottom: 12px;
}

.upload-placeholder p {
  font-size: 15px;
  font-weight: 500;
  color: #475569;
  margin: 0 0 6px 0;
}

.upload-placeholder span {
  font-size: 13px;
  color: #94a3b8;
}

.uploaded-file {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
}

.file-icon.docx {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon.docx svg {
  width: 24px;
  height: 24px;
  color: white;
}

.file-icon.pdf {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon.pdf svg {
  width: 24px;
  height: 24px;
  color: white;
}

.file-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.file-size {
  font-size: 12px;
  color: #94a3b8;
}

.btn-remove {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: #fee2e2;
  color: #dc2626;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-remove:hover {
  background: #fecaca;
}

.btn-remove svg {
  width: 16px;
  height: 16px;
}

/* 审核选项 */
.review-options {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 20px 0;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #475569;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  display: none;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #cbd5e1;
  border-radius: 5px;
  transition: all 0.2s;
  position: relative;
}

.checkbox-label input:checked + .checkbox-custom {
  background: #135bec;
  border-color: #135bec;
}

.checkbox-label input:checked + .checkbox-custom::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 3px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* 批注提示信息 */
.comment-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  background: #eff6ff;
  border-radius: 10px;
  margin-top: 16px;
}

.comment-info svg {
  width: 18px;
  height: 18px;
  color: #135bec;
  flex-shrink: 0;
}

.comment-info span {
  font-size: 13px;
  color: #1e40af;
}
</style>
