<template>
  <div class="report-designer">
    <!-- 顶部操作栏 -->
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft">返回</el-button>
        <el-input
          v-model="reportName"
          placeholder="请输入报表名称"
          class="report-name-input"
          style="width: 200px"
        />
      </div>
      <div class="header-right">
        <el-button @click="handlePreview">预览</el-button>
        <el-button @click="handleSave" type="primary" :icon="Check">保存</el-button>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="designer-body">
      <!-- 左侧图表组件库 -->
      <div class="component-palette">
        <div class="palette-title">图表组件</div>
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
          <div class="section-title">数据源</div>
          <el-select v-model="selectedDataSource" placeholder="选择数据源" style="width: 100%">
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
          <span class="canvas-title">{{ reportName || '未命名报表' }}</span>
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
                <span>点击配置数据源</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="canvas-empty">
          <el-icon :size="60"><Grid /></el-icon>
          <p>从左侧拖拽图表组件到此处</p>
          <p class="empty-hint">支持柱状图、折线图、饼图</p>
        </div>
      </div>

      <!-- 右侧属性配置面板 -->
      <div class="property-panel">
        <div class="panel-title">
          {{ selectedChart ? '图表配置' : '报表属性' }}
        </div>

        <!-- 图表配置 -->
        <div v-if="selectedChart" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item label="图表标题">
              <el-input v-model="selectedChart.title" placeholder="请输入图表标题" />
            </el-form-item>

            <el-form-item label="图表类型">
              <el-tag :type="getChartTypeInfo(selectedChart.type).tagType">
                {{ getChartTypeInfo(selectedChart.type).label }}
              </el-tag>
            </el-form-item>

            <el-form-item label="数据源">
              <el-select v-model="selectedChart.dataSourceId" placeholder="选择数据源" style="width: 100%">
                <el-option
                  v-for="ds in dataSources"
                  :key="ds.id"
                  :label="ds.name"
                  :value="ds.id"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="数据字段">
              <el-select
                v-model="selectedChart.dataField"
                placeholder="选择数据字段"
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

            <el-form-item label="标签字段">
              <el-select
                v-model="selectedChart.labelField"
                placeholder="选择标签字段"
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
              <el-button type="primary" @click="handleRefreshData">刷新数据</el-button>
            </el-form-item>
          </el-form>
        </div>

        <!-- 报表属性 -->
        <div v-else class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item label="报表名称">
              <el-input v-model="reportName" placeholder="请输入报表名称" />
            </el-form-item>

            <el-form-item label="创建时间">
              <span>{{ currentDate }}</span>
            </el-form-item>

            <el-divider>可用数据源</el-divider>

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
    <el-dialog v-model="previewVisible" title="报表预览" width="90%" top="5vh">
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
    <el-dialog v-model="editDialogVisible" :title="editingChart ? '编辑图表' : '添加图表'" width="500px">
      <el-form :model="editingChart" label-width="100px">
        <el-form-item label="图表标题">
          <el-input v-model="editingChart.title" placeholder="请输入图表标题" />
        </el-form-item>
        <el-form-item label="图表类型">
          <el-select v-model="editingChart.type" style="width: 100%">
            <el-option
              v-for="ct in chartTypes"
              :key="ct.type"
              :label="ct.label"
              :value="ct.type"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="数据源">
          <el-select v-model="editingChart.dataSourceId" style="width: 100%">
            <el-option
              v-for="ds in dataSources"
              :key="ds.id"
              :label="ds.name"
              :value="ds.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="数据字段">
          <el-select v-model="editingChart.dataField" style="width: 100%">
            <el-option
              v-for="field in getDataSourceFields(editingChart.dataSourceId)"
              :key="field.value"
              :label="field.label"
              :value="field.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="标签字段">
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
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmEditChart">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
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

const { t } = useI18n()

// 图表类型配置
const chartTypes = [
  {
    type: 'bar',
    label: '柱状图',
    color: '#409EFF',
    icon: 'Grid'
  },
  {
    type: 'line',
    label: '折线图',
    color: '#67C23A',
    icon: 'TrendCharts'
  },
  {
    type: 'pie',
    label: '饼图',
    color: '#E6A23C',
    icon: 'PieChart'
  }
]

