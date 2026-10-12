<template>
  <div class="field-palette">
    <div class="palette-title">{{ $t('platform.designer.fieldComponents') }}</div>
    <div class="field-list">
      <div
        v-for="field in fieldTypes"
        :key="field.type"
        class="field-item"
        draggable
        @dragstart="onDragStart(field)"
      >
        <span class="field-icon">{{ field.icon }}</span>
        <span class="field-label">{{ fieldTypeLabel(field.type) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { fieldTypes } from './formConfig.js'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

function fieldTypeLabel(type) {
  return t(`platform.fieldType.${type}`)
}

const emit = defineEmits(['drag-start'])

function onDragStart(field) {
  emit('drag-start', field)
}
</script>

<style scoped>
.field-palette {
  height: 100%;
  padding: 12px;
}

.palette-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}

.field-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  cursor: grab;
  transition: all 0.2s;
}

.field-item:hover {
  border-color: #409eff;
  background: #f0f7ff;
}

.field-item:active {
  cursor: grabbing;
}

.field-icon {
  font-size: 16px;
}

.field-label {
  font-size: 13px;
  color: #666;
}
</style>