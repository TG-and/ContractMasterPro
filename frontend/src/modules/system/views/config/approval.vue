<template>
  <div class="approval-config">
    <el-form :model="approvalConfig" label-width="140px">
      <el-form-item label="审批超时时间(小时)">
        <el-input-number v-model="approvalConfig['approval.timeout_hours']" :min="1" :max="720" />
        <div class="form-tip">超过此时间未处理将发送催办通知</div>
      </el-form-item>

      <el-form-item label="自动催办间隔(小时)">
        <el-input-number v-model="approvalConfig['approval.reminder_interval']" :min="1" :max="168" />
        <div class="form-tip">催办通知的发送间隔</div>
      </el-form-item>

      <el-form-item label="允许驳回次数">
        <el-input-number v-model="approvalConfig['approval.max_reject_count']" :min="1" :max="10" />
      </el-form-item>

      <el-form-item label="驳回后处理">
        <el-select v-model="approvalConfig['approval.reject_action']">
          <el-option label="退回至草稿" value="back_to_draft" />
          <el-option label="退回至申请人" value="back_to_applicant" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave">保存配置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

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
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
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