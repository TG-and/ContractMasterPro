<template>
  <div class="message-container">
    <el-card class="message-card">
      <template #header>
        <div class="card-header">
          <span class="title">{{ $t('message.title') }}</span>
          <div class="header-actions">
            <el-button type="primary" text @click="handleMarkAllAsRead" :disabled="unreadCount === 0">
              <el-icon><Check /></el-icon>
              {{ $t('message.markAllRead') }}
            </el-button>
            <el-button type="danger" text @click="handleDeleteRead" :disabled="readCount === 0">
              <el-icon><Delete /></el-icon>
              {{ $t('message.deleteRead') }}
            </el-button>
          </div>
        </div>
      </template>

      <!-- 统计信息 -->
      <div class="stats">
        <el-statistic :title="$t('message.stats.unread')" :value="unreadCount">
          <template #suffix>
            <el-icon class="unread-icon"><BellFilled /></el-icon>
          </template>
        </el-statistic>
        <el-statistic :title="$t('message.stats.read')" :value="readCount" />
        <el-statistic :title="$t('message.stats.total')" :value="totalCount" />
      </div>

      <!-- 消息列表 -->
      <el-tabs v-model="activeTab" class="message-tabs" @tab-change="handleTabChange">
        <el-tab-pane :label="$t('message.tabs.all')" name="all">
          <div class="message-list">
            <el-empty v-if="messages.length === 0" :description="$t('message.empty.all')" />
            <div v-else v-for="msg in messages" :key="msg.id" class="message-item" :class="{ unread: !msg.isRead }" @click="handleClickMessage(msg)">
              <div class="message-icon">
                <el-icon :size="24">
                  <component :is="getMessageIcon(msg.type)" />
                </el-icon>
              </div>
              <div class="message-content">
                <div class="message-title">
                  <span class="title-text">{{ msg.title }}</span>
                  <el-tag v-if="!msg.isRead" type="danger" size="small">{{ $t('message.unreadTag') }}</el-tag>
                </div>
                <div class="message-body">{{ msg.content }}</div>
                <div class="message-time">{{ formatTime(msg.createdAt) }}</div>
              </div>
              <div class="message-actions">
                <el-button v-if="!msg.isRead" type="primary" size="small" text @click.stop="handleMarkAsRead(msg.id)">
                  {{ $t('message.markRead') }}
                </el-button>
                <el-button type="danger" size="small" text @click.stop="handleDelete(msg.id)">
                  {{ $t('common.delete') }}
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane :label="$t('message.tabs.unread')" name="unread">
          <div class="message-list">
            <el-empty v-if="messages.length === 0" :description="$t('message.empty.unread')" />
            <div v-else v-for="msg in messages" :key="msg.id" class="message-item unread" @click="handleClickMessage(msg)">
              <div class="message-icon">
                <el-icon :size="24">
                  <component :is="getMessageIcon(msg.type)" />
                </el-icon>
              </div>
              <div class="message-content">
                <div class="message-title">
                  <span class="title-text">{{ msg.title }}</span>
                  <el-tag type="danger" size="small">{{ $t('message.unreadTag') }}</el-tag>
                </div>
                <div class="message-body">{{ msg.content }}</div>
                <div class="message-time">{{ formatTime(msg.createdAt) }}</div>
              </div>
              <div class="message-actions">
                <el-button type="primary" size="small" text @click.stop="handleMarkAsRead(msg.id)">
                  {{ $t('message.markRead') }}
                </el-button>
                <el-button type="danger" size="small" text @click.stop="handleDelete(msg.id)">
                  {{ $t('common.delete') }}
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane :label="$t('message.tabs.read')" name="read">
          <div class="message-list">
            <el-empty v-if="messages.length === 0" :description="$t('message.empty.read')" />
            <div v-else v-for="msg in messages" :key="msg.id" class="message-item" @click="handleClickMessage(msg)">
              <div class="message-icon">
                <el-icon :size="24">
                  <component :is="getMessageIcon(msg.type)" />
                </el-icon>
              </div>
              <div class="message-content">
                <div class="message-title">
                  <span class="title-text">{{ msg.title }}</span>
                </div>
                <div class="message-body">{{ msg.content }}</div>
                <div class="message-time">{{ formatTime(msg.createdAt) }}</div>
              </div>
              <div class="message-actions">
                <el-button type="danger" size="small" text @click.stop="handleDelete(msg.id)">
                  {{ $t('common.delete') }}
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>

      <!-- 分页 -->
      <div class="pagination" v-if="totalCount > 0">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="totalCount"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, ElMessageBox } from 'element-plus'
import { BellFilled, Check, Delete, Document, CircleCheck, CircleClose, Warning } from '@element-plus/icons-vue'
import { getMessages, getMessagesByStatus, markAsRead, markAllAsRead, deleteMessage, getUnreadMessages, getMessageStats } from '@/api/message'

const router = useRouter()
const authStore = useAuthStore()
const { t, locale } = useI18n()

const messages = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const totalCount = ref(0)
const activeTab = ref('all')
const unreadCount = ref(0)
const readCount = ref(0)

