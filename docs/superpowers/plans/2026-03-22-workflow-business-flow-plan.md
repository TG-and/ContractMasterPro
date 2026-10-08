# 业务流程配置与设计器属性面板 - 实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 修复BPMN设计器属性面板显示问题，并在工作流管理页面添加业务流程配置Tab

**Architecture:**
- BPMN设计器属性面板问题根因是bpmn-js 18.x版本API变化，需要从event对象获取selection
- 业务流程配置Tab将添加为manage.vue的第一个Tab，复用business-flow.vue的业务逻辑

**Tech Stack:** Vue 3, Element Plus, bpmn-js 18.x, Spring Boot, Flowable

---

## Chunk 1: 验证并修复 BPMN 设计器属性面板

**Files:**
- Modify: `frontend/src/modules/workflow/views/bpmn-designer.vue:350-365`

**Goal:** 确保 selection.changed 事件正确处理，属性面板能显示节点属性

- [ ] **Step 1: 验证当前修复**

查看当前代码确认 selection.changed 事件处理已更新为新API：

```javascript
// 应该已经是：
modeler.value.on('selection.changed', (event) => {
  const selection = event.selection
  const element = selection && selection[0]
  // ...
})
```

如果已正确，执行Step 2；如果不对，修复它。

- [ ] **Step 2: 测试属性面板**

刷新浏览器，进入流程设计器，点击任意节点，确认属性面板显示内容。

---

## Chunk 2: 在 manage.vue 添加业务流程配置 Tab

**Files:**
- Modify: `frontend/src/modules/workflow/views/manage.vue`
- Import: business-flow API functions

**Goal:** 在工作流管理页面第一个Tab位置添加业务流程配置功能

### 2.1 添加 Tab 和 API 导入

**位置:** manage.vue 第14行 `<el-tabs v-model="activeTab">` 后

```vue
<!-- 业务流程配置 -->
<el-tab-pane label="业务流程配置" name="business-flow">
  <div class="tab-content">
    <!-- 说明卡片 -->
    <el-alert
      title="业务流程配置说明"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 16px"
    >
      <template #default>
        在此配置系统中各业务类型对应的审批流程。当业务触发审批时，系统将根据此配置自动选择对应的流程模板。
      </template>
    </el-alert>

    <!-- 操作栏 -->
    <div class="search-bar">
      <el-button @click="handleInitDefaultBusiness" :loading="initializing">
        初始化常用业务
      </el-button>
      <el-button type="primary" @click="handleAddBusiness">
        <el-icon><Plus /></el-icon>
        新增业务
      </el-button>
    </div>

    <!-- 业务列表表格 -->
    <el-table :data="businessList" v-loading="businessLoading" stripe>
      <el-table-column prop="businessKey" label="业务标识" min-width="150">
        <template #default="{ row }">
          <el-tag type="info">{{ row.businessKey }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="businessName" label="业务名称" min-width="150" />
      <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
      <el-table-column label="关联流程" min-width="200">
        <template #default="{ row }">
          <el-tag v-if="row.processDefinitionName" type="success">
            {{ row.processDefinitionName }}
          </el-tag>
          <el-tag v-else type="danger">未配置</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="handleEditBusiness(row)">编辑</el-button>
          <el-button
            :type="row.status === 1 ? 'warning' : 'success'"
            link
            @click="handleToggleBusinessStatus(row)"
          >
            {{ row.status === 1 ? '禁用' : '启用' }}
          </el-button>
          <el-button type="danger" link @click="handleDeleteBusiness(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</el-tab-pane>
```

### 2.2 添加 Script 部分

**位置:** manage.vue 第398行 `const activeTab = ref('definitions')` 改为：

```javascript
const activeTab = ref('business-flow')
```

### 2.3 添加 API 导入

**位置:** manage.vue 第373-393行 import 部分，添加：

```javascript
import {
  getProcessDefinitions,
  // ... existing imports
  getBusinessFlowList,
  saveBusinessFlow,
  deleteBusinessFlow,
  toggleBusinessFlowStatus
} from '../api'
```

### 2.4 添加业务配置相关变量和函数

**位置:** manage.vue script 部分，在 `const activeTab = ref` 后添加：

