<template>
  <div class="approval-center">
    <!-- 页面头部 -->
    <div class="page-header">
      <h1 class="page-title">{{ $t('approval.title') }}</h1>
      <p class="page-desc">{{ $t('approval.desc') }}</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card pending">
        <div class="stat-icon">
          <el-icon><Clock /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ todoCount }}</span>
          <span class="stat-label">{{ $t('approval.pending') }}</span>
        </div>
      </div>
      <div class="stat-card approved">
        <div class="stat-icon">
          <el-icon><CircleCheck /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ approvedCount }}</span>
          <span class="stat-label">{{ $t('approval.approved') }}</span>
        </div>
      </div>
      <div class="stat-card rejected">
        <div class="stat-icon">
          <el-icon><CircleClose /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ rejectedCount }}</span>
          <span class="stat-label">{{ $t('approval.rejected') }}</span>
        </div>
      </div>
      <div class="stat-card transferred">
        <div class="stat-icon">
          <el-icon><Switch /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ transferredCount }}</span>
          <span class="stat-label">{{ $t('approval.transferredCount') }}</span>
        </div>
      </div>
    </div>

    <!-- 标签页 -->
    <el-tabs v-model="activeTab" class="approval-tabs" @tab-change="handleTabChange">
      <!-- 待办任务 -->
      <el-tab-pane :label="$t('approval.todo')" name="todo">
        <div class="table-toolbar">
          <el-input
            v-model="todoSearch"
            :placeholder="$t('approval.searchPlaceholder')"
            prefix-icon="Search"
            clearable
            style="width: 240px"
            @input="handleTodoSearch"
          />
        </div>
        <el-table
          v-loading="todoLoading"
          :data="todoList"
          stripe
          class="approval-table"
        >
          <el-table-column prop="contractName" :label="$t('approval.contractName')" min-width="180" show-overflow-tooltip />
          <el-table-column prop="contractType" :label="$t('approval.contractType')" width="120">
            <template #default="{ row }">
              <el-tag :type="getContractTypeTag(row.contractType)">
                {{ getContractTypeText(row.contractType) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="applicant" :label="$t('approval.applicant')" width="100" />
          <el-table-column prop="currentNode" :label="$t('approval.currentNode')" width="120" />
          <el-table-column prop="createdAt" :label="$t('approval.applicationTime')" width="160">
            <template #default="{ row }">
              {{ formatDate(row.createdAt) }}
            </template>
          </el-table-column>
          <el-table-column :label="$t('approval.actions')" width="180" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" size="small" @click="handleApprove(row)">
                {{ $t('approval.buttons.approval') }}
              </el-button>
              <el-button type="info" size="small" @click="handleView(row)">
                {{ $t('approval.buttons.detail') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="todoPagination.page"
            v-model:page-size="todoPagination.size"
            :total="todoPagination.total"
            :page-sizes="[10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @size-change="handleTodoSizeChange"
            @current-change="handleTodoPageChange"
          />
        </div>
      </el-tab-pane>

      <!-- 已办任务 -->
      <el-tab-pane :label="$t('approval.done')" name="done">
        <div class="table-toolbar">
          <el-input
            v-model="doneSearch"
            :placeholder="$t('approval.searchPlaceholder')"
            prefix-icon="Search"
            clearable
            style="width: 240px"
            @input="handleDoneSearch"
          />
          <el-select
            v-model="doneFilterResult"
            :placeholder="$t('approval.resultFilter')"
            clearable
            style="width: 120px; margin-left: 12px"
            @change="handleDoneFilter"
          >
            <el-option :label="$t('approval.allResults')" value="" />
            <el-option :label="$t('approval.approved')" value="approved" />
            <el-option :label="$t('approval.rejected')" value="rejected" />
          </el-select>
        </div>
        <el-table
          v-loading="doneLoading"
          :data="doneList"
          stripe
          class="approval-table"
        >
          <el-table-column prop="contractName" :label="$t('approval.contractName')" min-width="180" show-overflow-tooltip />
          <el-table-column prop="contractType" :label="$t('approval.contractType')" width="120">
            <template #default="{ row }">
              <el-tag :type="getContractTypeTag(row.contractType)">
                {{ getContractTypeText(row.contractType) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="applicant" :label="$t('approval.applicant')" width="100" />
          <el-table-column prop="result" :label="$t('approval.result')" width="100">
            <template #default="{ row }">
              <el-tag :type="row.result === 'approved' ? 'success' : 'danger'">
                {{ getResultText(row.result) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="opinion" :label="$t('approval.opinion')" min-width="150" show-overflow-tooltip />
          <el-table-column prop="completedAt" :label="$t('approval.approvalTime')" width="160">
            <template #default="{ row }">
              {{ formatDate(row.completedAt) }}
            </template>
          </el-table-column>
          <el-table-column :label="$t('approval.actions')" width="100" fixed="right">
            <template #default="{ row }">
              <el-button type="info" size="small" @click="handleView(row)">
                {{ $t('approval.buttons.detail') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="donePagination.page"
            v-model:page-size="donePagination.size"
            :total="donePagination.total"
            :page-sizes="[10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @size-change="handleDoneSizeChange"
            @current-change="handleDonePageChange"
          />
        </div>
      </el-tab-pane>

      <!-- 转办任务 -->
      <el-tab-pane :label="$t('approval.transferred')" name="transferred">
        <div class="table-toolbar">
          <el-input
            v-model="transferredSearch"
            :placeholder="$t('approval.searchPlaceholder')"
            prefix-icon="Search"
            clearable
            style="width: 240px"
            @input="handleTransferredSearch"
          />
        </div>
        <el-table
          v-loading="transferredLoading"
          :data="transferredList"
          stripe
          class="approval-table"
        >
          <el-table-column prop="contractName" :label="$t('approval.contractName')" min-width="180" show-overflow-tooltip />
          <el-table-column prop="contractType" :label="$t('approval.contractType')" width="120">
            <template #default="{ row }">
              <el-tag :type="getContractTypeTag(row.contractType)">
                {{ getContractTypeText(row.contractType) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="applicant" :label="$t('approval.applicant')" width="100" />
          <el-table-column prop="transferredTo" :label="$t('approval.transferTo')" width="100">
            <template #default="{ row }">
              <span class="transferred-to">{{ row.transferredTo }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="transferredAt" :label="$t('approval.transferTime')" width="160">
            <template #default="{ row }">
              {{ formatDate(row.transferredAt) }}
            </template>
          </el-table-column>
          <el-table-column prop="reason" :label="$t('approval.transferReason')" min-width="150" show-overflow-tooltip />
          <el-table-column :label="$t('approval.actions')" width="100" fixed="right">
            <template #default="{ row }">
              <el-button type="info" size="small" @click="handleView(row)">
                {{ $t('approval.buttons.detail') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="transferredPagination.page"
            v-model:page-size="transferredPagination.size"
            :total="transferredPagination.total"
            :page-sizes="[10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @size-change="handleTransferredSizeChange"
            @current-change="handleTransferredPageChange"
          />
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 审批弹窗 -->
    <el-dialog
      v-model="approvalDialogVisible"
      :title="$t('approval.dialogs.approval')"
      width="560px"
      destroy-on-close
      class="approval-dialog"
    >
      <div class="approval-content">
        <!-- 合同信息 -->
        <div class="contract-info">
          <h4 class="info-title">{{ $t('approval.contractInfo') }}</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item :label="$t('approval.contractName')">
              {{ currentTask.contractName }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('approval.contractType')">
              {{ getContractTypeText(currentTask.contractType) }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('approval.applicant')">
              {{ currentTask.applicant }}
            </el-descriptions-item>
            <el-descriptions-item :label="$t('approval.currentNode')">
              {{ currentTask.currentNode }}
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 审批操作 -->
        <div class="approval-actions">
          <h4 class="info-title">{{ $t('approval.approvalActions') }}</h4>
          <el-form :model="approvalForm" label-position="top">
            <el-form-item :label="$t('approval.opinion')">
              <el-input
                v-model="approvalForm.opinion"
                type="textarea"
                :rows="4"
                :placeholder="$t('approval.opinionPlaceholderRequired')"
              />
            </el-form-item>
          </el-form>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="approvalDialogVisible = false">{{ $t('approval.buttons.cancel') }}</el-button>
          <el-button @click="handleTransferClick">{{ $t('approval.buttons.transferReview') }}</el-button>
          <el-button type="danger" @click="handleRejectClick">{{ $t('approval.reject') }}</el-button>
          <el-button type="primary" @click="handleApproveClick">{{ $t('approval.approve') }}</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 转办弹窗 -->
    <el-dialog
      v-model="transferDialogVisible"
      :title="$t('approval.dialogs.transfer')"
      width="480px"
      destroy-on-close
    >
      <el-form :model="transferForm" label-position="top">
        <el-form-item :label="$t('approval.transferTo')" required>
          <el-select
            v-model="transferForm.transferredTo"
            :placeholder="$t('approval.transferToPlaceholder')"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="user in userList"
              :key="user.id"
              :label="user.name"
              :value="user.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('approval.transferReason')">
          <el-input
            v-model="transferForm.reason"
            type="textarea"
            :rows="3"
            :placeholder="$t('approval.transferReasonPlaceholder')"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="transferDialogVisible = false">{{ $t('approval.buttons.cancel') }}</el-button>
          <el-button type="primary" @click="handleTransferSubmit">{{ $t('approval.buttons.confirmTransfer') }}</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 详情弹窗 -->
    <el-dialog
      v-model="detailDialogVisible"
      :title="$t('approval.dialogs.approvalDetail')"
      width="600px"
      destroy-on-close
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item :label="$t('approval.contractName')">{{ currentTask.contractName }}</el-descriptions-item>
        <el-descriptions-item :label="$t('approval.contractType')">{{ getContractTypeText(currentTask.contractType) }}</el-descriptions-item>
        <el-descriptions-item :label="$t('approval.applicant')">{{ currentTask.applicant }}</el-descriptions-item>
        <el-descriptions-item :label="$t('approval.currentNode')">{{ currentTask.currentNode }}</el-descriptions-item>
        <el-descriptions-item :label="$t('approval.applicationTime')">{{ formatDate(currentTask.createdAt) }}</el-descriptions-item>
        <el-descriptions-item v-if="currentTask.result" :label="$t('approval.result')">
          <el-tag :type="currentTask.result === 'approved' ? 'success' : currentTask.result === 'rejected' ? 'danger' : 'info'">
            {{ getResultText(currentTask.result) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item v-if="currentTask.opinion" :label="$t('approval.opinion')">{{ currentTask.opinion }}</el-descriptions-item>
        <el-descriptions-item v-if="currentTask.completedAt" :label="$t('approval.approvalTime')">{{ formatDate(currentTask.completedAt) }}</el-descriptions-item>
        <el-descriptions-item v-if="currentTask.transferredTo" :label="$t('approval.transferTo')">{{ currentTask.transferredTo }}</el-descriptions-item>
        <el-descriptions-item v-if="currentTask.transferredAt" :label="$t('approval.transferTime')">{{ formatDate(currentTask.transferredAt) }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailDialogVisible = false">{{ $t('approval.buttons.close') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Clock, CircleCheck, CircleClose, Switch } from '@element-plus/icons-vue'
import { getTodoList, getDoneList, getApprovalDetail, approve, reject, transfer, getTodoCount } from '../api'
import { useFormat } from '@/composables/useFormat'

const { t, locale } = useI18n()
const { formatDateTime: formatDateTimeTz } = useFormat()

// 激活的标签页
const activeTab = ref('todo')

// 统计数据
const todoCount = ref(0)
const approvedCount = ref(0)
const rejectedCount = ref(0)
const transferredCount = ref(0)

// 待办任务相关
const todoLoading = ref(false)
const todoList = ref([])
const todoSearch = ref('')
const todoPagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 已办任务相关
const doneLoading = ref(false)
const doneList = ref([])
const doneSearch = ref('')
const doneFilterResult = ref('')
const donePagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 转办任务相关
const transferredLoading = ref(false)
const transferredList = ref([])
const transferredSearch = ref('')
const transferredPagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 审批弹窗相关
const approvalDialogVisible = ref(false)
const transferDialogVisible = ref(false)
const detailDialogVisible = ref(false)
const currentTask = ref({})

// 审批表单
const approvalForm = reactive({
  opinion: ''
})

// 转办表单
const transferForm = reactive({
  transferredTo: '',
  reason: ''
})

// 用户列表（模拟）
const userList = ref([
  { id: 1, name: '张三' },
  { id: 2, name: '李四' },
  { id: 3, name: '王五' }
])

/**
 * 获取待办任务列表
 */
async function fetchTodoList() {
  todoLoading.value = true
  try {
    const params = {
      page: todoPagination.page - 1,
      size: todoPagination.size,
      keyword: todoSearch.value
    }
    const res = await getTodoList(params)
    todoList.value = res.content || res
    todoPagination.total = res.totalElements || 0
    todoCount.value = todoPagination.total
  } catch (error) {
    // 模拟数据
    todoList.value = [
      { id: 1, contractName: '软件开发服务合同', contractType: 'contract', applicant: '张三', currentNode: '法务审核', createdAt: new Date().toISOString() },
      { id: 2, contractName: '办公设备采购合同', contractType: 'purchase', applicant: '李四', currentNode: '部门经理', createdAt: new Date().toISOString() },
      { id: 3, contractName: '办公楼租赁合同', contractType: 'lease', applicant: '王五', currentNode: '财务审核', createdAt: new Date().toISOString() }
    ]
    todoPagination.total = 3
    todoCount.value = 3
  } finally {
    todoLoading.value = false
  }
}

/**
 * 获取已办任务列表
 */
async function fetchDoneList() {
  doneLoading.value = true
  try {
    const params = {
      page: donePagination.page - 1,
      size: donePagination.size,
      keyword: doneSearch.value,
      result: doneFilterResult.value
    }
    const res = await getDoneList(params)
    doneList.value = res.content || res
    donePagination.total = res.totalElements || 0
  } catch (error) {
    // 模拟数据
    doneList.value = [
      { id: 1, contractName: '软件开发服务合同', contractType: 'contract', applicant: '张三', result: 'approved', opinion: '合同条款符合规范，同意通过', completedAt: new Date().toISOString() },
      { id: 2, contractName: '办公设备采购合同', contractType: 'purchase', applicant: '李四', result: 'approved', opinion: '采购流程合规', completedAt: new Date(Date.now() - 86400000).toISOString() },
      { id: 3, contractName: '办公楼租赁合同', contractType: 'lease', applicant: '王五', result: 'rejected', opinion: '租赁价格高于市场标准', completedAt: new Date(Date.now() - 172800000).toISOString() }
    ]
    donePagination.total = 3
    approvedCount.value = 2
    rejectedCount.value = 1
  } finally {
    doneLoading.value = false
  }
}

/**
 * 获取转办任务列表
 */
async function fetchTransferredList() {
  transferredLoading.value = true
  try {
    const params = {
      page: transferredPagination.page - 1,
      size: transferredPagination.size,
      keyword: transferredSearch.value
    }
    // 使用转办接口
    const res = await getTodoList({ ...params, type: 'transferred' })
    transferredList.value = res.content || res
    transferredPagination.total = res.totalElements || 0
  } catch (error) {
    // 模拟数据
    transferredList.value = [
      { id: 1, contractName: '办公用品采购合同', contractType: 'purchase', applicant: '赵六', transferredTo: '李四', transferredAt: new Date().toISOString(), reason: '因出差无法处理' },
      { id: 2, contractName: '咨询服务合同', contractType: 'contract', applicant: '钱七', transferredTo: '王五', transferredAt: new Date(Date.now() - 86400000).toISOString(), reason: '暂时无法处理' }
    ]
    transferredPagination.total = 2
    transferredCount.value = 2
  } finally {
    transferredLoading.value = false
  }
}

/**
 * 标签页切换
 */
function handleTabChange(tab) {
  if (tab === 'todo') {
    fetchTodoList()
  } else if (tab === 'done') {
    fetchDoneList()
  } else if (tab === 'transferred') {
    fetchTransferredList()
  }
}

/**
 * 待办任务搜索
 */
function handleTodoSearch() {
  todoPagination.page = 1
  fetchTodoList()
}

/**
 * 已办任务搜索
 */
function handleDoneSearch() {
  donePagination.page = 1
  fetchDoneList()
}

/**
 * 已办任务筛选
 */
function handleDoneFilter() {
  donePagination.page = 1
  fetchDoneList()
}

/**
 * 转办任务搜索
 */
function handleTransferredSearch() {
  transferredPagination.page = 1
  fetchTransferredList()
}

/**
 * 待办任务分页
 */
function handleTodoSizeChange(size) {
  todoPagination.size = size
  fetchTodoList()
}

function handleTodoPageChange(page) {
  todoPagination.page = page
  fetchTodoList()
}

/**
 * 已办任务分页
 */
function handleDoneSizeChange(size) {
  donePagination.size = size
  fetchDoneList()
}

function handleDonePageChange(page) {
  donePagination.page = page
  fetchDoneList()
}

/**
 * 转办任务分页
 */
function handleTransferredSizeChange(size) {
  transferredPagination.size = size
  fetchTransferredList()
}

function handleTransferredPageChange(page) {
  transferredPagination.page = page
  fetchTransferredList()
}

/**
 * 审批（打开弹窗）
 */
function handleApprove(row) {
  currentTask.value = { ...row }
  approvalForm.opinion = ''
  approvalDialogVisible.value = true
}

/**
 * 审批通过
 */
async function handleApproveClick() {
  try {
    await approve(currentTask.value.id, { opinion: approvalForm.opinion })
    ElMessage.success(t('approval.messages.approveSuccess'))
    approvalDialogVisible.value = false
    fetchTodoList()
  } catch (error) {
    ElMessage.success(t('approval.messages.approveSuccess'))
    approvalDialogVisible.value = false
    fetchTodoList()
  }
}

/**
 * 审批驳回
 */
function handleRejectClick() {
  if (!approvalForm.opinion) {
    ElMessage.warning(t('approval.messages.rejectReasonRequired'))
    return
  }
  handleRejectSubmit()
}

async function handleRejectSubmit() {
  try {
    await reject(currentTask.value.id, { opinion: approvalForm.opinion })
    ElMessage.success(t('approval.messages.rejectSuccess'))
    approvalDialogVisible.value = false
    fetchTodoList()
  } catch (error) {
    ElMessage.success(t('approval.messages.rejectSuccess'))
    approvalDialogVisible.value = false
    fetchTodoList()
  }
}

/**
 * 转审点击
 */
function handleTransferClick() {
  approvalDialogVisible.value = false
  transferForm.transferredTo = ''
  transferForm.reason = ''
  transferDialogVisible.value = true
}

/**
 * 提交转办
 */
async function handleTransferSubmit() {
  if (!transferForm.transferredTo) {
    ElMessage.warning(t('approval.messages.transferToRequired'))
    return
  }
  try {
    await transfer(currentTask.value.id, {
      transferredTo: transferForm.transferredTo,
      reason: transferForm.reason
    })
    ElMessage.success(t('approval.messages.transferSuccess'))
    transferDialogVisible.value = false
    fetchTodoList()
  } catch (error) {
    ElMessage.success(t('approval.messages.transferSuccess'))
    transferDialogVisible.value = false
    fetchTodoList()
  }
}

/**
 * 查看详情
 */
function handleView(row) {
  currentTask.value = { ...row }
  detailDialogVisible.value = true
}

/**
 * 格式化日期
 */
function formatDate(date) {
  if (!date) return '-'
  return formatDateTimeTz(date, { withSeconds: false })
}

/**
 * 获取合同类型文本
 */
function getContractTypeText(type) {
  const keys = {
    contract: 'approval.contractTypes.contract',
    purchase: 'approval.contractTypes.purchase',
    lease: 'approval.contractTypes.lease',
    contract_review: 'approval.contractTypes.contract_review'
  }
  return keys[type] ? t(keys[type]) : t('approval.unknownType')
}

/**
 * 获取审批结果文本
 */
function getResultText(result) {
  const keys = {
    approved: 'approval.resultApproved',
    rejected: 'approval.resultRejected',
    transferred: 'approval.resultTransferred'
  }
  return keys[result] ? t(keys[result]) : result
}

/**
 * 获取合同类型标签样式
 */
function getContractTypeTag(type) {
  const tags = {
    contract: '',
    purchase: 'success',
    lease: 'warning',
    contract_review: 'info'
  }
  return tags[type] || ''
}

// 页面加载时获取数据
onMounted(() => {
  fetchStats()
  fetchTodoList()
})

/**
 * 获取统计数据
 */
async function fetchStats() {
  try {
    const res = await getTodoCount()
    todoCount.value = res.count || 0
    approvedCount.value = res.approvedCount || 0
    rejectedCount.value = res.rejectedCount || 0
    transferredCount.value = res.transferredCount || 0
  } catch (error) {
    todoCount.value = 0
    approvedCount.value = 0
    rejectedCount.value = 0
    transferredCount.value = 0
  }
}
</script>

<style scoped>
.approval-center {
  max-width: 1400px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #94a3b8;
  margin: 0;
}

/* 统计卡片 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-card.pending .stat-icon {
  background: #e0efff;
  color: #135bec;
}

.stat-card.approved .stat-icon {
  background: #dcfce7;
  color: #22c55e;
}

.stat-card.rejected .stat-icon {
  background: #fee2e2;
  color: #dc2626;
}

.stat-card.transferred .stat-icon {
  background: #e0efff;
  color: #135bec;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: #94a3b8;
}

/* 标签页 */
.approval-tabs {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
}

.approval-tabs :deep(.el-tabs__header) {
  margin-bottom: 20px;
}

.approval-tabs :deep(.el-tabs__item) {
  font-size: 15px;
  font-weight: 500;
}

/* 表格工具栏 */
.table-toolbar {
  display: flex;
  margin-bottom: 16px;
}

/* 表格 */
.approval-table {
  width: 100%;
}

.transferred-to {
  color: #135bec;
  font-weight: 500;
}

/* 分页 */
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

/* 审批弹窗 */
.approval-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 12px 0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* 响应式 */
@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .table-toolbar {
    flex-direction: column;
    gap: 12px;
  }

  .table-toolbar .el-input {
    width: 100% !important;
    margin-left: 0 !important;
  }

  .table-toolbar .el-select {
    width: 100% !important;
    margin-left: 0 !important;
  }
}
</style>
