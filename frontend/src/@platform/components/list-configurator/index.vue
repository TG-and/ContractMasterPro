<template>
  <div class="list-configurator">
    <el-tabs>
      <el-tab-pane :label="$t('platform.listConfigurator.columnsTab')">
        <ColumnEditor v-model="config.columns" />
      </el-tab-pane>
      <el-tab-pane :label="$t('platform.listConfigurator.searchTab')">
        <SearchConfig v-model="config.search" />
      </el-tab-pane>
      <el-tab-pane :label="$t('platform.listConfigurator.actionsTab')">
        <ActionConfig v-model="config.operations" />
      </el-tab-pane>
    </el-tabs>

    <div class="preview-section">
      <h4>{{ $t('common.preview') }}</h4>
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
      <h4>{{ $t('platform.listConfigurator.configJson') }}</h4>
      <pre>{{ JSON.stringify(config, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import ColumnEditor from './ColumnEditor.vue'
import SearchConfig from './SearchConfig.vue'
import ActionConfig from './ActionConfig.vue'

const { t } = useI18n()

const config = reactive({
  columns: [
    { prop: 'title', label: t('platform.listConfigurator.sampleTitle'), width: 200, sortable: true, visible: true },
    { prop: 'amount', label: t('platform.listConfigurator.sampleAmount'), width: 150, sortable: true, visible: true },
    { prop: 'status', label: t('common.status'), width: 100, visible: true }
  ],
  search: [
    { field: 'title', label: t('platform.listConfigurator.sampleTitle'), type: 'input' },
    { field: 'status', label: t('common.status'), type: 'select', options: [] }
  ],
  operations: [
    { action: 'view', label: t('common.view'), type: 'primary' },
    { action: 'edit', label: t('common.edit'), type: 'default' },
    { action: 'delete', label: t('common.delete'), type: 'danger' }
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
