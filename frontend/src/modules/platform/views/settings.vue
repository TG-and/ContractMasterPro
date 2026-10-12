<template>
  <div class="page-container">
    <SettingsCenter>
      <template #dictionary>
        <DictManager />
      </template>
    </SettingsCenter>
  </div>
</template>

<script setup>
// 统一设置中心页面壳：
// - 系统参数 / 通知模板 由 @platform 底座组件承载；
// - 数据字典复用既有 dict-manager 实现（不复制一份）。
import SettingsCenter from '@/@platform/components/settings/SettingsCenter.vue'
import DictManager from '@/modules/platform/views/dict-manager.vue'
</script>

<style scoped>
.page-container {
  padding: 16px;
}
</style>
