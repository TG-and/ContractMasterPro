<template>
  <div class="workflow-designer">
    <!-- 顶部操作栏 -->
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft">返回</el-button>
        <el-input
          v-model="workflowName"
          placeholder="请输入流程名称"
          class="workflow-name-input"
          style="width: 200px"
        />
        <el-input
          v-model="workflowKey"
          placeholder="流程Key"
          class="workflow-key-input"
          style="width: 180px"
        />
      </div>
      <div class="header-right">
        <el-button @click="handlePreview">预览</el-button>
        <el-button @click="handleSave" type="primary" :icon="Check">保存</el-button>
        <el-button @click="handlePublish" type="success" :icon="Upload">发布</el-button>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="designer-body">
      <!-- 左侧节点组件库 -->
      <div class="node-palette">
        <div class="palette-title">节点组件</div>
        <div class="palette-nodes">
          <div
            v-for="nodeType in nodeTypes"
            :key="nodeType.type"
            class="palette-node"
            draggable="true"
            @dragstart="handleDragStart($event, nodeType)"
          >
            <div class="node-icon" :style="{ background: nodeType.color }">
              <component :is="nodeType.icon" />
            </div>
            <span class="node-label">{{ nodeType.label }}</span>
          </div>
        </div>
      </div>

      <!-- 中间流程画布 -->
      <div class="flow-canvas" ref="canvasContainer">
        <VueFlow
          ref="vueFlowRef"
          v-model:nodes="nodes"
          v-model:edges="edges"
          :class="{ 'is-dragging': isDragging }"
          :default-viewport="defaultViewport"
          :min-zoom="0.2"
          :max-zoom="2"
          fit-view-on-init
          @dragover="handleDragOver"
          @drop="handleDrop"
          @node-click="handleNodeClick"
          @edge-click="handleEdgeClick"
          @pane-click="handlePaneClick"
        >
          <Background pattern-color="#aaa" :gap="16" />
          <Controls position="bottom-right" />
        </VueFlow>
      </div>

      <!-- 右侧属性配置面板 -->
      <div class="property-panel" v-if="selectedNode || selectedEdge">
        <div class="panel-title">
          {{ selectedNode ? '节点配置' : '连线配置' }}
        </div>

        <!-- 节点配置 -->
        <div v-if="selectedNode" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item label="节点类型">
              <el-tag :type="getNodeTypeInfo(selectedNode.type).tagType">
                {{ getNodeTypeInfo(selectedNode.type).label }}
              </el-tag>
            </el-form-item>

            <el-form-item label="节点名称">
              <el-input v-model="selectedNode.data.label" placeholder="请输入节点名称" />
            </el-form-item>

            <!-- 审批节点特有配置 -->
            <template v-if="['approval', 'counterSign', 'orSign'].includes(selectedNode.type)">
              <el-form-item label="审批人">
                <el-radio-group v-model="selectedNode.data.approverType">
                  <el-radio value="user">指定用户</el-radio>
                  <el-radio value="role">指定角色</el-radio>
                </el-radio-group>
              </el-form-item>

              <el-form-item label="选择审批人" v-if="selectedNode.data.approverType === 'user'">
                <el-select
                  v-model="selectedNode.data.approvers"
                  multiple
                  placeholder="请选择审批人"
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

              <el-form-item label="选择角色" v-if="selectedNode.data.approverType === 'role'">
                <el-select
                  v-model="selectedNode.data.roles"
                  multiple
                  placeholder="请选择角色"
                  style="width: 100%"
                >
                  <el-option
                    v-for="role in roleList"
                    :key="role.id"
                    :label="role.name"
                    :value="role.id"
                  />
                </el-select>
              </el-form-item>

              <el-form-item label="审批期限">
                <el-input-number
                  v-model="selectedNode.data.deadline"
                  :min="1"
                  :max="30"
                  placeholder="天数"
                />
                <span style="margin-left: 8px">天</span>
              </el-form-item>
            </template>

            <!-- 网关节点特有配置 -->
            <template v-if="selectedNode.type === 'gateway'">
              <el-form-item label="网关类型">
                <el-select v-model="selectedNode.data.gatewayType" placeholder="请选择网关类型" style="width: 100%">
                  <el-option value="exclusive" label="排他网关 (Exclusive)" />
                  <el-option value="parallel" label="并行网关 (Parallel)" />
                  <el-option value="inclusive" label="包容网关 (Inclusive)" />
                </el-select>
              </el-form-item>
              <el-form-item label="网关描述">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  placeholder="请输入网关描述"
                />
              </el-form-item>
            </template>

            <!-- 条件节点特有配置 -->
            <template v-if="selectedNode.type === 'condition'">
              <el-form-item label="条件类型">
                <el-select v-model="selectedNode.data.conditionType" placeholder="请选择条件类型" style="width: 100%">
                  <el-option value="amount" label="金额条件" />
                  <el-option value="type" label="类型条件" />
                  <el-option value="custom" label="自定义条件" />
                </el-select>
              </el-form-item>

              <template v-if="selectedNode.data.conditionType === 'amount'">
                <el-form-item label="金额运算符">
                  <el-select v-model="selectedNode.data.amountOperator" placeholder="请选择" style="width: 100%">
                    <el-option value=">" label="大于" />
                    <el-option value=">=" label="大于等于" />
                    <el-option value="<" label="小于" />
                    <el-option value="<=" label="小于等于" />
                    <el-option value="==" label="等于" />
                    <el-option value="!=" label="不等于" />
                  </el-select>
                </el-form-item>
                <el-form-item label="金额阈值">
                  <el-input-number
                    v-model="selectedNode.data.amountValue"
                    :min="0"
                    :step="10000"
                    placeholder="金额阈值"
                    style="width: 100%"
                  />
                </el-form-item>
              </template>

              <template v-if="selectedNode.data.conditionType === 'type'">
                <el-form-item label="合同类型">
                  <el-select v-model="selectedNode.data.contractType" placeholder="请选择合同类型" style="width: 100%">
                    <el-option value="PURCHASE" label="采购合同" />
                    <el-option value="SALE" label="销售合同" />
                    <el-option value="SERVICE" label="服务合同" />
                  </el-select>
                </el-form-item>
              </template>

              <el-form-item label="条件表达式">
                <el-input
                  v-model="selectedNode.data.condition"
                  type="textarea"
                  :rows="3"
                  placeholder="例如: amount > 100000"
                />
              </el-form-item>
              <el-form-item label="条件描述">
                <el-input
                  v-model="selectedNode.data.description"
                  placeholder="请输入条件描述"
                />
              </el-form-item>
            </template>

            <!-- 开始节点配置 -->
            <template v-if="selectedNode.type === 'start'">
              <el-form-item label="开始节点ID">
                <el-input v-model="selectedNode.data.nodeId" placeholder="开始节点标识" disabled />
              </el-form-item>
              <el-form-item label="描述">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  placeholder="请输入描述"
                />
              </el-form-item>
            </template>

            <!-- 结束节点配置 -->
            <template v-if="selectedNode.type === 'end'">
              <el-form-item label="结束节点ID">
                <el-input v-model="selectedNode.data.nodeId" placeholder="结束节点标识" disabled />
              </el-form-item>
              <el-form-item label="结束结果">
                <el-select v-model="selectedNode.data.endResult" placeholder="请选择结束结果" style="width: 100%">
                  <el-option value="approved" label="审批通过" />
                  <el-option value="rejected" label="审批拒绝" />
                  <el-option value="cancelled" label="取消" />
                </el-select>
              </el-form-item>
              <el-form-item label="描述">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  placeholder="请输入描述"
                />
              </el-form-item>
            </template>

            <el-form-item>
              <el-button type="danger" @click="handleDeleteNode">删除节点</el-button>
            </el-form-item>
          </el-form>
        </div>

        <!-- 连线配置 -->
        <div v-else-if="selectedEdge" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item label="连线名称">
              <el-input v-model="selectedEdge.label" placeholder="请输入连线名称" />
            </el-form-item>
            <!-- Condition Type -->
            <el-form-item label="条件类型">
              <el-select v-model="selectedEdge.data.conditionType" placeholder="请选择">
                <el-option label="无条件" value="" />
                <el-option label="金额条件" value="amount" />
                <el-option label="类型条件" value="type" />
                <el-option label="表达式" value="expression" />
              </el-select>
            </el-form-item>

            <!-- Amount Condition -->
            <template v-if="selectedEdge.data.conditionType === 'amount'">
              <el-form-item label="运算符">
                <el-select v-model="selectedEdge.data.amountOperator">
                  <el-option label="大于" value="gt" />
                  <el-option label="小于" value="lt" />
                  <el-option label="大于等于" value="gte" />
                  <el-option label="小于等于" value="lte" />
                  <el-option label="等于" value="eq" />
                </el-select>
              </el-form-item>
              <el-form-item label="金额">
                <el-input-number v-model="selectedEdge.data.amountValue" :min="0" />
              </el-form-item>
            </template>

            <!-- Type Condition -->
            <template v-if="selectedEdge.data.conditionType === 'type'">
              <el-form-item label="合同类型">
                <el-select v-model="selectedEdge.data.typeValue">
                  <el-option label="采购合同" value="PURCHASE" />
                  <el-option label="销售合同" value="SALE" />
                  <el-option label="租赁合同" value="RENT" />
                </el-select>
              </el-form-item>
            </template>

            <!-- Expression -->
            <template v-if="selectedEdge.data.conditionType === 'expression'">
              <el-form-item label="表达式">
                <el-input v-model="selectedEdge.data.expression" placeholder="${amount > 100000}" />
              </el-form-item>
            </template>

            <el-form-item>
              <el-button type="danger" @click="handleDeleteEdge">删除连线</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>

      <!-- 空状态提示 -->
      <div v-else class="property-panel empty-panel">
        <el-empty description="点击节点或连线查看配置" :image-size="80" />
      </div>
    </div>

    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" title="流程预览" width="80%" top="5vh">
      <div class="preview-content">
        <VueFlow
          v-model:nodes="previewNodes"
          v-model:edges="previewEdges"
          :default-viewport="{ x: 50, y: 50, zoom: 0.8 }"
          :min-zoom="0.2"
          :max-zoom="2"
          fit-view-on-init
        >
          <Background pattern-color="#aaa" :gap="16" />
        </VueFlow>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, watch, shallowRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Check, Upload, VideoPlay, User, UserFilled, Avatar, Switch, CircleCheck, Close, DArrowRight, DCaret, Plus, Delete, Edit, View } from '@element-plus/icons-vue'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { getWorkflow, createWorkflow, updateWorkflow, publishWorkflow, convertAndDeployProcess, getProcessDefinition } from '../api/index'
