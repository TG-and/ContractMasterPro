<template>
  <div class="report-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1 class="page-title">{{ t('reports.title') }}</h1>
        <p class="page-desc">{{ t('reports.desc') }}</p>
      </div>
      <div class="header-actions">
        <!-- 日期范围选择器 -->
        <div class="date-picker-wrapper">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="-"
            :start-placeholder="t('reports.startDate')"
            :end-placeholder="t('reports.endDate')"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            :clearable="true"
            :shortcuts="dateShortcuts"
            @change="handleDateChange"
          />
        </div>
        <!-- 快捷日期筛选 -->
        <select v-model="quickDateRange" class="date-select" @change="handleQuickDateChange">
          <option value="week">{{ t('reports.thisWeek') }}</option>
          <option value="month">{{ t('reports.thisMonth') }}</option>
          <option value="quarter">{{ t('reports.thisQuarter') }}</option>
          <option value="year">{{ t('reports.thisYear') }}</option>
          <option value="all">{{ t('reports.all') }}</option>
        </select>
        <button class="btn-export" @click="handleExport" :loading="exportLoading">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7,10 12,15 17,10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          {{ t('reports.export') }}
        </button>
        <button class="btn-design" @click="handleDesignReport">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          设计报表
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon total">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.totalContracts }}</span>
          <span class="stat-label">{{ t('reports.totalContracts') }}</span>
          <span class="stat-change" :class="stats.contractChange >= 0 ? 'up' : 'down'">
            {{ stats.contractChange >= 0 ? '+' : '' }}{{ stats.contractChange }}%
          </span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amount">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ formatAmount(stats.totalAmount) }}</span>
          <span class="stat-label">{{ t('reports.totalAmount') }}</span>
          <span class="stat-change" :class="stats.amountChange >= 0 ? 'up' : 'down'">
            {{ stats.amountChange >= 0 ? '+' : '' }}{{ stats.amountChange }}%
          </span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon pending">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.pendingApproval }}</span>
          <span class="stat-label">{{ t('reports.pendingCount') }}</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon expiring">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.expiringSoon }}</span>
          <span class="stat-label">{{ t('reports.expiringCount') }}</span>
        </div>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="charts-grid">
      <!-- 合同状态分布 - ECharts饼图 -->
      <div class="chart-card">
        <div class="card-header">
          <h3>{{ t('reports.statusDistribution') }}</h3>
        </div>
        <div class="chart-body">
          <v-chart class="chart" :option="statusChartOption" autoresize />
        </div>
      </div>

      <!-- 合同类型分布 - ECharts柱状图 -->
      <div class="chart-card">
        <div class="card-header">
          <h3>{{ t('reports.typeDistribution') }}</h3>
        </div>
        <div class="chart-body">
          <v-chart class="chart" :option="typeChartOption" autoresize />
        </div>
      </div>

      <!-- 合同数量趋势 - ECharts折线图 -->
      <div class="chart-card wide">
        <div class="card-header">
          <h3>{{ t('reports.trend') }}</h3>
        </div>
        <div class="chart-body">
          <v-chart class="chart trend-chart" :option="trendChartOption" autoresize />
        </div>
      </div>

      <!-- 部门合同统计 - ECharts横向柱状图 -->
      <div class="chart-card">
        <div class="card-header">
          <h3>{{ t('reports.departmentStatistics') }}</h3>
        </div>
        <div class="chart-body">
          <v-chart class="chart" :option="deptChartOption" autoresize />
        </div>
      </div>
    </div>

    <!-- 审批效率分析 -->
    <div class="efficiency-section">
      <div class="section-card">
        <div class="card-header">
          <h3>{{ t('reports.approvalEfficiency') }}</h3>
        </div>
        <div class="efficiency-grid">
          <div class="efficiency-item">
            <span class="efficiency-value">{{ efficiency.avgTime }}</span>
            <span class="efficiency-label">{{ t('reports.avgApprovalTime') }}</span>
          </div>
          <div class="efficiency-item">
            <span class="efficiency-value">{{ efficiency.todayApproved }}</span>
            <span class="efficiency-label">{{ t('reports.todayApproved') }}</span>
          </div>
          <div class="efficiency-item">
            <span class="efficiency-value">{{ efficiency.weekApproved }}</span>
            <span class="efficiency-label">{{ t('reports.weekApproved') }}</span>
          </div>
          <div class="efficiency-item">
            <span class="efficiency-value">{{ efficiency.approvalRate }}%</span>
            <span class="efficiency-label">{{ t('reports.approvalRate') }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElLoading } from 'element-plus'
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
const router = useRouter()

