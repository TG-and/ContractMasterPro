<template>
  <div class="ai-config">
    <el-form :model="aiConfig" label-width="140px">
      <el-form-item label="AI服务地址">
        <el-input v-model="aiConfig['ai.api_url']" placeholder="http://localhost:11434/v1/chat/completions" />
        <div class="form-tip">Ollama或其他兼容OpenAI格式的AI服务地址</div>
      </el-form-item>

      <el-form-item label="API密钥">
        <el-input v-model="aiConfig['ai.api_key']" type="password" show-password />
      </el-form-item>

      <el-form-item label="默认模型">
        <el-select v-model="aiConfig['ai.default_model']" style="width: 100%">
          <el-option label="qwen2.5" value="qwen2.5" />
          <el-option label="llama2" value="llama2" />
          <el-option label="deepseek-r1" value="deepseek-r1" />
        </el-select>
      </el-form-item>

      <el-form-item label="超时时间(秒)">
        <el-input-number v-model="aiTimeout" :min="5" :max="300" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSave" :loading="saving">保存配置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getConfig, updateConfig } from '@/api/system'

const aiConfig = reactive({
  'ai.api_url': '',
  'ai.api_key': '',
  'ai.default_model': 'qwen2.5'
})

const aiTimeout = ref(30)
const saving = ref(false)

const loadConfig = async () => {
  try {
    const res = await getConfig()
    const configs = res.data || []
    configs.forEach(c => {
      if (c.configKey === 'ai.api_url') aiConfig['ai.api_url'] = c.configValue
      if (c.configKey === 'ai.api_key') aiConfig['ai.api_key'] = c.configValue
      if (c.configKey === 'ai.default_model') aiConfig['ai.default_model'] = c.configValue
      if (c.configKey === 'ai.timeout') aiTimeout.value = parseInt(c.configValue) || 30
    })
  } catch (error) {
    console.error('加载配置失败:', error)
  }
}

const handleSave = async () => {
  saving.value = true
  try {
    await updateConfig('ai.api_url', { configKey: 'ai.api_url', configValue: aiConfig['ai.api_url'] })
    await updateConfig('ai.api_key', { configKey: 'ai.api_key', configValue: aiConfig['ai.api_key'] })
    await updateConfig('ai.default_model', { configKey: 'ai.default_model', configValue: aiConfig['ai.default_model'] })
    await updateConfig('ai.timeout', { configKey: 'ai.timeout', configValue: String(aiTimeout.value) })
    ElMessage.success('配置保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadConfig()
})
</script>

<style scoped>
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>