import {
  getUserList
} from '@/modules/system/api/index'

const { t } = useI18n()

// 节点类型配置
const nodeTypes = [
  {
    type: 'start',
    label: '开始节点',
    color: '#67C23A',
    icon: 'VideoPlay',
    defaultLabel: '开始'
  },
  {
    type: 'approval',
    label: '审批节点',
    color: '#409EFF',
    icon: 'User',
    defaultLabel: '审批节点'
  },
  {
    type: 'counterSign',
    label: '会签节点',
    color: '#E6A23C',
    icon: 'UserFilled',
    defaultLabel: '会签节点'
  },
  {
    type: 'orSign',
    label: '或签节点',
    color: '#909399',
    icon: 'Avatar',
    defaultLabel: '或签节点'
  },
  {
    type: 'condition',
    label: '条件节点',
    color: '#67C23A',
    icon: 'Switch',
    defaultLabel: '条件节点'
  },
  {
    type: 'gateway',
    label: '网关节点',
    icon: 'Share',
    color: '#8E44AD',
    defaultLabel: '网关'
  },
  {
    type: 'end',
    label: '结束节点',
    color: '#F56C6C',
    icon: 'CircleClose',
    defaultLabel: '结束'
  }
]

// 获取路由信息
const route = useRoute()
const router = useRouter()
const workflowId = route.params.id || route.query.id

