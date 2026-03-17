<template>
  <div class="workflow-manage">
    <div class="page-header">
      <h2>流程管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="handleCreate">
          <el-icon><Plus /></el-icon>
          新建流程
        </el-button>
      </div>
    </div>

    <!-- Tabs 切换 -->
    <el-tabs v-model="activeTab" class="workflow-tabs">
      <!-- 流程定义 -->
      <el-tab-pane label="流程定义" name="definitions">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="definitionSearch"
              placeholder="搜索流程名称或Key"
              clearable
              style="width: 300px"
              @input="handleDefinitionSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>

          <!-- 流程定义表格 -->
          <el-table :data="definitionList" v-loading="definitionLoading" stripe>
            <el-table-column prop="name" label="流程名称" min-width="150" />
            <el-table-column prop="key" label="流程Key" min-width="120" />
            <el-table-column prop="version" label="版本" width="80" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.suspended ? 'danger' : 'success'" size="small">
                  {{ row.suspended ? '已挂起' : '激活' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="deploymentTime" label="部署时间" width="180" />
            <el-table-column label="操作" width="250" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleEditProcess(row)">编辑</el-button>
                <el-button type="primary" link @click="handleViewProcess(row)">查看</el-button>
                <el-button type="primary" link @click="handleCopyProcess(row)">复制</el-button>
                <el-button
                  :type="row.suspended ? 'success' : 'warning'"
                  link
                  @click="handleToggleStatus(row)"
                >
                  {{ row.suspended ? '激活' : '挂起' }}
                </el-button>
                <el-button type="danger" link @click="handleDeleteProcess(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="definitionPage"
              v-model:page-size="definitionSize"
              :total="definitionTotal"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              @size-change="loadDefinitions"
              @current-change="loadDefinitions"
            />
          </div>
        </div>
      </el-tab-pane>

      <!-- 流程实例 -->
      <el-tab-pane label="流程实例" name="instances">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="instanceSearch"
              placeholder="搜索流程Key或业务Key"
              clearable
              style="width: 300px"
              @input="handleInstanceSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>

          <!-- 流程实例表格 -->
          <el-table :data="instanceList" v-loading="instanceLoading" stripe>
            <el-table-column prop="id" label="实例ID" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" label="流程Key" min-width="120" />
            <el-table-column prop="businessKey" label="业务Key" min-width="100" />
            <el-table-column prop="name" label="实例名称" min-width="150" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.suspended ? 'warning' : 'success'" size="small">
                  {{ row.suspended ? '已暂停' : '运行中' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="startTime" label="开始时间" width="180" />
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewInstance(row)">详情</el-button>
                <el-button type="warning" link @click="handleSuspendInstance(row)">暂停</el-button>
                <el-button type="success" link @click="handleActivateInstance(row)">激活</el-button>
                <el-button type="danger" link @click="handleTerminateInstance(row)">终止</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="instancePage"
              v-model:page-size="instanceSize"
              :total="instanceTotal"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              @size-change="loadInstances"
              @current-change="loadInstances"
            />
          </div>
        </div>
      </el-tab-pane>

      <!-- 任务列表 -->
      <el-tab-pane label="我的任务" name="tasks">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="taskSearch"
              placeholder="搜索任务名称"
              clearable
              style="width: 300px"
              @input="handleTaskSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>

          <!-- 任务表格 -->
          <el-table :data="taskList" v-loading="taskLoading" stripe>
            <el-table-column prop="name" label="任务名称" min-width="150" />
            <el-table-column prop="description" label="任务描述" min-width="200" show-overflow-tooltip />
            <el-table-column prop="assignee" label="处理人" min-width="100" />
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column prop="dueDate" label="到期时间" width="180" />
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleClaimTask(row)">签收</el-button>
                <el-button type="success" link @click="handleCompleteTask(row)">办理</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="taskPage"
              v-model:page-size="taskSize"
              :total="taskTotal"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              @size-change="loadTasks"
              @current-change="loadTasks"
            />
          </div>
        </div>
      </el-tab-pane>

      <!-- 流程监控 -->
      <el-tab-pane label="流程监控" name="monitor">
        <div class="tab-content">
          <el-row :gutter="20" class="monitor-stats">
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.runningCount }}</div>
                <div class="stat-label">运行中</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.suspendedCount }}</div>
                <div class="stat-label">已暂停</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.completedCount }}</div>
                <div class="stat-label">已完成</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.terminatedCount }}</div>
                <div class="stat-label">已终止</div>
              </div>
            </el-col>
          </el-row>

          <!-- 运行中的流程实例 -->
          <h3>运行中的流程</h3>
          <el-table :data="runningInstances" v-loading="runningLoading" stripe>
            <el-table-column prop="id" label="实例ID" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" label="流程Key" min-width="120" />
            <el-table-column prop="businessKey" label="业务Key" min-width="100" />
            <el-table-column prop="name" label="实例名称" min-width="150" />
            <el-table-column prop="startTime" label="开始时间" width="180" />
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewInstance(row)">详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 历史记录 -->
      <el-tab-pane label="历史记录" name="history">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="historySearch"
              placeholder="搜索业务Key"
              clearable
              style="width: 300px"
              @input="handleHistorySearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>

          <!-- 历史记录表格 -->
          <el-table :data="historyList" v-loading="historyLoading" stripe>
            <el-table-column prop="id" label="实例ID" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" label="流程Key" min-width="120" />
            <el-table-column prop="businessKey" label="业务Key" min-width="100" />
            <el-table-column prop="name" label="实例名称" min-width="150" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.endTime ? 'info' : 'success'" size="small">
                  {{ row.endTime ? '已完成' : '进行中' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="startTime" label="开始时间" width="180" />
            <el-table-column prop="endTime" label="结束时间" width="180" />
            <el-table-column prop="durationInMillis" label="耗时" width="120">
              <template #default="{ row }">
                {{ formatDuration(row.durationInMillis) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewHistoryDetail(row)">详情</el-button>
                <el-button type="info" link @click="handleViewHistoryTasks(row)">任务</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="historyPage"
              v-model:page-size="historySize"
              :total="historyTotal"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              @size-change="loadHistory"
              @current-change="loadHistory"
            />
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 流程详情对话框 -->
    <el-dialog v-model="instanceDetailVisible" title="流程实例详情" width="70%">
      <el-descriptions :column="2" border v-if="instanceDetail">
        <el-descriptions-item label="实例ID">{{ instanceDetail.id }}</el-descriptions-item>
        <el-descriptions-item label="流程定义ID">{{ instanceDetail.processDefinitionId }}</el-descriptions-item>
        <el-descriptions-item label="流程Key">{{ instanceDetail.processDefinitionKey }}</el-descriptions-item>
        <el-descriptions-item label="业务Key">{{ instanceDetail.businessKey }}</el-descriptions-item>
        <el-descriptions-item label="实例名称">{{ instanceDetail.name }}</el-descriptions-item>
        <el-descriptions-item label="描述">{{ instanceDetail.description }}</el-descriptions-item>
        <el-descriptions-item label="开始时间">{{ instanceDetail.startTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="instanceDetail.suspended ? 'warning' : 'success'">
            {{ instanceDetail.suspended ? '已暂停' : '运行中' }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>

      <!-- 流程变量 -->
      <el-divider content-position="left">流程变量</el-divider>
      <el-table :data="instanceVariables" size="small" max-height="300">
        <el-table-column prop="name" label="变量名" />
        <el-table-column prop="value" label="变量值" show-overflow-tooltip />
      </el-table>

      <!-- 当前任务 -->
      <el-divider content-position="left">当前任务</el-divider>
      <el-table :data="instanceTasks" size="small" max-height="200">
        <el-table-column prop="name" label="任务名称" />
        <el-table-column prop="assignee" label="处理人" />
        <el-table-column prop="createTime" label="创建时间" />
      </el-table>
    </el-dialog>

    <!-- 任务办理对话框 -->
    <el-dialog v-model="taskCompleteVisible" title="办理任务" width="500px">
      <el-form :model="taskForm" label-width="80px">
        <el-form-item label="任务名称">
          <el-input v-model="taskForm.name" disabled />
        </el-form-item>
        <el-form-item label="审批意见">
          <el-input
            v-model="taskForm.comment"
            type="textarea"
            :rows="3"
            placeholder="请输入审批意见"
          />
        </el-form-item>
        <el-form-item label="审批结果">
          <el-radio-group v-model="taskForm.approved">
            <el-radio :value="true">通过</el-radio>
            <el-radio :value="false">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="taskCompleteVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTaskComplete">提交</el-button>
      </template>
    </el-dialog>

    <!-- 历史任务对话框 -->
    <el-dialog v-model="historyTasksVisible" title="历史任务" width="70%">
      <el-table :data="historyTaskList" stripe>
        <el-table-column prop="name" label="任务名称" />
        <el-table-column prop="assignee" label="处理人" />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column prop="deleteReason" label="完成状态">
          <template #default="{ row }">
            {{ row.deleteReason === 'completed' ? '已完成' : '已驳回' }}
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'
import {
  getProcessDefinitions,
  getProcessDefinition,
  deleteProcessDefinition,
  activateProcessDefinition,
  suspendProcessDefinition,
  copyProcess,
  getRunningProcessInstances,
  getProcessInstance,
  suspendProcessInstance,
  activateProcessInstance,
  terminateProcessInstance,
  getTasks,
  completeTask,
  claimTask,
  approveTask,
  rejectTask,
  getHistoricProcessInstances,
  getHistoricTasks,
  getHistoricVariables
} from '../api'

const router = useRouter()

// 当前Tab
const activeTab = ref('definitions')

// ==================== 流程定义 ====================
const definitionList = ref([])
const definitionLoading = ref(false)
const definitionSearch = ref('')
const definitionPage = ref(1)
const definitionSize = ref(10)
const definitionTotal = ref(0)

// 加载流程定义
const loadDefinitions = async () => {
  definitionLoading.value = true
  try {
    const res = await getProcessDefinitions({
      page: definitionPage.value - 1,
      size: definitionSize.value
    })
    // 后端返回格式: { content: [...], totalElements: x }
    // request.js已经提取了data，所以直接用res.content
    definitionList.value = res.content || res.data?.content || []
    definitionTotal.value = res.totalElements || res.data?.totalElements || definitionList.value.length
  } catch (error) {
    console.error('加载流程定义失败:', error)
    // 使用空数据
    definitionList.value = []
  } finally {
    definitionLoading.value = false
  }
}

const handleDefinitionSearch = () => {
  definitionPage.value = 1
  loadDefinitions()
}

const handleCreate = () => {
  router.push('/workflow/designer')
}

const handleEditProcess = (row) => {
  router.push(`/workflow/designer/${row.id}`)
}

const handleViewProcess = async (row) => {
  router.push(`/workflow/designer?id=${row.id}&mode=view`)
}

const handleCopyProcess = async (row) => {
  try {
    await ElMessageBox.confirm('确定要复制该流程吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'info'
    })
    await copyProcess(row.id)
    ElMessage.success('复制成功')
    loadDefinitions()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('复制失败')
    }
  }
}

const handleToggleStatus = async (row) => {
  try {
    if (row.suspended) {
      await activateProcessDefinition(row.id)
      ElMessage.success('激活成功')
    } else {
      await suspendProcessDefinition(row.id)
      ElMessage.success('挂起成功')
    }
    loadDefinitions()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDeleteProcess = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该流程吗？此操作不可恢复。', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteProcessDefinition(row.id, true)
    ElMessage.success('删除成功')
    loadDefinitions()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// ==================== 流程实例 ====================
const instanceList = ref([])
const instanceLoading = ref(false)
const instanceSearch = ref('')
const instancePage = ref(1)
const instanceSize = ref(10)
const instanceTotal = ref(0)

const loadInstances = async () => {
  instanceLoading.value = true
  try {
    const res = await getRunningProcessInstances({
      page: instancePage.value - 1,
      size: instanceSize.value
    })
    instanceList.value = res.content || res.data?.content || []
    instanceTotal.value = res.totalElements || res.data?.totalElements || instanceList.value.length
  } catch (error) {
    console.error('加载流程实例失败:', error)
    instanceList.value = []
  } finally {
    instanceLoading.value = false
  }
}

const handleInstanceSearch = () => {
  instancePage.value = 1
  loadInstances()
}

const instanceDetailVisible = ref(false)
const instanceDetail = ref(null)
const instanceVariables = ref([])
const instanceTasks = ref([])

const handleViewInstance = async (row) => {
  try {
    const [detailRes, tasksRes] = await Promise.all([
      getProcessInstance(row.id),
      getTasks({ processInstanceId: row.id })
    ])
    // request.js已经提取了data，直接使用
    instanceDetail.value = detailRes || {}
    instanceTasks.value = tasksRes || []
    instanceVariables.value = []
    instanceDetailVisible.value = true
  } catch (error) {
    ElMessage.error('加载详情失败')
  }
}

const handleSuspendInstance = async (row) => {
  try {
    await suspendProcessInstance(row.id)
    ElMessage.success('暂停成功')
    loadInstances()
  } catch (error) {
    ElMessage.error('暂停失败')
  }
}

const handleActivateInstance = async (row) => {
  try {
    await activateProcessInstance(row.id)
    ElMessage.success('激活成功')
    loadInstances()
  } catch (error) {
    ElMessage.error('激活失败')
  }
}

const handleTerminateInstance = async (row) => {
  try {
    await ElMessageBox.confirm('确定要终止该流程实例吗？', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await terminateProcessInstance(row.id)
    ElMessage.success('终止成功')
    loadInstances()
    loadMonitorData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('终止失败')
    }
  }
}

// ==================== 任务列表 ====================
const taskList = ref([])
const taskLoading = ref(false)
const taskSearch = ref('')
const taskPage = ref(1)
const taskSize = ref(10)
const taskTotal = ref(0)

const loadTasks = async () => {
  taskLoading.value = true
  try {
    // 获取当前用户信息
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
    const userId = userInfo.id || userInfo.username || '1'
    const roleCode = userInfo.role?.code || ''

    // 根据用户角色获取任务
    let tasks = []

    // 先获取所有任务（后端已修复为无需参数也返回所有任务）
    const allTasksRes = await getTasks({})
    let allTasks = []
    // 后端返回格式: [...](数组) 或 { content: [...] }
    if (Array.isArray(allTasksRes)) {
      allTasks = allTasksRes
    } else if (allTasksRes.content) {
      allTasks = allTasksRes.content
    } else if (Array.isArray(allTasksRes.data)) {
      allTasks = allTasksRes.data
    } else if (allTasksRes.data?.content) {
      allTasks = allTasksRes.data.content
    }

    // 过滤当前用户的任务
    const currentUserId = String(userId)
    tasks = allTasks.filter(t => {
      // 如果有assignee，匹配assignee
      if (t.assignee && String(t.assignee) === currentUserId) {
        return true
      }
      // 如果有candidateUser，匹配candidateUser
      if (t.candidateUsers && t.candidateUsers.includes(currentUserId)) {
        return true
      }
      return false
    })

    // 如果用户有角色，也获取角色组的任务
    if (roleCode) {
      const roleToGroup = {
        'manager': 'manager',
        'legal': 'legal',
        'finance': 'finance',
        'general_manager': 'general_manager',
        'admin': ''
      }
      const flowableGroup = roleToGroup[roleCode]
      if (flowableGroup) {
        const groupRes = await getTasks({ groupId: flowableGroup })
        let groupTasks = []
        if (groupRes.content) {
          groupTasks = groupRes.content
        } else if (Array.isArray(groupRes)) {
          groupTasks = groupRes
        } else if (groupRes.data?.content) {
          groupTasks = groupRes.data.content
        } else if (Array.isArray(groupRes.data)) {
          groupTasks = groupRes.data
        }

        // 合并并去重
        const existingIds = new Set(tasks.map(t => t.id))
        groupTasks.forEach(t => {
          if (!existingIds.has(t.id)) {
            tasks.push(t)
          }
        })
      }
    }

    taskList.value = tasks
    taskTotal.value = tasks.length
  } catch (error) {
    console.error('加载任务失败:', error)
    taskList.value = []
  } finally {
    taskLoading.value = false
  }
}

const handleTaskSearch = () => {
  taskPage.value = 1
  loadTasks()
}

const taskCompleteVisible = ref(false)
const taskForm = reactive({
  taskId: '',
  name: '',
  comment: '',
  approved: true
})

const handleClaimTask = async (row) => {
  try {
    const userId = localStorage.getItem('userId') || 'admin'
    await claimTask(row.id, { userId })
    ElMessage.success('签收成功')
    loadTasks()
  } catch (error) {
    ElMessage.error('签收失败')
  }
}

const handleCompleteTask = (row) => {
  taskForm.taskId = row.id
  taskForm.name = row.name
  taskForm.comment = ''
  taskForm.approved = true
  taskCompleteVisible.value = true
}

const submitTaskComplete = async () => {
  try {
    if (taskForm.approved) {
      const userId = localStorage.getItem('userId') || 'admin'
      await approveTask(taskForm.taskId, {
        userId,
        comment: taskForm.comment
      })
    } else {
      const userId = localStorage.getItem('userId') || 'admin'
      await rejectTask(taskForm.taskId, {
        userId,
        comment: taskForm.comment
      })
    }
    ElMessage.success('提交成功')
    taskCompleteVisible.value = false
    loadTasks()
    loadMonitorData()
  } catch (error) {
    ElMessage.error('提交失败')
  }
}

// ==================== 流程监控 ====================
const monitorData = reactive({
  runningCount: 0,
  suspendedCount: 0,
  completedCount: 0,
  terminatedCount: 0
})
const runningInstances = ref([])
const runningLoading = ref(false)

const loadMonitorData = async () => {
  try {
    const res = await getRunningProcessInstances({})
    runningInstances.value = res.content || res.data?.content || []
    monitorData.runningCount = runningInstances.value.filter(p => !p.suspended).length
    monitorData.suspendedCount = runningInstances.value.filter(p => p.suspended).length

    // 这里应该从历史记录中获取已完成和终止的数量
    // 简化处理，设置为0
    monitorData.completedCount = 0
    monitorData.terminatedCount = 0
  } catch (error) {
    console.error('加载监控数据失败:', error)
  }
}

// ==================== 历史记录 ====================
const historyList = ref([])
const historyLoading = ref(false)
const historySearch = ref('')
const historyPage = ref(1)
const historySize = ref(10)
const historyTotal = ref(0)

const loadHistory = async () => {
  historyLoading.value = true
  try {
    const res = await getHistoricProcessInstances({
      page: historyPage.value - 1,
      size: historySize.value
    })
    historyList.value = res.content || res.data?.content || []
    historyTotal.value = res.totalElements || res.data?.totalElements || historyList.value.length
  } catch (error) {
    console.error('加载历史记录失败:', error)
    historyList.value = []
  } finally {
    historyLoading.value = false
  }
}

const handleHistorySearch = () => {
  historyPage.value = 1
  loadHistory()
}

const historyTasksVisible = ref(false)
const historyTaskList = ref([])

const handleViewHistoryDetail = (row) => {
  handleViewInstance({ id: row.id })
}

const handleViewHistoryTasks = async (row) => {
  try {
    const res = await getHistoricTasks(row.id)
    historyTaskList.value = res || res.data || []
    historyTasksVisible.value = true
  } catch (error) {
    ElMessage.error('加载历史任务失败')
  }
}

// 格式化耗时
const formatDuration = (millis) => {
  if (!millis) return '-'
  const seconds = Math.floor(millis / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}天${hours % 24}小时`
  if (hours > 0) return `${hours}小时${minutes % 60}分钟`
  if (minutes > 0) return `${minutes}分钟${seconds % 60}秒`
  return `${seconds}秒`
}

// Tab切换加载数据
const handleTabChange = (tabName) => {
  if (tabName === 'definitions') {
    loadDefinitions()
  } else if (tabName === 'instances') {
    loadInstances()
  } else if (tabName === 'tasks') {
    loadTasks()
  } else if (tabName === 'monitor') {
    loadMonitorData()
  } else if (tabName === 'history') {
    loadHistory()
  }
}

// 初始化
onMounted(() => {
  loadDefinitions()
  loadInstances()
  loadHistory()
  loadTasks()
  loadMonitorData()
})
</script>

<style scoped>
.workflow-manage {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.workflow-tabs {
  background: #fff;
  border-radius: 4px;
  padding: 0 20px;
}

.tab-content {
  padding: 20px 0;
}

.search-bar {
  margin-bottom: 16px;
}

.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

/* 监控统计卡片 */
.monitor-stats {
  margin-bottom: 24px;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  color: #fff;
}

.stat-card:nth-child(2) {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-card:nth-child(3) {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-card:nth-child(4) {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-value {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}
</style>
