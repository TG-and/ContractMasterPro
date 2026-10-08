<template>
  <div class="form-designer">
    <div class="designer-header">
      <el-input v-model="formConfig.name" placeholder="表单名称" style="width: 200px" />
      <el-input v-model="formConfig.code" placeholder="表单编码" style="width: 150px" />
      <div class="header-actions">
        <el-button @click="handlePreview">预览</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>
    <div class="designer-body">
      <!-- 左侧：字段选择面板 -->
      <div class="palette-panel">
        <div class="panel-title">字段组件</div>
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
              <span>{{ element.label }}</span>
            </div>
          </template>
        </draggable>
      </div>

      <!-- 中间：表单画布 -->
      <div class="canvas-panel">
        <div class="panel-title">表单设计</div>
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
          <el-empty description="从左侧拖拽字段到此处" :image-size="60" />
        </div>
      </div>

      <!-- 右侧：字段配置面板 -->
      <div class="config-panel">
        <div class="panel-title">字段属性</div>
        <template v-if="selectedField">
          <el-form label-width="80px" size="small">
            <el-form-item label="字段标识">
              <el-input v-model="selectedField.field" @change="updateField" />
            </el-form-item>
            <el-form-item label="字段名称">
              <el-input v-model="selectedField.label" @change="updateField" />
            </el-form-item>
            <el-form-item label="字段类型">
              <el-select v-model="selectedField.type" @change="updateField">
                <el-option label="单行文本" value="input" />
                <el-option label="多行文本" value="textarea" />
                <el-option label="数字" value="number" />
                <el-option label="下拉选择" value="select" />
                <el-option label="单选按钮" value="radio" />
                <el-option label="复选框" value="checkbox" />
                <el-option label="日期" value="date" />
                <el-option label="日期时间" value="datetime" />
                <el-option label="金额" value="currency" />
                <el-option label="开关" value="switch" />
              </el-select>
            </el-form-item>
            <el-form-item label="占位提示">
              <el-input v-model="selectedField.placeholder" @change="updateField" />
            </el-form-item>
            <el-form-item label="必填">
              <el-switch v-model="selectedField.required" @change="updateField" />
            </el-form-item>
            <el-form-item label="默认值">
              <el-input v-model="selectedField.defaultValue" @change="updateField" />
            </el-form-item>
            <el-form-item label="选项数据" v-if="selectedField.type === 'select' || selectedField.type === 'radio' || selectedField.type === 'checkbox'">
              <el-input
                v-model="selectedField.options"
                type="textarea"
                :rows="3"
                placeholder="格式: label1,value1&#10;label2,value2"
                @change="updateField"
              />
            </el-form-item>
          </el-form>
        </template>
        <el-empty v-else description="选择字段进行配置" :image-size="60" />
      </div>
    </div>

    <!-- 预览弹窗 -->
    <el-dialog v-model="previewVisible" title="表单预览" width="600px">
      <generate-form v-if="previewVisible" :schema="formConfig" />
      <template #footer>
        <el-button @click="previewVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import draggable from 'vuedraggable'
import { Rank, Delete, CopyDocument } from '@element-plus/icons-vue'

// 字段类型定义
const fieldTypes = [
  { type: 'input', label: '单行文本', icon: 'Edit' },
  { type: 'textarea', label: '多行文本', icon: 'Document' },
  { type: 'number', label: '数字', icon: 'Coin' },
  { type: 'select', label: '下拉选择', icon: 'ArrowDown' },
  { type: 'radio', label: '单选', icon: 'Odometer' },
  { type: 'checkbox', label: '多选', icon: 'Checked' },
  { type: 'date', label: '日期', icon: 'Calendar' },
  { type: 'datetime', label: '日期时间', icon: 'Clock' },
  { type: 'currency', label: '金额', icon: 'Money' },
  { type: 'switch', label: '开关', icon: 'Open' }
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
    label: original.label,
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
    label: `${field.label} (副本)`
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
    ElMessage.warning('请先添加字段')
    return
  }
  previewVisible.value = true
}

// 保存
async function handleSave() {
  if (!formConfig.name) {
    ElMessage.warning('请输入表单名称')
    return
  }
  if (formConfig.fields.length === 0) {
    ElMessage.warning('请添加至少一个字段')
    return
  }
  console.log('Save form config:', JSON.stringify(formConfig, null, 2))
  ElMessage.success('表单配置已保存到控制台')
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