```javascript
// ==================== 业务流程配置 ====================
const businessList = ref([])
const businessLoading = ref(false)
const initializing = ref(false)
const businessDialogVisible = ref(false)
const isBusinessEdit = ref(false)
const businessSubmitting = ref(false)
const processList = ref([])
const businessFormRef = ref(null)

const businessForm = reactive({
  id: null,
  businessKey: '',
  businessName: '',
  description: '',
  processDefinitionId: '',
  status: 1
})

const businessRules = {
  businessKey: [
    { required: true, message: '请输入业务标识', trigger: 'blur' },
    { pattern: /^[a-z_][a-z0-9_]*$/, message: '只能包含小写字母、数字、下划线', trigger: 'blur' }
  ],
  businessName: [
    { required: true, message: '请输入业务名称', trigger: 'blur' }
  ]
}

// 预置业务类型
const defaultBusinessTypes = [
  { businessKey: 'contract_approval', businessName: '合同审批', description: '合同签订前的审批流程' },
  { businessKey: 'contract_template_approval', businessName: '合同模板审批', description: '合同模板的审批流程' },
  { businessKey: 'contract_renewal_approval', businessName: '合同续签审批', description: '合同到期续签的审批流程' },
  { businessKey: 'contract_termination_approval', businessName: '合同终止审批', description: '合同提前终止的审批流程' }
]

// 加载业务列表
const loadBusinessList = async () => {
  businessLoading.value = true
  try {
    const res = await getBusinessFlowList()
    businessList.value = res.data || res || []
  } catch (error) {
    console.error('加载业务列表失败:', error)
    businessList.value = []
  } finally {
    businessLoading.value = false
  }
}

// 加载流程定义列表（用于选择）
const loadProcessDefinitionsForBusiness = async () => {
  if (processList.value.length > 0) return
  try {
    const res = await getProcessDefinitions()
    processList.value = res.data || res || []
  } catch (error) {
    console.error('加载流程定义失败:', error)
    processList.value = []
  }
}

// 初始化常用业务
const handleInitDefaultBusiness = async () => {
  try {
    await ElMessageBox.confirm(
      '将自动创建系统中常用的业务类型配置（已存在的不影响）。是否继续？',
      '初始化确认',
      { confirmButtonText: '确定', cancelButtonText: '取消', type: 'info' }
    )

    initializing.value = true
    let addedCount = 0

    for (const biz of defaultBusinessTypes) {
      const exists = businessList.value.some(b => b.businessKey === biz.businessKey)
      if (!exists) {
        try {
          await saveBusinessFlow(null, {
            ...biz,
            processDefinitionId: '',
            status: 0
          })
          addedCount++
        } catch (e) {
          console.error(`创建业务类型失败: ${biz.businessKey}`, e)
        }
      }
    }

    await loadBusinessList()
    ElMessage.success(`已添加 ${addedCount} 个业务类型配置`)
  } catch (error) {
    if (error !== 'cancel') {
      console.error('初始化失败:', error)
    }
  } finally {
    initializing.value = false
  }
}

// 新增业务
const handleAddBusiness = () => {
  isBusinessEdit.value = false
  Object.assign(businessForm, {
    id: null,
    businessKey: '',
    businessName: '',
    description: '',
    processDefinitionId: '',
    status: 1
  })
  loadProcessDefinitionsForBusiness()
  businessDialogVisible.value = true
}

// 编辑业务
const handleEditBusiness = (row) => {
  isBusinessEdit.value = true
  Object.assign(businessForm, {
    id: row.id,
    businessKey: row.businessKey,
    businessName: row.businessName,
    description: row.description || '',
    processDefinitionId: row.processDefinitionId || '',
    status: row.status
  })
  loadProcessDefinitionsForBusiness()
  businessDialogVisible.value = true
}

// 提交业务表单
const handleBusinessSubmit = async () => {
  const valid = await businessFormRef.value?.validate()
  if (!valid) return

  businessSubmitting.value = true
  try {
    const data = {
      businessKey: businessForm.businessKey,
      businessName: businessForm.businessName,
      description: businessForm.description,
      processDefinitionId: businessForm.processDefinitionId,
      status: businessForm.status
    }

    await saveBusinessFlow(businessForm.id, data)
    ElMessage.success(isBusinessEdit.value ? '保存成功' : '添加成功')
    businessDialogVisible.value = false
    loadBusinessList()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
  } finally {
    businessSubmitting.value = false
  }
}

// 切换业务状态
const handleToggleBusinessStatus = async (row) => {
  const action = row.status === 1 ? '禁用' : '启用'
  try {
    await ElMessageBox.confirm(`确定要${action}该业务配置吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await toggleBusinessFlowStatus(row.id, row.status === 1 ? 0 : 1)
    ElMessage.success(`${action}成功`)
    loadBusinessList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('操作失败:', error)
    }
  }
}