// 流程数据
const workflowName = ref('新流程')
const workflowKey = ref('')
const nodes = ref([])
const edges = ref([])
const vueFlowRef = ref(null)
const canvasContainer = ref(null)
const isDragging = ref(false)
const defaultViewport = { x: 50, y: 50, zoom: 0.8 }

// 选中的节点和连线
const selectedNode = shallowRef(null)
const selectedEdge = ref(null)

// 用户和角色列表
const userList = ref([])
const roleList = ref([
  { id: 1, name: '部门经理' },
  { id: 2, name: '财务经理' },
  { id: 3, name: '总经理' }
])

// 预览
const previewVisible = ref(false)
const previewNodes = ref([])
const previewEdges = ref([])

// Vue Flow 实例
const { onConnect, addEdges, addNodes, project, findNode, toObject } = useVueFlow()

// 深度监听 selectedNode 变化，同步属性变更回原始节点
watch(selectedNode, (newNode) => {
  if (newNode) {
    const originalNode = nodes.value.find(n => n.id === newNode.id)
    if (originalNode) {
      Object.assign(originalNode.data, newNode.data)
    }
  }
}, { deep: true })

// 深度监听 selectedEdge 变化，同步属性变更回原始连线
watch(selectedEdge, (newEdge) => {
  if (newEdge) {
    const originalEdge = edges.value.find(e => e.id === newEdge.id)
    if (originalEdge) {
      originalEdge.label = newEdge.label
      originalEdge.data = { ...newEdge.data }
    }
  }
}, { deep: true })

