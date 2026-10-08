<template>
  <div class="config-page">
    <div class="page-header">
      <h1 class="page-title">系统配置</h1>
      <p class="page-desc">管理系统全局配置和参数设置</p>
    </div>

    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane label="AI服务" name="ai">
        <AIConfig />
      </el-tab-pane>

      <el-tab-pane label="审批规则" name="approval">
        <ApprovalConfig />
      </el-tab-pane>

      <el-tab-pane label="文件存储" name="file">
        <FileConfig />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AIConfig from './ai.vue'
import ApprovalConfig from './approval.vue'
import FileConfig from './file.vue'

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