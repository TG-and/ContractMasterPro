<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ $t('platform.dict.title') }}</span>
          <el-button type="primary" @click="handleAdd">{{ $t('platform.dict.addType') }}</el-button>
        </div>
      </template>

      <el-tabs v-model="activeTab">
        <el-tab-pane :label="$t('platform.dict.typeTab')" name="types">
          <el-table :data="dictTypes" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="name" :label="$t('platform.dict.name')" />
            <el-table-column prop="code" :label="$t('platform.dict.code')" />
            <el-table-column prop="description" :label="$t('common.description')" />
            <el-table-column :label="$t('common.actions')" width="180">
              <template #default="{ row }">
                <el-button size="small" @click="handleEditType(row)">{{ $t('common.edit') }}</el-button>
                <el-button size="small" type="danger" @click="handleDeleteType(row)">{{ $t('common.delete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="$t('platform.dict.dataTab')" name="data">
          <el-form :inline="true">
            <el-form-item :label="$t('platform.dict.type')">
              <el-select v-model="selectedDictId" :placeholder="$t('common.pleaseSelect')" @change="loadDictData">
                <el-option
                  v-for="item in dictTypes"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAddData">{{ $t('platform.dict.addData') }}</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="dictDataList" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="label" :label="$t('platform.dict.label')" />
            <el-table-column prop="value" :label="$t('platform.dict.value')" />
            <el-table-column prop="sort" :label="$t('common.order')" width="80" />
            <el-table-column :label="$t('common.actions')" width="180">
              <template #default="{ row }">
                <el-button size="small" @click="handleEditData(row)">{{ $t('common.edit') }}</el-button>
                <el-button size="small" type="danger" @click="handleDeleteData(row)">{{ $t('common.delete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 字典类型弹窗 -->
    <el-dialog v-model="typeDialogVisible" :title="typeDialogTitle" width="500px">
      <el-form :model="typeForm" label-width="100px">
        <el-form-item :label="$t('platform.dict.name')">
          <el-input v-model="typeForm.name" />
        </el-form-item>
        <el-form-item :label="$t('platform.dict.code')">
          <el-input v-model="typeForm.code" :disabled="!!typeForm.id" />
        </el-form-item>
        <el-form-item :label="$t('common.description')">
          <el-input v-model="typeForm.description" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="typeDialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSaveType">{{ $t('common.ok') }}</el-button>
      </template>
    </el-dialog>

    <!-- 字典数据弹窗 -->
    <el-dialog v-model="dataDialogVisible" :title="dataDialogTitle" width="500px">
      <el-form :model="dataForm" label-width="100px">
        <el-form-item :label="$t('platform.dict.label')">
          <el-input v-model="dataForm.label" />
        </el-form-item>
        <el-form-item :label="$t('platform.dict.value')">
          <el-input v-model="dataForm.value" />
        </el-form-item>
        <el-form-item :label="$t('common.order')">
          <el-input-number v-model="dataForm.sort" :min="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dataDialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button type="primary" @click="handleSaveData">{{ $t('common.ok') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import request from '@/utils/request'

const { t } = useI18n()

const activeTab = ref('types')
const dictTypes = ref([])
const dictDataList = ref([])
const selectedDictId = ref(null)

const typeDialogVisible = ref(false)
const typeDialogTitle = ref(t('platform.dict.addType'))
const typeForm = reactive({
  id: null,
  name: '',
  code: '',
  description: ''
})

const dataDialogVisible = ref(false)
const dataDialogTitle = ref(t('platform.dict.addData'))
const dataForm = reactive({
  id: null,
  dictId: null,
  label: '',
  value: '',
  sort: 0
})

onMounted(() => {
  loadDictTypes()
})

async function loadDictTypes() {
  try {
    const res = await request.get('/dict/types')
    dictTypes.value = Array.isArray(res) ? res : (res?.data || [])
  } catch (e) {
    console.error('加载字典类型失败', e)
  }
}

async function loadDictData() {
  if (!selectedDictId.value) return
  try {
    const res = await request.get(`/dict/data/${selectedDictId.value}`)
    dictDataList.value = Array.isArray(res) ? res : (res?.data || [])
  } catch (e) {
    console.error('加载字典数据失败', e)
  }
}

function handleAdd() {
  typeForm.id = null
  typeForm.name = ''
  typeForm.code = ''
  typeForm.description = ''
  typeDialogTitle.value = t('platform.dict.addType')
  typeDialogVisible.value = true
}

function handleEditType(row) {
  typeForm.id = row.id
  typeForm.name = row.name
  typeForm.code = row.code
  typeForm.description = row.description
  typeDialogTitle.value = t('platform.dict.editType')
  typeDialogVisible.value = true
}

async function handleSaveType() {
  try {
    await request.post('/dict/types', typeForm)
    ElMessage.success(t('common.saveSuccess'))
    typeDialogVisible.value = false
    loadDictTypes()
  } catch (e) {
    ElMessage.error(t('common.saveFailed'))
  }
}

async function handleDeleteType(row) {
  try {
    await ElMessageBox.confirm(t('platform.dict.confirmDeleteType'), t('common.tip'), { type: 'warning' })
    await request.delete(`/dict/types/${row.id}`)
    ElMessage.success(t('common.deleteSuccess'))
    loadDictTypes()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
}

function handleAddData() {
  if (!selectedDictId.value) {
    ElMessage.warning(t('platform.dict.selectTypeFirst'))
    return
  }
  dataForm.id = null
  dataForm.dictId = selectedDictId.value
  dataForm.label = ''
  dataForm.value = ''
  dataForm.sort = 0
  dataDialogTitle.value = t('platform.dict.addData')
  dataDialogVisible.value = true
}

function handleEditData(row) {
  dataForm.id = row.id
  dataForm.dictId = row.dictId
  dataForm.label = row.label
  dataForm.value = row.value
  dataForm.sort = row.sort
  dataDialogTitle.value = t('platform.dict.editData')
  dataDialogVisible.value = true
}

async function handleSaveData() {
  try {
    await request.post('/dict/data', dataForm)
    ElMessage.success(t('common.saveSuccess'))
    dataDialogVisible.value = false
    loadDictData()
  } catch (e) {
    ElMessage.error(t('common.saveFailed'))
  }
}

async function handleDeleteData(row) {
  try {
    await ElMessageBox.confirm(t('platform.dict.confirmDeleteData'), t('common.tip'), { type: 'warning' })
    await request.delete(`/dict/data/${row.id}`)
    ElMessage.success(t('common.deleteSuccess'))
    loadDictData()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
}
</script>

<style scoped>
.page-container {
  padding: 16px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
