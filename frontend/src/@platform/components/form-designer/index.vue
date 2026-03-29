<template>
  <div class="form-designer">
    <div class="designer-header">
      <h3>表单设计器</h3>
      <el-button @click="preview">预览</el-button>
      <el-button type="primary" @click="save">保存</el-button>
    </div>
    <div class="designer-body">
      <div class="palette-container">
        <FieldPalette @drag-start="onDragStart" />
      </div>
      <div class="canvas-container">
        <FormCanvas
          :fields="formConfig.fields"
          :selected-field-id="selectedFieldId"
          @drop="onDrop"
          @select="selectField"
          @remove="removeField"
        />
      </div>
      <div class="config-container">
        <FieldConfig :selected-field="selectedField" @change="updateField" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import FieldPalette from './FieldPalette.vue'
import FormCanvas from './FormCanvas.vue'
import FieldConfig from './FieldConfig.vue'
import { defaultFieldProps } from './formConfig.js'

const formConfig = reactive({
  formId: '',
  formName: '',
  fields: []
})

const selectedFieldId = ref(null)
const selectedField = computed(() =>
  formConfig.fields.find(f => f.id === selectedFieldId.value)
)

const draggedField = ref(null)

function onDragStart(field) {
  draggedField.value = field
}

function onDrop() {
  if (draggedField.value) {
    const newField = {
      id: `field_${Date.now()}`,
      type: draggedField.value.type,
      field: `field_${Date.now()}`,
      label: draggedField.value.label,
      props: { ...defaultFieldProps[draggedField.value.type] },
      rules: { required: false }
    }
    formConfig.fields.push(newField)
    selectedFieldId.value = newField.id
    draggedField.value = null
  }
}

function selectField(field) {
  selectedFieldId.value = field.id
}

function removeField(index) {
  formConfig.fields.splice(index, 1)
  selectedFieldId.value = null
}

function updateField(updatedField) {
  const index = formConfig.fields.findIndex(f => f.id === updatedField.id)
  if (index !== -1) {
    formConfig.fields[index] = updatedField
  }
}

function preview() {
  console.log('Preview form config:', JSON.stringify(formConfig, null, 2))
}

function save() {
  console.log('Save form config:', JSON.stringify(formConfig, null, 2))
  // TODO: Call API to save
}
</script>

<style scoped>
.form-designer {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.designer-header {
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  gap: 12px;
}
.designer-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}
.designer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.palette-container {
  width: 200px;
  border-right: 1px solid #eee;
  background: #fafafa;
}
.canvas-container {
  flex: 1;
  padding: 16px;
  overflow: auto;
  background: #fff;
}
.config-container {
  width: 280px;
  border-left: 1px solid #eee;
  background: #fafafa;
}
</style>