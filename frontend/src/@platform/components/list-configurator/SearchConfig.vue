<template>
  <div class="search-config">
    <div class="search-list">
      <div
        v-for="(item, index) in search"
        :key="item.field"
        class="search-item"
      >
        <el-select v-model="item.type" class="type-select">
          <el-option :label="$t('platform.searchType.input')" value="input" />
          <el-option :label="$t('platform.searchType.select')" value="select" />
          <el-option :label="$t('platform.searchType.date')" value="date" />
          <el-option :label="$t('platform.searchType.daterange')" value="daterange" />
          <el-option :label="$t('platform.searchType.number')" value="number" />
        </el-select>
        <el-input v-model="item.label" class="label-input" :placeholder="$t('platform.listConfigurator.label')" />
        <el-input v-model="item.field" class="field-input" :placeholder="$t('platform.listConfigurator.fieldName')" />
        <el-button type="danger" size="small" @click="remove(index)">{{ $t('common.delete') }}</el-button>
      </div>
    </div>
    <el-button type="primary" @click="add">{{ $t('platform.listConfigurator.addSearchCondition') }}</el-button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

const search = props.modelValue

function add() {
  search.push({
    field: `search_${Date.now()}`,
    label: t('platform.listConfigurator.searchCondition'),
    type: 'input'
  })
}

function remove(index) {
  search.splice(index, 1)
}
</script>

<style scoped>
.search-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.type-select {
  width: 120px;
}
.label-input {
  width: 100px;
}
.field-input {
  width: 120px;
}
</style>
