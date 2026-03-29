<template>
  <div class="search-config">
    <div class="search-list">
      <div
        v-for="(item, index) in search"
        :key="item.field"
        class="search-item"
      >
        <el-select v-model="item.type" class="type-select">
          <el-option label="文本输入" value="input" />
          <el-option label="下拉选择" value="select" />
          <el-option label="日期" value="date" />
          <el-option label="日期范围" value="daterange" />
          <el-option label="数字" value="number" />
        </el-select>
        <el-input v-model="item.label" class="label-input" placeholder="标签" />
        <el-input v-model="item.field" class="field-input" placeholder="字段名" />
        <el-button type="danger" size="small" @click="remove(index)">删除</el-button>
      </div>
    </div>
    <el-button type="primary" @click="add">添加搜索条件</el-button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

const search = props.modelValue

function add() {
  search.push({
    field: `search_${Date.now()}`,
    label: '搜索条件',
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