// 主色调
const PRIMARY_COLOR = '#135bec'

// 日期范围
const dateRange = ref(null)
const quickDateRange = ref('month')
const loading = ref(false)
const exportLoading = ref(false)

// 统计数据
const stats = reactive({
  totalContracts: 0,
  totalAmount: 0,
  pendingApproval: 0,
  expiringSoon: 0,
  contractChange: 0,
  amountChange: 0
})

// 状态分布数据
const statusData = ref([])

// 类型分布数据
const typeData = ref([])

// 趋势数据
const trendData = ref([])

// 部门数据
const deptData = ref([])

// 效率数据
const efficiency = reactive({
  avgTime: '0天',
  todayApproved: 0,
  weekApproved: 0,
  approvalRate: 0
})

// 日期快捷选项
const dateShortcuts = [
  {
    text: t('reports.lastWeek'),
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    }
  },
  {
    text: t('reports.lastMonth'),
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    }
  },
  {
    text: t('reports.lastQuarter'),
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    }
  }
]

// 获取查询参数
function getQueryParams() {
  const params = {}
  if (dateRange.value && dateRange.value.length === 2) {
    params.startDate = dateRange.value[0]
    params.endDate = dateRange.value[1]
  } else if (quickDateRange.value && quickDateRange.value !== 'all') {
    const end = new Date()
    const start = new Date()
    switch (quickDateRange.value) {
      case 'week':
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
        break
      case 'month':
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
        break
      case 'quarter':
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
        break
      case 'year':
        start.setFullYear(start.getFullYear() - 1)
        break
    }
    params.startDate = start.toISOString().split('T')[0]
    params.endDate = end.toISOString().split('T')[0]
  }
  return params
}

// 获取所有数据
async function fetchData() {
  loading.value = true
  const params = getQueryParams()

  try {
    // 模拟API调用 - 实际项目中替换为真实API
    // import { getStatistics, getContractStatusDistribution, getContractTypeDistribution, getContractTrend, getDepartmentStatistics, getApprovalEfficiency } from '@/api/report'

    // 模拟数据 - 实际项目中删除
    await new Promise(resolve => setTimeout(resolve, 500))

    // 更新统计数据
    stats.totalContracts = 156
    stats.totalAmount = 280000000
    stats.pendingApproval = 12
    stats.expiringSoon = 8
    stats.contractChange = 12
    stats.amountChange = 8

    // 更新状态分布
    statusData.value = [
      { name: t('reports.status.completed'), value: 89, color: '#22c55e' },
      { name: t('reports.status.pending'), value: 23, color: '#f59e0b' },
      { name: t('reports.status.reviewing'), value: 15, color: '#6366f1' },
      { name: t('reports.status.draft'), value: 18, color: '#94a3b8' },
      { name: t('reports.status.rejected'), value: 11, color: '#ef4444' }
    ]

    // 更新类型分布
    typeData.value = [
      { name: t('reports.type.purchase'), value: 45 },
      { name: t('reports.type.service'), value: 52 },
      { name: t('reports.type.rent'), value: 28 },
      { name: t('reports.type.labor'), value: 20 },
      { name: t('reports.type.other'), value: 11 }
    ]

    // 更新趋势数据
    trendData.value = [
      { month: '8月', draft: 5, pending: 8, completed: 15 },
      { month: '9月', draft: 3, pending: 12, completed: 18 },
      { month: '10月', draft: 8, pending: 6, completed: 22 },
      { month: '11月', draft: 4, pending: 10, completed: 20 },
      { month: '12月', draft: 6, pending: 15, completed: 25 },
      { month: '1月', draft: 3, pending: 9, completed: 28 },
      { month: '2月', draft: 5, pending: 12, completed: 15 }
    ]

    // 更新部门数据
    deptData.value = [
      { name: t('dept.tech'), value: 45 },
      { name: t('dept.legal'), value: 38 },
      { name: t('dept.finance'), value: 32 },
      { name: t('dept.hr'), value: 25 },
      { name: t('dept.marketing'), value: 16 }
    ]

    // 更新效率数据
    efficiency.avgTime = '2.5天'
    efficiency.todayApproved = 8
    efficiency.weekApproved = 45
    efficiency.approvalRate = 87

  } catch (error) {
    console.error('Failed to fetch statistics:', error)
    ElMessage.error(t('reports.fetchError'))
  } finally {
    loading.value = false
  }
}

