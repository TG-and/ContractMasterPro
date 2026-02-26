<template>
  <div class="ai-review-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-title">
        <h2>{{ $t('menu.aiAssistant') }}</h2>
        <p class="header-desc">AI智能审核 - 合同风险分析、合规性校验</p>
      </div>
    </div>

    <!-- 审核输入区 -->
    <div class="review-section">
      <el-card class="input-card">
        <template #header>
          <div class="card-header">
            <span>合同内容</span>
            <el-button size="small" @click="handleClear">清空</el-button>
          </div>
        </template>

        <el-form :model="form" label-width="100px">
          <el-form-item label="合同编号">
            <el-input v-model="form.contractNo" placeholder="请输入合同编号（可选）" />
          </el-form-item>

          <el-form-item label="合同类型">
            <el-select v-model="form.contractType" placeholder="请选择合同类型" style="width: 100%">
              <el-option value="采购合同" label="采购合同" />
              <el-option value="服务合同" label="服务合同" />
              <el-option value="租赁合同" label="租赁合同" />
              <el-option value="劳动合同" label="劳动合同" />
              <el-option value="其他" label="其他" />
            </el-select>
          </el-form-item>

          <el-form-item label="合同内容">
            <el-input
              v-model="form.content"
              type="textarea"
              :rows="12"
              placeholder="请粘贴合同正文内容，AI将自动分析风险点..."
              show-word-limit
              :maxlength="50000"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" :loading="loading" size="large" @click="handleReview" class="review-button">
              <el-icon><MagicStick /></el-icon>
              {{ loading ? '分析中...' : '开始AI审核' }}
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <!-- 审核结果区 -->
    <div class="result-section" v-if="result">
      <!-- 风险等级概览 -->
      <el-card class="result-card">
        <template #header>
          <div class="card-header">
            <span>{{ $t('ai.riskAnalysis') }}</span>
            <el-tag :type="getRiskType(result.riskLevel)" size="large">
              {{ $t(`ai.${result.riskLevel}`) }}
            </el-tag>
          </div>
        </template>

        <!-- 风险项列表 -->
        <div class="issues-list" v-if="result.issues && result.issues.length > 0">
          <el-alert
            v-for="(issue, index) in result.issues"
            :key="index"
            :title="issue.title"
            :type="getIssueType(issue.severity)"
            show-icon
            :closable="false"
            class="issue-item"
          >
            <template #default>
              <div class="issue-content">
                <p class="issue-desc">{{ issue.description }}</p>
                <p class="issue-suggestion" v-if="issue.suggestion">
                  <strong>建议：</strong>{{ issue.suggestion }}
                </p>
              </div>
            </template>
          </el-alert>
        </div>

        <el-empty v-else description="未发现风险项" />

        <!-- 修改建议 -->
        <el-divider v-if="result.suggestions" />

        <div class="suggestions-section" v-if="result.suggestions">
          <h4>
            <el-icon><Document /></el-icon>
            {{ $t('ai.suggestions') }}
          </h4>
          <div class="suggestions-content">
            {{ result.suggestions }}
          </div>
        </div>
      </el-card>
    </div>

    <!-- 示例提示 -->
    <div class="tips-section" v-if="!result">
      <el-card class="tips-card">
        <template #header>
          <span>使用提示</span>
        </template>
        <ul class="tips-list">
          <li>支持上传合同正文内容进行AI分析</li>
          <li>AI将识别潜在法律风险点和合规性问题</li>
          <li>提供修改建议，帮助完善合同条款</li>
          <li>支持中英文合同内容分析</li>
        </ul>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { MagicStick, Document } from '@element-plus/icons-vue'
import { reviewContract } from '../api'

const { t } = useI18n()

// 加载状态
const loading = ref(false)
// 审核结果
const result = ref(null)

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
 * 提交审核
 */
async function handleReview() {
  if (!form.content) {
    ElMessage.warning('请输入合同内容')
    return
  }

  loading.value = true
  try {
    const res = await reviewContract(form)
    result.value = res
    ElMessage.success('审核完成')
  } catch (error) {
    ElMessage.error('审核失败：' + (error.message || '未知错误'))
  } finally {
    loading.value = false
  }
}

/**
 * 获取风险等级类型
 * @param {string} level - 风险等级（high/medium/low）
 * @returns {string} Element Plus标签类型
 */
function getRiskType(level) {
  const types = {
    high: 'danger',
    medium: 'warning',
    low: 'success'
  }
  return types[level] || 'info'
}

/**
 * 获取问题类型
 * @param {string} severity - 问题严重程度（high/medium/low）
 * @returns {string} Element Plus告警类型
 */
function getIssueType(severity) {
  const types = {
    high: 'error',
    medium: 'warning',
    low: 'info'
  }
  return types[severity] || 'info'
}
</script>

<style scoped>
/* 页面容器 */
.ai-review-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  margin-bottom: 24px;
}

.header-title h2 {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
}

.header-desc {
  margin: 0;
  color: #64748b;
  font-size: 14px;
}

/* 审核区域 */
.review-section {
  margin-bottom: 24px;
}

.input-card {
  border-radius: 12px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
}

.review-button {
  width: 200px;
  height: 48px;
  font-size: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.review-button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* 结果区域 */
.result-section {
  margin-bottom: 24px;
}

.result-card {
  border-radius: 12px;
}

.result-card :deep(.el-card__header) {
  background: #f8fafc;
  border-bottom: 1px solid #e5e7eb;
}

/* 问题列表 */
.issues-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.issue-item {
  border-radius: 8px;
}

.issue-content {
  padding: 4px 0;
}

.issue-desc {
  margin: 0 0 8px 0;
  color: #374151;
}

.issue-suggestion {
  margin: 0;
  color: #64748b;
  font-size: 13px;
}

/* 建议区域 */
.suggestions-section {
  padding-top: 16px;
}

.suggestions-section h4 {
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1e293b;
}

.suggestions-content {
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
  white-space: pre-wrap;
  line-height: 1.8;
  color: #374151;
  font-size: 14px;
}

/* 提示区域 */
.tips-section {
  margin-bottom: 24px;
}

.tips-card {
  border-radius: 12px;
  background: #f8fafc;
}

.tips-list {
  margin: 0;
  padding-left: 20px;
  color: #64748b;
}

.tips-list li {
  margin-bottom: 8px;
}

.tips-list li:last-child {
  margin-bottom: 0;
}
</style>