// 初始化流程
onMounted(async () => {
  // 生成流程Key
  workflowKey.value = 'process_' + Date.now()

  // 如果有流程ID，加载已有流程
  if (workflowId) {
    try {
      const res = await getWorkflow(workflowId)
      // API返回格式: { ... } (直接是流程对象)
      workflowName.value = res.name || res.data?.name || '新流程'
      workflowKey.value = res.key || res.data?.key || workflowKey.value
      nodes.value = res.nodes || res.data?.nodes || []
      edges.value = res.edges || res.data?.edges || []

      // 如果没有节点数据，初始化默认流程
      if (nodes.value.length === 0) {
        initializeFlow()
      }
    } catch (error) {
      console.error('加载流程失败:', error)
      initializeFlow()
    }
  } else {
    // 初始化开始节点
    initializeFlow()
  }

  // 加载用户列表
  try {
    const res = await getUserList({ page: 0, size: 100 })
    // API返回格式: { content: [...] }
    userList.value = res.content || res.data?.content || []
  } catch (error) {
    console.error('加载用户列表失败:', error)
    // 使用模拟数据
    userList.value = [
      { id: 1, name: '张三' },
      { id: 2, name: '李四' },
      { id: 3, name: '王五' }
    ]
  }

  // 监听连接事件
  onConnect((params) => {
    addEdges([{
      ...params,
      id: `edge-${Date.now()}`,
      label: '',
      data: {
        conditionType: '',
        amountOperator: 'gt',
        amountValue: 100000,
        typeValue: 'PURCHASE',
        expression: ''
      }
    }])
  })
})

// 初始化流程（添加开始节点）
const initializeFlow = () => {
  // 开始节点
  const startNode = {
    id: 'start-1',
    type: 'start',
    position: { x: 250, y: 50 },
    data: {
      label: '开始',
      type: 'start'
    }
  }

  // 结束节点
  const endNode = {
    id: 'end-1',
    type: 'end',
    position: { x: 250, y: 400 },
    data: {
      label: '结束',
      type: 'end'
    }
  }

  nodes.value = [startNode, endNode]

  // 连接开始和结束节点
  edges.value = [
    {
      id: 'e1-2',
      source: 'start-1',
      target: 'end-1',
      label: '默认流程'
    }
  ]
}