// 获取消息图标
const getMessageIcon = (type) => {
  const iconMap = {
    'approval_pending': Document,
    'approval_passed': CircleCheck,
    'approval_rejected': CircleClose,
    'contract_status': Warning,
    'system': BellFilled
  }
  return iconMap[type] || Warning
}

// 格式化时间
const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    return t('message.time.today', { time: date.toLocaleTimeString(locale.value, { hour: '2-digit', minute: '2-digit' }) })
  } else if (days === 1) {
    return t('message.time.yesterday', { time: date.toLocaleTimeString(locale.value, { hour: '2-digit', minute: '2-digit' }) })
  } else if (days < 7) {
    return t('message.time.daysAgo', { days })
  } else {
    return date.toLocaleDateString(locale.value)
  }
}

// 加载消息列表
const loadMessages = async () => {
  try {
    const userId = authStore.userInfo.id
    const params = {
      userId,
      page: currentPage.value - 1,
      size: pageSize.value
    }

    let result
    // 根据 Tab 类型添加筛选参数
    if (activeTab.value === 'unread') {
      params.isRead = false
      result = await getMessages(params)
    } else if (activeTab.value === 'read') {
      params.isRead = true
      result = await getMessages(params)
    } else {
      result = await getMessages(params)
    }

    messages.value = result.content || []
    totalCount.value = result.totalElements || 0
  } catch (error) {
    console.error('加载消息失败:', error)
  }
}

// 加载消息统计
const loadMessageStats = async () => {
  try {
    const userId = authStore.userInfo.id
    const result = await getMessageStats(userId)
    totalCount.value = result.total || 0
    unreadCount.value = result.unread || 0
    readCount.value = result.read || 0
  } catch (error) {
    console.error('加载消息统计失败:', error)
    unreadCount.value = 0
    readCount.value = 0
    totalCount.value = 0
  }
}

// 标记为已读
const handleMarkAsRead = async (id) => {
  try {
    await markAsRead(id)
    ElMessage.success(t('message.messages.markReadSuccess'))
    loadMessages()
    loadMessageStats()
  } catch (error) {
    ElMessage.error(t('message.messages.markReadFailed'))
  }
}

// 全部标记已读
const handleMarkAllAsRead = async () => {
  try {
    await ElMessageBox.confirm(t('message.confirm.markAllRead'), t('common.tip'), {
      confirmButtonText: t('common.ok'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    })

    const userId = authStore.userInfo.id
    await markAllAsRead(userId)
    ElMessage.success(t('message.messages.markAllReadSuccess'))
    loadMessages()
    loadMessageStats()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('common.operationFailed'))
    }
  }
}

// 删除消息
const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm(t('message.confirm.delete'), t('common.tip'), {
      confirmButtonText: t('common.ok'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    })

    await deleteMessage(id)
    ElMessage.success(t('common.deleteSuccess'))
    loadMessages()
    loadMessageStats()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
}

// 删除已读消息
const handleDeleteRead = async () => {
  try {
    await ElMessageBox.confirm(t('message.confirm.deleteRead'), t('common.tip'), {
      confirmButtonText: t('common.ok'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    })

    const readMsgs = messages.value.filter(m => m.isRead)
    for (const msg of readMsgs) {
      await deleteMessage(msg.id)
    }
    ElMessage.success(t('common.deleteSuccess'))
    loadMessages()
    loadMessageStats()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(t('common.deleteFailed'))
    }
  }
}

// 点击消息
const handleClickMessage = (msg) => {
  if (!msg.isRead) {
    handleMarkAsRead(msg.id)
  }
  // 根据消息类型跳转到对应页面
  if (msg.relatedType === 'contract' && msg.relatedId) {
    router.push(`/contracts/${msg.relatedId}`)
  }
}

// Tab切换
const handleTabChange = (tabName) => {
  activeTab.value = tabName
  currentPage.value = 1
  loadMessages()
}

// 分页大小改变
const handleSizeChange = (size) => {
  pageSize.value = size
  loadMessages()
}

// 页码改变
const handlePageChange = (page) => {
  currentPage.value = page
  loadMessages()
}

onMounted(() => {
  loadMessages()
  loadMessageStats()
})
</script>

<style scoped>
.message-container {
  padding: 20px;
}

.message-card {
  min-height: calc(100vh - 140px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 18px;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.stats {
  display: flex;
  gap: 40px;
  padding: 20px;
  margin-bottom: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.stats :deep(.el-statistic__head) {
  font-size: 14px;
  color: #909399;
}

.stats :deep(.el-statistic__content) {
  font-size: 24px;
  font-weight: 600;
}

.unread-icon {
  color: #f56c6c;
  margin-left: 8px;
}

.message-tabs {
  margin-top: 20px;
}

.message-list {
  max-height: 600px;
  overflow-y: auto;
}

.message-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  border-bottom: 1px solid #ebeef5;
  cursor: pointer;
  transition: background-color 0.3s;
}

.message-item:hover {
  background-color: #f5f7fa;
}

.message-item.unread {
  background-color: #f0f9ff;
}

.message-item.unread:hover {
  background-color: #e6f7ff;
}

.message-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.title-text {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.message-body {
  font-size: 13px;
  color: #606266;
  margin-bottom: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.message-time {
  font-size: 12px;
  color: #909399;
}

.message-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
