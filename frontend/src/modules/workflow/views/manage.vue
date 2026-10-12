<template>
  <div class="workflow-manage">
    <div class="page-header">
      <h2>{{ $t('workflow.manage.title') }}</h2>
      <div class="header-actions">
        <el-button type="primary" @click="handleCreate">
          <el-icon><Plus /></el-icon>
          {{ $t('workflow.manage.createProcess') }}
        </el-button>
      </div>
    </div>

    <!-- Tabs 切换 -->
    <el-tabs v-model="activeTab" class="workflow-tabs" @tab-change="handleTabChange">
      <!-- 业务流程配置 -->
      <el-tab-pane :label="$t('workflow.businessFlow.title')" name="business-flow">
        <div class="tab-content">
          <!-- 说明卡片 -->
          <el-alert
            :title="$t('workflow.businessFlow.alertTitle')"
            type="info"
            :closable="false"
            show-icon
            style="margin-bottom: 16px"
          >
            <template #default>
              {{ $t('workflow.businessFlow.alertDesc') }}
            </template>
          </el-alert>

          <!-- 操作栏 -->
          <div class="search-bar">
            <el-button @click="handleInitDefaultBusiness" :loading="initializing">
              {{ $t('workflow.businessFlow.initDefault') }}
            </el-button>
            <el-button type="primary" @click="handleAddBusiness">
              <el-icon><Plus /></el-icon>
              {{ $t('workflow.businessFlow.addBusiness') }}
            </el-button>
          </div>

          <!-- 业务列表表格 -->
          <el-table :data="businessList" v-loading="businessLoading" stripe>
            <el-table-column prop="businessKey" :label="$t('workflow.businessFlow.businessKey')" min-width="150">
              <template #default="{ row }">
                <el-tag type="info">{{ row.businessKey }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="businessName" :label="$t('workflow.businessFlow.businessName')" min-width="150" />
            <el-table-column prop="description" :label="$t('workflow.messages.description')" min-width="200" show-overflow-tooltip />
            <el-table-column :label="$t('workflow.businessFlow.relatedProcess')" min-width="200">
              <template #default="{ row }">
                <el-tag v-if="row.processDefinitionName" type="success">
                  {{ row.processDefinitionName }}
                </el-tag>
                <el-tag v-else type="danger"> {{ $t('workflow.messages.notConfigured') }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="$t('workflow.messages.status')" width="80">
              <template #default="{ row }">
                <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
                  {{ row.status === 1 ? $t('workflow.messages.enabled') : $t('workflow.messages.disabled') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column :label="$t('workflow.messages.actions')" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleEditBusiness(row)"> {{ $t('workflow.messages.edit') }}</el-button>
                <el-button
                  :type="row.status === 1 ? 'warning' : 'success'"
                  link
                  @click="handleToggleBusinessStatus(row)"
                >
                  {{ row.status === 1 ? $t('workflow.businessFlow.disable') : $t('workflow.businessFlow.enable') }}
                </el-button>
                <el-button type="danger" link @click="handleDeleteBusiness(row)"> {{ $t('workflow.messages.delete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 流程定义 -->
      <el-tab-pane :label="$t('workflow.manage.definitions')" name="definitions">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="definitionSearch"
              :placeholder="$t('workflow.manage.searchDefinitionPlaceholder')"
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
            <el-table-column prop="name" :label="$t('workflow.manage.processName')" min-width="150" />
            <el-table-column prop="key" :label="$t('workflow.manage.processKey')" min-width="120" />
            <el-table-column prop="version" :label="$t('workflow.manage.version')" width="80" />
            <el-table-column :label="$t('workflow.messages.status')" width="100">
              <template #default="{ row }">
                <el-tag :type="row.suspended ? 'danger' : 'success'" size="small">
                  {{ row.suspended ? $t('workflow.manage.suspended') : $t('workflow.manage.active') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="deploymentTime" :label="$t('workflow.manage.deploymentTime')" width="180" />
            <el-table-column :label="$t('workflow.messages.actions')" width="250" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleEditProcess(row)"> {{ $t('workflow.messages.edit') }}</el-button>
                <el-button type="primary" link @click="handleViewProcess(row)"> {{ $t('workflow.messages.view') }}</el-button>
                <el-button type="primary" link @click="handleCopyProcess(row)"> {{ $t('workflow.messages.copy') }}</el-button>
                <el-button
                  :type="row.suspended ? 'success' : 'warning'"
                  link
                  @click="handleToggleStatus(row)"
                >
                  {{ row.suspended ? $t('workflow.manage.activate') : $t('workflow.manage.suspend') }}
                </el-button>
                <el-button type="danger" link @click="handleDeleteProcess(row)"> {{ $t('workflow.messages.delete') }}</el-button>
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
      <el-tab-pane :label="$t('workflow.manage.instances')" name="instances">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="instanceSearch"
              :placeholder="$t('workflow.manage.searchInstancePlaceholder')"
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
            <el-table-column prop="id" :label="$t('workflow.manage.instanceId')" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" :label="$t('workflow.manage.processKey')" min-width="120" />
            <el-table-column prop="businessKey" :label="$t('workflow.manage.businessKey')" min-width="100" />
            <el-table-column prop="name" :label="$t('workflow.manage.instanceName')" min-width="150" />
            <el-table-column :label="$t('workflow.messages.status')" width="100">
              <template #default="{ row }">
                <el-tag :type="row.suspended ? 'warning' : 'success'" size="small">
                  {{ row.suspended ? $t('workflow.manage.paused') : $t('workflow.manage.running') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="startTime" :label="$t('workflow.manage.startTime')" width="180" />
            <el-table-column :label="$t('workflow.messages.actions')" width="200" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewInstance(row)"> {{ $t('workflow.messages.detail') }}</el-button>
                <el-button type="warning" link @click="handleSuspendInstance(row)"> {{ $t('workflow.messages.pause') }}</el-button>
                <el-button type="success" link @click="handleActivateInstance(row)"> {{ $t('workflow.manage.activate') }}</el-button>
                <el-button type="danger" link @click="handleTerminateInstance(row)"> {{ $t('workflow.messages.terminate') }}</el-button>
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
      <el-tab-pane :label="$t('workflow.manage.myTasks')" name="tasks">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="taskSearch"
              :placeholder="$t('workflow.manage.searchTaskPlaceholder')"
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
            <el-table-column prop="name" :label="$t('workflow.manage.taskName')" min-width="150" />
            <el-table-column prop="description" :label="$t('workflow.manage.taskDescription')" min-width="200" show-overflow-tooltip />
            <el-table-column prop="assignee" :label="$t('workflow.manage.assignee')" min-width="100" />
            <el-table-column prop="createTime" :label="$t('workflow.manage.createTime')" width="180" />
            <el-table-column prop="dueDate" :label="$t('workflow.manage.dueDate')" width="180" />
            <el-table-column :label="$t('workflow.messages.actions')" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleClaimTask(row)"> {{ $t('workflow.manage.claim') }}</el-button>
                <el-button type="success" link @click="handleCompleteTask(row)"> {{ $t('workflow.manage.handle') }}</el-button>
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
      <el-tab-pane :label="$t('workflow.manage.monitor')" name="monitor">
        <div class="tab-content">
          <el-row :gutter="20" class="monitor-stats">
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.runningCount }}</div>
                <div class="stat-label">{{ $t('workflow.manage.running') }}</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.suspendedCount }}</div>
                <div class="stat-label">{{ $t('workflow.manage.paused') }}</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.completedCount }}</div>
                <div class="stat-label">{{ $t('workflow.manage.completed') }}</div>
              </div>
            </el-col>
            <el-col :span="6">
              <div class="stat-card">
                <div class="stat-value">{{ monitorData.terminatedCount }}</div>
                <div class="stat-label">{{ $t('workflow.manage.terminated') }}</div>
              </div>
            </el-col>
          </el-row>

          <!-- 运行中的流程实例 -->
          <h3>{{ $t('workflow.manage.runningProcesses') }}</h3>
          <el-table :data="runningInstances" v-loading="runningLoading" stripe>
            <el-table-column prop="id" :label="$t('workflow.manage.instanceId')" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" :label="$t('workflow.manage.processKey')" min-width="120" />
            <el-table-column prop="businessKey" :label="$t('workflow.manage.businessKey')" min-width="100" />
            <el-table-column prop="name" :label="$t('workflow.manage.instanceName')" min-width="150" />
            <el-table-column prop="startTime" :label="$t('workflow.manage.startTime')" width="180" />
            <el-table-column :label="$t('workflow.messages.actions')" width="100">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewInstance(row)"> {{ $t('workflow.messages.detail') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <!-- 历史记录 -->
      <el-tab-pane :label="$t('workflow.manage.history')" name="history">
        <div class="tab-content">
          <!-- 搜索栏 -->
          <div class="search-bar">
            <el-input
              v-model="historySearch"
              :placeholder="$t('workflow.manage.searchHistoryPlaceholder')"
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
            <el-table-column prop="id" :label="$t('workflow.manage.instanceId')" min-width="200" show-overflow-tooltip />
            <el-table-column prop="processDefinitionKey" :label="$t('workflow.manage.processKey')" min-width="120" />
            <el-table-column prop="businessKey" :label="$t('workflow.manage.businessKey')" min-width="100" />
            <el-table-column prop="name" :label="$t('workflow.manage.instanceName')" min-width="150" />
            <el-table-column :label="$t('workflow.messages.status')" width="100">
              <template #default="{ row }">
                <el-tag :type="row.endTime ? 'info' : 'success'" size="small">
                  {{ row.endTime ? $t('workflow.manage.completed') : $t('workflow.manage.inProgress') }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="startTime" :label="$t('workflow.manage.startTime')" width="180" />
            <el-table-column prop="endTime" :label="$t('workflow.manage.endTime')" width="180" />
            <el-table-column prop="durationInMillis" :label="$t('workflow.manage.duration')" width="120">
              <template #default="{ row }">
                {{ formatDuration(row.durationInMillis) }}
              </template>
            </el-table-column>
            <el-table-column :label="$t('workflow.messages.actions')" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewHistoryDetail(row)"> {{ $t('workflow.messages.detail') }}</el-button>
                <el-button type="info" link @click="handleViewHistoryTasks(row)"> {{ $t('workflow.manage.tasks') }}</el-button>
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

    <!-- 业务编辑对话框 -->
    <el-dialog
      v-model="businessDialogVisible"
      :title="isBusinessEdit ? $t('workflow.businessFlow.editTitle') : $t('workflow.businessFlow.addTitle')"
      width="600px"
    >
      <el-form ref="businessFormRef" :model="businessForm" :rules="businessRules" label-width="100px">
        <el-form-item :label="$t('workflow.businessFlow.businessKey')" prop="businessKey">
          <el-input v-model="businessForm.businessKey" :placeholder="$t('workflow.businessFlow.businessKeyPlaceholder')" :disabled="isBusinessEdit" />
          <div class="form-tip">{{ $t('workflow.businessFlow.businessKeyTip') }}</div>
        </el-form-item>
        <el-form-item :label="$t('workflow.businessFlow.businessName')" prop="businessName">
          <el-input v-model="businessForm.businessName" :placeholder="$t('workflow.businessFlow.businessNamePlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('workflow.messages.description')" prop="description">
          <el-input v-model="businessForm.description" type="textarea" :rows="2" :placeholder="$t('workflow.businessFlow.descriptionPlaceholder')" />
        </el-form-item>
        <el-form-item :label="$t('workflow.businessFlow.relatedProcess')" prop="processDefinitionId">
          <el-select
            v-model="businessForm.processDefinitionId"
            :placeholder="$t('workflow.businessFlow.selectProcess')"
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
          <div class="form-tip">{{ $t('workflow.businessFlow.selectProcessTip') }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="businessDialogVisible = false"> {{ $t('workflow.messages.cancel') }}</el-button>
        <el-button type="primary" @click="handleBusinessSubmit" :loading="businessSubmitting"> {{ $t('workflow.messages.confirm') }}</el-button>
      </template>
    </el-dialog>

    <!-- 流程详情对话框 -->
    <el-dialog v-model="instanceDetailVisible" :title="$t('workflow.manage.instanceDetailTitle')" width="70%">
      <el-descriptions :column="2" border v-if="instanceDetail">
        <el-descriptions-item :label="$t('workflow.manage.instanceId')">{{ instanceDetail.id }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.manage.processDefinitionId')">{{ instanceDetail.processDefinitionId }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.manage.processKey')">{{ instanceDetail.processDefinitionKey }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.manage.businessKey')">{{ instanceDetail.businessKey }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.manage.instanceName')">{{ instanceDetail.name }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.messages.description')">{{ instanceDetail.description }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.manage.startTime')">{{ instanceDetail.startTime }}</el-descriptions-item>
        <el-descriptions-item :label="$t('workflow.messages.status')">
          <el-tag :type="instanceDetail.suspended ? 'warning' : 'success'">
            {{ instanceDetail.suspended ? $t('workflow.manage.paused') : $t('workflow.manage.running') }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>

      <!-- 流程变量 -->
      <el-divider content-position="left">{{ $t('workflow.manage.processVariables') }}</el-divider>
      <el-table :data="instanceVariables" size="small" max-height="300">
        <el-table-column prop="name" :label="$t('workflow.manage.variableName')" />
        <el-table-column prop="value" :label="$t('workflow.manage.variableValue')" show-overflow-tooltip />
      </el-table>

      <!-- 当前任务 -->
      <el-divider content-position="left">{{ $t('workflow.manage.currentTasks') }}</el-divider>
      <el-table :data="instanceTasks" size="small" max-height="200">
        <el-table-column prop="name" :label="$t('workflow.manage.taskName')" />
        <el-table-column prop="assignee" :label="$t('workflow.manage.assignee')" />
        <el-table-column prop="createTime" :label="$t('workflow.manage.createTime')" />
      </el-table>
    </el-dialog>

    <!-- 任务办理对话框 -->
    <el-dialog v-model="taskCompleteVisible" :title="$t('workflow.manage.completeTaskTitle')" width="500px">
      <el-form :model="taskForm" label-width="80px">
        <el-form-item :label="$t('workflow.manage.taskName')">
          <el-input v-model="taskForm.name" disabled />
        </el-form-item>
        <el-form-item :label="$t('workflow.manage.approvalComment')">
          <el-input
            v-model="taskForm.comment"
            type="textarea"
            :rows="3"
            :placeholder="$t('workflow.manage.approvalCommentPlaceholder')"
          />
        </el-form-item>
        <el-form-item :label="$t('workflow.manage.approvalResult')">
          <el-radio-group v-model="taskForm.approved">
            <el-radio :value="true"> {{ $t('workflow.manage.approve') }}</el-radio>
            <el-radio :value="false"> {{ $t('workflow.manage.reject') }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="taskCompleteVisible = false"> {{ $t('workflow.messages.cancel') }}</el-button>
        <el-button type="primary" @click="submitTaskComplete"> {{ $t('workflow.messages.submit') }}</el-button>
      </template>
    </el-dialog>

    <!-- 历史任务对话框 -->
    <el-dialog v-model="historyTasksVisible" :title="$t('workflow.manage.historyTasksTitle')" width="70%">
      <el-table :data="historyTaskList" stripe>
        <el-table-column prop="name" :label="$t('workflow.manage.taskName')" />
        <el-table-column prop="assignee" :label="$t('workflow.manage.assignee')" />
        <el-table-column prop="createTime" :label="$t('workflow.manage.createTime')" />
        <el-table-column prop="deleteReason" :label="$t('workflow.manage.completionStatus')">
          <template #default="{ row }">
            {{ row.deleteReason === 'completed' ? $t('workflow.manage.completed') : $t('workflow.manage.rejected') }}
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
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
  getHistoricVariables,
  getBusinessFlowList,
  saveBusinessFlow,
  deleteBusinessFlow,
  toggleBusinessFlowStatus
} from '../api'

const router = useRouter()
const { t } = useI18n()

// 当前Tab
const activeTab = ref('business-flow')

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
    { required: true, message: t('workflow.businessFlow.businessKeyRequired'), trigger: 'blur' },
    { pattern: /^[a-z_][a-z0-9_]*$/, message: t('workflow.businessFlow.businessKeyPattern'), trigger: 'blur' }
  ],
  businessName: [
    { required: true, message: t('workflow.businessFlow.businessNameRequired'), trigger: 'blur' }
  ]
}

// 预置业务类型
const defaultBusinessTypes = [
  { businessKey: 'contract_approval', businessName: t('workflow.businessFlow.defaultTypes.contractApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractApproval.description') },
  { businessKey: 'contract_template_approval', businessName: t('workflow.businessFlow.defaultTypes.contractTemplateApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractTemplateApproval.description') },
  { businessKey: 'contract_renewal_approval', businessName: t('workflow.businessFlow.defaultTypes.contractRenewalApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractRenewalApproval.description') },
  { businessKey: 'contract_termination_approval', businessName: t('workflow.businessFlow.defaultTypes.contractTerminationApproval.name'), description: t('workflow.businessFlow.defaultTypes.contractTerminationApproval.description') }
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
      t('workflow.businessFlow.initConfirm'),
      t('workflow.businessFlow.initConfirmTitle'),
      { confirmButtonText: t('workflow.messages.confirm'), cancelButtonText: t('workflow.messages.cancel'), type: 'info' }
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
    ElMessage.success(t('workflow.businessFlow.initSuccess', { count: addedCount }))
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
    ElMessage.success(isBusinessEdit.value ? t('workflow.messages.saveSuccess') : t('workflow.messages.addSuccess'))
    businessDialogVisible.value = false
    loadBusinessList()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(t('workflow.messages.saveFailed'))
  } finally {
    businessSubmitting.value = false
  }
}

// 切换业务状态
const handleToggleBusinessStatus = async (row) => {
  const disabling = row.status === 1
  try {
    await ElMessageBox.confirm(
      disabling ? t('workflow.businessFlow.disableConfirm') : t('workflow.businessFlow.enableConfirm'),
      t('workflow.messages.prompt'),
      {
        confirmButtonText: t('workflow.messages.confirm'),
        cancelButtonText: t('workflow.messages.cancel'),
        type: 'warning'
      }
    )
    await toggleBusinessFlowStatus(row.id, disabling ? 0 : 1)
    ElMessage.success(disabling ? t('workflow.businessFlow.disableSuccess') : t('workflow.businessFlow.enableSuccess'))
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
    await ElMessageBox.confirm(t('workflow.businessFlow.deleteConfirm'), t('workflow.messages.prompt'), {
      confirmButtonText: t('workflow.messages.confirm'),
      cancelButtonText: t('workflow.messages.cancel'),
      type: 'warning'
    })
    await deleteBusinessFlow(row.id)
    ElMessage.success(t('workflow.messages.deleteSuccess'))
    loadBusinessList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
    }
  }
}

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
    await ElMessageBox.confirm(t('workflow.manage.copyConfirm'), t('workflow.messages.prompt'), {
      confirmButtonText: t('workflow.messages.confirm'),
      cancelButtonText: t('workflow.messages.cancel'),
      type: 'info'
    })
    await copyProcess(row.id)
    ElMessage.success(t('workflow.manage.copySuccess'))
    loadDefinitions()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('workflow.manage.copyFailed'))
    }
  }
}

