<template>
  <div class="column-editor">
    <div class="column-list">
      <div
        v-for="(col, index) in columns"
        :key="col.prop"
        class="column-item"
      >
        <el-checkbox v-model="col.visible" />
        <el-input v-model="col.label" class="label-input" />
        <el-input v-model="col.prop" class="prop-input" />
        <el-input-number v-model="col.width" :min="50" :max="500" />
        <el-checkbox v-model="col.sortable">{{ $t('common.sort') }}</el-checkbox>
        <el-button type="danger" size="small" @click="remove(index)">{{ $t('common.delete') }}</el-button>
      </div>
    </div>
    <el-button type="primary" @click="add">{{ $t('platform.listConfigurator.addColumn') }}</el-button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

const columns = props.modelValue

function add() {
  columns.push({
    prop: `column_${Date.now()}`,
    label: t('platform.listConfigurator.newColumn'),
    width: 120,
    sortable: false,
    visible: true
  })
}

function remove(index) {
  columns.splice(index, 1)
}
</script>

<style scoped>
.column-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.label-input {
  width: 120px;
}
.prop-input {
  width: 100px;
}
</style>
