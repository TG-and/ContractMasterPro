<template>
  <div class="action-config">
    <div class="action-list">
      <div
        v-for="(action, index) in operations"
        :key="action.action"
        class="action-item"
      >
        <el-input v-model="action.label" class="label-input" />
        <el-select v-model="action.type" class="type-select">
          <el-option :label="$t('platform.actionType.primary')" value="primary" />
          <el-option :label="$t('platform.actionType.default')" value="default" />
          <el-option :label="$t('platform.actionType.danger')" value="danger" />
          <el-option :label="$t('platform.actionType.success')" value="success" />
        </el-select>
        <el-input v-model="action.icon" class="icon-input" :placeholder="$t('platform.listConfigurator.icon')" />
        <el-button type="danger" size="small" @click="remove(index)">{{ $t('common.delete') }}</el-button>
      </div>
    </div>
    <el-button type="primary" @click="add">{{ $t('platform.listConfigurator.addAction') }}</el-button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

const operations = props.modelValue

function add() {
  operations.push({
    action: `action_${Date.now()}`,
    label: t('common.operation'),
    type: 'default'
  })
}

function remove(index) {
  operations.splice(index, 1)
}
</script>

<style scoped>
.action-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.label-input {
  width: 100px;
}
.type-select {
  width: 100px;
}
.icon-input {
  width: 80px;
}
</style>