// 获取节点类型信息
const getNodeTypeInfo = (type) => {
  const info = nodeTypes.find(n => n.type === type)
  return info || { label: '未知', color: '#999', tagType: 'info' }
}

// 拖拽开始
const handleDragStart = (event, nodeType) => {
  event.dataTransfer.setData('nodeType', JSON.stringify(nodeType))
  isDragging.value = true
}

// 拖拽经过
const handleDragOver = (event) => {
  event.preventDefault()
}

// 拖拽放置
const handleDrop = (event) => {
  isDragging.value = false
  const nodeTypeData = event.dataTransfer.getData('nodeType')
  if (!nodeTypeData) return

  const nodeType = JSON.parse(nodeTypeData)
  const { project } = vueFlowRef.value || {}

  if (project) {
    const position = project({
      x: event.offsetX,
      y: event.offsetY
    })

    // 根据节点类型设置不同的默认数据
    let nodeData = {
      label: nodeType.defaultLabel,
      type: nodeType.type,
      description: ''
    }

    // 审批节点
    if (['approval', 'counterSign', 'orSign'].includes(nodeType.type)) {
      nodeData = {
        ...nodeData,
        approverType: 'user',
        approvers: [],
        roles: [],
        deadline: 3,
        condition: ''
      }
    }

    // 网关节点
    if (nodeType.type === 'gateway') {
      nodeData = {
        ...nodeData,
        gatewayType: 'exclusive',
        condition: ''
      }
    }

    // 条件节点
    if (nodeType.type === 'condition') {
      nodeData = {
        ...nodeData,
        conditionType: 'amount',
        amountOperator: '>',
        amountValue: 100000,
        contractType: '',
        condition: ''
      }
    }

    // 开始节点
    if (nodeType.type === 'start') {
      nodeData = {
        ...nodeData,
        nodeId: 'start'
      }
    }

    // 结束节点
    if (nodeType.type === 'end') {
      nodeData = {
        ...nodeData,
        nodeId: 'end',
        endResult: 'approved'
      }
    }

    const newNode = {
      id: `${nodeType.type}-${Date.now()}`,
      type: nodeType.type,
      position,
      data: nodeData
    }

    nodes.value = [...nodes.value, newNode]
  }
}

// 点击节点
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  selectedEdge.value = null
}

// 点击连线
const handleEdgeClick = (event) => {
  selectedEdge.value = JSON.parse(JSON.stringify(event.edge))
  // Ensure data object exists
  if (!selectedEdge.value.data) {
    selectedEdge.value.data = {}
  }
  selectedNode.value = null
}

// 点击画布
const handlePaneClick = () => {
  selectedNode.value = null
  selectedEdge.value = null
}

// 删除节点
const handleDeleteNode = () => {
  if (!selectedNode.value) return

  ElMessageBox.confirm('确定要删除该节点吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 删除节点及其相关的连线
    const nodeId = selectedNode.value.id
    nodes.value = nodes.value.filter(n => n.id !== nodeId)
    edges.value = edges.value.filter(e => e.source !== nodeId && e.target !== nodeId)
    selectedNode.value = null
    ElMessage.success('删除成功')
  }).catch(() => {})
}

// 删除连线
const handleDeleteEdge = () => {
  if (!selectedEdge.value) return

  ElMessageBox.confirm('确定要删除该连线吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    edges.value = edges.value.filter(e => e.id !== selectedEdge.value.id)
    selectedEdge.value = null
    ElMessage.success('删除成功')
  }).catch(() => {})
}

// 返回
const handleBack = () => {
  router.back()
}

// 保存
const handleSave = async () => {
  if (!workflowName.value) {
    ElMessage.warning('请输入流程名称')
    return
  }

  // 生成流程Key
  if (!workflowKey.value) {
    workflowKey.value = workflowName.value.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now()
  }

  const data = {
    name: workflowName.value,
    key: workflowKey.value,
    nodes: nodes.value,
    edges: edges.value
  }

  try {
    if (workflowId) {
      await updateWorkflow(workflowId, data)
      ElMessage.success('保存成功')
    } else {
      const res = await createWorkflow(data)
      ElMessage.success('创建成功')
      // 跳转到编辑页面
      router.replace(`/workflow/designer/${res.data.id}`)
    }
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
  }
}

