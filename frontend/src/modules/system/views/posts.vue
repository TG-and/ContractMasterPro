<template>
  <div class="posts-container">
    <div class="page-header">
      <h2 class="page-title">岗位管理</h2>
      <el-button type="primary" @click="handleAdd">新增岗位</el-button>
    </div>

    <el-table :data="postsList" stripe style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="岗位名称" />
      <el-table-column prop="code" label="岗位编码" />
      <el-table-column prop="sort" label="排序" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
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
import { ElMessage, ElMessageBox } from 'element-plus'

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
  ElMessage.info('新增岗位功能开发中')
}

function handleEdit(row) {
  ElMessage.info('编辑岗位功能开发中')
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确认删除该岗位吗？', '提示', { type: 'warning' })
    ElMessage.success('删除成功')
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