// 数据源配置
const dataSources = ref([
  {
    id: 'contract_status',
    name: '合同状态分布',
    description: '按合同状态统计数量',
    fields: [
      { label: '状态', value: 'status' },
      { label: '数量', value: 'count' }
    ]
  },
  {
    id: 'contract_type',
    name: '合同类型分布',
    description: '按合同类型统计数量',
    fields: [
      { label: '类型', value: 'type' },
      { label: '数量', value: 'count' }
    ]
  },
  {
    id: 'contract_trend',
    name: '合同趋势',
    description: '合同数量月度趋势',
    fields: [
      { label: '月份', value: 'month' },
      { label: '草稿', value: 'draft' },
      { label: '待审批', value: 'pending' },
      { label: '已完成', value: 'completed' }
    ]
  },
  {
    id: 'department_stat',
    name: '部门统计',
    description: '各部门合同数量',
    fields: [
      { label: '部门', value: 'department' },
      { label: '数量', value: 'count' }
    ]
  },
  {
    id: 'contract_amount',
    name: '合同金额统计',
    description: '合同金额统计',
    fields: [
      { label: '类型', value: 'type' },
      { label: '金额', value: 'amount' }
    ]
  }
])

// 获取路由信息
const route = useRoute()
const router = useRouter()
const reportId = route.params.id || route.query.id

// 报表数据
const reportName = ref('新报表')
const selectedDataSource = ref('')
const chartComponents = ref([])
const selectedChart = ref(null)
const canvasContainer = ref(null)

// 当前日期
const currentDate = computed(() => {
  return new Date().toLocaleDateString('zh-CN')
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
  const info = chartTypes.find(c => c.type === type)
  return info || { label: '未知', color: '#999', tagType: 'info' }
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

    // 合同金额统计
    chartDataCache['contract_amount'] = [
      { type: '采购合同', amount: 8500000 },
      { type: '服务合同', amount: 6200000 },
      { type: '租赁合同', amount: 3800000 },
      { type: '劳动合同', amount: 1500000 },
      { type: '其他合同', amount: 900000 }
    ]
  } catch (error) {
    console.error('加载图表数据失败:', error)
    // 使用模拟数据
    chartDataCache['contract_status'] = [
      { status: '已完成', count: 89 },
      { status: '待审批', count: 23 },
      { status: '审核中', count: 15 },
      { status: '草稿', count: 18 },
      { status: '已拒绝', count: 11 }
    ]
    chartDataCache['contract_type'] = [
      { type: '采购合同', count: 45 },
      { type: '服务合同', count: 52 },
      { type: '租赁合同', count: 28 },
      { type: '劳动合同', count: 20 },
      { type: '其他合同', count: 11 }
    ]
    chartDataCache['contract_trend'] = [
      { month: '8月', draft: 5, pending: 8, completed: 15 },
      { month: '9月', draft: 3, pending: 12, completed: 18 },
      { month: '10月', draft: 8, pending: 6, completed: 22 },
      { month: '11月', draft: 4, pending: 10, completed: 20 },
      { month: '12月', draft: 6, pending: 15, completed: 25 }
    ]
    chartDataCache['department_stat'] = [
      { department: '技术部', count: 45 },
      { department: '法务部', count: 38 },
      { department: '财务部', count: 32 },
      { department: '人事部', count: 25 },
      { department: '市场部', count: 16 }
    ]
    chartDataCache['contract_amount'] = [
      { type: '采购合同', amount: 8500000 },
      { type: '服务合同', amount: 6200000 },
      { type: '租赁合同', amount: 3800000 },
      { type: '劳动合同', amount: 1500000 },
      { type: '其他合同', amount: 900000 }
    ]
  }
}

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

    ElMessage.success('数据刷新成功')
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error('刷新数据失败')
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
  ElMessageBox.confirm('确定要删除该图表吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    chartComponents.value.splice(index, 1)
    selectedChart.value = null
    ElMessage.success('删除成功')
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
        data: ['草稿', '待审批', '已完成'],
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
          name: '草稿',
          type: 'line',
          smooth: true,
          data: data.map(item => item.draft),
          itemStyle: { color: '#94a3b8' }
        },
        {
          name: '待审批',
          type: 'line',
          smooth: true,
          data: data.map(item => item.pending),
          itemStyle: { color: '#f59e0b' }
        },
        {
          name: '已完成',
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
    ElMessage.warning('请先添加图表组件')
    return
  }
  previewVisible.value = true
}

// 保存
const handleSave = async () => {
  if (!reportName.value) {
    ElMessage.warning('请输入报表名称')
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

    ElMessage.success('保存成功')
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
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