// 发布 - 转换为BPMN XML并部署到Flowable
const handlePublish = async () => {
  if (!workflowName.value) {
    ElMessage.warning('请输入流程名称')
    return
  }

  // 生成流程Key
  if (!workflowKey.value) {
    workflowKey.value = workflowName.value.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now()
  }

  try {
    // 显示加载状态
    ElMessage.info('正在部署流程...')

    // 转换Vue Flow为BPMN XML并部署
    const res = await convertAndDeployProcess({
      processKey: workflowKey.value,
      processName: workflowName.value,
      nodes: nodes.value,
      edges: edges.value
    })

    if (res.data?.deploymentId || res.deploymentId) {
      ElMessage.success('发布成功！流程已部署到Flowable引擎')
    } else {
      ElMessage.warning('发布完成，但无法确认部署结果')
    }
  } catch (error) {
    console.error('发布失败:', error)
    // 如果后端API失败，使用本地保存
    ElMessage.warning('部署到引擎失败，将保存为草稿')
    await handleSave()
  }
}

// 预览
const handlePreview = () => {
  previewNodes.value = JSON.parse(JSON.stringify(nodes.value))
  previewEdges.value = JSON.parse(JSON.stringify(edges.value))
  previewVisible.value = true
}

// 简化版：直接使用Vue Flow的默认节点，不使用自定义组件
// 自定义节点功能可以通过其他方式实现
</script>

<style scoped>
.workflow-designer {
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

.workflow-name-input {
  width: 300px;
}

.designer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* 左侧节点组件库 */
.node-palette {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.palette-title {
  padding: 16px;
  font-weight: 600;
  font-size: 14px;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
}

.palette-nodes {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}

.palette-node {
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

.palette-node:hover {
  background: #ecf5ff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.palette-node:active {
  cursor: grabbing;
}

.node-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.node-icon svg {
  width: 20px;
  height: 20px;
}

.node-label {
  font-size: 14px;
  color: #606266;
}

/* 中间画布 */
.flow-canvas {
  flex: 1;
  background: #fafafa;
}

.flow-canvas.is-dragging {
  background: #f0f9eb;
}

:deep(.vue-flow) {
  background: #fafafa;
}

:deep(.vue-flow__node) {
  cursor: pointer;
}

/* 右侧属性面板 */
.property-panel {
  width: 320px;
  background: #fff;
  border-left: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.empty-panel {
  justify-content: center;
  align-items: center;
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

/* 自定义节点样式 */
:deep(.custom-node) {
  padding: 12px 16px;
  background: #fff;
  border: 2px solid #dcdfe6;
  border-radius: 8px;
  min-width: 160px;
  transition: all 0.2s;
}

:deep(.custom-node.selected) {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

:deep(.custom-node.start-node) {
  border-radius: 24px;
  border-color: #67c23a;
}

:deep(.custom-node.end-node) {
  border-radius: 24px;
  border-color: #f56c6c;
}

:deep(.custom-node.approval-node) {
  border-left: 4px solid #409eff;
}

:deep(.custom-node.countersign-node) {
  border-left: 4px solid #e6a23c;
}

:deep(.custom-node.orsign-node) {
  border-left: 4px solid #909399;
}

:deep(.custom-node.condition-node) {
  border-left: 4px solid #67c23a;
}

:deep(.node-header) {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

:deep(.node-header .node-icon) {
  width: 24px;
  height: 24px;
  border-radius: 4px;
}

:deep(.node-type) {
  font-size: 12px;
  color: #909399;
}

:deep(.node-content) {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

:deep(.node-label) {
  font-weight: 500;
  font-size: 14px;
  color: #303133;
}

:deep(.node-info) {
  font-size: 12px;
  color: #909399;
}

/* 预览对话框 */
.preview-content {
  height: 60vh;
}

:deep(.preview-content .vue-flow) {
  background: #fafafa;
}
</style>