// 删除业务
const handleDeleteBusiness = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该业务配置吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteBusinessFlow(row.id)
    ElMessage.success('删除成功')
    loadBusinessList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
    }
  }
}
```

### 2.5 添加业务编辑对话框

**位置:** manage.vue `</el-tabs>` 标签后添加：

```vue
<!-- 业务编辑对话框 -->
<el-dialog
  v-model="businessDialogVisible"
  :title="isBusinessEdit ? '编辑业务配置' : '新增业务配置'"
  width="600px"
>
  <el-form ref="businessFormRef" :model="businessForm" :rules="businessRules" label-width="100px">
    <el-form-item label="业务标识" prop="businessKey">
      <el-input v-model="businessForm.businessKey" placeholder="如: contract_approval" :disabled="isBusinessEdit" />
      <div class="form-tip">唯一标识，用于代码中调用</div>
    </el-form-item>
    <el-form-item label="业务名称" prop="businessName">
      <el-input v-model="businessForm.businessName" placeholder="如: 合同审批" />
    </el-form-item>
    <el-form-item label="描述" prop="description">
      <el-input v-model="businessForm.description" type="textarea" :rows="2" placeholder="业务描述" />
    </el-form-item>
    <el-form-item label="关联流程" prop="processDefinitionId">
      <el-select
        v-model="businessForm.processDefinitionId"
        placeholder="请选择流程"
        filterable
        style="width: 100%"
      >
        <el-option
          v-for="proc in processList"
          :key="proc.id"
          :label="proc.name"
          :value="proc.id"
        >
          <span>{{ proc.name }}</span>
          <span style="color: #999; font-size: 12px; margin-left: 10px">V{{ proc.version }}</span>
        </el-option>
      </el-select>
      <div class="form-tip">选择该业务对应的审批流程</div>
    </el-form-item>
  </el-form>
  <template #footer>
    <el-button @click="businessDialogVisible = false">取消</el-button>
    <el-button type="primary" @click="handleBusinessSubmit" :loading="businessSubmitting">确定</el-button>
  </template>
</el-dialog>
```

### 2.6 添加样式

**位置:** manage.vue `<style>` 部分添加：

```css
.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
```

### 2.7 修改 onMounted

**位置:** manage.vue `onMounted` 部分，添加加载业务列表：

```javascript
onMounted(() => {
  loadBusinessList()  // 改为加载业务列表
  // loadDefinitions()  // 其他Tab按需加载
})
```

### 2.8 修改 Tab 点击加载

**位置:** manage.vue 添加 `beforeMount` 或者通过 `@tab-change` 事件触发各Tab数据加载：

在 `<el-tabs>` 上添加 `@tab-change`：

```vue
<el-tabs v-model="activeTab" class="workflow-tabs" @tab-change="handleTabChange">
```

然后添加函数：

```javascript
const handleTabChange = (tabName) => {
  if (tabName === 'business-flow') {
    loadBusinessList()
  } else if (tabName === 'definitions') {
    loadDefinitions()
  } else if (tabName === 'instances') {
    loadInstances()
  } else if (tabName === 'tasks') {
    loadTasks()
  }
}
```

---

## Chunk 3: 验证和测试

**Files:**
- None (manual testing)

**Goal:** 验证所有功能正常工作

- [ ] **Step 1: 测试属性面板**

1. 打开浏览器，进入 http://localhost:3005
2. 进入工作流管理页面
3. 点击"流程设计器"
4. 点击空白处 - 应该显示"点击元素查看属性"
5. 点击开始事件 - 应该显示开始事件属性
6. 点击用户任务 - 应该显示审批人选择框

- [ ] **Step 2: 测试业务流程配置Tab**

1. 进入工作流管理页面
2. 默认应显示"业务流程配置" Tab
3. 点击"初始化常用业务"按钮
4. 应该能看到4个预置业务类型
5. 点击某行的"编辑" - 应弹出流程选择对话框
6. 选择一个流程后保存

- [ ] **Step 3: 提交代码**

```bash
git add .
git commit -m "feat: 业务流程配置Tab与BPMN设计器属性面板修复"
```

---

## 验收标准

1. ✅ BPMN 设计器点击节点后，属性面板正确显示节点属性
2. ✅ userTask 节点可以设置审批人（指定审批人、候选用户、候选角色）
3. ✅ 工作流管理页面第一个 Tab 为"业务流程配置"
4. ✅ 可以新增、编辑、删除业务配置
5. ✅ 可以将业务类型关联到具体的流程定义
6. ✅ 可以启用/禁用业务配置
7. ✅ "初始化常用业务"按钮可以一键添加预置业务类型
