<template>
  <div class="config-page">
    <div class="page-header">
      <h1 class="page-title">{{ $t('system.config.title') }}</h1>
      <p class="page-desc">{{ $t('system.config.pageDesc') }}</p>
    </div>

    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane :label="$t('system.config.tab.ai')" name="ai">
        <AIConfig />
      </el-tab-pane>

      <el-tab-pane :label="$t('system.config.tab.approval')" name="approval">
        <ApprovalConfig />
      </el-tab-pane>

      <el-tab-pane :label="$t('system.config.tab.file')" name="file">
        <FileConfig />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AIConfig from './ai.vue'
import ApprovalConfig from './approval.vue'
import FileConfig from './file.vue'

const { t } = useI18n()
const activeTab = ref('ai')
</script>

<style scoped>
.config-page {
  padding: 20px;
}
.page-header {
  margin-bottom: 20px;
}
.page-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
}
.page-desc {
  color: #666;
  margin: 0;
}
</style>