// 格式化金额
function formatAmount(amount) {
  if (!amount) return '¥0'
  if (amount >= 100000000) {
    return `¥${(amount / 100000000).toFixed(1)}亿`
  } else if (amount >= 10000) {
    return `¥${(amount / 10000).toFixed(1)}万`
  }
  return `¥${amount.toLocaleString()}`
}

// 处理日期范围变化
function handleDateChange(value) {
  if (value) {
    quickDateRange.value = ''
  }
  fetchData()
}

// 处理快捷日期选择
function handleQuickDateChange() {
  if (quickDateRange.value) {
    dateRange.value = null
  }
  fetchData()
}

// 导出报表
async function handleExport() {
  exportLoading.value = true
  try {
    const params = getQueryParams()
    // 实际项目中替换为真实API调用
    // import { exportReport } from '@/api/report'
    // await exportReport(params)

    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success(t('reports.exportSuccess'))
  } catch (error) {
    ElMessage.error(t('reports.exportError'))
  } finally {
    exportLoading.value = false
  }
}

// 跳转到报表设计器
function handleDesignReport() {
  router.push('/reports/designer')
}

// 状态分布图表配置
const statusChartOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    orient: 'vertical',
    right: 10,
    top: 'center',
    textStyle: {
      color: '#64748b'
    }
  },
  series: [
    {
      name: t('reports.statusDistribution'),
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 6,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: statusData.value.map(item => ({
        value: item.value,
        name: item.name,
        itemStyle: { color: item.color }
      }))
    }
  ]
}))

// 类型分布图表配置
const typeChartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    },
    splitLine: {
      lineStyle: {
        color: '#f1f5f9'
      }
    }
  },
  yAxis: {
    type: 'category',
    data: typeData.value.map(item => item.name),
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    }
  },
  series: [
    {
      name: t('reports.typeDistribution'),
      type: 'bar',
      data: typeData.value.map(item => item.value),
      itemStyle: {
        color: PRIMARY_COLOR,
        borderRadius: [0, 4, 4, 0]
      },
      barWidth: '60%'
    }
  ]
}))

// 趋势图表配置
const trendChartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    }
  },
  legend: {
    data: [t('reports.status.draft'), t('reports.status.pending'), t('reports.status.completed')],
    top: 0,
    textStyle: {
      color: '#64748b'
    }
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
    boundaryGap: false,
    data: trendData.value.map(item => item.month),
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    },
    splitLine: {
      lineStyle: {
        color: '#f1f5f9'
      }
    }
  },
  series: [
    {
      name: t('reports.status.completed'),
      type: 'line',
      smooth: true,
      data: trendData.value.map(item => item.completed),
      itemStyle: {
        color: '#22c55e'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(34, 197, 94, 0.3)' },
            { offset: 1, color: 'rgba(34, 197, 94, 0.05)' }
          ]
        }
      }
    },
    {
      name: t('reports.status.pending'),
      type: 'line',
      smooth: true,
      data: trendData.value.map(item => item.pending),
      itemStyle: {
        color: '#f59e0b'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(245, 158, 11, 0.3)' },
            { offset: 1, color: 'rgba(245, 158, 11, 0.05)' }
          ]
        }
      }
    },
    {
      name: t('reports.status.draft'),
      type: 'line',
      smooth: true,
      data: trendData.value.map(item => item.draft),
      itemStyle: {
        color: '#94a3b8'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(148, 163, 184, 0.3)' },
            { offset: 1, color: 'rgba(148, 163, 184, 0.05)' }
          ]
        }
      }
    }
  ]
}))

