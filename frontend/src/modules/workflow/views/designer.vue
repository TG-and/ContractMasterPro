<template>
  <div class="workflow-designer">
    <!-- 顶部操作栏 -->
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft">{{ $t('workflow.messages.back') }}</el-button>
        <el-input
          v-model="workflowName"
          :placeholder="$t('workflow.designer.processNamePlaceholder')"
          class="workflow-name-input"
          style="width: 200px"
        />
        <el-input
          v-model="workflowKey"
          :placeholder="$t('workflow.designer.processKeyPlaceholder')"
          class="workflow-key-input"
          style="width: 180px"
        />
      </div>
      <div class="header-right">
        <el-button @click="handlePreview"> {{ $t('workflow.designer.preview') }}</el-button>
        <el-button @click="handleSave" type="primary" :icon="Check"> {{ $t('workflow.messages.save') }}</el-button>
        <el-button @click="handlePublish" type="success" :icon="Upload"> {{ $t('workflow.designer.publish') }}</el-button>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="designer-body">
      <!-- 左侧节点组件库 -->
      <div class="node-palette">
        <div class="palette-title">{{ $t('workflow.designer.nodePalette') }}</div>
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
          {{ selectedNode ? $t('workflow.designer.nodeConfig') : $t('workflow.designer.edgeConfig') }}
        </div>

        <!-- 节点配置 -->
        <div v-if="selectedNode" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item :label="$t('workflow.designer.nodeType')">
              <el-tag :type="getNodeTypeInfo(selectedNode.type).tagType">
                {{ getNodeTypeInfo(selectedNode.type).label }}
              </el-tag>
            </el-form-item>

            <el-form-item :label="$t('workflow.designer.nodeName')">
              <el-input v-model="selectedNode.data.label" :placeholder="$t('workflow.designer.nodeNamePlaceholder')" />
            </el-form-item>

            <!-- 审批节点特有配置 -->
            <template v-if="['approval', 'counterSign', 'orSign'].includes(selectedNode.type)">
              <el-form-item :label="$t('workflow.designer.approver')">
                <el-radio-group v-model="selectedNode.data.approverType">
                  <el-radio value="user"> {{ $t('workflow.designer.specifyUser') }}</el-radio>
                  <el-radio value="role"> {{ $t('workflow.designer.specifyRole') }}</el-radio>
                </el-radio-group>
              </el-form-item>

              <el-form-item :label="$t('workflow.designer.selectApprover')" v-if="selectedNode.data.approverType === 'user'">
                <el-select
                  v-model="selectedNode.data.approvers"
                  multiple
                  :placeholder="$t('workflow.designer.selectApproverPlaceholder')"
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

              <el-form-item :label="$t('workflow.designer.selectRole')" v-if="selectedNode.data.approverType === 'role'">
                <el-select
                  v-model="selectedNode.data.roles"
                  multiple
                  :placeholder="$t('workflow.designer.selectRolePlaceholder')"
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

              <el-form-item :label="$t('workflow.designer.deadline')">
                <el-input-number
                  v-model="selectedNode.data.deadline"
                  :min="1"
                  :max="30"
                  :placeholder="$t('workflow.designer.daysPlaceholder')"
                />
                <span style="margin-left: 8px">{{ $t('workflow.designer.days') }}</span>
              </el-form-item>
            </template>

            <!-- 网关节点特有配置 -->
            <template v-if="selectedNode.type === 'gateway'">
              <el-form-item :label="$t('workflow.designer.gatewayType')">
                <el-select v-model="selectedNode.data.gatewayType" :placeholder="$t('workflow.designer.selectGatewayTypePlaceholder')" style="width: 100%">
                  <el-option value="exclusive" :label="$t('workflow.designer.gatewayExclusive')" />
                  <el-option value="parallel" :label="$t('workflow.designer.gatewayParallel')" />
                  <el-option value="inclusive" :label="$t('workflow.designer.gatewayInclusive')" />
                </el-select>
              </el-form-item>
              <el-form-item :label="$t('workflow.designer.gatewayDescription')">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  :placeholder="$t('workflow.designer.gatewayDescriptionPlaceholder')"
                />
              </el-form-item>
            </template>

            <!-- 条件节点特有配置 -->
            <template v-if="selectedNode.type === 'condition'">
              <el-form-item :label="$t('workflow.designer.conditionType')">
                <el-select v-model="selectedNode.data.conditionType" :placeholder="$t('workflow.designer.selectConditionTypePlaceholder')" style="width: 100%">
                  <el-option value="amount" :label="$t('workflow.designer.conditionAmount')" />
                  <el-option value="type" :label="$t('workflow.designer.conditionContractType')" />
                  <el-option value="custom" :label="$t('workflow.designer.conditionCustom')" />
                </el-select>
              </el-form-item>

              <template v-if="selectedNode.data.conditionType === 'amount'">
                <el-form-item :label="$t('workflow.designer.amountOperator')">
                  <el-select v-model="selectedNode.data.amountOperator" :placeholder="$t('workflow.designer.selectPlaceholder')" style="width: 100%">
                    <el-option value=">" :label="$t('workflow.designer.opGt')" />
                    <el-option value=">=" :label="$t('workflow.designer.opGte')" />
                    <el-option value="<" :label="$t('workflow.designer.opLt')" />
                    <el-option value="<=" :label="$t('workflow.designer.opLte')" />
                    <el-option value="==" :label="$t('workflow.designer.opEq')" />
                    <el-option value="!=" :label="$t('workflow.designer.opNe')" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('workflow.designer.amountThreshold')">
                  <el-input-number
                    v-model="selectedNode.data.amountValue"
                    :min="0"
                    :step="10000"
                    :placeholder="$t('workflow.designer.amountThreshold')"
                    style="width: 100%"
                  />
                </el-form-item>
              </template>

              <template v-if="selectedNode.data.conditionType === 'type'">
                <el-form-item :label="$t('workflow.designer.contractType')">
                  <el-select v-model="selectedNode.data.contractType" :placeholder="$t('workflow.designer.selectContractTypePlaceholder')" style="width: 100%">
                    <el-option value="PURCHASE" :label="$t('workflow.designer.contractPurchase')" />
                    <el-option value="SALE" :label="$t('workflow.designer.contractSale')" />
                    <el-option value="SERVICE" :label="$t('workflow.designer.contractService')" />
                  </el-select>
                </el-form-item>
              </template>

              <el-form-item :label="$t('workflow.designer.conditionExpression')">
                <el-input
                  v-model="selectedNode.data.condition"
                  type="textarea"
                  :rows="3"
                  :placeholder="$t('workflow.designer.conditionExpressionPlaceholder')"
                />
              </el-form-item>
              <el-form-item :label="$t('workflow.designer.conditionDescription')">
                <el-input
                  v-model="selectedNode.data.description"
                  :placeholder="$t('workflow.designer.conditionDescriptionPlaceholder')"
                />
              </el-form-item>
            </template>

            <!-- 开始节点配置 -->
            <template v-if="selectedNode.type === 'start'">
              <el-form-item :label="$t('workflow.designer.startNodeId')">
                <el-input v-model="selectedNode.data.nodeId" :placeholder="$t('workflow.designer.startNodeIdPlaceholder')" disabled />
              </el-form-item>
              <el-form-item :label="$t('workflow.messages.description')">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  :placeholder="$t('workflow.designer.descriptionPlaceholder')"
                />
              </el-form-item>
            </template>

            <!-- 结束节点配置 -->
            <template v-if="selectedNode.type === 'end'">
              <el-form-item :label="$t('workflow.designer.endNodeId')">
                <el-input v-model="selectedNode.data.nodeId" :placeholder="$t('workflow.designer.endNodeIdPlaceholder')" disabled />
              </el-form-item>
              <el-form-item :label="$t('workflow.designer.endResult')">
                <el-select v-model="selectedNode.data.endResult" :placeholder="$t('workflow.designer.selectEndResultPlaceholder')" style="width: 100%">
                  <el-option value="approved" :label="$t('workflow.designer.endApproved')" />
                  <el-option value="rejected" :label="$t('workflow.designer.endRejected')" />
                  <el-option value="cancelled" :label="$t('workflow.designer.endCancelled')" />
                </el-select>
              </el-form-item>
              <el-form-item :label="$t('workflow.messages.description')">
                <el-input
                  v-model="selectedNode.data.description"
                  type="textarea"
                  :rows="2"
                  :placeholder="$t('workflow.designer.descriptionPlaceholder')"
                />
              </el-form-item>
            </template>

            <el-form-item>
              <el-button type="danger" @click="handleDeleteNode"> {{ $t('workflow.designer.deleteNode') }}</el-button>
            </el-form-item>
          </el-form>
        </div>

        <!-- 连线配置 -->
        <div v-else-if="selectedEdge" class="panel-content">
          <el-form label-width="80px" size="small">
            <el-form-item :label="$t('workflow.designer.edgeName')">
              <el-input v-model="selectedEdge.label" :placeholder="$t('workflow.designer.edgeNamePlaceholder')" />
            </el-form-item>
            <!-- Condition Type -->
            <el-form-item :label="$t('workflow.designer.conditionType')">
              <el-select v-model="selectedEdge.data.conditionType" :placeholder="$t('workflow.designer.selectPlaceholder')">
                <el-option :label="$t('workflow.designer.conditionNone')" value="" />
                <el-option :label="$t('workflow.designer.conditionAmount')" value="amount" />
                <el-option :label="$t('workflow.designer.conditionContractType')" value="type" />
                <el-option :label="$t('workflow.designer.expression')" value="expression" />
              </el-select>
            </el-form-item>

            <!-- Amount Condition -->
            <template v-if="selectedEdge.data.conditionType === 'amount'">
              <el-form-item :label="$t('workflow.designer.operator')">
                <el-select v-model="selectedEdge.data.amountOperator">
                  <el-option :label="$t('workflow.designer.opGt')" value="gt" />
                  <el-option :label="$t('workflow.designer.opLt')" value="lt" />
                  <el-option :label="$t('workflow.designer.opGte')" value="gte" />
                  <el-option :label="$t('workflow.designer.opLte')" value="lte" />
                  <el-option :label="$t('workflow.designer.opEq')" value="eq" />
                </el-select>
              </el-form-item>
              <el-form-item :label="$t('workflow.designer.amount')">
                <el-input-number v-model="selectedEdge.data.amountValue" :min="0" />
              </el-form-item>
            </template>

            <!-- Type Condition -->
            <template v-if="selectedEdge.data.conditionType === 'type'">
              <el-form-item :label="$t('workflow.designer.contractType')">
                <el-select v-model="selectedEdge.data.typeValue">
                  <el-option :label="$t('workflow.designer.contractPurchase')" value="PURCHASE" />
                  <el-option :label="$t('workflow.designer.contractSale')" value="SALE" />
                  <el-option :label="$t('workflow.designer.contractRent')" value="RENT" />
                </el-select>
              </el-form-item>
            </template>

            <!-- Expression -->
            <template v-if="selectedEdge.data.conditionType === 'expression'">
              <el-form-item :label="$t('workflow.designer.expression')">
                <el-input v-model="selectedEdge.data.expression" placeholder="${amount > 100000}" />
              </el-form-item>
            </template>

            <el-form-item>
              <el-button type="danger" @click="handleDeleteEdge"> {{ $t('workflow.designer.deleteEdge') }}</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>

      <!-- 空状态提示 -->
      <div v-else class="property-panel empty-panel">
        <el-empty :description="$t('workflow.designer.emptyTip')" :image-size="80" />
      </div>
    </div>

    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" :title="$t('workflow.designer.previewTitle')" width="80%" top="5vh">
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
import { ref, computed, watch, shallowRef } from 'vue'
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
const nodeTypes = computed(() => [
  {
    type: 'start',
    label: t('workflow.nodeTypes.startNode'),
    color: '#67C23A',
    icon: 'VideoPlay',
    defaultLabel: t('workflow.nodeTypes.start')
  },
  {
    type: 'approval',
    label: t('workflow.nodeTypes.approvalNode'),
    color: '#409EFF',
    icon: 'User',
    defaultLabel: t('workflow.nodeTypes.approvalNode')
  },
  {
    type: 'counterSign',
    label: t('workflow.nodeTypes.counterSignNode'),
    color: '#E6A23C',
    icon: 'UserFilled',
    defaultLabel: t('workflow.nodeTypes.counterSignNode')
  },
  {
    type: 'orSign',
    label: t('workflow.nodeTypes.orSignNode'),
    color: '#909399',
    icon: 'Avatar',
    defaultLabel: t('workflow.nodeTypes.orSignNode')
  },
  {
    type: 'condition',
    label: t('workflow.nodeTypes.conditionNode'),
    color: '#67C23A',
    icon: 'Switch',
    defaultLabel: t('workflow.nodeTypes.conditionNode')
  },
  {
    type: 'gateway',
    label: t('workflow.nodeTypes.gatewayNode'),
    icon: 'Share',
    color: '#8E44AD',
    defaultLabel: t('workflow.nodeTypes.gateway')
  },
  {
    type: 'end',
    label: t('workflow.nodeTypes.endNode'),
    color: '#F56C6C',
    icon: 'CircleClose',
    defaultLabel: t('workflow.nodeTypes.end')
  }
])

