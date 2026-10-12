<template>
  <div class="approval-config">
    <el-form :model="approvalConfig" label-width="140px">
      <el-form-item :label="$t('system.config.approval.timeoutHours')">
        <el-input-number v-model="approvalConfig['approval.timeout_hours']" :min="1" :max="720" />
        <div class="form-tip">{{ $t('system.config.approval.timeoutHoursTip') }}</div>
      </el-form-item>

      <el-form-item :label="$t('system.config.approval.reminderInterval')">
        <el-input-number v-model="approvalConfig['approval.reminder_interval']" :min="1" :max="168" />
        <div class="form-tip">{{ $t('system.config.approval.reminderIntervalTip') }}</div>
      </el-form-item>

      <el-form-item :label="$t('system.config.approval.maxRejectCount')">
        <el-input-number v-model="approvalConfig['approval.max_reject_count']" :min="1" :max="10" />
      </el-form-item>

      <el-form-item :label="$t('system.config.approval.rejectAction')">
        <el-select v-model="approvalConfig['approval.reject_action']">
          <el-option :label="$t('system.config.approval.rejectActionBackToDraft')" value="back_to_draft" />
          <el-option :label="$t('system.config.approval.rejectActionBackToApplicant')" value="back_to_applicant" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave">{{ $t('system.config.approval.save') }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

const { t } = useI18n()

const approvalConfig = reactive({
  'approval.timeout_hours': 72,
  'approval.reminder_interval': 24,
  'approval.max_reject_count': 3,
  'approval.reject_action': 'back_to_draft'
})

const handleSave = async () => {
  try {
    for (const [key, value] of Object.entries(approvalConfig)) {
      await updateConfig(key, { configKey: key, configValue: String(value) })
    }
    ElMessage.success(t('system.config.saveSuccess'))
  } catch (error) {
    ElMessage.error(t('common.saveFailed'))
  }
}

onMounted(() => {
  getConfig().then(res => {
    const configs = res.data || []
    configs.forEach(c => {
      if (approvalConfig.hasOwnProperty(c.configKey)) {
        const val = c.configKey.includes('count') || c.configKey.includes('hours') || c.configKey.includes('interval')
          ? parseInt(c.configValue)
          : c.configValue
        approvalConfig[c.configKey] = val || approvalConfig[c.configKey]
      }
    })
  }).catch(console.error)
})
</script>

<style scoped>
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>