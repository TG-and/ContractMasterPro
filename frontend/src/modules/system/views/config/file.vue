<template>
  <div class="file-config">
    <el-form :model="fileConfig" label-width="140px">
      <el-form-item label="最大文件大小(MB)">
        <el-input-number v-model="fileConfig['file.max_size']" :min="1" :max="500" />
      </el-form-item>

      <el-form-item label="允许的文件类型">
        <el-input v-model="fileConfig['file.allowed_types']" />
        <div class="form-tip">多个类型用逗号分隔，如: doc,docx,pdf,jpg,png</div>
      </el-form-item>

      <el-form-item label="存储路径">
        <el-input v-model="fileConfig['file.storage_path']" />
        <div class="form-tip">文件存储的服务器路径</div>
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
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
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