<template>
  <div class="settings-center">
    <div class="settings-center__header">
      <h3 class="settings-center__title">{{ t('platform.settings.title') }}</h3>
      <p class="settings-center__desc">{{ t('platform.settings.desc') }}</p>
    </div>

    <el-tabs v-model="activeTab" type="border-card" data-testid="settings-tabs">
      <el-tab-pane name="config">
        <template #label>
          <span data-testid="settings-tab-config">{{ t('platform.settings.tabs.config') }}</span>
        </template>
        <SystemConfigManager />
      </el-tab-pane>

      <el-tab-pane name="dict">
        <template #label>
          <span data-testid="settings-tab-dict">{{ t('platform.settings.tabs.dict') }}</span>
        </template>
        <slot name="dictionary">
          <el-empty :description="t('platform.settings.dictUnavailable')" />
        </slot>
      </el-tab-pane>

      <el-tab-pane name="template">
        <template #label>
          <span data-testid="settings-tab-template">{{ t('platform.settings.tabs.template') }}</span>
        </template>
        <NotificationTemplateManager />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SystemConfigManager from './SystemConfigManager.vue'
import NotificationTemplateManager from './NotificationTemplateManager.vue'

const { t } = useI18n()
const activeTab = ref('config')
</script>

<style scoped>
.settings-center {
  padding: 4px 0;
}

.settings-center__header {
  margin-bottom: 16px;
}

.settings-center__title {
  margin: 0 0 4px;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.settings-center__desc {
  margin: 0;
  font-size: 13px;
  color: #64748b;
}
</style>
