<template>
  <div class="file-config">
    <el-form :model="fileConfig" label-width="140px">
      <el-form-item :label="$t('system.config.file.maxSize')">
        <el-input-number v-model="fileConfig['file.max_size']" :min="1" :max="500" />
      </el-form-item>

      <el-form-item :label="$t('system.config.file.allowedTypes')">
        <el-input v-model="fileConfig['file.allowed_types']" />
        <div class="form-tip">{{ $t('system.config.file.allowedTypesTip') }}</div>
      </el-form-item>

      <el-form-item :label="$t('system.config.file.storagePath')">
        <el-input v-model="fileConfig['file.storage_path']" />
        <div class="form-tip">{{ $t('system.config.file.storagePathTip') }}</div>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave">{{ $t('system.config.file.save') }}</el-button>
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

const fileConfig = reactive({
  'file.max_size': 50,
  'file.allowed_types': 'doc,docx,pdf',
  'file.storage_path': '/data/contracts'
})

const handleSave = async () => {
  try {
    for (const [key, value] of Object.entries(fileConfig)) {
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
      if (fileConfig.hasOwnProperty(c.configKey)) {
        if (c.configKey === 'file.max_size') {
          fileConfig[c.configKey] = parseInt(c.configValue) || 50
        } else {
          fileConfig[c.configKey] = c.configValue || fileConfig[c.configKey]
        }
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