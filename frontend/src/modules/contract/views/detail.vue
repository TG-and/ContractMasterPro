<template>
  <div class="contract-detail-page">
    <!-- 生命周期可视化 -->
    <ContractLifecycle :status="contract.status" :updated-at="contract.updatedAt" class="lifecycle-section" />

    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <button class="btn-back" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          返回
        </button>
        <div class="header-info">
          <h1 class="page-title">{{ contract.title }}</h1>
          <div class="contract-meta">
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
              {{ contract.contractNo }}
            </span>
            <span :class="['status-tag', contract.status]">{{ getStatusText(contract.status) }}</span>
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {{ contract.signDate }}
            </span>
          </div>
        </div>
      </div>
      <div class="header-actions">
        <template v-if="contract.status === 'draft'">
          <button class="btn-secondary" @click="handleEdit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            编辑
          </button>
          <button class="btn-primary" @click="handleSubmit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9,11 12,14 22,4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            提交审批
          </button>
        </template>
        <template v-else-if="contract.status === 'pending' || contract.status === 'reviewing'">
          <button class="btn-warning" @click="handleWithdraw">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="1,4 1,10 7,10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
            撤回
          </button>
        </template>
        <template v-else-if="contract.status === 'approved'">
          <button class="btn-primary" @click="handleComplete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
            确认完成
          </button>
        </template>
        <template v-else-if="contract.status === 'completed'">
          <button class="btn-secondary" @click="handleArchive">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="21,8 21,21 3,21 3,8"/>
              <rect x="1" y="3" width="22" height="5"/>
              <line x1="10" y1="12" x2="14" y2="12"/>
            </svg>
            归档
          </button>
        </template>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-wrapper">
      <!-- 左侧：合同信息 -->
      <div class="info-main">
        <!-- 标签页 -->
        <div class="section-card">
          <div class="tabs-container">
            <div class="tabs-header">
              <div
                :class="['tab-item', { active: activeTab === 'info' }]"
                @click="activeTab = 'info'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
                基本信息
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'content' }]"
                @click="activeTab = 'content'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                合同内容
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'approval' }]"
                @click="activeTab = 'approval'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                审批流程
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'milestone' }]"
                @click="activeTab = 'milestone'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                里程碑
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'ai-review' }]"
                @click="activeTab = 'ai-review'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
                AI审核
              </div>
            </div>
          </div>
        </div>

        <!-- 基本信息 -->
        <div v-show="activeTab === 'info'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">基本信息</h2>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">合同类型</span>
              <span class="info-value">{{ contract.type }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">合同金额</span>
              <span class="info-value amount">{{ formatCurrency(contract.amount, contract.currency) }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">甲方</span>
              <span class="info-value">{{ contract.partyA }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">乙方</span>
              <span class="info-value">{{ contract.partyB }}</span>
            </div>
            <div class="info-item" v-if="contract.partyC">
              <span class="info-label">丙方</span>
              <span class="info-value">{{ contract.partyC }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">签订日期</span>
              <span class="info-value">{{ contract.signDate }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">合同期限</span>
              <span class="info-value">{{ contract.startDate }} 至 {{ contract.endDate }}</span>
            </div>
          </div>
        </div>

        <!-- 合同内容 -->
        <div v-show="activeTab === 'content'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">合同内容</h2>
          </div>
          <div class="content-body" v-if="contract.content">
            <p>{{ contract.content }}</p>
          </div>
          <div class="content-placeholder" v-else>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            <p>暂无合同内容</p>
          </div>
        </div>

        <!-- 审批流程 -->
        <div v-show="activeTab === 'approval'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">审批流程</h2>
            <div class="workflow-info" v-if="contractWorkflowInfo.workflowName">
              <span class="workflow-name">{{ contractWorkflowInfo.workflowName }}</span>
              <el-tag :type="getWorkflowStatusType(contractWorkflowInfo.status)" size="small">
                {{ getWorkflowStatusText(contractWorkflowInfo.status) }}
              </el-tag>
            </div>
          </div>

          <!-- 待审批操作栏 -->
          <div v-if="pendingTask" class="pending-approval-bar">
            <div class="pending-task-info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              <span>您有待处理的审批任务：<strong>{{ pendingTask.taskName }}</strong></span>
            </div>
            <div class="pending-actions">
              <button class="btn-approve" @click="openApprovalDialog('approve')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
                通过
              </button>
              <button class="btn-reject" @click="openApprovalDialog('reject')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                驳回
              </button>
            </div>
          </div>

          <div class="approval-flow">
            <div
              v-for="(node, index) in approvalNodes"
              :key="index"
              :class="['flow-node', node.status]"
            >
              <div class="node-icon">
                <svg v-if="node.status === 'completed'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
                <svg v-else-if="node.status === 'current'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <div class="node-content">
                <span class="node-title">{{ node.title }}</span>
                <span class="node-handler">{{ node.handler }}</span>
                <span class="node-time" v-if="node.time">{{ node.time }}</span>
                <span class="node-opinion" v-if="node.opinion">{{ node.opinion }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 里程碑跟踪 -->
        <div v-show="activeTab === 'milestone'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">里程碑跟踪</h2>
            <button class="btn-add-milestone" @click="openMilestoneDialog()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              添加里程碑
            </button>
          </div>

          <!-- 里程碑统计 -->
          <div class="milestone-stats">
            <div class="stat-item">
              <span class="stat-value">{{ milestoneStats.total }}</span>
              <span class="stat-label">总里程碑</span>
            </div>
            <div class="stat-item">
              <span class="stat-value completed">{{ milestoneStats.completed }}</span>
              <span class="stat-label">已完成</span>
            </div>
            <div class="stat-item">
              <span class="stat-value pending">{{ milestoneStats.pending }}</span>
              <span class="stat-label">进行中</span>
            </div>
            <div class="stat-item">
              <span class="stat-value delayed">{{ milestoneStats.delayed }}</span>
              <span class="stat-label">已延期</span>
            </div>
          </div>

          <!-- 里程碑列表 -->
          <div v-if="loadingMilestones" class="loading-state">
            加载中...
          </div>
          <div v-else-if="milestones.length > 0" class="milestone-list">
            <div
              v-for="(milestone, index) in milestones"
              :key="milestone.id"
              :class="['milestone-item', milestone.status]"
            >
              <div class="milestone-line" v-if="index < milestones.length - 1"></div>
              <div class="milestone-icon">
                <svg v-if="milestone.status === 'completed'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
                <svg v-else-if="milestone.status === 'delayed'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <div class="milestone-content">
                <div class="milestone-header">
                  <span class="milestone-name">{{ milestone.name }}</span>
                  <el-tag :type="getMilestoneStatusType(milestone.status)" size="small">
                    {{ getMilestoneStatusText(milestone.status) }}
                  </el-tag>
                </div>
                <div class="milestone-dates">
                  <div class="date-item">
                    <span class="date-label">计划日期：</span>
                    <span class="date-value">{{ milestone.plannedDate || '-' }}</span>
                  </div>
                  <div class="date-item" v-if="milestone.actualDate">
                    <span class="date-label">实际日期：</span>
                    <span class="date-value completed">{{ milestone.actualDate }}</span>
                  </div>
                </div>
                <div class="milestone-remark" v-if="milestone.remark">
                  <span class="remark-label">备注：</span>
                  <span class="remark-value">{{ milestone.remark }}</span>
                </div>
                <div class="milestone-actions">
                  <el-button link type="primary" size="small" @click="openMilestoneDialog(milestone)">编辑</el-button>
                  <el-button link type="danger" size="small" @click="handleDeleteMilestone(milestone.id)">删除</el-button>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <p>暂无里程碑</p>
            <el-button type="primary" size="small" @click="openMilestoneDialog()">添加里程碑</el-button>
          </div>
        </div>

        <!-- 审批对话框 -->
        <el-dialog v-model="showApprovalDialog" :title="approvalAction === 'approve' ? '审批通过' : '审批驳回'" width="500px">
          <div class="approval-dialog-content">
            <div class="dialog-info">
              <span class="label">合同：</span>
              <span class="value">{{ contract.title }}</span>
            </div>
            <div class="dialog-info" v-if="pendingTask">
              <span class="label">当前任务：</span>
              <span class="value">{{ pendingTask.taskName }}</span>
            </div>
            <div class="form-group">
              <label class="form-label">审批意见</label>
              <textarea
                v-model="approvalComment"
                class="form-textarea"
                :placeholder="approvalAction === 'approve' ? '请输入审批意见（可选）' : '请输入驳回原因（必填）'"
                rows="4"
              ></textarea>
            </div>
          </div>
          <template #footer>
            <el-button @click="showApprovalDialog = false">取消</el-button>
            <el-button type="primary" @click="handleApproval">
              {{ approvalAction === 'approve' ? '确认通过' : '确认驳回' }}
            </el-button>
          </template>
        </el-dialog>

        <!-- 里程碑对话框 -->
        <el-dialog v-model="showMilestoneDialog" :title="editingMilestone ? '编辑里程碑' : '添加里程碑'" width="500px">
          <div class="milestone-dialog-content">
            <div class="form-group">
              <label class="form-label">里程碑名称 <span class="required">*</span></label>
              <input
                v-model="milestoneForm.name"
                type="text"
                class="form-input"
                placeholder="请输入里程碑名称"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">计划日期</label>
                <el-date-picker
                  v-model="milestoneForm.plannedDate"
                  type="date"
                  placeholder="选择计划日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  class="form-date-picker"
                />
              </div>
              <div class="form-group">
                <label class="form-label">实际日期</label>
                <el-date-picker
                  v-model="milestoneForm.actualDate"
                  type="date"
                  placeholder="选择实际日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  class="form-date-picker"
                />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">状态</label>
              <select v-model="milestoneForm.status" class="form-select">
                <option value="pending">待完成</option>
                <option value="completed">已完成</option>
                <option value="delayed">已延期</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">备注</label>
              <textarea
                v-model="milestoneForm.remark"
                class="form-textarea"
                placeholder="请输入备注信息"
                rows="3"
              ></textarea>
            </div>
          </div>
          <template #footer>
            <el-button @click="showMilestoneDialog = false">取消</el-button>
            <el-button type="primary" @click="handleSaveMilestone">
              {{ editingMilestone ? '保存' : '添加' }}
            </el-button>
          </template>
        </el-dialog>

        <!-- AI审核历史 -->
        <div v-show="activeTab === 'ai-review'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">AI审核历史</h2>
            <button class="btn-ai-review" @click="goToAIReview">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
              AI审核
            </button>
          </div>
          <div v-if="loadingReviewHistory" class="loading-state">
            加载中...
          </div>
          <div v-else-if="reviewHistory.length > 0" class="review-cards">
            <div v-for="record in reviewHistory" :key="record.id" class="review-card">
              <div class="review-card-header">
                <span class="review-time">{{ formatDateTime(record.createdAt) }}</span>
                <el-tag :type="getRiskTagType(record.riskLevel)" size="small">
                  {{ getRiskLabel(record.riskLevel) }}
                </el-tag>
              </div>
              <div class="review-focus-points" v-if="record.focusPoints">
                <span class="label">关注点：</span>
                <span class="value">{{ record.focusPoints }}</span>
              </div>
              <div class="review-issues" v-if="record.issues && record.issues.length > 0">
                <span class="label">发现问题：</span>
                <span class="value">{{ record.issues.length }} 个</span>
              </div>
              <div class="review-actions">
                <el-button link type="primary" @click="viewReviewDetail(record)">查看详情</el-button>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <p>暂无AI审核记录</p>
            <el-button type="primary" size="small" @click="goToAIReview">发起AI审核</el-button>
          </div>
        </div>
      </div>

      <!-- 右侧：附件和操作记录 -->
      <div class="info-side">
        <!-- 附件列表 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">合同附件</h2>
            <button class="btn-add-file" v-if="contract.status === 'draft'" @click="handleUpload">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              上传
            </button>
          </div>
          <div class="attachment-list">
            <div class="attachment-item" v-for="(file, index) in attachments" :key="index">
              <div class="file-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
              </div>
              <div class="file-info">
                <span class="file-name">{{ file.name }}</span>
                <span class="file-size">{{ file.size }}</span>
              </div>
              <button class="btn-icon" @click="handleDownload(file)" title="下载">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7,10 12,15 17,10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </button>
            </div>
            <div v-if="attachments.length === 0" class="no-attachment">
              <p>暂无附件</p>
            </div>
          </div>
        </div>

        <!-- 操作记录 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">操作记录</h2>
          </div>
          <div class="timeline">
            <div class="timeline-item" v-for="log in operationLogs" :key="log.id">
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <span class="log-action">{{ log.action }}</span>
                <span class="log-time">{{ log.time }}</span>
                <span class="log-user">{{ log.user }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import ContractLifecycle from '@/components/lifecycle/ContractLifecycle.vue'
import { getContractById, submitContract, cancelContractApproval, getMilestones, createMilestone, updateMilestone, deleteMilestone } from '@/modules/contract/api'
import { getContractReviewHistory } from '@/modules/ai-assistant/api'
import { getTodoList, approve, reject } from '@/modules/approval/api'
import request from '@/utils/request'

const router = useRouter()
const route = useRoute()

// 当前激活的标签页
const activeTab = ref('info')

const contract = ref({
  id: null,
  title: '',
  contractNo: '',
  type: '',
  partyA: '',
  partyB: '',
  partyC: '',
  amount: '',
  currency: 'CNY',
  signDate: '',
  startDate: '',
  endDate: '',
  status: '',
  content: ''
})

const attachments = ref([])
const operationLogs = ref([])

const approvalNodes = ref([])
const reviewHistory = ref([])
const loadingReviewHistory = ref(false)

// 审批流程相关
const workflowInstance = ref(null)
const pendingTask = ref(null)
const loadingWorkflow = ref(false)
const showApprovalDialog = ref(false)
const approvalComment = ref('')
const approvalAction = ref('approve')

// 合同工作流信息
const contractWorkflowInfo = ref({
  workflowId: null,
  workflowName: '',
  workflowInstanceId: null,
  status: ''
})

// 里程碑相关
const milestones = ref([])
const loadingMilestones = ref(false)
const showMilestoneDialog = ref(false)
const editingMilestone = ref(null)
const milestoneForm = ref({
  name: '',
  plannedDate: '',
  actualDate: '',
  status: 'pending',
  remark: ''
})

// 里程碑统计
const milestoneStats = computed(() => {
  const total = milestones.value.length
  const completed = milestones.value.filter(m => m.status === 'completed').length
  const pending = milestones.value.filter(m => m.status === 'pending').length
  const delayed = milestones.value.filter(m => m.status === 'delayed').length
  return { total, completed, pending, delayed }
})

const mockContract = {
  id: 1,
  title: '某某项目软件开发服务合同',
  contractNo: 'CT-20240215-001',
  type: '服务合同',
  partyA: '北京科技有限公司',
  partyB: '上海软件开发公司',
  partyC: '北京担保公司',
  amount: '500000',
  currency: 'CNY',
  signDate: '2024-02-15',
  startDate: '2024-03-01',
  endDate: '2024-12-31',
  status: 'reviewing',
  updatedAt: '2024-02-16 09:30',
  content: '本合同约定甲方委托乙方进行某某项目的软件开发工作，包括需求分析、系统设计、编码实现、测试验收等环节。合同金额为人民币伍拾万元整。'
}

const mockAttachments = [
  { name: '软件开发服务合同.docx', size: '256 KB' },
  { name: '技术规格说明书.pdf', size: '1.2 MB' }
]

const mockLogs = [
  { id: 1, action: '创建合同', time: '2024-02-15 10:30', user: '张三' },
  { id: 2, action: '提交审批', time: '2024-02-15 14:20', user: '张三' },
  { id: 3, action: '开始审核', time: '2024-02-16 09:00', user: '法务部 李四' }
]

const mockApprovalNodes = [
  { title: '部门经理审批', handler: '王经理', status: 'completed', time: '2024-02-15 15:30', opinion: '同意' },
  { title: '法务审核', handler: '李律师', status: 'current', time: '', opinion: '' },
  { title: '财务审批', handler: '赵财务', status: 'pending', time: '', opinion: '' }
]

function fetchContract() {
  const id = route.params.id
  if (id) {
    // 调用真实API获取合同详情
    getContractById(id).then(res => {
      // 适配不同的返回格式
      const data = res.data || res
      if (data && data.id) {
        contract.value = {
          id: data.id,
          title: data.title || '',
          contractNo: data.contractNo || '',
          type: data.type || '',
          partyA: data.partyA || '',
          partyB: data.partyB || '',
          partyC: data.partyC || '',
          amount: data.amount || '',
          currency: data.currency || 'CNY',
          signDate: data.signDate || '',
          startDate: data.startDate || '',
          endDate: data.endDate || '',
          status: data.status || 'draft',
          content: data.content || '',
          updatedAt: data.updatedAt || ''
        }
        // 获取审批进度信息
        fetchApprovalProgress(id)
        // 获取待办任务
        fetchWorkflowTasks(id)
        // 获取审核历史
        fetchReviewHistory(id)
      }
    }).catch(err => {
      console.error('获取合同详情失败:', err)
      // 如果API失败，使用mock数据
      contract.value = { ...mockContract, id: parseInt(id) }
    })
  }
}

// 获取合同审批进度
async function fetchApprovalProgress(contractId) {
  try {
    // 获取审批进度 - API路径为 /api/contract-approval
    const res = await request.get(`/contract-approval/progress/${contractId}`)
    const data = res.data || res
    if (data && data.hasProcess) {
      contractWorkflowInfo.value = {
        workflowId: data.processInstance?.processInstanceId || null,
        workflowName: '合同审批流程',
        workflowInstanceId: data.processInstance?.processInstanceId || null,
        status: data.status || ''
      }
      // 如果有流程实例，获取审批节点信息
      if (data.processInstance?.tasks && data.processInstance.tasks.length > 0) {
        const tasks = data.processInstance.tasks
        approvalNodes.value = tasks.map((task, index) => ({
          title: task.taskName || task.name || `审批节点${index + 1}`,
          handler: task.assignee || '待处理',
          status: index === 0 ? 'current' : 'pending',
          time: '',
          opinion: ''
        }))
      }
    } else {
      // 没有流程实例，根据合同状态设置
      contractWorkflowInfo.value = {
        workflowId: null,
        workflowName: '',
        workflowInstanceId: null,
        status: contract.value.status === 'pending' || contract.value.status === 'reviewing' ? 'running' : contract.value.status
      }
    }

    // 获取审批历史记录来填充已完成的审批节点
    const historyRes = await request.get(`/contract-approval/history/${contractId}`)
    const historyData = historyRes.data || historyRes
    if (historyData && historyData.hasHistory && historyData.historicTasks) {
      // 合并历史任务到审批节点
      const historicTasks = historyData.historicTasks
      if (historicTasks.length > 0) {
        const historyNodes = historicTasks.map(task => ({
          title: task.taskName || task.name || '审批',
          handler: task.assignee || task.assigneeId || '-',
          status: 'completed',
          time: task.endTime || task.time || '',
          opinion: task.comment || ''
        }))
        // 合并到现有节点（已完成的在前）
        approvalNodes.value = [...historyNodes, ...approvalNodes.value]
      }
    }
  } catch (error) {
    console.error('获取审批进度失败:', error)
  }
}

async function fetchWorkflowTasks(contractId) {
  loadingWorkflow.value = true
  try {
    // Get pending tasks for this contract
    const res = await getTodoList({ contractId, page: 0, size: 10 })
    const tasks = res.data?.content || res.data || res.content || []
    if (tasks.length > 0) {
      pendingTask.value = tasks[0]
    } else {
      pendingTask.value = null
    }
  } catch (error) {
    console.error('获取待办任务失败:', error)
    pendingTask.value = null
  } finally {
    loadingWorkflow.value = false
  }
}

function openApprovalDialog(action) {
  approvalAction.value = action
  approvalComment.value = ''
  showApprovalDialog.value = true
}

async function handleApproval() {
  if (!pendingTask.value) return

  try {
    if (approvalAction.value === 'approve') {
      await approve(pendingTask.value.id, { comment: approvalComment.value })
      ElMessage.success('审批已通过')
    } else {
      await reject(pendingTask.value.id, { comment: approvalComment.value })
      ElMessage.success('已驳回')
    }
    showApprovalDialog.value = false
    // Refresh workflow info
    fetchWorkflowTasks(route.params.id)
  } catch (error) {
    console.error('审批操作失败:', error)
    ElMessage.error('操作失败，请重试')
  }
}

async function fetchReviewHistory(contractId) {
  loadingReviewHistory.value = true
  try {
    const res = await getContractReviewHistory(contractId, { page: 0, size: 10 })
    reviewHistory.value = res.data.content || []
  } catch (error) {
    console.error('获取审核历史失败:', error)
  } finally {
    loadingReviewHistory.value = false
  }
}

function getRiskTagType(riskLevel) {
  const types = {
    high: 'danger',
    medium: 'warning',
    low: 'success'
  }
  return types[riskLevel] || 'info'
}

function getRiskLabel(riskLevel) {
  const labels = {
    high: '高风险',
    medium: '中风险',
    low: '低风险'
  }
  return labels[riskLevel] || '未知'
}

function formatDateTime(dateTime) {
  if (!dateTime) return '-'
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function goToAIReview() {
  router.push({
    path: '/ai/review',
    query: { contractId: contract.value.id }
  })
}

function viewReviewDetail(record) {
  router.push({
    path: '/ai/history',
    query: { id: record.id }
  })
}

function getWorkflowStatusType(status) {
  const types = {
    running: 'primary',
    completed: 'success',
    rejected: 'danger',
    withdrawn: 'info'
  }
  return types[status] || 'info'
}

function getWorkflowStatusText(status) {
  const texts = {
    running: '审批中',
    completed: '已完成',
    rejected: '已驳回',
    withdrawn: '已撤回'
  }
  return texts[status] || '未知'
}

// 里程碑相关函数
async function fetchMilestones() {
  loadingMilestones.value = true
  try {
    const contractId = route.params.id
    const res = await getMilestones(contractId)
    milestones.value = Array.isArray(res) ? res : res.data || []
  } catch (error) {
    console.error('获取里程碑失败:', error)
    milestones.value = []
  } finally {
    loadingMilestones.value = false
  }
}

function openMilestoneDialog(milestone = null) {
  if (milestone) {
    editingMilestone.value = milestone
    milestoneForm.value = {
      name: milestone.name,
      plannedDate: milestone.plannedDate,
      actualDate: milestone.actualDate,
      status: milestone.status,
      remark: milestone.remark || ''
    }
  } else {
    editingMilestone.value = null
    milestoneForm.value = {
      name: '',
      plannedDate: '',
      actualDate: '',
      status: 'pending',
      remark: ''
    }
  }
  showMilestoneDialog.value = true
}

async function handleSaveMilestone() {
  if (!milestoneForm.value.name) {
    ElMessage.warning('请输入里程碑名称')
    return
  }

  try {
    const contractId = route.params.id
    if (editingMilestone.value) {
      await updateMilestone(contractId, editingMilestone.value.id, milestoneForm.value)
      ElMessage.success('里程碑更新成功')
    } else {
      await createMilestone(contractId, milestoneForm.value)
      ElMessage.success('里程碑添加成功')
    }
    showMilestoneDialog.value = false
    fetchMilestones()
  } catch (error) {
    console.error('保存里程碑失败:', error)
    ElMessage.error('操作失败，请重试')
  }
}

async function handleDeleteMilestone(id) {
  try {
    await deleteMilestone(route.params.id, id)
    ElMessage.success('里程碑删除成功')
    fetchMilestones()
  } catch (error) {
    console.error('删除里程碑失败:', error)
    ElMessage.error('删除失败，请重试')
  }
}

function getMilestoneStatusType(status) {
  const types = {
    completed: 'success',
    pending: 'warning',
    delayed: 'danger'
  }
  return types[status] || 'info'
}

function getMilestoneStatusText(status) {
  const texts = {
    completed: '已完成',
    pending: '待完成',
    delayed: '已延期'
  }
  return texts[status] || '未知'
}

function goBack() {
  router.push('/contracts')
}

function handleEdit() {
  router.push(`/contracts/${contract.value.id}/edit`)
}

function handleSubmit() {
  const id = route.params.id
  submitContract(id).then(() => {
    ElMessage.success('提交审批成功')
    contract.value.status = 'pending'
    // 刷新审批进度
    fetchApprovalProgress(id)
  }).catch(err => {
    console.error('提交审批失败:', err)
    ElMessage.error('提交审批失败，请重试')
  })
}

function handleWithdraw() {
  const id = route.params.id
  cancelContractApproval(id, '用户撤回').then(() => {
    ElMessage.success('已撤回')
    contract.value.status = 'draft'
    // 刷新审批进度
    fetchApprovalProgress(id)
  }).catch(err => {
    console.error('撤回审批失败:', err)
    ElMessage.error('撤回失败，请重试')
  })
}

function handleComplete() {
  ElMessage.success('合同已完成')
  contract.value.status = 'completed'
}

function handleArchive() {
  ElMessage.success('合同已归档')
  contract.value.status = 'archived'
}

function handleUpload() {
  ElMessage.info('上传功能开发中')
}

function handleDownload(file) {
  ElMessage.success(`开始下载 ${file.name}`)
}

function getStatusText(status) {
  const texts = {
    draft: '草稿',
    pending: '待审批',
    reviewing: '审核中',
    approved: '已通过',
    rejected: '已驳回',
    completed: '已完成',
    archived: '已归档'
  }
  return texts[status] || status
}

function formatCurrency(amount, currency) {
  if (!amount) return '-'
  const symbols = { CNY: '¥', USD: '$', EUR: '€' }
  return `${symbols[currency] || '¥'} ${parseInt(amount).toLocaleString()}`
}

onMounted(() => {
  fetchContract()
  fetchMilestones()
})
</script>

<style scoped>
/* 标签页样式 */
.tabs-container {
  padding: 0;
}

.tabs-header {
  display: flex;
  gap: 0;
  border-bottom: 1px solid #e2e8f0;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.tab-item svg {
  width: 16px;
  height: 16px;
}

.tab-item:hover {
  color: #135bec;
}

.tab-item.active {
  color: #135bec;
  border-bottom-color: #135bec;
  font-weight: 500;
}

/* 里程碑样式 */
.btn-add-milestone {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: #eff6ff;
  cursor: pointer;
}

.btn-add-milestone svg {
  width: 14px;
  height: 14px;
}

.btn-add-milestone:hover {
  background: #dbeafe;
}

.milestone-stats {
  display: flex;
  gap: 24px;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
}

.stat-value.completed {
  color: #10b981;
}

.stat-value.pending {
  color: #f59e0b;
}

.stat-value.delayed {
  color: #ef4444;
}

.stat-label {
  font-size: 12px;
  color: #64748b;
}

.milestone-list {
  padding: 20px;
}

.milestone-item {
  display: flex;
  gap: 16px;
  position: relative;
  padding-bottom: 24px;
}

.milestone-item:last-child {
  padding-bottom: 0;
}

.milestone-item:last-child .milestone-line {
  display: none;
}

.milestone-line {
  position: absolute;
  left: 15px;
  top: 36px;
  width: 2px;
  height: calc(100% - 36px);
  background: #e2e8f0;
}

.milestone-item.completed .milestone-line {
  background: #10b981;
}

.milestone-item.delayed .milestone-line {
  background: #ef4444;
}

.milestone-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
  background: #f1f5f9;
  color: #64748b;
}

.milestone-item.completed .milestone-icon {
  background: #dcfce7;
  color: #10b981;
}

.milestone-item.delayed .milestone-icon {
  background: #fee2e2;
  color: #ef4444;
}

.milestone-icon svg {
  width: 16px;
  height: 16px;
}

.milestone-content {
  flex: 1;
  padding: 12px 16px;
  background: #f8fafc;
  border-radius: 8px;
}

.milestone-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.milestone-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.milestone-dates {
  display: flex;
  gap: 24px;
  margin-bottom: 8px;
}

.date-item {
  display: flex;
  gap: 8px;
  font-size: 13px;
}

.date-label {
  color: #64748b;
}

.date-value {
  color: #1e293b;
}

.date-value.completed {
  color: #10b981;
}

.milestone-remark {
  font-size: 13px;
  margin-bottom: 8px;
}

.remark-label {
  color: #64748b;
}

.remark-value {
  color: #334155;
}

.milestone-actions {
  display: flex;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #e2e8f0;
}

/* 里程碑对话框 */
.milestone-dialog-content {
  padding: 8px 0;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group .form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 8px;
}

.form-group .required {
  color: #ef4444;
}

.form-input,
.form-select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-select:focus {
  border-color: #135bec;
}

.form-date-picker {
  width: 100%;
}

.contract-detail-page {
  max-width: 1400px;
  margin: 0 auto;
}

.lifecycle-section {
  margin-bottom: 24px;
}

/* 页面头部 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-left {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.btn-back {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-back svg { width: 16px; height: 16px; }
.btn-back:hover { border-color: #135bec; color: #135bec; }

.header-info { display: flex; flex-direction: column; gap: 8px; }

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.contract-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #64748b;
}

.meta-item svg { width: 14px; height: 14px; }

.status-tag {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.draft { background: #f1f5f9; color: #64748b; }
.status-tag.pending { background: #fef3c7; color: #d97706; }
.status-tag.reviewing { background: #e0e7ff; color: #6366f1; }
.status-tag.approved { background: #dcfce7; color: #16a34a; }
.status-tag.rejected { background: #fee2e2; color: #dc2626; }
.status-tag.completed { background: #dcfce7; color: #16a34a; }
.status-tag.archived { background: #f1f5f9; color: #64748b; }

.header-actions { display: flex; gap: 12px; }

.btn-secondary,
.btn-primary,
.btn-warning {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary { border: 1px solid #e2e8f0; color: #64748b; background: white; }
.btn-secondary:hover { border-color: #135bec; color: #135bec; }

.btn-primary { border: none; color: white; background: #1e40af; }
.btn-primary:hover { background: #1e3a8a; }

.btn-warning { border: none; color: white; background: #f59e0b; }
.btn-warning:hover { background: #d97706; }

.btn-secondary svg,
.btn-primary svg,
.btn-warning svg { width: 16px; height: 16px; }

/* 内容区域 */
.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
}

.section-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.btn-add-file {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #135bec;
  background: #eff6ff;
  cursor: pointer;
}

.btn-add-file svg { width: 14px; height: 14px; }

/* 基本信息 */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 20px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 13px;
  color: #64748b;
}

.info-value {
  font-size: 14px;
  color: #1e293b;
  font-weight: 500;
}

.info-value.amount {
  color: #1e40af;
  font-size: 16px;
}

/* 合同内容 */
.content-body {
  padding: 20px;
  font-size: 14px;
  line-height: 1.8;
  color: #334155;
}

.content-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  color: #94a3b8;
}

.content-placeholder svg { width: 48px; height: 48px; margin-bottom: 12px; }
.content-placeholder p { margin: 0; font-size: 14px; }

/* 审批流程 */
.workflow-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workflow-name {
  font-size: 13px;
  color: #64748b;
}

.pending-approval-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #fef3c7;
  border-bottom: 1px solid #fcd34d;
}

.pending-task-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #92400e;
}

.pending-task-info svg {
  width: 18px;
  height: 18px;
  color: #f59e0b;
}

.pending-task-info strong {
  color: #b45309;
}

.pending-actions {
  display: flex;
  gap: 8px;
}

.btn-approve,
.btn-reject {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-approve {
  background: #10b981;
  color: white;
}

.btn-approve:hover {
  background: #059669;
}

.btn-reject {
  background: #ef4444;
  color: white;
}

.btn-reject:hover {
  background: #dc2626;
}

.btn-approve svg,
.btn-reject svg {
  width: 14px;
  height: 14px;
}

.approval-flow {
  padding: 20px;
}

.flow-node {
  display: flex;
  gap: 12px;
  padding-bottom: 20px;
  position: relative;
}

.flow-node:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 36px;
  width: 2px;
  height: calc(100% - 36px);
  background: #e2e8f0;
}

.flow-node.completed:not(:last-child)::before { background: #10b981; }

.node-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 600;
}

.flow-node.completed .node-icon { background: #dcfce7; color: #10b981; }
.flow-node.current .node-icon { background: #e0e7ff; color: #6366f1; }
.flow-node.pending .node-icon { background: #f1f5f9; color: #94a3b8; }

.node-icon svg { width: 16px; height: 16px; }

.node-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.node-title {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

.node-handler {
  font-size: 13px;
  color: #64748b;
}

.node-time {
  font-size: 12px;
  color: #94a3b8;
}

.node-opinion {
  font-size: 13px;
  color: #334155;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 6px;
  margin-top: 4px;
}

/* 附件列表 */
.attachment-list { padding: 16px 20px; }

.attachment-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  margin-bottom: 8px;
}

.file-icon {
  width: 36px;
  height: 36px;
  background: #eff6ff;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.file-icon svg { width: 18px; height: 18px; color: #135bec; }

.file-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.file-name { font-size: 13px; color: #1e293b; }
.file-size { font-size: 12px; color: #94a3b8; }

.btn-icon {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.btn-icon svg { width: 14px; height: 14px; color: #94a3b8; }
.btn-icon:hover { background: #e2e8f0; }
.btn-icon:hover svg { color: #135bec; }

.no-attachment { padding: 20px; text-align: center; color: #94a3b8; font-size: 14px; }

/* 时间线 */
.timeline { padding: 16px 20px; }

.timeline-item {
  display: flex;
  gap: 12px;
  padding-bottom: 16px;
  position: relative;
}

.timeline-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 16px;
  width: 2px;
  height: calc(100% - 16px);
  background: #e2e8f0;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #135bec;
  flex-shrink: 0;
  margin-top: 4px;
}

.timeline-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.log-action { font-size: 13px; color: #1e293b; }
.log-time { font-size: 12px; color: #94a3b8; }
.log-user { font-size: 12px; color: #64748b; }

@media (max-width: 1200px) {
  .content-wrapper { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .page-header { flex-direction: column; gap: 16px; }
  .header-actions { width: 100%; }
  .header-actions button { flex: 1; justify-content: center; }
  .info-grid { grid-template-columns: 1fr; }
  .contract-meta { flex-wrap: wrap; }
}

/* AI审核历史 */
.btn-ai-review {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  color: #6366f1;
  background: #eef2ff;
  cursor: pointer;
}

.btn-ai-review svg { width: 14px; height: 14px; }

.loading-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: #94a3b8;
}

.empty-state svg { width: 48px; height: 48px; margin-bottom: 12px; }
.empty-state p { margin: 0 0 16px 0; font-size: 14px; }

.review-cards {
  padding: 16px 20px;
}

.review-card {
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
  margin-bottom: 12px;
}

.review-card:last-child {
  margin-bottom: 0;
}

.review-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.review-time {
  font-size: 13px;
  color: #64748b;
}

.review-focus-points,
.review-issues {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
}

.review-focus-points .label,
.review-issues .label {
  color: #64748b;
  flex-shrink: 0;
}

.review-focus-points .value,
.review-issues .value {
  color: #334155;
}

.review-actions {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
}

/* 审批对话框 */
.approval-dialog-content {
  padding: 8px 0;
}

.dialog-info {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;
}

.dialog-info .label {
  color: #64748b;
  flex-shrink: 0;
}

.dialog-info .value {
  color: #1e293b;
}

.approval-dialog-content .form-group {
  margin-top: 16px;
}

.approval-dialog-content .form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 8px;
}

.approval-dialog-content .form-textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  outline: none;
  resize: vertical;
}

.approval-dialog-content .form-textarea:focus {
  border-color: #135bec;
}
</style>
