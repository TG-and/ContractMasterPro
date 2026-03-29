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
          <el-option label="主要" value="primary" />
          <el-option label="默认" value="default" />
          <el-option label="危险" value="danger" />
          <el-option label="成功" value="success" />
        </el-select>
        <el-input v-model="action.icon" class="icon-input" placeholder="图标" />
        <el-button type="danger" size="small" @click="remove(index)">删除</el-button>
      </div>
    </div>
    <el-button type="primary" @click="add">添加操作</el-button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: Array
})

const emit = defineEmits(['update:modelValue'])

const operations = props.modelValue

function add() {
  operations.push({
    action: `action_${Date.now()}`,
    label: '操作',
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