// 获取路由信息
const route = useRoute()
const router = useRouter()
const workflowId = route.params.id || route.query.id

// 流程数据
const workflowName = ref(t('workflow.designer.newProcess'))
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
const roleList = computed(() => [
  { id: 1, name: t('workflow.sampleRoles.deptManager') },
  { id: 2, name: t('workflow.sampleRoles.financeManager') },
  { id: 3, name: t('workflow.sampleRoles.generalManager') }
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
      workflowName.value = res.name || res.data?.name || t('workflow.designer.newProcess')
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
      { id: 1, name: t('workflow.sampleUsers.zhang') },
      { id: 2, name: t('workflow.sampleUsers.li') },
      { id: 3, name: t('workflow.sampleUsers.wang') }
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
      label: t('workflow.nodeTypes.start'),
      type: 'start'
    }
  }

  // 结束节点
  const endNode = {
    id: 'end-1',
    type: 'end',
    position: { x: 250, y: 400 },
    data: {
      label: t('workflow.nodeTypes.end'),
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
      label: t('workflow.designer.defaultFlow')
    }
  ]
}

// 获取节点类型信息
const getNodeTypeInfo = (type) => {
  const info = nodeTypes.value.find(n => n.type === type)
  return info || { label: t('workflow.designer.unknown'), color: '#999', tagType: 'info' }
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

  ElMessageBox.confirm(t('workflow.designer.deleteNodeConfirm'), t('workflow.messages.prompt'), {
    confirmButtonText: t('workflow.messages.confirm'),
    cancelButtonText: t('workflow.messages.cancel'),
    type: 'warning'
  }).then(() => {
    // 删除节点及其相关的连线
    const nodeId = selectedNode.value.id
    nodes.value = nodes.value.filter(n => n.id !== nodeId)
    edges.value = edges.value.filter(e => e.source !== nodeId && e.target !== nodeId)
    selectedNode.value = null
    ElMessage.success(t('workflow.messages.deleteSuccess'))
  }).catch(() => {})
}

