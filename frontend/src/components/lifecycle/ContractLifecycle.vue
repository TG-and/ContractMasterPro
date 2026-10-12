<template>
  <div class="lifecycle-tracker">
    <div class="lifecycle-stages">
      <div
        v-for="(stage, index) in stages"
        :key="stage.key"
        :class="['stage-item', { completed: isCompleted(stage.key), current: isCurrent(stage.key), rejected: isRejected(stage.key) }]"
      >
        <!-- 连接线 -->
        <div v-if="index > 0" :class="['stage-line', { active: isLineActive(index) }]"></div>

        <!-- 阶段节点 -->
        <div class="stage-node">
          <div class="node-circle">
            <svg v-if="isCompleted(stage.key) && !isRejected(stage.key)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
            <svg v-else-if="isRejected(stage.key)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <span class="stage-label">{{ stage.label }}</span>
        </div>
      </div>
    </div>

    <!-- 当前阶段详情 -->
    <div class="current-stage-info" v-if="currentStage">
      <div class="info-header">
        <span class="stage-status" :class="currentStatusClass">
          {{ currentStageInfo.statusText }}
        </span>
        <span class="stage-time" v-if="currentStageInfo.time">{{ currentStageInfo.time }}</span>
      </div>
      <p class="stage-desc">{{ currentStageInfo.description }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  status: {
    type: String,
    required: true
  },
  currentNode: {
    type: String,
    default: ''
  },
  updatedAt: {
    type: String,
    default: ''
  }
})

const stages = computed(() => [
  {
    key: 'draft',
    label: t('contract.lifecycle.stages.draft.label'),
    statusText: t('contract.lifecycle.stages.draft.statusText'),
    description: t('contract.lifecycle.stages.draft.description'),
    icon: 'edit'
  },
  {
    key: 'pending',
    label: t('contract.lifecycle.stages.pending.label'),
    statusText: t('contract.lifecycle.stages.pending.statusText'),
    description: t('contract.lifecycle.stages.pending.description'),
    icon: 'clock'
  },
  {
    key: 'reviewing',
    label: t('contract.lifecycle.stages.reviewing.label'),
    statusText: t('contract.lifecycle.stages.reviewing.statusText'),
    description: t('contract.lifecycle.stages.reviewing.description'),
    icon: 'search'
  },
  {
    key: 'approved',
    label: t('contract.lifecycle.stages.approved.label'),
    statusText: t('contract.lifecycle.stages.approved.statusText'),
    description: t('contract.lifecycle.stages.approved.description'),
    icon: 'check'
  },
  {
    key: 'signed',
    label: t('contract.lifecycle.stages.signed.label'),
    statusText: t('contract.lifecycle.stages.signed.statusText'),
    description: t('contract.lifecycle.stages.signed.description'),
    icon: 'file-signature'
  },
  {
    key: 'executing',
    label: t('contract.lifecycle.stages.executing.label'),
    statusText: t('contract.lifecycle.stages.executing.statusText'),
    description: t('contract.lifecycle.stages.executing.description'),
    icon: 'play'
  },
  {
    key: 'completed',
    label: t('contract.lifecycle.stages.completed.label'),
    statusText: t('contract.lifecycle.stages.completed.statusText'),
    description: t('contract.lifecycle.stages.completed.description'),
    icon: 'flag'
  },
  {
    key: 'archived',
    label: t('contract.lifecycle.stages.archived.label'),
    statusText: t('contract.lifecycle.stages.archived.statusText'),
    description: t('contract.lifecycle.stages.archived.description'),
    icon: 'archive'
  }
])

const rejectedStage = computed(() => ({
  key: 'rejected',
  label: t('contract.lifecycle.rejected.label'),
  statusText: t('contract.lifecycle.rejected.statusText'),
  description: t('contract.lifecycle.rejected.description'),
  icon: 'x'
}))

// 状态映射到阶段
const statusToStage = {
  draft: 'draft',
  pending: 'pending',
  reviewing: 'reviewing',
  approved: 'approved',
  rejected: 'rejected',
  signed: 'signed',
  executing: 'executing',
  completed: 'completed',
  archived: 'archived'
}

const currentStage = computed(() => {
  const stageKey = statusToStage[props.status]
  if (stageKey === 'rejected') return rejectedStage.value
  return stages.value.find(s => s.key === stageKey)
})

const currentStatusClass = computed(() => {
  if (props.status === 'rejected') return 'rejected'
  if (props.status === 'completed') return 'completed'
  if (props.status === 'archived') return 'archived'
  return 'active'
})

const currentStageInfo = computed(() => {
  if (!currentStage.value) return {}
  return {
    statusText: currentStage.value.statusText,
    description: currentStage.value.description,
    time: props.updatedAt
  }
})

function isCompleted(key) {
  const currentIndex = stages.value.findIndex(s => s.key === statusToStage[props.status])
  const targetIndex = stages.value.findIndex(s => s.key === key)

  if (props.status === 'rejected') {
    // 驳回状态：只有之前完成的阶段算完成
    return targetIndex < currentIndex
  }

  return targetIndex < currentIndex
}

function isCurrent(key) {
  const stageKey = statusToStage[props.status]
  if (props.status === 'rejected') {
    return key === 'rejected'
  }
  return key === stageKey
}

function isRejected(key) {
  return props.status === 'rejected' && key === 'rejected'
}

function isLineActive(index) {
  const currentIndex = stages.value.findIndex(s => s.key === statusToStage[props.status])
  if (props.status === 'rejected') {
    return false // 驳回状态不显示连线
  }
  return index <= currentIndex
}
</script>

<style scoped>
.lifecycle-tracker {
  padding: 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.lifecycle-stages {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  padding: 0 10px;
}

.stage-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.stage-line {
  position: absolute;
  top: 16px;
  left: -50%;
  width: 100%;
  height: 3px;
  background: #e2e8f0;
  z-index: 0;
}

.stage-line.active {
  background: linear-gradient(90deg, #135bec, #60a5fa);
}

.stage-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.node-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: white;
  border: 3px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: #94a3b8;
  transition: all 0.3s ease;
}

.node-circle svg {
  width: 16px;
  height: 16px;
}

.stage-item.completed .node-circle {
  background: #135bec;
  border-color: #135bec;
  color: white;
}

.stage-item.current .node-circle {
  background: linear-gradient(135deg, #135bec, #1d4ed8);
  border-color: #135bec;
  color: white;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
  transform: scale(1.1);
}

.stage-item.rejected .node-circle {
  background: #ef4444;
  border-color: #ef4444;
  color: white;
}

.stage-label {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
  white-space: nowrap;
}

.stage-item.completed .stage-label,
.stage-item.current .stage-label {
  color: #1e293b;
}

/* 当前阶段详情 */
.current-stage-info {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #f1f5f9;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.stage-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.stage-status.active {
  background: #dbeafe;
  color: #2563eb;
}

.stage-status.completed {
  background: #dcfce7;
  color: #16a34a;
}

.stage-status.rejected {
  background: #fee2e2;
  color: #dc2626;
}

.stage-status.archived {
  background: #f1f5f9;
  color: #64748b;
}

.stage-time {
  font-size: 13px;
  color: #94a3b8;
}

.stage-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .lifecycle-stages {
    flex-wrap: wrap;
    gap: 16px;
  }

  .stage-item {
    flex: 0 0 calc(25% - 12px);
  }

  .stage-line {
    display: none;
  }
}
</style>
