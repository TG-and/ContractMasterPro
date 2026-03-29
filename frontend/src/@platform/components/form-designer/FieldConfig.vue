<template>
  <div v-if="selectedField" class="field-config">
    <div class="config-title">字段属性</div>
    <el-form label-width="100px" size="small">
      <el-form-item label="字段类型">
        <el-input :value="selectedField.type" disabled />
      </el-form-item>
      <el-form-item label="字段名">
        <el-input v-model="localField.field" />
      </el-form-item>
      <el-form-item label="标签">
        <el-input v-model="localField.label" />
      </el-form-item>
      <el-form-item label="占位符">
        <el-input v-model="localField.props.placeholder" />
      </el-form-item>
      <el-form-item label="必填">
        <el-switch v-model="localField.rules.required" />
      </el-form-item>
    </el-form>
  </div>
  <div v-else class="empty-config">
    <p>请选择字段进行配置</p>
  </div>
</template>

<script setup>
import { watch, ref } from 'vue'

const props = defineProps({
  selectedField: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['change'])

const localField = ref(null)

watch(() => props.selectedField, (newField) => {
  if (newField) {
    localField.value = JSON.parse(JSON.stringify(newField))
  } else {
    localField.value = null
  }
}, { immediate: true, deep: true })

watch(localField, (updatedField) => {
  if (updatedField) {
    emit('change', JSON.parse(JSON.stringify(updatedField)))
  }
}, { deep: true })
</script>

<style scoped>
.field-config {
  padding: 12px;
}

.config-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}

.empty-config {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #999;
  font-size: 14px;
}
</style>