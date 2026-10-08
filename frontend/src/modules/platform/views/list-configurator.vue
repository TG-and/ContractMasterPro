<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>列表配置器</span>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </div>
      </template>
      <ListConfigurator ref="listConfigRef" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ListConfigurator from '@platform/components/list-configurator/index.vue'
import { ElMessage } from 'element-plus'

const listConfigRef = ref(null)

const handleSave = () => {
  const config = listConfigRef.value?.getConfig()
  console.log('List config:', JSON.stringify(config, null, 2))
  ElMessage.success('列表配置已保存到控制台')
}
</script>

<style scoped>
.page-container {
  padding: 16px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