const handleToggleStatus = async (row) => {
  try {
    if (row.suspended) {
      await activateProcessDefinition(row.id)
      ElMessage.success(t('workflow.manage.activateSuccess'))
    } else {
      await suspendProcessDefinition(row.id)
      ElMessage.success(t('workflow.manage.suspendSuccess'))
    }
    loadDefinitions()
  } catch (error) {
    ElMessage.error(t('workflow.messages.operationFailed'))
  }
}

const handleDeleteProcess = async (row) => {
  try {
    await ElMessageBox.confirm(t('workflow.manage.deleteProcessConfirm'), t('workflow.messages.warning'), {
      confirmButtonText: t('workflow.messages.confirm'),
      cancelButtonText: t('workflow.messages.cancel'),
      type: 'warning'
    })
    await deleteProcessDefinition(row.id, true)
    ElMessage.success(t('workflow.messages.deleteSuccess'))
    loadDefinitions()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('workflow.messages.deleteFailed'))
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
    ElMessage.error(t('workflow.manage.loadDetailFailed'))
  }
}

const handleSuspendInstance = async (row) => {
  try {
    await suspendProcessInstance(row.id)
    ElMessage.success(t('workflow.manage.pauseSuccess'))
    loadInstances()
  } catch (error) {
    ElMessage.error(t('workflow.manage.pauseFailed'))
  }
}

