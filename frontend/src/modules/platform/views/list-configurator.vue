<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ $t('platform.listConfigurator.title') }}</span>
          <el-button type="primary" @click="handleSave">{{ $t('common.save') }}</el-button>
        </div>
      </template>
      <ListConfigurator ref="listConfigRef" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ListConfigurator from '@platform/components/list-configurator/index.vue'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const listConfigRef = ref(null)

const handleSave = () => {
  const config = listConfigRef.value?.getConfig()
  console.log('List config:', JSON.stringify(config, null, 2))
  ElMessage.success(t('platform.listConfigurator.savedToConsole'))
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
