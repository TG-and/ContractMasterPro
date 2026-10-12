<template>
  <div class="report-designer">
    <!-- 顶部操作栏 -->
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft">{{ t('reports.designer.back') }}</el-button>
        <el-input
          v-model="reportName"
          :placeholder="t('reports.designer.reportNamePlaceholder')"
          class="report-name-input"
          style="width: 200px"
        />
      </div>
      <div class="header-right">
        <el-button @click="handlePreview">{{ t('reports.designer.preview') }}</el-button>
        <el-button @click="handleSave" type="primary" :icon="Check">{{ t('reports.designer.save') }}</el-button>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="designer-body">
      <!-- 左侧图表组件库 -->
      <div class="component-palette">
        <div class="palette-title">{{ t('reports.designer.chartComponents') }}</div>
        <div class="palette-components">
          <div
            v-for="chartType in chartTypes"
            :key="chartType.type"
            class="palette-item"
            draggable="true"
            @dragstart="handleDragStart($event, chartType)"
          >
            <div class="item-icon" :style="{ background: chartType.color }">
              <component :is="chartType.icon" />
            </div>
            <span class="item-label">{{ chartType.label }}</span>
          </div>
        </div>

        <!-- 数据源配置 -->
        <div class="palette-section">
          <div class="section-title">{{ t('reports.designer.dataSource') }}</div>
          <el-select v-model="selectedDataSource" :placeholder="t('reports.designer.selectDataSource')" style="width: 100%">
            <el-option
              v-for="ds in dataSources"
              :key="ds.id"
              :label="ds.name"
              :value="ds.id"
            />
          </el-select>
        </div>
      </div>

      <!-- 中间画布区域 -->
      <div
        class="design-canvas"
        ref="canvasContainer"
        @dragover="handleDragOver"
        @drop="handleDrop"
        @click="handleCanvasClick"
      >
        <div class="canvas-header">
          <span class="canvas-title">{{ reportName || t('reports.designer.untitledReport') }}</span>
        </div>

        <!-- 已添加的图表组件 -->
        <div class="canvas-content" v-if="chartComponents.length > 0">
          <div
            v-for="(chart, index) in chartComponents"
            :key="chart.id"
            class="chart-item"
            :class="{ selected: selectedChart?.id === chart.id }"
            @click.stop="handleChartClick(chart)"
          >
            <div class="chart-header">
              <span class="chart-title">{{ chart.title }}</span>
              <div class="chart-actions">
                <el-button size="small" text @click.stop="handleEditChart(chart)">
                  <el-icon><Edit /></el-icon>
                </el-button>
                <el-button size="small" text type="danger" @click.stop="handleDeleteChart(index)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>
            <div class="chart-preview">
              <v-chart
                v-if="chart.data"
                class="preview-chart"
                :option="getChartOption(chart)"
                autoresize
              />
              <div v-else class="preview-empty">
                <el-icon :size="40"><DataAnalysis /></el-icon>
                <span>{{ t('reports.designer.clickToConfigure') }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="canvas-empty">
          <el-icon :size="60"><Grid /></el-icon>
          <p>{{ t('reports.designer.dragHint') }}</p>
          <p class="empty-hint">{{ t('reports.designer.supportedCharts') }}</p>
        </div>
      </div>

      <!-- 右侧属性配置面板 -->
      <div class="property-panel">
        <div class="panel-title">
          {{ selectedChart ? t('reports.designer.chartConfig') : t('reports.designer.reportProperties') }}
        </div>

        <!-- 图表配置 -->
        <div v-if="selectedChart" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item :label="t('reports.designer.chartTitle')">
              <el-input v-model="selectedChart.title" :placeholder="t('reports.designer.chartTitlePlaceholder')" />
            </el-form-item>

            <el-form-item :label="t('reports.designer.chartType')">
              <el-tag :type="getChartTypeInfo(selectedChart.type).tagType">
                {{ getChartTypeInfo(selectedChart.type).label }}
              </el-tag>
            </el-form-item>

            <el-form-item :label="t('reports.designer.dataSource')">
              <el-select v-model="selectedChart.dataSourceId" :placeholder="t('reports.designer.selectDataSource')" style="width: 100%">
                <el-option
                  v-for="ds in dataSources"
                  :key="ds.id"
                  :label="ds.name"
                  :value="ds.id"
                />
              </el-select>
            </el-form-item>

            <el-form-item :label="t('reports.designer.dataField')">
              <el-select
                v-model="selectedChart.dataField"
                :placeholder="t('reports.designer.selectDataField')"
                style="width: 100%"
              >
                <el-option
                  v-for="field in getDataSourceFields(selectedChart.dataSourceId)"
                  :key="field.value"
                  :label="field.label"
                  :value="field.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item :label="t('reports.designer.labelField')">
              <el-select
                v-model="selectedChart.labelField"
                :placeholder="t('reports.designer.selectLabelField')"
                style="width: 100%"
              >
                <el-option
                  v-for="field in getDataSourceFields(selectedChart.dataSourceId)"
                  :key="field.value"
                  :label="field.label"
                  :value="field.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleRefreshData">{{ t('reports.designer.refreshData') }}</el-button>
            </el-form-item>
          </el-form>
        </div>

        <!-- 报表属性 -->
        <div v-else class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item :label="t('reports.designer.reportName')">
              <el-input v-model="reportName" :placeholder="t('reports.designer.reportNamePlaceholder')" />
            </el-form-item>

            <el-form-item :label="t('reports.designer.createdAt')">
              <span>{{ currentDate }}</span>
            </el-form-item>

            <el-divider>{{ t('reports.designer.availableDataSources') }}</el-divider>

            <div class="datasource-list">
              <div
                v-for="ds in dataSources"
                :key="ds.id"
                class="datasource-item"
              >
                <div class="ds-name">{{ ds.name }}</div>
                <div class="ds-desc">{{ ds.description }}</div>
              </div>
            </div>
          </el-form>
        </div>
      </div>
    </div>

    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" :title="t('reports.designer.previewTitle')" width="90%" top="5vh">
      <div class="preview-container">
        <div class="preview-header">
          <h2>{{ reportName }}</h2>
        </div>
        <div class="preview-charts">
          <div
            v-for="chart in chartComponents"
            :key="chart.id"
            class="preview-chart-item"
          >
            <h3>{{ chart.title }}</h3>
            <v-chart
              v-if="chart.data"
              class="full-chart"
              :option="getChartOption(chart)"
              autoresize
            />
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 图表编辑对话框 -->
    <el-dialog v-model="editDialogVisible" :title="editingChart ? t('reports.designer.editChart') : t('reports.designer.addChart')" width="500px">
      <el-form :model="editingChart" label-width="100px">
        <el-form-item :label="t('reports.designer.chartTitle')">
          <el-input v-model="editingChart.title" :placeholder="t('reports.designer.chartTitlePlaceholder')" />
        </el-form-item>
        <el-form-item :label="t('reports.designer.chartType')">
          <el-select v-model="editingChart.type" style="width: 100%">
            <el-option
              v-for="ct in chartTypes"
              :key="ct.type"
              :label="ct.label"
              :value="ct.type"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('reports.designer.dataSource')">
          <el-select v-model="editingChart.dataSourceId" style="width: 100%">
            <el-option
              v-for="ds in dataSources"
              :key="ds.id"
              :label="ds.name"
              :value="ds.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('reports.designer.dataField')">
          <el-select v-model="editingChart.dataField" style="width: 100%">
            <el-option
              v-for="field in getDataSourceFields(editingChart.dataSourceId)"
              :key="field.value"
              :label="field.label"
              :value="field.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('reports.designer.labelField')">
          <el-select v-model="editingChart.labelField" style="width: 100%">
            <el-option
              v-for="field in getDataSourceFields(editingChart.dataSourceId)"
              :key="field.value"
              :label="field.label"
              :value="field.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">{{ t('reports.designer.cancel') }}</el-button>
        <el-button type="primary" @click="confirmEditChart">{{ t('reports.designer.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Check, Edit, Delete, Grid, DataAnalysis } from '@element-plus/icons-vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart, LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import {
  getStatistics,
  getContractStatusDistribution,
  getContractTypeDistribution,
  getContractTrend,
  getDepartmentStatistics
} from '@/api/report'

// 注册ECharts组件
use([
  CanvasRenderer,
  PieChart,
  BarChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

const { t, locale } = useI18n()

// 图表类型配置（依赖 locale 重新计算）
const chartTypes = computed(() => [
  {
    type: 'bar',
    label: t('reports.designer.chartTypes.bar'),
    color: '#409EFF',
    icon: 'Grid'
  },
  {
    type: 'line',
    label: t('reports.designer.chartTypes.line'),
    color: '#67C23A',
    icon: 'TrendCharts'
  },
  {
    type: 'pie',
    label: t('reports.designer.chartTypes.pie'),
    color: '#E6A23C',
    icon: 'PieChart'
  }
])

// 数据源配置（依赖 locale 重新计算）
const dataSources = computed(() => [
  {
    id: 'contract_status',
    name: t('reports.designer.dataSourceNames.contractStatus'),
    description: t('reports.designer.dataSourceDesc.contractStatus'),
    fields: [
      { label: t('reports.designer.field.status'), value: 'status' },
      { label: t('reports.designer.field.count'), value: 'count' }
    ]
  },
  {
    id: 'contract_type',
    name: t('reports.designer.dataSourceNames.contractType'),
    description: t('reports.designer.dataSourceDesc.contractType'),
    fields: [
      { label: t('reports.designer.field.type'), value: 'type' },
      { label: t('reports.designer.field.count'), value: 'count' }
    ]
  },
  {
    id: 'contract_trend',
    name: t('reports.designer.dataSourceNames.contractTrend'),
    description: t('reports.designer.dataSourceDesc.contractTrend'),
    fields: [
      { label: t('reports.designer.field.month'), value: 'month' },
      { label: t('reports.status.draft'), value: 'draft' },
      { label: t('reports.status.pending'), value: 'pending' },
      { label: t('reports.status.completed'), value: 'completed' }
    ]
  },
  {
    id: 'department_stat',
    name: t('reports.designer.dataSourceNames.departmentStat'),
    description: t('reports.designer.dataSourceDesc.departmentStat'),
    fields: [
      { label: t('reports.designer.field.department'), value: 'department' },
      { label: t('reports.designer.field.count'), value: 'count' }
    ]
  },
  {
    id: 'contract_amount',
    name: t('reports.designer.dataSourceNames.contractAmount'),
    description: t('reports.designer.dataSourceDesc.contractAmount'),
    fields: [
      { label: t('reports.designer.field.type'), value: 'type' },
      { label: t('reports.designer.field.amount'), value: 'amount' }
    ]
  }
])

// 获取路由信息
const route = useRoute()
const router = useRouter()
const reportId = route.params.id || route.query.id

// 报表数据
const reportName = ref(t('reports.designer.newReport'))
const selectedDataSource = ref('')
const chartComponents = ref([])
const selectedChart = ref(null)
const canvasContainer = ref(null)

// 当前日期（按当前语言本地化）
const currentDate = computed(() => {
  return new Date().toLocaleDateString(locale.value)
})

// 预览
const previewVisible = ref(false)
const editDialogVisible = ref(false)
const editingChart = ref(null)

// 图表数据缓存
const chartDataCache = reactive({})

// 获取数据源字段
const getDataSourceFields = (dataSourceId) => {
  const ds = dataSources.value.find(d => d.id === dataSourceId)
  return ds ? ds.fields : []
}

// 获取图表类型信息
const getChartTypeInfo = (type) => {
  const info = chartTypes.value.find(c => c.type === type)
  return info || { label: t('reports.designer.unknown'), color: '#999', tagType: 'info' }
}

// 初始化报表
onMounted(async () => {
  // 如果有报表ID，加载已有报表
  if (reportId) {
    // TODO: 加载已有报表数据
    // const res = await getReport(reportId)
    // reportName.value = res.data.name
    // chartComponents.value = res.data.components
  }

  // 预加载所有图表数据
  await loadAllChartData()
})

// 内置模拟数据（依赖 locale 重新计算）
const mockChartData = computed(() => ({
  'contract_status': [
    { status: t('reports.status.completed'), count: 89 },
    { status: t('reports.status.pending'), count: 23 },
    { status: t('reports.status.reviewing'), count: 15 },
    { status: t('reports.status.draft'), count: 18 },
    { status: t('reports.status.rejected'), count: 11 }
  ],
  'contract_type': [
    { type: t('reports.type.purchase'), count: 45 },
    { type: t('reports.type.service'), count: 52 },
    { type: t('reports.type.rent'), count: 28 },
    { type: t('reports.type.labor'), count: 20 },
    { type: t('reports.type.other'), count: 11 }
  ],
  'contract_trend': [
    { month: t('reports.chart.months.m8'), draft: 5, pending: 8, completed: 15 },
    { month: t('reports.chart.months.m9'), draft: 3, pending: 12, completed: 18 },
    { month: t('reports.chart.months.m10'), draft: 8, pending: 6, completed: 22 },
    { month: t('reports.chart.months.m11'), draft: 4, pending: 10, completed: 20 },
    { month: t('reports.chart.months.m12'), draft: 6, pending: 15, completed: 25 }
  ],
  'department_stat': [
    { department: t('dept.tech'), count: 45 },
    { department: t('dept.legal'), count: 38 },
    { department: t('dept.finance'), count: 32 },
    { department: t('dept.hr'), count: 25 },
    { department: t('dept.marketing'), count: 16 }
  ],
  'contract_amount': [
    { type: t('reports.type.purchase'), amount: 8500000 },
    { type: t('reports.type.service'), amount: 6200000 },
    { type: t('reports.type.rent'), amount: 3800000 },
    { type: t('reports.type.labor'), amount: 1500000 },
    { type: t('reports.type.other'), amount: 900000 }
  ]
}))

// 是否使用了内置模拟数据（接口不可用时）
const usingMockData = ref(false)

// 加载所有图表数据
const loadAllChartData = async () => {
  try {
    // 合同状态分布
    const statusRes = await getContractStatusDistribution()
    chartDataCache['contract_status'] = statusRes.data || statusRes || []

    // 合同类型分布
    const typeRes = await getContractTypeDistribution()
    chartDataCache['contract_type'] = typeRes.data || typeRes || []

    // 合同趋势
    const trendRes = await getContractTrend()
    chartDataCache['contract_trend'] = trendRes.data || trendRes || []

    // 部门统计
    const deptRes = await getDepartmentStatistics()
    chartDataCache['department_stat'] = deptRes.data || deptRes || []

    // 合同金额统计（内置示例数据）
    chartDataCache['contract_amount'] = mockChartData.value['contract_amount']
  } catch (error) {
    console.error('加载图表数据失败:', error)
    // 使用模拟数据
    usingMockData.value = true
    Object.assign(chartDataCache, mockChartData.value)
  }
}

// 语言切换时刷新内置/示例数据的展示文案
watch(locale, () => {
  chartDataCache['contract_amount'] = mockChartData.value['contract_amount']
  if (usingMockData.value) {
    Object.assign(chartDataCache, mockChartData.value)
  }
  chartComponents.value.forEach(chart => {
    chart.data = chartDataCache[chart.dataSourceId] || chart.data
  })
  if (selectedChart.value) {
    selectedChart.value.data = chartDataCache[selectedChart.value.dataSourceId] || selectedChart.value.data
  }
})

// 刷新单个图表数据
const handleRefreshData = async () => {
  if (!selectedChart.value) return

  try {
    const dataSourceId = selectedChart.value.dataSourceId
    let res

    switch (dataSourceId) {
      case 'contract_status':
        res = await getContractStatusDistribution()
        chartDataCache['contract_status'] = res.data || res || []
        break
      case 'contract_type':
        res = await getContractTypeDistribution()
        chartDataCache['contract_type'] = res.data || res || []
        break
      case 'contract_trend':
        res = await getContractTrend()
        chartDataCache['contract_trend'] = res.data || res || []
        break
      case 'department_stat':
        res = await getDepartmentStatistics()
        chartDataCache['department_stat'] = res.data || res || []
        break
      default:
        break
    }

    // 更新选中的图表数据
    selectedChart.value.data = chartDataCache[dataSourceId] || []

    ElMessage.success(t('reports.designer.refreshSuccess'))
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error(t('reports.designer.refreshError'))
  }
}

// 拖拽开始
const handleDragStart = (event, chartType) => {
  event.dataTransfer.setData('chartType', JSON.stringify(chartType))
}

// 拖拽经过
const handleDragOver = (event) => {
  event.preventDefault()
}

// 拖拽放置
const handleDrop = (event) => {
  event.preventDefault()
  const chartTypeData = event.dataTransfer.getData('chartType')
  if (!chartTypeData) return

  const chartType = JSON.parse(chartTypeData)

  // 创建新图表组件
  const newChart = {
    id: `chart_${Date.now()}`,
    type: chartType.type,
    title: `${chartType.label}`,
    dataSourceId: selectedDataSource.value || 'contract_status',
    dataField: 'count',
    labelField: chartType.type === 'contract_trend' ? 'month' : (chartType.type === 'contract_amount' ? 'type' : 'status'),
    data: []
  }

  // 根据数据源加载数据
  newChart.data = chartDataCache[newChart.dataSourceId] || []

  chartComponents.value = [...chartComponents.value, newChart]
}

// 点击画布
const handleCanvasClick = () => {
  selectedChart.value = null
}

// 点击图表
const handleChartClick = (chart) => {
  selectedChart.value = chart
}

// 编辑图表
const handleEditChart = (chart) => {
  editingChart.value = { ...chart }
  editDialogVisible.value = true
}

// 确认编辑图表
const confirmEditChart = () => {
  if (!editingChart.value) return

  const index = chartComponents.value.findIndex(c => c.id === editingChart.value.id)
  if (index !== -1) {
    // 更新数据
    editingChart.value.data = chartDataCache[editingChart.value.dataSourceId] || []
    chartComponents.value[index] = { ...editingChart.value }
  }

  editDialogVisible.value = false
  editingChart.value = null

  // 刷新选中状态
  selectedChart.value = null
}

// 删除图表
const handleDeleteChart = (index) => {
  ElMessageBox.confirm(t('reports.designer.deleteConfirm'), t('reports.designer.tip'), {
    confirmButtonText: t('reports.designer.confirm'),
    cancelButtonText: t('reports.designer.cancel'),
    type: 'warning'
  }).then(() => {
    chartComponents.value.splice(index, 1)
    selectedChart.value = null
    ElMessage.success(t('reports.designer.deleteSuccess'))
  }).catch(() => {})
}

// 获取图表配置
const getChartOption = (chart) => {
  const data = chart.data || []
  const dataField = chart.dataField
  const labelField = chart.labelField

  if (chart.type === 'bar') {
    return getBarOption(data, dataField, labelField, chart.title)
  } else if (chart.type === 'line') {
    return getLineOption(data, dataField, labelField, chart.title)
  } else if (chart.type === 'pie') {
    return getPieOption(data, dataField, labelField, chart.title)
  }

  return {}
}

// 柱状图配置
const getBarOption = (data, dataField, labelField, title) => {
  const labels = data.map(item => item[labelField])
  const values = data.map(item => item[dataField])

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: labels,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [
      {
        name: title,
        type: 'bar',
        data: values,
        itemStyle: {
          color: '#409EFF',
          borderRadius: [4, 4, 0, 0]
        },
        barWidth: '60%'
      }
    ]
  }
}

// 折线图配置
const getLineOption = (data, dataField, labelField, title) => {
  // 趋势图特殊处理
  if (labelField === 'month') {
    return {
      tooltip: { trigger: 'axis' },
      legend: {
        data: [t('reports.status.draft'), t('reports.status.pending'), t('reports.status.completed')],
        top: 0,
        textStyle: { color: '#64748b' }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '20%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: data.map(item => item.month),
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b' }
      },
      yAxis: {
        type: 'value',
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b' },
        splitLine: { lineStyle: { color: '#f1f5f9' } }
      },
      series: [
        {
          name: t('reports.status.draft'),
          type: 'line',
          smooth: true,
          data: data.map(item => item.draft),
          itemStyle: { color: '#94a3b8' }
        },
        {
          name: t('reports.status.pending'),
          type: 'line',
          smooth: true,
          data: data.map(item => item.pending),
          itemStyle: { color: '#f59e0b' }
        },
        {
          name: t('reports.status.completed'),
          type: 'line',
          smooth: true,
          data: data.map(item => item.completed),
          itemStyle: { color: '#22c55e' }
        }
      ]
    }
  }

  const labels = data.map(item => item[labelField])
  const values = data.map(item => item[dataField])

  return {
    tooltip: { trigger: 'axis' },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: labels,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [
      {
        name: title,
        type: 'line',
        smooth: true,
        data: values,
        itemStyle: { color: '#67C23A' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(103, 194, 58, 0.3)' },
              { offset: 1, color: 'rgba(103, 194, 58, 0.05)' }
            ]
          }
        }
      }
    ]
  }
}

// 饼图配置
const getPieOption = (data, dataField, labelField, title) => {
  const pieData = data.map((item, index) => ({
    value: item[dataField],
    name: item[labelField],
    itemStyle: {
      color: ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399'][index % 5]
    }
  }))

  return {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      textStyle: { color: '#64748b' }
    },
    series: [
      {
        name: title,
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        labelLine: { show: false },
        data: pieData
      }
    ]
  }
}

// 返回
const handleBack = () => {
  router.back()
}

// 预览
const handlePreview = () => {
  if (chartComponents.value.length === 0) {
    ElMessage.warning(t('reports.designer.addChartFirst'))
    return
  }
  previewVisible.value = true
}

// 保存
const handleSave = async () => {
  if (!reportName.value) {
    ElMessage.warning(t('reports.designer.reportNameRequired'))
    return
  }

  const data = {
    name: reportName.value,
    components: chartComponents.value
  }

  try {
    // TODO: 调用保存API
    // if (reportId) {
    //   await updateReport(reportId, data)
    // } else {
    //   await createReport(data)
    // }

    ElMessage.success(t('reports.designer.saveSuccess'))
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(t('reports.designer.saveError'))
  }
}
</script>

<style scoped>
.report-designer {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.designer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-right {
  display: flex;
  gap: 12px;
}

.designer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* 左侧组件库 */
.component-palette {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.palette-title {
  padding: 16px;
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
}

.palette-components {
  padding: 12px;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 8px;
  background: #f5f7fa;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s;
}

.palette-item:hover {
  background: #ecf5ff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.palette-item:active {
  cursor: grabbing;
}

.item-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.item-icon svg {
  width: 20px;
  height: 20px;
}

.item-label {
  font-size: 14px;
  color: #606266;
}

.palette-section {
  padding: 16px;
  border-top: 1px solid #e4e7ed;
}

.section-title {
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  margin-bottom: 12px;
}

/* 中间画布 */
.design-canvas {
  flex: 1;
  background: #fafafa;
  padding: 20px;
  overflow-y: auto;
}

.canvas-header {
  text-align: center;
  padding: 16px;
  margin-bottom: 20px;
}

.canvas-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.canvas-content {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
}

.chart-item {
  background: #fff;
  border-radius: 8px;
  border: 2px solid #e4e7ed;
  overflow: hidden;
  transition: all 0.2s;
}

.chart-item:hover {
  border-color: #409eff;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.15);
}

.chart-item.selected {
  border-color: #409eff;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e4e7ed;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.chart-actions {
  display: flex;
  gap: 4px;
}

.chart-preview {
  height: 250px;
  padding: 16px;
}

.preview-chart {
  width: 100%;
  height: 100%;
}

.preview-empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  gap: 8px;
}

.canvas-empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  gap: 12px;
}

.canvas-empty p {
  margin: 0;
}

.empty-hint {
  font-size: 12px;
  color: #c0c4cc;
}

/* 右侧属性面板 */
.property-panel {
  width: 300px;
  background: #fff;
  border-left: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.panel-title {
  padding: 16px;
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
}

.panel-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.datasource-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.datasource-item {
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.datasource-item:hover {
  background: #ecf5ff;
}

.ds-name {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.ds-desc {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}

/* 预览对话框 */
.preview-container {
  padding: 20px;
}

.preview-header {
  text-align: center;
  margin-bottom: 24px;
}

.preview-header h2 {
  margin: 0;
  color: #303133;
}

.preview-charts {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.preview-chart-item {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e4e7ed;
}

.preview-chart-item h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #303133;
  text-align: center;
}

.full-chart {
  width: 100%;
  height: 300px;
}
</style>
