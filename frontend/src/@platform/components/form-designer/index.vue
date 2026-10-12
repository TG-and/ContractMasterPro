<template>
  <div class="form-designer">
    <div class="designer-header">
      <el-input v-model="formConfig.name" :placeholder="$t('platform.designer.formName')" style="width: 200px" />
      <el-input v-model="formConfig.code" :placeholder="$t('platform.designer.formCode')" style="width: 150px" />
      <div class="header-actions">
        <el-button @click="handlePreview">{{ $t('common.preview') }}</el-button>
        <el-button type="primary" @click="handleSave">{{ $t('common.save') }}</el-button>
      </div>
    </div>
    <div class="designer-body">
      <!-- 左侧：字段选择面板 -->
      <div class="palette-panel">
        <div class="panel-title">{{ $t('platform.designer.fieldComponents') }}</div>
        <draggable
          :list="fieldTypes"
          :group="{ name: 'fields', pull: 'clone', put: false }"
          :clone="cloneField"
          item-key="type"
          :sort="false"
          @start="onDragStart"
        >
          <template #item="{ element }">
            <div class="field-type-item">
              <el-icon><component :is="element.icon" /></el-icon>
              <span>{{ fieldTypeLabel(element.type) }}</span>
            </div>
          </template>
        </draggable>
      </div>

      <!-- 中间：表单画布 -->
      <div class="canvas-panel">
        <div class="panel-title">{{ $t('platform.designer.formDesign') }}</div>
        <draggable
          v-model="formConfig.fields"
          :group="{ name: 'fields', pull: true, put: true }"
          item-key="id"
          ghost-class="ghost-field"
          handle=".field-drag-handle"
          @change="onFieldChange"
        >
          <template #item="{ element, index }">
            <div
              class="field-item"
              :class="{ selected: selectedFieldId === element.id }"
              @click="selectField(element)"
            >
              <div class="field-drag-handle">
                <el-icon><Rank /></el-icon>
              </div>
              <div class="field-content">
                <div class="field-label">
                  {{ element.label }}
                  <span v-if="element.required" class="required-star">*</span>
                </div>
                <div class="field-info">
                  <el-tag size="small">{{ element.type }}</el-tag>
                  <span class="field-name">{{ element.field }}</span>
                </div>
              </div>
              <div class="field-actions">
                <el-button text size="small" @click.stop="copyField(element)">
                  <el-icon><CopyDocument /></el-icon>
                </el-button>
                <el-button text size="small" type="danger" @click.stop="removeField(index)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>
          </template>
        </draggable>
        <div v-if="formConfig.fields.length === 0" class="empty-canvas">
          <el-empty :description="$t('platform.designer.emptyCanvas')" :image-size="60" />
        </div>
      </div>

      <!-- 右侧：字段配置面板 -->
      <div class="config-panel">
        <div class="panel-title">{{ $t('platform.designer.fieldProperties') }}</div>
        <template v-if="selectedField">
          <el-form label-width="80px" size="small">
            <el-form-item :label="$t('platform.designer.fieldKey')">
              <el-input v-model="selectedField.field" @change="updateField" />
            </el-form-item>
            <el-form-item :label="$t('platform.designer.fieldName')">
              <el-input v-model="selectedField.label" @change="updateField" />
            </el-form-item>
            <el-form-item :label="$t('platform.designer.fieldType')">
              <el-select v-model="selectedField.type" @change="updateField">
                <el-option :label="$t('platform.fieldType.input')" value="input" />
                <el-option :label="$t('platform.fieldType.textarea')" value="textarea" />
                <el-option :label="$t('platform.fieldType.number')" value="number" />
                <el-option :label="$t('platform.fieldType.select')" value="select" />
                <el-option :label="$t('platform.fieldType.radio')" value="radio" />
                <el-option :label="$t('platform.fieldType.checkbox')" value="checkbox" />
                <el-option :label="$t('platform.fieldType.date')" value="date" />
                <el-option :label="$t('platform.fieldType.datetime')" value="datetime" />
                <el-option :label="$t('platform.fieldType.currency')" value="currency" />
                <el-option :label="$t('platform.fieldType.switch')" value="switch" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('platform.designer.placeholderHint')">
              <el-input v-model="selectedField.placeholder" @change="updateField" />
            </el-form-item>
            <el-form-item :label="$t('common.required')">
              <el-switch v-model="selectedField.required" @change="updateField" />
            </el-form-item>
            <el-form-item :label="$t('platform.designer.defaultValue')">
              <el-input v-model="selectedField.defaultValue" @change="updateField" />
            </el-form-item>
            <el-form-item :label="$t('platform.designer.optionData')" v-if="selectedField.type === 'select' || selectedField.type === 'radio' || selectedField.type === 'checkbox'">
              <el-input
                v-model="selectedField.options"
                type="textarea"
                :rows="3"
                :placeholder="$t('platform.designer.optionsFormat')"
                @change="updateField"
              />
            </el-form-item>
          </el-form>
        </template>
        <el-empty v-else :description="$t('platform.designer.selectFieldToConfigure')" :image-size="60" />
      </div>
    </div>

    <!-- 预览弹窗 -->
    <el-dialog v-model="previewVisible" :title="$t('platform.designer.formPreview')" width="600px">
      <generate-form v-if="previewVisible" :schema="formConfig" />
      <template #footer>
        <el-button @click="previewVisible = false">{{ $t('common.close') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import draggable from 'vuedraggable'
import { Rank, Delete, CopyDocument } from '@element-plus/icons-vue'

const { t } = useI18n()

function fieldTypeLabel(type) {
  return t(`platform.fieldType.${type}`)
}

// 字段类型定义
const fieldTypes = [
  { type: 'input', icon: 'Edit' },
  { type: 'textarea', icon: 'Document' },
  { type: 'number', icon: 'Coin' },
  { type: 'select', icon: 'ArrowDown' },
  { type: 'radio', icon: 'Odometer' },
  { type: 'checkbox', icon: 'Checked' },
  { type: 'date', icon: 'Calendar' },
  { type: 'datetime', icon: 'Clock' },
  { type: 'currency', icon: 'Money' },
  { type: 'switch', icon: 'Open' }
]

// 表单配置
const formConfig = reactive({
  id: null,
  name: '',
  code: '',
  fields: []
})

// 选中字段
const selectedFieldId = ref(null)
const selectedField = computed(() => {
  return formConfig.fields.find(f => f.id === selectedFieldId.value)
})

// 预览
const previewVisible = ref(false)

// 克隆字段
function cloneField(original) {
  return {
    ...original,
    id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    field: `${original.type}_${formConfig.fields.length + 1}`,
    label: fieldTypeLabel(original.type),
    placeholder: '',
    required: false,
    defaultValue: '',
    options: ''
  }
}

// 选择字段
function selectField(field) {
  selectedFieldId.value = field.id
}

// 更新字段
function updateField() {
  // 字段已响应式更新
}

// 复制字段
function copyField(field) {
  const newField = {
    ...field,
    id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    field: `${field.field}_copy`,
    label: `${field.label}${t('platform.designer.copySuffix')}`
  }
  const index = formConfig.fields.findIndex(f => f.id === field.id)
  formConfig.fields.splice(index + 1, 0, newField)
  selectedFieldId.value = newField.id
}

// 删除字段
function removeField(index) {
  formConfig.fields.splice(index, 1)
  if (selectedFieldId.value === formConfig.fields[index]?.id) {
    selectedFieldId.value = null
  }
}

// 拖拽开始
function onDragStart(evt) {
  console.log('Drag start:', evt)
}

// 字段变化
function onFieldChange(evt) {
  console.log('Field change:', evt)
}

// 预览
function handlePreview() {
  if (formConfig.fields.length === 0) {
    ElMessage.warning(t('platform.designer.noFields'))
    return
  }
  previewVisible.value = true
}

// 保存
async function handleSave() {
  if (!formConfig.name) {
    ElMessage.warning(t('platform.designer.formNameRequired'))
    return
  }
  if (formConfig.fields.length === 0) {
    ElMessage.warning(t('platform.designer.atLeastOneField'))
    return
  }
  console.log('Save form config:', JSON.stringify(formConfig, null, 2))
  ElMessage.success(t('platform.designer.savedToConsole'))
  // TODO: 调用API保存
}
</script>

<style scoped>
.form-designer {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.designer-header {
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-actions {
  margin-left: auto;
}

.designer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.palette-panel,
.config-panel {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.config-panel {
  border-right: none;
  border-left: 1px solid #e4e7ed;
}

.panel-title {
  padding: 12px 16px;
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
}

.field-type-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  cursor: grab;
  transition: all 0.2s;
  border-bottom: 1px solid #f5f7fa;
}

.field-type-item:hover {
  background: #f5f7fa;
  color: #409eff;
}

.field-type-item .el-icon {
  font-size: 16px;
}

.canvas-panel {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.field-item {
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.field-item:hover {
  border-color: #409eff;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
}

.field-item.selected {
  border-color: #409eff;
  background: #ecf5ff;
}

.field-drag-handle {
  cursor: grab;
  padding: 4px;
  color: #909399;
  margin-right: 8px;
}

.field-content {
  flex: 1;
}

.field-label {
  font-weight: 500;
  color: #303133;
  margin-bottom: 4px;
}

.required-star {
  color: #f56c6c;
  margin-left: 2px;
}

.field-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.field-name {
  font-size: 12px;
  color: #909399;
}

.field-actions {
  display: flex;
  gap: 4px;
}

.ghost-field {
  opacity: 0.5;
  background: #ecf5ff;
  border: 2px dashed #409eff;
}

.empty-canvas {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}
</style>
