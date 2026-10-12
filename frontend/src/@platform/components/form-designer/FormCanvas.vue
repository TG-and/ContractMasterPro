<template>
  <div
    class="form-canvas"
    @dragover.prevent
    @drop="onDrop"
  >
    <div v-if="fields.length === 0" class="empty-tip">
      {{ $t('platform.formCanvas.emptyTip') }}
    </div>
    <div
      v-for="(field, index) in fields"
      :key="field.id"
      class="form-field"
      :class="{ selected: selectedFieldId === field.id }"
      @click="selectField(field)"
    >
      <div class="field-label">{{ field.label }}</div>
      <div class="field-control">
        <component :is="getFieldComponent(field.type)" :field="field" />
      </div>
      <div class="field-actions">
        <el-button size="small" @click.stop="removeField(index)">{{ $t('common.delete') }}</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ElInput, ElSelect, ElOption, ElRadio, ElRadioGroup, ElCheckbox, ElCheckboxGroup, ElDatePicker, ElSwitch, ElButton } from 'element-plus'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  fields: {
    type: Array,
    default: () => []
  },
  selectedFieldId: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['drop', 'select', 'remove'])

const { t } = useI18n()

function onDrop() {
  emit('drop')
}

function selectField(field) {
  emit('select', field)
}

function removeField(index) {
  emit('remove', index)
}

function getFieldComponent(type) {
  const componentMap = {
    input: ElInput,
    textarea: ElInput,
    number: ElInput,
    select: ElSelect,
    radio: ElRadioGroup,
    checkbox: ElCheckboxGroup,
    date: ElDatePicker,
    datetime: ElDatePicker,
    currency: ElInput,
    switch: ElSwitch
  }
  return componentMap[type] || ElInput
}
</script>

<style scoped>
.form-canvas {
  min-height: 100%;
  background: #fff;
  border: 1px dashed #ddd;
  border-radius: 4px;
}

.empty-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #999;
  font-size: 14px;
}

.form-field {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.2s;
}

.form-field:hover {
  background: #fafafa;
}

.form-field.selected {
  background: #e6f7ff;
  border-left: 3px solid #1890ff;
}

.form-field .field-label {
  width: 120px;
  font-size: 14px;
  color: #333;
}

.form-field .field-control {
  flex: 1;
}

.form-field .field-actions {
  opacity: 0;
  transition: opacity 0.2s;
}

.form-field:hover .field-actions,
.form-field.selected .field-actions {
  opacity: 1;
}
</style>