<template>
  <div v-if="selectedField" class="field-config">
    <div class="config-title">{{ $t('platform.fieldConfig.title') }}</div>
    <el-form label-width="100px" size="small">
      <el-form-item :label="$t('platform.fieldConfig.fieldType')">
        <el-input :value="selectedField.type" disabled />
      </el-form-item>
      <el-form-item :label="$t('platform.fieldConfig.fieldName')">
        <el-input v-model="localField.field" />
      </el-form-item>
      <el-form-item :label="$t('platform.fieldConfig.label')">
        <el-input v-model="localField.label" />
      </el-form-item>
      <el-form-item :label="$t('platform.fieldConfig.placeholder')">
        <el-input v-model="localField.props.placeholder" />
      </el-form-item>
      <el-form-item :label="$t('platform.fieldConfig.required')">
        <el-switch v-model="localField.rules.required" />
      </el-form-item>
    </el-form>
  </div>
  <div v-else class="empty-config">
    <p>{{ $t('platform.fieldConfig.empty') }}</p>
  </div>
</template>

<script setup>
import { watch, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  selectedField: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['change'])

const { t } = useI18n()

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