const handleActivateInstance = async (row) => {
  try {
    await activateProcessInstance(row.id)
    ElMessage.success(t('workflow.manage.activateSuccess'))
    loadInstances()
  } catch (error) {
    ElMessage.error(t('workflow.manage.activateFailed'))
  }
}

const handleTerminateInstance = async (row) => {
  try {
    await ElMessageBox.confirm(t('workflow.manage.terminateConfirm'), t('workflow.messages.warning'), {
      confirmButtonText: t('workflow.messages.confirm'),
      cancelButtonText: t('workflow.messages.cancel'),
      type: 'warning'
    })
    await terminateProcessInstance(row.id)
    ElMessage.success(t('workflow.manage.terminateSuccess'))
    loadInstances()
    loadMonitorData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('workflow.manage.terminateFailed'))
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
    ElMessage.success(t('workflow.manage.claimSuccess'))
    loadTasks()
  } catch (error) {
    ElMessage.error(t('workflow.manage.claimFailed'))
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
    ElMessage.success(t('workflow.messages.submitSuccess'))
    taskCompleteVisible.value = false
    loadTasks()
    loadMonitorData()
  } catch (error) {
    ElMessage.error(t('workflow.messages.submitFailed'))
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
    ElMessage.error(t('workflow.manage.loadHistoryTasksFailed'))
  }
}

// 格式化耗时
const formatDuration = (millis) => {
  if (!millis) return '-'
  const seconds = Math.floor(millis / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return t('workflow.manage.durationDaysHours', { days, hours: hours % 24 })
  if (hours > 0) return t('workflow.manage.durationHoursMinutes', { hours, minutes: minutes % 60 })
  if (minutes > 0) return t('workflow.manage.durationMinutesSeconds', { minutes, seconds: seconds % 60 })
  return t('workflow.manage.durationSeconds', { seconds })
}

// Tab切换加载数据
const handleTabChange = (tabName) => {
  if (tabName === 'business-flow') {
    loadBusinessList()
  } else if (tabName === 'definitions') {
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
  loadBusinessList()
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

.form-tip {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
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