// 部门统计图表配置
const deptChartOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    },
    splitLine: {
      lineStyle: {
        color: '#f1f5f9'
      }
    }
  },
  yAxis: {
    type: 'category',
    data: deptData.value.map(item => item.name),
    axisLine: {
      lineStyle: {
        color: '#e2e8f0'
      }
    },
    axisLabel: {
      color: '#64748b'
    }
  },
  series: [
    {
      name: t('reports.departmentStatistics'),
      type: 'bar',
      data: deptData.value.map(item => item.value),
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: PRIMARY_COLOR },
            { offset: 1, color: '#6366f1' }
          ]
        },
        borderRadius: [0, 4, 4, 0]
      },
      barWidth: '60%'
    }
  ]
}))

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.report-page {
  max-width: 1600px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.date-picker-wrapper {
  display: flex;
  align-items: center;
}

.date-picker-wrapper :deep(.el-date-editor) {
  height: 40px;
}

.date-picker-wrapper :deep(.el-input__wrapper) {
  border-radius: 8px;
}

.date-select {
  height: 40px;
  padding: 0 32px 0 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.date-select:hover,
.date-select:focus {
  border-color: #135bec;
}

.btn-export {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-export svg { width: 16px; height: 16px; }

.btn-export:hover {
  border-color: #135bec;
  color: #135bec;
}

.btn-design {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  background: #135bec;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-design svg { width: 16px; height: 16px; }

.btn-design:hover {
  background: #0d47e0;
  border-color: #0d47e0;
}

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
  transition: all 0.3s;
}

.stat-card:hover {
  box-shadow: 0 4px 12px rgba(19, 91, 236, 0.1);
  transform: translateY(-2px);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon svg { width: 24px; height: 24px; }
.stat-icon.total { background: #e0e7ff; color: #6366f1; }
.stat-icon.amount { background: #dcfce7; color: #22c55e; }
.stat-icon.pending { background: #fef3c7; color: #f59e0b; }
.stat-icon.expiring { background: #fee2e2; color: #ef4444; }

.stat-info { display: flex; flex-direction: column; }
.stat-value { font-size: 24px; font-weight: 700; color: #1e293b; }
.stat-label { font-size: 13px; color: #94a3b8; margin-top: 4px; }
.stat-change { font-size: 12px; font-weight: 500; margin-top: 4px; }
.stat-change.up { color: #22c55e; }
.stat-change.down { color: #ef4444; }

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #f1f5f9;
  overflow: hidden;
  transition: all 0.3s;
}

.chart-card:hover {
  box-shadow: 0 4px 12px rgba(19, 91, 236, 0.08);
}

.chart-card.wide { grid-column: 1 / -1; }

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.card-header h3 {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.chart-body {
  padding: 20px;
  height: 300px;
}

.chart {
  width: 100%;
  height: 100%;
}

.trend-chart {
  height: 280px;
}

/* Efficiency */
.efficiency-section { margin-bottom: 24px; }

.section-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #f1f5f9;
}

.efficiency-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 24px;
}

.efficiency-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.efficiency-value {
  font-size: 28px;
  font-weight: 700;
  color: #135bec;
}

.efficiency-label {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 4px;
}

/* Responsive */
@media (max-width: 1200px) {
  .stats-cards { grid-template-columns: repeat(2, 1fr); }
  .charts-grid { grid-template-columns: 1fr; }
  .efficiency-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .stats-cards { grid-template-columns: 1fr; }
  .efficiency-grid { grid-template-columns: 1fr; }
  .page-header {
    flex-direction: column;
  }
  .header-actions {
    width: 100%;
    flex-wrap: wrap;
  }
  .date-picker-wrapper {
    width: 100%;
  }
  .date-picker-wrapper :deep(.el-date-editor) {
    width: 100% !important;
  }
}
</style>
