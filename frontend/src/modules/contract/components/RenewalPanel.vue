<template>
  <div class="renewal-panel" data-testid="renewal-panel">
    <div class="renewal-stats">
      <div class="stat-item">
        <span class="stat-value pending">{{ stats.pending }}</span>
        <span class="stat-label">{{ t('renewal.stats.pending') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value upcoming">{{ stats.upcoming }}</span>
        <span class="stat-label">{{ t('renewal.stats.upcoming') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value renewed">{{ stats.renewed }}</span>
        <span class="stat-label">{{ t('renewal.stats.renewed') }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-value expired">{{ stats.expired }}</span>
        <span class="stat-label">{{ t('renewal.stats.expired') }}</span>
      </div>
    </div>

    <div class="renewal-toolbar">
      <span class="renewal-toolbar-title">{{ t('renewal.title') }}</span>
      <el-button type="primary" size="small" data-testid="renewal-add" @click="openDialog()">
        {{ t('renewal.add') }}
      </el-button>
    </div>

    <el-table
      v-loading="loading"
      :data="renewals"
      class="renewal-table"
      data-testid="renewal-table"
      size="small"
      highlight-current-row
      empty-text=" "
      @row-click="handleRowClick"
    >
      <el-table-column :label="t('renewal.column.renewalType')" width="110">
        <template #default="{ row }">
          <el-tag size="small" effect="plain">{{ t('renewal.type.' + row.renewalType) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('renewal.column.expiryDate')" prop="expiryDate" width="120" />
      <el-table-column :label="t('renewal.column.remindDaysBefore')" prop="remindDaysBefore" width="100" />
      <el-table-column :label="t('renewal.column.status')" width="110">
        <template #default="{ row }">
          <el-tag size="small" :type="statusTagType(row.status)">
            {{ t('renewal.status.' + row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="t('renewal.column.newExpiryDate')" width="130">
        <template #default="{ row }">
          <span class="renewal-new-expiry">{{ row.newExpiryDate || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="t('renewal.column.actions')" width="220" fixed="right">
        <template #default="{ row }">
          <el-button
            link
            type="success"
            size="small"
            class="renewal-execute"
            @click.stop="openExecute(row)"
          >{{ t('renewal.execute') }}</el-button>
          <el-button link type="primary" size="small" class="renewal-edit" @click.stop="openDialog(row)">
            {{ t('renewal.action.edit') }}
          </el-button>
          <el-button link type="danger" size="small" class="renewal-delete" @click.stop="handleDelete(row)">
            {{ t('renewal.action.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div v-if="!loading && renewals.length === 0" class="renewal-empty" data-testid="renewal-empty">
      {{ t('renewal.empty') }}
    </div>

    <!-- 续约历史 -->
    <div class="renewal-history" data-testid="renewal-history">
      <h4 class="history-title">{{ t('renewal.history.title') }}</h4>
      <div v-if="history.length > 0" class="history-list">
        <div v-for="item in history" :key="item.id" class="history-item">
          <div class="history-dot"></div>
          <div class="history-content">
            <span class="history-dates">
              {{ item.oldExpiryDate || '-' }} → {{ item.newExpiryDate || '-' }}
            </span>
            <span class="history-meta">
              {{ item.createBy || '-' }} · {{ formatTime(item.createTime) }}
            </span>
            <span v-if="item.remark" class="history-remark">{{ item.remark }}</span>
          </div>
        </div>
      </div>
      <div v-else class="history-empty">{{ t('renewal.history.empty') }}</div>
    </div>

    <!-- 新增 / 编辑抽屉 -->
    <el-drawer
      v-model="dialogVisible"
      :title="editing ? t('renewal.edit') : t('renewal.add')"
      size="460px"
    >
      <el-form label-position="top" class="renewal-form">
        <el-form-item :label="t('renewal.form.renewalType')" class="renewal-form-type">
          <el-select v-model="form.renewalType" style="width: 100%">
            <el-option
              v-for="ty in typeOptions"
              :key="ty"
              :label="t('renewal.type.' + ty)"
              :value="ty"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('renewal.form.expiryDate')" class="renewal-form-expiry">
          <el-date-picker
            v-model="form.expiryDate"
            type="date"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="t('renewal.form.remindDaysBefore')" class="renewal-form-remind">
          <el-input-number v-model="form.remindDaysBefore" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item
          v-if="editing"
          :label="t('renewal.form.status')"
          class="renewal-form-status"
        >
          <el-select v-model="form.status" style="width: 100%">
            <el-option
              v-for="s in statusOptions"
              :key="s"
              :label="t('renewal.status.' + s)"
              :value="s"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('renewal.form.remark')" class="renewal-form-remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="3"
            :placeholder="t('renewal.form.remarkPlaceholder')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('renewal.action.cancel') }}</el-button>
        <el-button type="primary" data-testid="renewal-submit" @click="handleSubmit">
          {{ t('renewal.action.save') }}
        </el-button>
      </template>
    </el-drawer>

    <!-- 执行续约 -->
    <el-dialog v-model="executeVisible" :title="t('renewal.execute.title')" width="460px">
      <el-form label-position="top">
        <el-form-item :label="t('renewal.execute.newExpiryDate')" class="renewal-execute-new-expiry">
          <el-date-picker
            v-model="executeForm.newExpiryDate"
            type="date"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item :label="t('renewal.execute.remark')" class="renewal-execute-remark">
          <el-input
            v-model="executeForm.remark"
            type="textarea"
            :rows="3"
            :placeholder="t('renewal.execute.remarkPlaceholder')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="executeVisible = false">{{ t('renewal.action.cancel') }}</el-button>
        <el-button type="primary" data-testid="renewal-execute-submit" @click="handleExecute">
          {{ t('renewal.execute.confirm') }}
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
  getRenewals,
  createRenewal,
  updateRenewal,
  deleteRenewal,
  executeRenewal,
  getRenewalHistory,
  getRenewalStats
} from '@/modules/contract/api'

const props = defineProps({
  contractId: { type: [String, Number], required: true }
})

const { t } = useI18n()

const typeOptions = ['AUTO', 'MANUAL', 'NONE']
const statusOptions = ['PENDING', 'IN_PROGRESS', 'RENEWED', 'EXPIRED', 'NOT_RENEWING']

const loading = ref(false)
const renewals = ref([])
const history = ref([])
const stats = reactive({ pending: 0, upcoming: 0, renewed: 0, expired: 0 })
const selectedRenewalId = ref(null)

const dialogVisible = ref(false)
const editing = ref(null)
const form = reactive(emptyForm())

const executeVisible = ref(false)
const executeTarget = ref(null)
const executeForm = reactive({ newExpiryDate: '', remark: '' })

function emptyForm() {
  return {
    renewalType: 'MANUAL',
    expiryDate: '',
    remindDaysBefore: 90,
    status: 'PENDING',
    remark: ''
  }
}

function toList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.content)) return res.content
  if (Array.isArray(res?.data)) return res.data
  return []
}

async function loadRenewals() {
  loading.value = true
  try {
    const res = await getRenewals(props.contractId)
    renewals.value = toList(res)
    if (renewals.value.length > 0) {
      const exists = renewals.value.some((r) => r.id === selectedRenewalId.value)
      if (!exists) {
        selectedRenewalId.value = renewals.value[0].id
      }
      await loadHistory(selectedRenewalId.value)
    } else {
      selectedRenewalId.value = null
      history.value = []
    }
  } catch (e) {
    console.error('加载续约失败:', e)
    renewals.value = []
  } finally {
    loading.value = false
  }
}

async function loadHistory(renewalId) {
  if (!renewalId) {
    history.value = []
    return
  }
  try {
    const res = await getRenewalHistory(renewalId)
    history.value = toList(res)
  } catch (e) {
    console.error('加载续约历史失败:', e)
    history.value = []
  }
}

async function loadStats() {
  try {
    const res = await getRenewalStats()
    const data = res?.data ?? res ?? {}
    stats.pending = data.pending || 0
    stats.upcoming = data.upcoming || 0
    stats.renewed = data.renewed || 0
    stats.expired = data.expired || 0
  } catch (e) {
    console.error('加载续约统计失败:', e)
  }
}

function statusTagType(status) {
  const map = {
    PENDING: 'warning',
    IN_PROGRESS: 'primary',
    RENEWED: 'success',
    EXPIRED: 'danger',
    NOT_RENEWING: 'info'
  }
  return map[status] || 'info'
}

function formatTime(value) {
  if (!value) return '-'
  return String(value).replace('T', ' ').slice(0, 19)
}

function handleRowClick(row) {
  selectedRenewalId.value = row.id
  loadHistory(row.id)
}

function openDialog(row = null) {
  if (row) {
    editing.value = row
    Object.assign(form, {
      renewalType: row.renewalType,
      expiryDate: row.expiryDate,
      remindDaysBefore: row.remindDaysBefore ?? 90,
      status: row.status,
      remark: row.remark || ''
    })
  } else {
    editing.value = null
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!form.expiryDate) {
    ElMessage.warning(t('renewal.message.required'))
    return
  }
  try {
    if (editing.value) {
      await updateRenewal(editing.value.id, { ...form })
      ElMessage.success(t('renewal.message.updated'))
    } else {
      await createRenewal(props.contractId, { ...form })
      ElMessage.success(t('renewal.message.created'))
    }
    dialogVisible.value = false
    await refreshAll()
  } catch (e) {
    console.error('保存续约失败:', e)
  }
}

function openExecute(row) {
  executeTarget.value = row
  executeForm.newExpiryDate = ''
  executeForm.remark = ''
  executeVisible.value = true
}

async function handleExecute() {
  if (!executeForm.newExpiryDate) {
    ElMessage.warning(t('renewal.execute.required'))
    return
  }
  try {
    await ElMessageBox.confirm(t('renewal.execute.confirmText'), t('renewal.execute.title'), {
      type: 'warning'
    })
  } catch {
    return
  }
  try {
    const res = await executeRenewal(executeTarget.value.id, { ...executeForm })
    const updated = res?.data ?? res
    executeVisible.value = false
    ElMessage.success(t('renewal.execute.success'))
    await refreshAll()
    if (updated) {
      selectedRenewalId.value = updated.id
      await loadHistory(updated.id)
    }
  } catch (e) {
    console.error('执行续约失败:', e)
  }
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(t('renewal.action.delete') + '?', '', { type: 'warning' })
  } catch {
    return
  }
  try {
    await deleteRenewal(row.id)
    ElMessage.success(t('renewal.message.deleted'))
    if (selectedRenewalId.value === row.id) {
      selectedRenewalId.value = null
    }
    await refreshAll()
  } catch (e) {
    console.error('删除续约失败:', e)
  }
}

async function refreshAll() {
  await Promise.all([loadRenewals(), loadStats()])
}

onMounted(() => {
  refreshAll()
})
</script>

<style scoped>
.renewal-panel {
  padding: 0 20px 20px;
}
.renewal-stats {
  display: flex;
  gap: 24px;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
}
.renewal-stats .stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.renewal-stats .stat-value {
  font-size: 22px;
  font-weight: 600;
  color: #1e293b;
}
.renewal-stats .stat-value.expired { color: #ef4444; }
.renewal-stats .stat-value.pending { color: #f59e0b; }
.renewal-stats .stat-value.upcoming { color: #135bec; }
.renewal-stats .stat-value.renewed { color: #10b981; }
.renewal-stats .stat-label {
  font-size: 12px;
  color: #64748b;
}
.renewal-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
}
.renewal-toolbar-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}
.renewal-empty {
  padding: 24px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}
.renewal-history {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}
.history-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 12px;
}
.history-item {
  display: flex;
  gap: 10px;
  padding: 8px 0;
}
.history-dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
  background: #135bec;
  flex-shrink: 0;
}
.history-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.history-dates {
  font-size: 13px;
  color: #1e293b;
  font-weight: 500;
}
.history-meta {
  font-size: 12px;
  color: #94a3b8;
}
.history-remark {
  font-size: 12px;
  color: #64748b;
}
.history-empty {
  font-size: 13px;
  color: #94a3b8;
}
.renewal-form-remind :deep(.el-input-number) {
  width: 100%;
}
</style>
