<template>
  <div class="list-configurator">
    <el-tabs>
      <el-tab-pane label="列表列">
        <ColumnEditor v-model="config.columns" />
      </el-tab-pane>
      <el-tab-pane label="搜索条件">
        <SearchConfig v-model="config.search" />
      </el-tab-pane>
      <el-tab-pane label="操作按钮">
        <ActionConfig v-model="config.operations" />
      </el-tab-pane>
    </el-tabs>

    <div class="preview-section">
      <h4>预览</h4>
      <el-table :data="[]" border>
        <el-table-column
          v-for="col in config.columns"
          :key="col.prop"
          :prop="col.prop"
          :label="col.label"
          :width="col.width"
          :sortable="col.sortable"
        />
      </el-table>
    </div>

    <div class="config-output">
      <h4>配置JSON</h4>
      <pre>{{ JSON.stringify(config, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import ColumnEditor from './ColumnEditor.vue'
import SearchConfig from './SearchConfig.vue'
import ActionConfig from './ActionConfig.vue'

const config = reactive({
  columns: [
    { prop: 'title', label: '标题', width: 200, sortable: true, visible: true },
    { prop: 'amount', label: '金额', width: 150, sortable: true, visible: true },
    { prop: 'status', label: '状态', width: 100, visible: true }
  ],
  search: [
    { field: 'title', label: '标题', type: 'input' },
    { field: 'status', label: '状态', type: 'select', options: [] }
  ],
  operations: [
    { action: 'view', label: '查看', type: 'primary' },
    { action: 'edit', label: '编辑', type: 'default' },
    { action: 'delete', label: '删除', type: 'danger' }
  ]
})
</script>

<style scoped>
.list-configurator {
  padding: 16px;
}
.preview-section {
  margin-top: 24px;
  padding: 16px;
  border: 1px dashed #ccc;
}
.config-output {
  margin-top: 24px;
}
.config-output pre {
  background: #f5f5f5;
  padding: 12px;
  overflow: auto;
}
</style>
