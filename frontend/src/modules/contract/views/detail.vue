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
          {{ t('contract.actions.back') }}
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
            {{ t('contract.actions.edit') }}
          </button>
          <button class="btn-primary" @click="handleSubmit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9,11 12,14 22,4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            {{ t('contract.actions.submit') }}
          </button>
        </template>
        <template v-else-if="contract.status === 'pending' || contract.status === 'reviewing'">
          <button class="btn-warning" @click="handleWithdraw">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="1,4 1,10 7,10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
            {{ t('contract.actions.withdraw') }}
          </button>
        </template>
        <template v-else-if="contract.status === 'approved'">
          <button class="btn-primary" @click="handleComplete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
            {{ t('contract.actions.complete') }}
          </button>
        </template>
        <template v-else-if="contract.status === 'completed'">
          <button class="btn-secondary" @click="handleArchive">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="21,8 21,21 3,21 3,8"/>
              <rect x="1" y="3" width="22" height="5"/>
              <line x1="10" y1="12" x2="14" y2="12"/>
            </svg>
            {{ t('contract.actions.archive') }}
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
                {{ t('contract.detail.basicInfo') }}
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'content' }]"
                @click="activeTab = 'content'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                {{ t('contract.detail.contractContent') }}
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'approval' }]"
                @click="activeTab = 'approval'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                {{ t('contract.detail.approvalProcess') }}
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'milestone' }]"
                @click="activeTab = 'milestone'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                {{ t('contract.detail.milestoneTab') }}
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
                {{ t('contract.detail.aiReview') }}
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'obligation' }]"
                data-testid="tab-obligation"
                @click="activeTab = 'obligation'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 11l3 3L22 4"/>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                </svg>
                {{ t('obligation.tab') }}
              </div>
              <div
                :class="['tab-item', { active: activeTab === 'renewal' }]"
                data-testid="tab-renewal"
                @click="activeTab = 'renewal'"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                {{ t('renewal.tab') }}
              </div>
            </div>
          </div>
        </div>

        <!-- 基本信息 -->
        <div v-show="activeTab === 'info'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.basicInfo') }}</h2>
          </div>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">{{ t('contract.type') }}</span>
              <span class="info-value">{{ getTypeText(contract.type) }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t('contract.amount') }}</span>
              <span class="info-value amount">{{ formatCurrency(contract.amount, contract.currency) }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t('contract.partyA') }}</span>
              <span class="info-value">{{ contract.partyA }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t('contract.partyB') }}</span>
              <span class="info-value">{{ contract.partyB }}</span>
            </div>
            <div class="info-item" v-if="contract.partyC">
              <span class="info-label">{{ t('contract.detail.partyC') }}</span>
              <span class="info-value">{{ contract.partyC }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t('contract.form.signDate') }}</span>
              <span class="info-value">{{ contract.signDate }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t('contract.detail.contractTerm') }}</span>
              <span class="info-value">{{ t('contract.detail.dateRange', { start: contract.startDate, end: contract.endDate }) }}</span>
            </div>
          </div>
        </div>

        <!-- 合同内容 -->
        <div v-show="activeTab === 'content'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.contractContent') }}</h2>
          </div>
          <div class="content-body" v-if="contract.content">
            <p>{{ contract.content }}</p>
          </div>
          <div class="content-placeholder" v-else>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
            <p>{{ t('contract.detail.noContent') }}</p>
          </div>
        </div>

        <!-- 审批流程 -->
        <div v-show="activeTab === 'approval'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.approvalProcess') }}</h2>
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
              <span>{{ t('contract.detail.pendingTask', { name: pendingTask.taskName }) }}</span>
            </div>
            <div class="pending-actions">
              <button class="btn-approve" @click="openApprovalDialog('approve')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
                {{ t('contract.actions.approve') }}
              </button>
              <button class="btn-reject" @click="openApprovalDialog('reject')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                {{ t('contract.actions.reject') }}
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
            <h2 class="card-title">{{ t('contract.detail.milestones') }}</h2>
            <button class="btn-add-milestone" @click="openMilestoneDialog()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {{ t('contract.actions.addMilestone') }}
            </button>
          </div>

          <!-- 里程碑统计 -->
          <div class="milestone-stats">
            <div class="stat-item">
              <span class="stat-value">{{ milestoneStats.total }}</span>
              <span class="stat-label">{{ t('contract.detail.totalMilestones') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-value completed">{{ milestoneStats.completed }}</span>
              <span class="stat-label">{{ t('contract.detail.milestoneStatus.completed') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-value pending">{{ milestoneStats.pending }}</span>
              <span class="stat-label">{{ t('contract.detail.inProgress') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-value delayed">{{ milestoneStats.delayed }}</span>
              <span class="stat-label">{{ t('contract.detail.milestoneStatus.delayed') }}</span>
            </div>
          </div>

          <!-- 里程碑列表 -->
          <div v-if="loadingMilestones" class="loading-state">
            {{ t('contract.messages.loading') }}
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
                    <span class="date-label">{{ t('contract.detail.plannedDateLabel') }}</span>
                    <span class="date-value">{{ milestone.plannedDate || '-' }}</span>
                  </div>
                  <div class="date-item" v-if="milestone.actualDate">
                    <span class="date-label">{{ t('contract.detail.actualDateLabel') }}</span>
                    <span class="date-value completed">{{ milestone.actualDate }}</span>
                  </div>
                </div>
                <div class="milestone-remark" v-if="milestone.remark">
                  <span class="remark-label">{{ t('contract.detail.remarkLabel') }}</span>
                  <span class="remark-value">{{ milestone.remark }}</span>
                </div>
                <div class="milestone-actions">
                  <el-button link type="primary" size="small" @click="openMilestoneDialog(milestone)">{{ t('contract.actions.edit') }}</el-button>
                  <el-button link type="danger" size="small" @click="handleDeleteMilestone(milestone.id)">{{ t('contract.actions.delete') }}</el-button>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <p>{{ t('contract.detail.noMilestones') }}</p>
            <el-button type="primary" size="small" @click="openMilestoneDialog()">{{ t('contract.actions.addMilestone') }}</el-button>
          </div>
        </div>

        <!-- 审批对话框 -->
        <el-dialog v-model="showApprovalDialog" :title="approvalAction === 'approve' ? t('contract.detail.approveTitle') : t('contract.detail.rejectTitle')" width="500px">
          <div class="approval-dialog-content">
            <div class="dialog-info">
              <span class="label">{{ t('contract.detail.contractLabel') }}</span>
              <span class="value">{{ contract.title }}</span>
            </div>
            <div class="dialog-info" v-if="pendingTask">
              <span class="label">{{ t('contract.detail.currentTaskLabel') }}</span>
              <span class="value">{{ pendingTask.taskName }}</span>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.detail.approvalComment') }}</label>
              <textarea
                v-model="approvalComment"
                class="form-textarea"
                :placeholder="approvalAction === 'approve' ? t('contract.detail.approvalCommentPlaceholder') : t('contract.detail.rejectionReasonPlaceholder')"
                rows="4"
              ></textarea>
            </div>
          </div>
          <template #footer>
            <el-button @click="showApprovalDialog = false">{{ t('contract.actions.cancel') }}</el-button>
            <el-button type="primary" @click="handleApproval">
              {{ approvalAction === 'approve' ? t('contract.detail.confirmApprove') : t('contract.detail.confirmReject') }}
            </el-button>
          </template>
        </el-dialog>

        <!-- 里程碑对话框 -->
        <el-dialog v-model="showMilestoneDialog" :title="editingMilestone ? t('contract.detail.editMilestone') : t('contract.detail.addMilestone')" width="500px">
          <div class="milestone-dialog-content">
            <div class="form-group">
              <label class="form-label">{{ t('contract.detail.milestoneName') }} <span class="required">*</span></label>
              <input
                v-model="milestoneForm.name"
                type="text"
                class="form-input"
                :placeholder="t('contract.detail.milestoneNamePlaceholder')"
              />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t('contract.detail.plannedDate') }}</label>
                <el-date-picker
                  v-model="milestoneForm.plannedDate"
                  type="date"
                  :placeholder="t('contract.detail.selectPlannedDate')"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  class="form-date-picker"
                />
              </div>
              <div class="form-group">
                <label class="form-label">{{ t('contract.detail.actualDate') }}</label>
                <el-date-picker
                  v-model="milestoneForm.actualDate"
                  type="date"
                  :placeholder="t('contract.detail.selectActualDate')"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  class="form-date-picker"
                />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.detail.status') }}</label>
              <select v-model="milestoneForm.status" class="form-select">
                <option value="pending">{{ t('contract.detail.milestoneStatus.pending') }}</option>
                <option value="completed">{{ t('contract.detail.milestoneStatus.completed') }}</option>
                <option value="delayed">{{ t('contract.detail.milestoneStatus.delayed') }}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('contract.detail.remark') }}</label>
              <textarea
                v-model="milestoneForm.remark"
                class="form-textarea"
                :placeholder="t('contract.detail.remarkPlaceholder')"
                rows="3"
              ></textarea>
            </div>
          </div>
          <template #footer>
            <el-button @click="showMilestoneDialog = false">{{ t('contract.actions.cancel') }}</el-button>
            <el-button type="primary" @click="handleSaveMilestone">
              {{ editingMilestone ? t('contract.actions.save') : t('contract.actions.add') }}
            </el-button>
          </template>
        </el-dialog>

        <!-- AI审核历史 -->
        <div v-show="activeTab === 'ai-review'" class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.aiReviewHistory') }}</h2>
            <button class="btn-ai-review" @click="goToAIReview">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
              {{ t('contract.detail.aiReview') }}
            </button>
          </div>
          <div v-if="loadingReviewHistory" class="loading-state">
            {{ t('contract.messages.loading') }}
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
                <span class="label">{{ t('contract.detail.focusPoints') }}</span>
                <span class="value">{{ record.focusPoints }}</span>
              </div>
              <div class="review-issues" v-if="record.issues && record.issues.length > 0">
                <span class="label">{{ t('contract.detail.issuesFound') }}</span>
                <span class="value">{{ t('contract.detail.issueCount', { count: record.issues.length }) }}</span>
              </div>
              <div class="review-actions">
                <el-button link type="primary" @click="viewReviewDetail(record)">{{ t('contract.detail.viewDetail') }}</el-button>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <p>{{ t('contract.detail.noAIReview') }}</p>
            <el-button type="primary" size="small" @click="goToAIReview">{{ t('contract.detail.startAIReview') }}</el-button>
          </div>
        </div>

        <!-- 义务台账 -->
        <div v-if="activeTab === 'obligation' && contract.id" class="section-card">
          <ObligationPanel :contract-id="contract.id" />
        </div>

        <!-- 续约信息 -->
        <div v-if="activeTab === 'renewal' && contract.id" class="section-card">
          <RenewalPanel :contract-id="contract.id" />
        </div>
      </div>

      <!-- 右侧：附件和操作记录 -->
      <div class="info-side">
        <!-- 附件列表 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.attachments') }}</h2>
            <button class="btn-add-file" v-if="contract.status === 'draft'" @click="handleUpload">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {{ t('contract.detail.upload') }}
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
              <button class="btn-icon" @click="handleDownload(file)" :title="t('contract.actions.download')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7,10 12,15 17,10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </button>
            </div>
            <div v-if="attachments.length === 0" class="no-attachment">
              <p>{{ t('contract.detail.noAttachments') }}</p>
            </div>
          </div>
        </div>

        <!-- 操作记录 -->
        <div class="section-card">
          <div class="card-header">
            <h2 class="card-title">{{ t('contract.detail.operationLogs') }}</h2>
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
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import ContractLifecycle from '@/components/lifecycle/ContractLifecycle.vue'
import ObligationPanel from '@/modules/contract/components/ObligationPanel.vue'
import RenewalPanel from '@/modules/contract/components/RenewalPanel.vue'
import { getContractById, submitContract, cancelContractApproval, getMilestones, createMilestone, updateMilestone, deleteMilestone } from '@/modules/contract/api'
import { getContractReviewHistory } from '@/modules/ai-assistant/api'
import { getTodoList, approve, reject } from '@/modules/approval/api'
import request from '@/utils/request'
import { useFormat } from '@/composables/useFormat'

const router = useRouter()
const route = useRoute()
const { t, te } = useI18n()
const {
  formatDateTime: formatDateTimeTz,
  formatCurrency: formatCurrencyTz
} = useFormat()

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
        workflowName: t('contract.detail.approvalProcessName'),
        workflowInstanceId: data.processInstance?.processInstanceId || null,
        status: data.status || ''
      }
      // 如果有流程实例，获取审批节点信息
      if (data.processInstance?.tasks && data.processInstance.tasks.length > 0) {
        const tasks = data.processInstance.tasks
        approvalNodes.value = tasks.map((task, index) => ({
          title: task.taskName || task.name || t('contract.detail.approvalNode', { index: index + 1 }),
          handler: task.assignee || t('contract.detail.pendingHandler'),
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
          title: task.taskName || task.name || t('contract.detail.approvalNodeDefault'),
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
      ElMessage.success(t('contract.messages.approvalSuccess'))
    } else {
      await reject(pendingTask.value.id, { comment: approvalComment.value })
      ElMessage.success(t('contract.messages.rejected'))
    }
    showApprovalDialog.value = false
    // Refresh workflow info
    fetchWorkflowTasks(route.params.id)
  } catch (error) {
    console.error('审批操作失败:', error)
    ElMessage.error(t('contract.messages.operationFailed'))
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
  const key = 'contract.detail.risk.' + riskLevel
  return riskLevel && te(key) ? t(key) : t('contract.detail.risk.unknown')
}

function formatDateTime(dateTime) {
  if (!dateTime) return '-'
  return formatDateTimeTz(dateTime, { withSeconds: false })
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
  const key = 'contract.detail.workflowStatus.' + status
  return status && te(key) ? t(key) : t('contract.detail.workflowStatus.unknown')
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
    ElMessage.warning(t('contract.messages.milestoneNameRequired'))
    return
  }

  try {
    const contractId = route.params.id
    if (editingMilestone.value) {
      await updateMilestone(contractId, editingMilestone.value.id, milestoneForm.value)
      ElMessage.success(t('contract.messages.milestoneUpdated'))
    } else {
      await createMilestone(contractId, milestoneForm.value)
      ElMessage.success(t('contract.messages.milestoneAdded'))
    }
    showMilestoneDialog.value = false
    fetchMilestones()
  } catch (error) {
    console.error('保存里程碑失败:', error)
    ElMessage.error(t('contract.messages.operationFailed'))
  }
}

async function handleDeleteMilestone(id) {
  try {
    await deleteMilestone(route.params.id, id)
    ElMessage.success(t('contract.messages.milestoneDeleted'))
    fetchMilestones()
  } catch (error) {
    console.error('删除里程碑失败:', error)
    ElMessage.error(t('contract.messages.deleteFailedRetry'))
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
  const key = 'contract.detail.milestoneStatus.' + status
  return status && te(key) ? t(key) : t('contract.detail.milestoneStatus.unknown')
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
    ElMessage.success(t('contract.messages.submitApprovalSuccess'))
    contract.value.status = 'pending'
    // 刷新审批进度
    fetchApprovalProgress(id)
  }).catch(err => {
    console.error('提交审批失败:', err)
    ElMessage.error(t('contract.messages.submitApprovalFailed'))
  })
}

function handleWithdraw() {
  const id = route.params.id
  cancelContractApproval(id, t('contract.messages.withdrawReason')).then(() => {
    ElMessage.success(t('contract.messages.withdrawn'))
    contract.value.status = 'draft'
    // 刷新审批进度
    fetchApprovalProgress(id)
  }).catch(err => {
    console.error('撤回审批失败:', err)
    ElMessage.error(t('contract.messages.withdrawFailed'))
  })
}

function handleComplete() {
  ElMessage.success(t('contract.messages.contractCompleted'))
  contract.value.status = 'completed'
}

function handleArchive() {
  ElMessage.success(t('contract.messages.contractArchived'))
  contract.value.status = 'archived'
}

function handleUpload() {
  ElMessage.info(t('contract.messages.uploadInDevelopment'))
}

function handleDownload(file) {
  ElMessage.success(t('contract.messages.downloadStarted', { name: file.name }))
}

function getStatusText(status) {
  if (!status) return '-'
  const key = 'contract.status.' + status
  return te(key) ? t(key) : status
}

/**
 * 获取合同类型文本
 */
function getTypeText(type) {
  const typeKeys = {
    '采购合同': 'purchase',
    '服务合同': 'service',
    '租赁合同': 'lease',
    '劳动合同': 'labor',
    '其他合同': 'other'
  }
  const key = typeKeys[type]
  return key ? t('contract.types.' + key) : (type || '-')
}

function formatCurrency(amount, currency) {
  if (amount === null || amount === undefined || amount === '') return '-'
  return formatCurrencyTz(amount, currency || contract.value?.currency || 'CNY')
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
