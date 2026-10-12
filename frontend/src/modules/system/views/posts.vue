<template>
  <div class="posts-container">
    <div class="page-header">
      <h2 class="page-title">{{ $t('system.posts.title') }}</h2>
      <el-button type="primary" @click="handleAdd">{{ $t('system.posts.add') }}</el-button>
    </div>

    <el-table :data="postsList" stripe style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" :label="$t('system.posts.name')" />
      <el-table-column prop="code" :label="$t('system.posts.code')" />
      <el-table-column prop="sort" :label="$t('common.sort')" width="100" />
      <el-table-column prop="status" :label="$t('common.status')" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? $t('common.enabled') : $t('common.disabled') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="remark" :label="$t('common.remark')" />
      <el-table-column :label="$t('common.actions')" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)">{{ $t('common.edit') }}</el-button>
          <el-button link type="danger" @click="handleDelete(row)">{{ $t('common.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :total="total"
      :page-sizes="[10, 20, 50, 100]"
      layout="total, sizes, prev, pager, next"
      @size-change="loadPosts"
      @current-change="loadPosts"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'

const { t } = useI18n()

const postsList = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

async function loadPosts() {
  // TODO: 调用API获取岗位列表
  // const res = await getPosts({ page: currentPage.value, size: pageSize.value })
  // postsList.value = res.data.content
  // total.value = res.data.totalElements
}

function handleAdd() {
  ElMessage.info(t('system.posts.addDev'))
}

function handleEdit(row) {
  ElMessage.info(t('system.posts.editDev'))
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(t('system.posts.deleteConfirm'), t('common.tip'), { type: 'warning' })
    ElMessage.success(t('common.deleteSuccess'))
    loadPosts()
  } catch {
    // 取消删除
  }
}

onMounted(() => {
  loadPosts()
})
</script>

<style scoped>
.posts-container {
  padding: 24px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}
</style>
