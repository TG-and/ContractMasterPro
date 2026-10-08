<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>数据字典</span>
          <el-button type="primary" @click="handleAdd">新增字典</el-button>
        </div>
      </template>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="字典类型" name="types">
          <el-table :data="dictTypes" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="name" label="字典名称" />
            <el-table-column prop="code" label="字典编码" />
            <el-table-column prop="description" label="描述" />
            <el-table-column label="操作" width="180">
              <template #default="{ row }">
                <el-button size="small" @click="handleEditType(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="handleDeleteType(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="字典数据" name="data">
          <el-form :inline="true">
            <el-form-item label="字典类型">
              <el-select v-model="selectedDictId" placeholder="请选择" @change="loadDictData">
                <el-option
                  v-for="item in dictTypes"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAddData">新增数据</el-button>
            </el-form-item>
          </el-form>

          <el-table :data="dictDataList" border stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="label" label="显示标签" />
            <el-table-column prop="value" label="值" />
            <el-table-column prop="sort" label="排序" width="80" />
            <el-table-column label="操作" width="180">
              <template #default="{ row }">
                <el-button size="small" @click="handleEditData(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="handleDeleteData(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 字典类型弹窗 -->
    <el-dialog v-model="typeDialogVisible" :title="typeDialogTitle" width="500px">
      <el-form :model="typeForm" label-width="100px">
        <el-form-item label="字典名称">
          <el-input v-model="typeForm.name" />
        </el-form-item>
        <el-form-item label="字典编码">
          <el-input v-model="typeForm.code" :disabled="!!typeForm.id" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="typeForm.description" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="typeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveType">确定</el-button>
      </template>
    </el-dialog>

    <!-- 字典数据弹窗 -->
    <el-dialog v-model="dataDialogVisible" :title="dataDialogTitle" width="500px">
      <el-form :model="dataForm" label-width="100px">
        <el-form-item label="显示标签">
          <el-input v-model="dataForm.label" />
        </el-form-item>
        <el-form-item label="值">
          <el-input v-model="dataForm.value" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="dataForm.sort" :min="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dataDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveData">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '@/utils/request'

const activeTab = ref('types')
const dictTypes = ref([])
const dictDataList = ref([])
const selectedDictId = ref(null)

const typeDialogVisible = ref(false)
const typeDialogTitle = ref('新增字典')
const typeForm = reactive({
  id: null,
  name: '',
  code: '',
  description: ''
})

const dataDialogVisible = ref(false)
const dataDialogTitle = ref('新增数据')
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
    const res = await request.get('/api/dict/types')
    dictTypes.value = res.data || []
  } catch (e) {
    console.error('加载字典类型失败', e)
  }
}

async function loadDictData() {
  if (!selectedDictId.value) return
  try {
    const res = await request.get(`/api/dict/data/${selectedDictId.value}`)
    dictDataList.value = res.data || []
  } catch (e) {
    console.error('加载字典数据失败', e)
  }
}

function handleAdd() {
  typeForm.id = null
  typeForm.name = ''
  typeForm.code = ''
  typeForm.description = ''
  typeDialogTitle.value = '新增字典'
  typeDialogVisible.value = true
}

function handleEditType(row) {
  typeForm.id = row.id
  typeForm.name = row.name
  typeForm.code = row.code
  typeForm.description = row.description
  typeDialogTitle.value = '编辑字典'
  typeDialogVisible.value = true
}

async function handleSaveType() {
  try {
    await request.post('/api/dict/types', typeForm)
    ElMessage.success('保存成功')
    typeDialogVisible.value = false
    loadDictTypes()
  } catch (e) {
    ElMessage.error('保存失败')
  }
}

async function handleDeleteType(row) {
  try {
    await ElMessageBox.confirm('确定删除该字典吗？', '提示', { type: 'warning' })
    await request.delete(`/api/dict/types/${row.id}`)
    ElMessage.success('删除成功')
    loadDictTypes()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

function handleAddData() {
  if (!selectedDictId.value) {
    ElMessage.warning('请先选择字典类型')
    return
  }
  dataForm.id = null
  dataForm.dictId = selectedDictId.value
  dataForm.label = ''
  dataForm.value = ''
  dataForm.sort = 0
  dataDialogTitle.value = '新增数据'
  dataDialogVisible.value = true
}

function handleEditData(row) {
  dataForm.id = row.id
  dataForm.dictId = row.dictId
  dataForm.label = row.label
  dataForm.value = row.value
  dataForm.sort = row.sort
  dataDialogTitle.value = '编辑数据'
  dataDialogVisible.value = true
}

async function handleSaveData() {
  try {
    await request.post('/api/dict/data', dataForm)
    ElMessage.success('保存成功')
    dataDialogVisible.value = false
    loadDictData()
  } catch (e) {
    ElMessage.error('保存失败')
  }
}

async function handleDeleteData(row) {
  try {
    await ElMessageBox.confirm('确定删除该数据吗？', '提示', { type: 'warning' })
    await request.delete(`/api/dict/data/${row.id}`)
    ElMessage.success('删除成功')
    loadDictData()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error('删除失败')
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
