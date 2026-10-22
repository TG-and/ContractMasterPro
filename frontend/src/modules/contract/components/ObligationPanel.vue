<template>
  <div class="obligation-panel" data-testid="obligation-panel">
    <!-- 统计 -->
    <div class="obligation-stats">
      <div class="stat-item">
        <span class="stat-value pending">{{ stats.pending }}</span>
        <span class="stat-label">{{ t('obligation.stats.pending') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value overdue">{{ stats.overdue }}</span>
        <span class="stat-label">{{ t('obligation.stats.overdue') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value upcoming">{{ stats.upcoming }}</span>
        <span class="stat-label">{{ t('obligation.stats.upcoming') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value completed">{{ stats.completed }}</span>
        <span class="stat-label">{{ t('obligation.stats.completed') }}</span>
      </div>
    </div>

    <!-- 工具栏 -->
    <div class="obligation-toolbar">
      <div class="obligation-filters">
        <el-select
          v-model="filters.status"
          class="obligation-filter-status"
          :placeholder="t('obligation.filter.status')"
          clearable
          @change="loadObligations"
        >
          <el-option :label="t('obligation.filter.allStatus')" value="" />
          <el-option
            v-for="s in statusOptions"
            :key="s"
            :label="t('obligation.status.' + s)"
            :value="s"
          />
        </el-select>
        <el-select
          v-model="filters.type"
          class="obligation-filter-type"
          :placeholder="t('obligation.filter.type')"
          clearable
          @change="loadObligations"
        >
          <el-option :label="t('obligation.filter.allType')" value="" />
          <el-option
            v-for="ty in typeOptions"
            :key="ty"
            :label="t('obligation.type.' + ty)"
            :value="ty"
          />
        </el-select>
        <el-select
          v-model="filters.overdue"
          class="obligation-filter-overdue"
          :placeholder="t('obligation.filter.overdue')"
          @change="loadObligations"
        >
          <el-option :label="t('obligation.filter.allStatus')" value="" />
          <el-option :label="t('obligation.filter.overdueOnly')" value="overdue" />
          <el-option :label="t('obligation.filter.notOverdueOnly')" value="not" />
        </el-select>
      </div>
      <div class="obligation-actions">
        <el-button size="small" class="obligation-refresh" @click="handleRefreshOverdue">
          {{ t('obligation.refreshOverdue') }}
        </el-button>
        <el-button type="primary" size="small" data-testid="obligation-add" @click="openDialog()">
          {{ t('obligation.add') }}
        </el-button>
      </div>
    </div>

    <!-- 列表 -->
    <el-table
      v-loading="loading"
      :data="obligations"
      class="obligation-table"
      data-testid="obligation-table"
      :row-class-name="rowClassName"
      size="small"
      empty-text=" "
    >
      <el-table-column :label="t('obligation.column.type')" width="90">
        <template #default="{ row }">
          <el-tag size="small" effect="plain">{{ t('obligation.type.' + row.type) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('obligation.column.title')" prop="title" min-width="160" show-overflow-tooltip />
      <el-table-column :label="t('obligation.column.responsible')" min-width="100">
        <template #default="{ row }">
          <span>{{ row.responsibleName || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="t('obligation.column.dueDate')" prop="dueDate" width="110" />
      <el-table-column :label="t('obligation.column.status')" width="100">
        <template #default="{ row }">
          <el-tag
            class="obligation-status-tag"
            size="small"
            :type="statusTagType(row)"
            :data-status="effectiveStatus(row)"
          >
            {{ t('obligation.status.' + effectiveStatus(row)) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('obligation.column.remind')" width="110">
        <template #default="{ row }">
          <span>{{ t('obligation.remindText', { days: row.remindDaysBefore }) }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="t('obligation.column.actions')" width="230" fixed="right">
        <template #default="{ row }">
          <el-button
            v-if="row.status !== 'DONE' && row.status !== 'CANCELLED'"
            link
            type="success"
            size="small"
            class="obligation-complete"
            @click="openComplete(row)"
          >{{ t('obligation.action.complete') }}</el-button>
          <el-button link type="primary" size="small" class="obligation-edit" @click="openDialog(row)">
            {{ t('obligation.action.edit') }}
          </el-button>
          <el-button
            v-if="row.status === 'DONE' || row.status === 'CANCELLED'"
            link
            type="warning"
            size="small"
            class="obligation-reopen"
            @click="handleReopen(row)"
          >{{ t('obligation.action.reopen') }}</el-button>
          <el-button
            v-else
            link
            type="info"
            size="small"
            class="obligation-cancel"
            @click="handleCancel(row)"
          >{{ t('obligation.action.cancel') }}</el-button>
          <el-button link type="danger" size="small" class="obligation-delete" @click="handleDelete(row)">
            {{ t('obligation.action.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div v-if="!loading && obligations.length === 0" class="obligation-empty" data-testid="obligation-empty">
      {{ t('obligation.empty') }}
    </div>

    <!-- 新增 / 编辑抽屉 -->
    <el-drawer
      v-model="dialogVisible"
      :title="editing ? t('obligation.edit') : t('obligation.add')"
      size="480px"
    >
      <el-form label-position="top" class="obligation-form">
        <el-form-item :label="t('obligation.form.type')" class="obligation-form-type">
          <el-select v-model="form.type" style="width: 100%">
            <el-option
              v-for="ty in typeOptions"
              :key="ty"
              :label="t('obligation.type.' + ty)"
              :value="ty"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('obligation.form.title')" class="obligation-form-title">
          <el-input v-model="form.title" :placeholder="t('obligation.form.titlePlaceholder')" />
        </el-form-item>
        <el-form-item :label="t('obligation.form.description')" class="obligation-form-description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            :placeholder="t('obligation.form.descriptionPlaceholder')"
          />
        </el-form-item>
        <el-form-item :label="t('obligation.form.responsibleParty')" class="obligation-form-party">
          <el-select v-model="form.responsibleParty" clearable style="width: 100%">
            <el-option
              v-for="p in partyOptions"
              :key="p"
              :label="t('obligation.party.' + p)"
              :value="p"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('obligation.form.responsibleName')" class="obligation-form-responsible">
          <el-input
            v-model="form.responsibleName"
            :placeholder="t('obligation.form.responsibleNamePlaceholder')"
          />
        </el-form-item>
        <el-form-item :label="t('obligation.form.startDate')" class="obligation-form-start">
          <el-date-picker
            v-model="form.startDate"
            type="date"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="t('obligation.form.dueDate')" class="obligation-form-due">
          <el-date-picker
            v-model="form.dueDate"
            type="date"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="t('obligation.form.recurrence')" class="obligation-form-recurrence">
          <el-select v-model="form.recurrence" style="width: 100%">
            <el-option
              v-for="r in recurrenceOptions"
              :key="r"
              :label="t('obligation.recurrence.' + r)"
              :value="r"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('obligation.form.recurrenceCount')" class="obligation-form-count">
          <el-input-number v-model="form.recurrenceCount" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item :label="t('obligation.form.remindDaysBefore')" class="obligation-form-remind">
          <el-input-number v-model="form.remindDaysBefore" :min="0" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('obligation.action.cancel') }}</el-button>
        <el-button type="primary" data-testid="obligation-submit" @click="handleSubmit">
          {{ t('obligation.action.save') }}
        </el-button>
      </template>
    </el-drawer>

    <!-- 标记完成 -->
    <el-dialog v-model="completeVisible" :title="t('obligation.complete.title')" width="460px">
      <el-input
        v-model="completeNote"
        class="obligation-complete-note"
        type="textarea"
        :rows="3"
        :placeholder="t('obligation.complete.notePlaceholder')"
      />
      <template #footer>
        <el-button @click="completeVisible = false">{{ t('obligation.action.cancel') }}</el-button>
        <el-button type="primary" data-testid="obligation-complete-submit" @click="handleComplete">
          {{ t('obligation.complete.confirm') }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  getObligations,
  createObligation,
  updateObligation,
  deleteObligation,
  completeObligation,
  cancelObligation,
  reopenObligation,
  getObligationStats,
  refreshOverdueObligations
} from '@/modules/contract/api'

const props = defineProps({
  contractId: { type: [String, Number], required: true }
})

const { t } = useI18n()

const typeOptions = ['PAYMENT', 'DELIVERY', 'REPORT', 'COMPLIANCE', 'OTHER']
const statusOptions = ['PENDING', 'IN_PROGRESS', 'DONE', 'OVERDUE', 'CANCELLED']
const partyOptions = ['OURS', 'THEIRS', 'BOTH']
const recurrenceOptions = ['NONE', 'MONTHLY', 'QUARTERLY', 'YEARLY']

const loading = ref(false)
const obligations = ref([])
const stats = reactive({ pending: 0, overdue: 0, upcoming: 0, completed: 0 })
const filters = reactive({ status: '', type: '', overdue: '' })

const dialogVisible = ref(false)
const editing = ref(null)
const form = reactive(emptyForm())

const completeVisible = ref(false)
const completeTarget = ref(null)
const completeNote = ref('')

function emptyForm() {
  return {
    type: 'PAYMENT',
    title: '',
    description: '',
    responsibleParty: '',
    responsibleName: '',
    startDate: '',
    dueDate: '',
    recurrence: 'NONE',
    recurrenceCount: undefined,
    remindDaysBefore: 7
  }
}

/** API 返回可能是裸数组或分页包装，统一成数组 */
function toList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.content)) return res.content
  if (Array.isArray(res?.data)) return res.data
  return []
}

async function loadObligations() {
  loading.value = true
  try {
    const params = {}
    if (filters.status) params.status = filters.status
    if (filters.type) params.type = filters.type
    if (filters.overdue === 'overdue') params.overdue = true
    if (filters.overdue === 'not') params.overdue = false
    const res = await getObligations(props.contractId, params)
    obligations.value = toList(res)
  } catch (e) {
    console.error('加载义务失败:', e)
    obligations.value = []
  } finally {
    loading.value = false
  }
}

async function loadStats() {
  try {
    const res = await getObligationStats(30)
    const data = res?.data ?? res ?? {}
    stats.pending = data.pending || 0
    stats.overdue = data.overdue || 0
    stats.upcoming = data.upcoming || 0
    stats.completed = data.completed || 0
  } catch (e) {
    console.error('加载义务统计失败:', e)
  }
}

function effectiveStatus(row) {
  return row.overdue ? 'OVERDUE' : row.status
}

function statusTagType(row) {
  const map = {
    OVERDUE: 'danger',
    IN_PROGRESS: 'primary',
    DONE: 'success',
    CANCELLED: 'info',
    PENDING: 'warning'
  }
  return map[effectiveStatus(row)] || 'info'
}

function rowClassName({ row }) {
  return row.overdue ? 'obligation-overdue-row' : ''
}

function openDialog(row = null) {
  if (row) {
    editing.value = row
    Object.assign(form, {
      type: row.type,
      title: row.title,
      description: row.description || '',
      responsibleParty: row.responsibleParty || '',
      responsibleName: row.responsibleName || '',
      startDate: row.startDate || '',
      dueDate: row.dueDate || '',
      recurrence: row.recurrence || 'NONE',
      recurrenceCount: row.recurrenceCount ?? undefined,
      remindDaysBefore: row.remindDaysBefore ?? 7
    })
  } else {
    editing.value = null
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!form.title || !form.dueDate) {
    ElMessage.warning(t('obligation.message.required'))
    return
  }
  const payload = { ...form }
  if (payload.recurrenceCount === undefined) delete payload.recurrenceCount
  if (!payload.startDate) delete payload.startDate
  if (!payload.responsibleParty) delete payload.responsibleParty
  try {
    if (editing.value) {
      await updateObligation(editing.value.id, payload)
      ElMessage.success(t('obligation.message.updated'))
    } else {
      await createObligation(props.contractId, payload)
      ElMessage.success(t('obligation.message.created'))
    }
    dialogVisible.value = false
    await refreshAll()
  } catch (e) {
    console.error('保存义务失败:', e)
  }
}

function openComplete(row) {
  completeTarget.value = row
  completeNote.value = ''
  completeVisible.value = true
}

async function handleComplete() {
  if (!completeTarget.value) return
  try {
    const res = await completeObligation(completeTarget.value.id, { completionNote: completeNote.value })
    const result = res?.data ?? res ?? {}
    if (result.generatedNext) {
      ElMessage.success(t('obligation.complete.generatedNext'))
    } else {
      ElMessage.success(t('obligation.complete.done'))
    }
    completeVisible.value = false
    await refreshAll()
  } catch (e) {
    console.error('标记完成失败:', e)
  }
}

async function handleCancel(row) {
  try {
    await cancelObligation(row.id)
    ElMessage.success(t('obligation.message.cancelled'))
    await refreshAll()
  } catch (e) {
    console.error('取消义务失败:', e)
  }
}

async function handleReopen(row) {
  try {
    await reopenObligation(row.id)
    ElMessage.success(t('obligation.message.reopened'))
    await refreshAll()
  } catch (e) {
    console.error('重新打开义务失败:', e)
  }
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(t('obligation.action.delete') + '?', '', { type: 'warning' })
  } catch {
    return
  }
  try {
    await deleteObligation(row.id)
    ElMessage.success(t('obligation.message.deleted'))
    await refreshAll()
  } catch (e) {
    console.error('删除义务失败:', e)
  }
}

async function handleRefreshOverdue() {
  try {
    const res = await refreshOverdueObligations()
    const count = (res?.data ?? res ?? {}).refreshed || 0
    ElMessage.success(t('obligation.refreshSuccess', { count }))
    await refreshAll()
  } catch (e) {
    console.error('刷新逾期状态失败:', e)
  }
}

async function refreshAll() {
  await Promise.all([loadObligations(), loadStats()])
}

onMounted(() => {
  refreshAll()
})
</script>

<style scoped>
.obligation-panel {
  padding: 0 20px 20px;
}
.obligation-stats {
  display: flex;
  gap: 24px;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
}
.obligation-stats .stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.obligation-stats .stat-value {
  font-size: 22px;
  font-weight: 600;
  color: #1e293b;
}
.obligation-stats .stat-value.overdue { color: #ef4444; }
.obligation-stats .stat-value.pending { color: #f59e0b; }
.obligation-stats .stat-value.upcoming { color: #135bec; }
.obligation-stats .stat-value.completed { color: #10b981; }
.obligation-stats .stat-label {
  font-size: 12px;
  color: #64748b;
}
.obligation-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  flex-wrap: wrap;
}
.obligation-filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.obligation-filters .el-select { width: 140px; }
.obligation-actions { display: flex; gap: 8px; }
.obligation-empty {
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}
.obligation-form-count :deep(.el-input-number),
.obligation-form-remind :deep(.el-input-number) {
  width: 100%;
}
</style>
