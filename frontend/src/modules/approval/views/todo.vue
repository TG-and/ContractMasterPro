<template>
  <div class="approval-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-title">
        <h2>{{ $t('menu.approval') }}</h2>
      </div>
    </div>

    <!-- 标签页切换 -->
    <div class="tabs-container">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 待办任务 -->
        <el-tab-pane :label="$t('approval.todo')" name="todo">
          <template #label>
            <div class="tab-label">
              <el-icon><Clock /></el-icon>
              <span>{{ $t('approval.todo') }}</span>
              <el-badge :value="todoCount" :hidden="todoCount === 0" />
            </div>
          </template>
        </el-tab-pane>

        <!-- 已办任务 -->
        <el-tab-pane :label="$t('approval.done')" name="done">
          <template #label>
            <div class="tab-label">
              <el-icon><Finished /></el-icon>
              <span>{{ $t('approval.done') }}</span>
            </div>
          </template>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 任务列表 -->
    <div class="table-container">
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%"
        stripe
        :header-cell-style="{ background: '#f8fafc', color: '#1e293b', fontWeight: '600' }"
      >
        <el-table-column prop="title" :label="$t('contract.title')" min-width="200">
          <template #default="{ row }">
            <div class="task-title">{{ row.title }}</div>
          </template>
        </el-table-column>

        <el-table-column prop="processName" label="流程名称" width="150" />

        <el-table-column prop="currentNode" label="当前节点" width="120">
          <template #default="{ row }">
            <el-tag size="small" effect="light">{{ row.currentNode }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="initiator" label="发起人" width="100" />

        <el-table-column prop="createdAt" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>

        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons" v-if="activeTab === 'todo'">
              <el-button type="primary" size="small" @click="handleApprove(row)">
                {{ $t('approval.approve') }}
              </el-button>
              <el-button type="danger" size="small" @click="handleReject(row)">
                {{ $t('approval.reject') }}
              </el-button>
            </div>
            <div v-else>
              <el-button link type="primary" size="small" @click="handleView(row)">
                查看
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 分页 -->
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 审批处理对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="actionType === 'approve' ? '审批通过' : '审批驳回'"
      width="500px"
      destroy-on-close
    >
      <el-form :model="form" label-width="80px">
        <el-form-item :label="$t('approval.opinion')">
          <el-input
            v-model="form.opinion"
            type="textarea"
            :rows="4"
            :placeholder="actionType === 'approve' ? '请输入审批意见（可选）' : '请输入驳回原因（必填）'"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ $t('common.cancel') }}</el-button>
        <el-button :type="actionType === 'approve' ? 'primary' : 'danger'" @click="handleSubmit">
          {{ $t('common.confirm') }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Clock, Finished } from '@element-plus/icons-vue'
import { getTodoList, getDoneList, approve, reject } from '../api'

const { t } = useI18n()

// 激活的标签页
const activeTab = ref('todo')
// 加载状态
const loading = ref(false)
// 表格数据
const tableData = ref([])
// 待办数量
const todoCount = ref(5)
// 对话框显示状态
const dialogVisible = ref(false)
// 当前操作的行数据
const currentRow = ref(null)
// 操作类型
const actionType = ref('')

// 表单数据
const form = reactive({
  opinion: ''
})

// 分页配置
const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

/**
 * 获取任务列表数据
 */
async function fetchData() {
  loading.value = true
  try {
    const params = { page: pagination.page - 1, size: pagination.size }
    const api = activeTab.value === 'todo' ? getTodoList : getDoneList
    const res = await api(params)
    tableData.value = res.content || res
    pagination.total = res.totalElements || 0
  } catch (error) {
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

/**
 * 标签页切换
 */
function handleTabChange() {
  pagination.page = 1
  fetchData()
}

/**
 * 审批通过
 */
function handleApprove(row) {
  currentRow.value = row
  actionType.value = 'approve'
  form.opinion = ''
  dialogVisible.value = true
}

/**
 * 审批驳回
 */
function handleReject(row) {
  currentRow.value = row
  actionType.value = 'reject'
  form.opinion = ''
  dialogVisible.value = true
}

/**
 * 提交审批
 */
async function handleSubmit() {
  if (actionType.value === 'reject' && !form.opinion) {
    ElMessage.warning('请输入驳回原因')
    return
  }

  try {
    if (actionType.value === 'approve') {
      await approve(currentRow.value.id, { opinion: form.opinion })
      ElMessage.success('审批通过')
    } else {
      await reject(currentRow.value.id, { opinion: form.opinion })
      ElMessage.success('已驳回')
    }
    dialogVisible.value = false
    fetchData()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

/**
 * 查看详情
 */
function handleView(row) {
  ElMessage.info('查看详情功能开发中')
}

/**
 * 分页大小变更
 */
function handleSizeChange(size) {
  pagination.size = size
  fetchData()
}

/**
 * 页码变更
 */
function handleCurrentChange(page) {
  pagination.page = page
  fetchData()
}

/**
 * 格式化日期
 */
function formatDate(date) {
  if (!date) return '-'
  return new Date(date).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 页面加载时获取数据
onMounted(() => {
  fetchData()
})
</script>

<style scoped>
/* 页面容器 */
.approval-container {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

/* 页面头部 */
.page-header {
  margin-bottom: 20px;
}

.header-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

/* 标签页容器 */
.tabs-container {
  margin-bottom: 20px;
}

.tab-label {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 表格容器 */
.table-container {
  margin-bottom: 20px;
}

/* 任务标题 */
.task-title {
  font-weight: 500;
  color: #1e293b;
  cursor: pointer;
}

.task-title:hover {
  color: #409EFF;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
}

/* 分页容器 */
.pagination-container {
  display: flex;
  justify-content: flex-end;
}
</style>
