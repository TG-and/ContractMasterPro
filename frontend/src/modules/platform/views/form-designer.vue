<template>
  <div class="page-container">
    <e-designer class="designer" />
  </div>
</template>

<script setup>
import { EDesigner } from 'epic-designer'
</script>

<style scoped>
.page-container {
  height: calc(100vh - 120px);
  padding: 16px;
  background: #f5f7fa;
}

.page-container :deep(.designer) {
  height: 100%;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
</style>