// 删除连线
const handleDeleteEdge = () => {
  if (!selectedEdge.value) return

  ElMessageBox.confirm(t('workflow.designer.deleteEdgeConfirm'), t('workflow.messages.prompt'), {
    confirmButtonText: t('workflow.messages.confirm'),
    cancelButtonText: t('workflow.messages.cancel'),
    type: 'warning'
  }).then(() => {
    edges.value = edges.value.filter(e => e.id !== selectedEdge.value.id)
    selectedEdge.value = null
    ElMessage.success(t('workflow.messages.deleteSuccess'))
  }).catch(() => {})
}

// 返回
const handleBack = () => {
  router.back()
}

// 保存
const handleSave = async () => {
  if (!workflowName.value) {
    ElMessage.warning(t('workflow.designer.processNameRequired'))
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
      ElMessage.success(t('workflow.messages.saveSuccess'))
    } else {
      const res = await createWorkflow(data)
      ElMessage.success(t('workflow.messages.createSuccess'))
      // 跳转到编辑页面
      router.replace(`/workflow/designer/${res.data.id}`)
    }
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(t('workflow.messages.saveFailed'))
  }
}

// 发布 - 转换为BPMN XML并部署到Flowable
const handlePublish = async () => {
  if (!workflowName.value) {
    ElMessage.warning(t('workflow.designer.processNameRequired'))
    return
  }

  // 生成流程Key
  if (!workflowKey.value) {
    workflowKey.value = workflowName.value.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now()
  }

  try {
    // 显示加载状态
    ElMessage.info(t('workflow.designer.deploying'))

    // 转换Vue Flow为BPMN XML并部署
    const res = await convertAndDeployProcess({
      processKey: workflowKey.value,
      processName: workflowName.value,
      nodes: nodes.value,
      edges: edges.value
    })

    if (res.data?.deploymentId || res.deploymentId) {
      ElMessage.success(t('workflow.designer.publishSuccess'))
    } else {
      ElMessage.warning(t('workflow.designer.publishUncertain'))
    }
  } catch (error) {
    console.error('发布失败:', error)
    // 如果后端API失败，使用本地保存
    ElMessage.warning(t('workflow.designer.deployFailedDraft'))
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
