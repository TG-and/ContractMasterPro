<template>
  <div class="workflow-designer">
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft" text>返回</el-button>
        <el-divider direction="vertical" />
        <el-input
          v-model="processName"
          placeholder="流程名称"
          class="process-name-input"
          @blur="handleProcessNameChange"
        >
          <template #prefix>
            <el-icon><Edit /></el-icon>
          </template>
        </el-input>
        <el-tag v-if="workflowId" type="success" size="small" effect="plain">已保存</el-tag>
      </div>
      <div class="header-center">
        <el-button-group>
          <el-button @click="handleUndo" :disabled="!canUndo" title="撤销 (Ctrl+Z)">
            <el-icon><RefreshLeft /></el-icon>
          </el-button>
          <el-button @click="handleRedo" :disabled="!canRedo" title="重做 (Ctrl+Y)">
            <el-icon><RefreshRight /></el-icon>
          </el-button>
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button @click="handleZoomOut" title="缩小">
            <el-icon><ZoomOut /></el-icon>
          </el-button>
          <el-button disabled class="zoom-btn">{{ Math.round(zoomLevel * 100) }}%</el-button>
          <el-button @click="handleZoomIn" title="放大">
            <el-icon><ZoomIn /></el-icon>
          </el-button>
          <el-button @click="handleZoomReset" title="适应画布">适应</el-button>
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button @click="handleAlignLeft" title="左对齐">
            <el-icon><Back /></el-icon>
          </el-button>
          <el-button @click="handleAlignCenter" title="水平居中">
            <el-icon><Minus /></el-icon>
          </el-button>
          <el-button @click="handleAlignRight" title="右对齐">
            <el-icon><Right /></el-icon>
          </el-button>
          <el-button @click="handleAlignTop" title="顶部对齐">
            <el-icon><Top /></el-icon>
          </el-button>
          <el-button @click="handleAlignBottom" title="底部对齐">
            <el-icon><Bottom /></el-icon>
          </el-button>
        </el-button-group>
      </div>
      <div class="header-right">
        <el-button @click="handleValidate" :icon="CircleCheck">校验</el-button>
        <el-button @click="handlePreview" :icon="View">预览</el-button>
        <el-button @click="handleSave" type="primary" :icon="FolderChecked">保存</el-button>
        <el-button @click="handleDeploy" type="success" :icon="Position">部署</el-button>
      </div>
    </div>

    <div class="designer-body">
      <div class="palette-panel">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索节点"
          :prefix-icon="Search"
          clearable
          size="small"
          class="search-input"
        />
        
        <el-collapse v-model="activeCollapse" class="palette-collapse">
          <el-collapse-item title="开始/结束事件" name="events">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(startEndEvents)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item title="任务" name="tasks">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(taskNodes)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', 'rect', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item title="网关" name="gateways">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(gatewayNodes)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', 'diamond', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item title="中间事件" name="intermediate">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(intermediateEvents)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', 'circle', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item title="边界事件" name="boundary">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(boundaryEvents)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', 'circle', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item title="容器" name="containers">
            <div class="palette-grid">
              <div
                v-for="item in filterNodes(containerNodes)"
                :key="item.type"
                class="palette-item"
                draggable="true"
                @dragstart="onDragStart($event, item.type)"
                @click="addElement(item.type)"
              >
                <div :class="['node-icon', 'rect', item.color]">
                  <el-icon><component :is="item.icon" /></el-icon>
                </div>
                <span>{{ item.name }}</span>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>

        <div class="quick-templates">
          <div class="template-title">快速模板</div>
          <div class="template-list">
            <el-button size="small" type="primary" plain @click="insertSimpleProcess">
              简单审批
            </el-button>
            <el-button size="small" type="success" plain @click="insertTwoLevelProcess">
              二级审批
            </el-button>
            <el-button size="small" type="warning" plain @click="insertThreeLevelProcess">
              三级审批
            </el-button>
            <el-button size="small" type="info" plain @click="insertParallelProcess">
              并行审批
            </el-button>
            <el-button size="small" type="danger" plain @click="insertExclusiveProcess">
              条件分支
            </el-button>
          </div>
        </div>
      </div>

      <div class="canvas-panel" ref="canvasPanel" @drop="onDrop" @dragover.prevent>
        <div ref="modelerContainer" class="modeler-container"></div>
      </div>

      <div class="properties-panel" v-show="selectedElement">
        <div class="panel-header">
          <el-icon><Setting /></el-icon>
          <span>属性配置</span>
          <el-button text @click="closePropertiesPanel" class="close-btn">
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
        
        <div class="panel-body" v-if="selectedElement">
          <el-collapse v-model="activePropertyCollapse">
            <el-collapse-item title="基本信息" name="basic">
              <el-form label-width="80px" size="small">
                <el-form-item label="节点ID">
                  <el-input v-model="elementId" disabled />
                </el-form-item>
                <el-form-item label="节点名称">
                  <el-input v-model="elementName" @blur="updateElementName" />
                </el-form-item>
                <el-form-item label="节点类型">
                  <el-tag>{{ getElementTypeLabel(selectedElement?.type) }}</el-tag>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item title="负责人设置" name="assignee" v-if="showAssigneeConfig">
              <el-form label-width="80px" size="small">
                <el-form-item label="审批类型">
                  <el-select v-model="assigneeType" @change="handleAssigneeTypeChange">
                    <el-option label="指定人员" value="user" />
                    <el-option label="指定角色" value="role" />
                    <el-option label="部门负责人" value="dept" />
                    <el-option label="发起人自己" value="self" />
                    <el-option label="表单字段" value="form" />
                    <el-option label="流程表达式" value="expression" />
                  </el-select>
                </el-form-item>
                
                <el-form-item label="审批人" v-if="assigneeType === 'user'">
                  <el-select v-model="assigneeUsers" multiple filterable placeholder="选择审批人">
                    <el-option
                      v-for="user in userList"
                      :key="user.id"
                      :label="user.realName"
                      :value="user.id"
                    />
                  </el-select>
                </el-form-item>
                
                <el-form-item label="审批角色" v-if="assigneeType === 'role'">
                  <el-select v-model="assigneeRoles" multiple filterable placeholder="选择角色">
                    <el-option
                      v-for="role in roleList"
                      :key="role.id"
                      :label="role.name"
                      :value="role.id"
                    />
                  </el-select>
                </el-form-item>
                
                <el-form-item label="表单字段" v-if="assigneeType === 'form'">
                  <el-select v-model="assigneeFormField" placeholder="选择表单字段">
                    <el-option label="审批人字段" value="approver" />
                    <el-option label="部门负责人字段" value="deptManager" />
                  </el-select>
                </el-form-item>
                
                <el-form-item label="表达式" v-if="assigneeType === 'expression'">
                  <el-input v-model="assigneeExpression" placeholder="如: ${approver}" />
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item title="表单配置" name="form" v-if="showFormConfig">
              <el-form label-width="80px" size="small">
                <el-form-item label="表单类型">
                  <el-select v-model="formType" @change="handleFormTypeChange">
                    <el-option label="内置表单" value="inner" />
                    <el-option label="关联表单" value="outer" />
                  </el-select>
                </el-form-item>
                <el-form-item label="选择表单" v-if="formType === 'outer'">
                  <el-select v-model="selectedForm" placeholder="选择关联表单">
                    <el-option label="合同审批表" value="contract" />
                    <el-option label="请假申请表" value="leave" />
                    <el-option label="报销申请表" value="expense" />
                  </el-select>
                </el-form-item>
                <el-form-item label="表单字段">
                  <div class="form-fields">
                    <el-tag
                      v-for="field in formFields"
                      :key="field"
                      closable
                      @close="removeFormField(field)"
                      class="field-tag"
                    >
                      {{ field }}
                    </el-tag>
                    <el-button size="small" text type="primary" @click="addFormField">
                      + 添加字段
                    </el-button>
                  </div>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item title="流转条件" name="condition" v-if="showConditionConfig">
              <el-form label-width="80px" size="small">
                <el-form-item label="条件类型">
                  <el-select v-model="conditionType">
                    <el-option label="表达式" value="expression" />
                    <el-option label="脚本" value="script" />
                  </el-select>
                </el-form-item>
                <el-form-item label="条件表达式" v-if="conditionType === 'expression'">
                  <el-input
                    v-model="conditionExpression"
                    type="textarea"
                    :rows="3"
                    placeholder="${amount > 10000}"
                  />
                </el-form-item>
                <el-form-item label="条件脚本" v-if="conditionType === 'script'">
                  <el-input
                    v-model="conditionScript"
                    type="textarea"
                    :rows="3"
                    placeholder="execution.getVariable('amount') > 10000"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" text size="small" @click="showConditionHelper = true">
                    条件编辑器
                  </el-button>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item title="多实例设置" name="multiInstance" v-if="showMultiInstanceConfig">
              <el-form label-width="80px" size="small">
                <el-form-item label="会签类型">
                  <el-select v-model="multiInstanceType">
                    <el-option label="非会签" value="none" />
                    <el-option label="并行会签" value="parallel" />
                    <el-option label="串行会签" value="sequential" />
                  </el-select>
                </el-form-item>
                <el-form-item label="完成条件" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="completionCondition" placeholder="如: ${nrOfCompletedInstances/nrOfInstances >= 0.5}" />
                </el-form-item>
                <el-form-item label="集合变量" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="collectionVariable" placeholder="如: assigneeList" />
                </el-form-item>
                <el-form-item label="元素变量" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="elementVariable" placeholder="如: assignee" />
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item title="执行监听器" name="listeners">
              <div class="listeners-list">
                <div v-for="(listener, index) in executionListeners" :key="index" class="listener-item">
                  <div class="listener-info">
                    <el-tag size="small">{{ listener.event }}</el-tag>
                    <span class="listener-class">{{ listener.class }}</span>
                  </div>
                  <el-button text type="danger" size="small" @click="removeListener(index)">
                    删除
                  </el-button>
                </div>
                <el-button size="small" type="primary" plain @click="addListener">
                  + 添加监听器
                </el-button>
              </div>
            </el-collapse-item>

            <el-collapse-item title="扩展属性" name="extensions">
              <div class="extensions-list">
                <div v-for="(ext, index) in extensionProperties" :key="index" class="extension-item">
                  <el-input v-model="ext.name" placeholder="属性名" size="small" />
                  <el-input v-model="ext.value" placeholder="属性值" size="small" />
                  <el-button text type="danger" size="small" @click="removeExtension(index)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
                <el-button size="small" type="primary" plain @click="addExtension">
                  + 添加属性
                </el-button>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>

        <div class="panel-empty" v-else>
          <el-empty description="请选择一个节点" :image-size="80" />
        </div>
      </div>
    </div>

    <el-dialog v-model="xmlPreviewVisible" title="BPMN XML 预览" width="70%" top="5vh">
      <div class="xml-toolbar">
        <el-button @click="copyXml" :icon="DocumentCopy">复制</el-button>
        <el-button @click="downloadXml" :icon="Download">下载</el-button>
      </div>
      <el-input
        v-model="xmlContent"
        type="textarea"
        :rows="25"
        readonly
        class="xml-content"
      />
    </el-dialog>

    <el-dialog v-model="validateDialogVisible" title="流程校验结果" width="500px">
      <div v-if="validationResults.length === 0">
        <el-result icon="success" title="校验通过" sub-title="流程定义符合BPMN规范" />
      </div>
      <div v-else>
        <el-alert type="warning" title="发现以下问题" :closable="false" show-icon />
        <div class="validation-errors">
          <div v-for="(error, index) in validationResults" :key="index" class="error-item">
            <el-icon color="#E6A23C"><WarningFilled /></el-icon>
            <span>{{ error }}</span>
          </div>
        </div>
      </div>
    </el-dialog>

    <el-dialog v-model="listenerDialogVisible" title="添加执行监听器" width="450px">
      <el-form label-width="80px" size="default">
        <el-form-item label="事件类型">
          <el-select v-model="newListener.event" placeholder="选择事件">
            <el-option label="开始" value="start" />
            <el-option label="结束" value="end" />
            <el-option label="执行" value="execution" />
          </el-select>
        </el-form-item>
        <el-form-item label="监听器类">
          <el-input v-model="newListener.class" placeholder="com.example.Listener" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="listenerDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAddListener">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowLeft, RefreshLeft, RefreshRight, ZoomIn, ZoomOut,
  VideoPlay, VideoPause, User, Cpu, Document, Switch, Plus,
  MoreFilled, FolderOpened, Warning, Setting, Close, Delete,
  CircleCheck, View, FolderChecked, Position, Edit, Search,
  Back, Right, Top, Bottom, Minus, DocumentCopy, Download,
  Timer, Bell, Connection, Promotion, ChatDotRound, Clock,
  WarningFilled, CircleClose, Finished
} from '@element-plus/icons-vue'
import BpmnJS from 'bpmn-js/lib/Modeler'
import 'bpmn-js/dist/assets/diagram-js.css'
import 'bpmn-js/dist/assets/bpmn-js.css'
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css'
import { getWorkflow, createWorkflow, updateWorkflow, convertAndDeployProcess } from '../api/index'

const route = useRoute()
const router = useRouter()
const workflowId = route.params.id || route.query.id

const canvasPanel = ref(null)
const modelerContainer = ref(null)
const modeler = ref(null)

const processName = ref('新流程')
const processKey = ref('')
const zoomLevel = ref(1)
const canUndo = ref(false)
const canRedo = ref(false)
const searchKeyword = ref('')
const activeCollapse = ref(['events', 'tasks', 'gateways'])
const activePropertyCollapse = ref(['basic'])

const selectedElement = ref(null)
const elementId = ref('')
const elementName = ref('')

const assigneeType = ref('user')
const assigneeUsers = ref([])
const assigneeRoles = ref([])
const assigneeFormField = ref('')
const assigneeExpression = ref('')
const userList = ref([
  { id: '1', realName: '张三' },
  { id: '2', realName: '李四' },
  { id: '3', realName: '王五' },
  { id: '4', realName: '赵六' }
])
const roleList = ref([
  { id: '1', name: '部门经理' },
  { id: '2', name: '财务经理' },
  { id: '3', name: '总经理' }
])

const formType = ref('inner')
const selectedForm = ref('')
const formFields = ref(['申请人', '申请部门', '申请时间'])

const conditionType = ref('expression')
const conditionExpression = ref('')
const conditionScript = ref('')

const multiInstanceType = ref('none')
const completionCondition = ref('')
const collectionVariable = ref('')
const elementVariable = ref('')

const executionListeners = ref([])
const extensionProperties = ref([])

const xmlPreviewVisible = ref(false)
const xmlContent = ref('')
const validateDialogVisible = ref(false)
const validationResults = ref([])
const listenerDialogVisible = ref(false)
const newListener = ref({ event: '', class: '' })

const startEndEvents = [
  { type: 'start', name: '开始事件', icon: 'VideoPlay', color: 'start-color' },
  { type: 'end', name: '结束事件', icon: 'VideoPause', color: 'end-color' },
  { type: 'endTerminate', name: '终止结束', icon: 'CircleClose', color: 'terminate-color' },
  { type: 'endCancel', name: '取消结束', icon: 'Warning', color: 'cancel-color' }
]

const taskNodes = [
  { type: 'userTask', name: '用户任务', icon: 'User', color: 'user-task-color' },
  { type: 'serviceTask', name: '服务任务', icon: 'Cpu', color: 'service-task-color' },
  { type: 'scriptTask', name: '脚本任务', icon: 'Document', color: 'script-task-color' },
  { type: 'businessRuleTask', name: '业务规则', icon: 'Connection', color: 'business-task-color' },
  { type: 'manualTask', name: '手工任务', icon: 'Edit', color: 'manual-task-color' },
  { type: 'receiveTask', name: '接收任务', icon: 'Promotion', color: 'receive-task-color' },
  { type: 'sendTask', name: '发送任务', icon: 'ChatDotRound', color: 'send-task-color' }
]

const gatewayNodes = [
  { type: 'exclusiveGateway', name: '排他网关', icon: 'Switch', color: 'exclusive-color' },
  { type: 'parallelGateway', name: '并行网关', icon: 'Plus', color: 'parallel-color' },
  { type: 'inclusiveGateway', name: '包容网关', icon: 'MoreFilled', color: 'inclusive-color' },
  { type: 'eventBasedGateway', name: '事件网关', icon: 'Connection', color: 'event-gateway-color' }
]

const intermediateEvents = [
  { type: 'intermediateTimer', name: '定时器', icon: 'Timer', color: 'timer-color' },
  { type: 'intermediateMessage', name: '消息事件', icon: 'Promotion', color: 'message-color' },
  { type: 'intermediateSignal', name: '信号事件', icon: 'Bell', color: 'signal-color' }
]

const boundaryEvents = [
  { type: 'boundaryTimer', name: '边界定时器', icon: 'Clock', color: 'boundary-timer-color' },
  { type: 'boundaryMessage', name: '边界消息', icon: 'Promotion', color: 'boundary-message-color' },
  { type: 'boundaryError', name: '边界错误', icon: 'Warning', color: 'boundary-error-color' },
  { type: 'boundarySignal', name: '边界信号', icon: 'Bell', color: 'boundary-signal-color' }
]

const containerNodes = [
  { type: 'subProcess', name: '子流程', icon: 'FolderOpened', color: 'sub-process-color' },
  { type: 'eventSubProcess', name: '事件子流程', icon: 'Warning', color: 'event-sub-color' },
  { type: 'callActivity', name: '调用活动', icon: 'Connection', color: 'call-activity-color' },
  { type: 'transaction', name: '事务', icon: 'Finished', color: 'transaction-color' }
]

const filterNodes = (nodes) => {
  if (!searchKeyword.value) return nodes
  return nodes.filter(n => n.name.includes(searchKeyword.value))
}

const showAssigneeConfig = computed(() => {
  return selectedElement.value?.type === 'bpmn:UserTask'
})

const showFormConfig = computed(() => {
  return ['bpmn:UserTask', 'bpmn:StartEvent'].includes(selectedElement.value?.type)
})

const showConditionConfig = computed(() => {
  return selectedElement.value?.type === 'bpmn:SequenceFlow'
})

const showMultiInstanceConfig = computed(() => {
  return ['bpmn:UserTask', 'bpmn:ServiceTask', 'bpmn:ScriptTask'].includes(selectedElement.value?.type)
})

const getElementTypeLabel = (type) => {
  const labels = {
    'bpmn:StartEvent': '开始事件',
    'bpmn:EndEvent': '结束事件',
    'bpmn:UserTask': '用户任务',
    'bpmn:ServiceTask': '服务任务',
    'bpmn:ScriptTask': '脚本任务',
    'bpmn:ExclusiveGateway': '排他网关',
    'bpmn:ParallelGateway': '并行网关',
    'bpmn:InclusiveGateway': '包容网关',
    'bpmn:SequenceFlow': '顺序流',
    'bpmn:SubProcess': '子流程'
  }
  return labels[type] || type
}

const initModeler = async () => {
  modeler.value = new BpmnJS({
    container: modelerContainer.value,
    keyboard: { bindTo: document }
  })

  modeler.value.on('selection.changed', (event) => {
    const selection = event.newSelection
    if (selection.length === 1) {
      selectedElement.value = selection[0]
      elementId.value = selection[0].id
      elementName.value = selection[0].businessObject?.name || ''
    } else {
      selectedElement.value = null
    }
  })

  modeler.value.on('commandStack.changed', () => {
    canUndo.value = modeler.value.get('commandStack').canUndo()
    canRedo.value = modeler.value.get('commandStack').canRedo()
  })

  modeler.value.on('canvas.viewbox.changed', (event) => {
    zoomLevel.value = event.viewbox.scale
  })

  if (workflowId) {
    await loadProcess()
  } else {
    await createNewProcess()
  }
}

const createNewProcess = async () => {
  processKey.value = 'Process_' + Date.now().toString(36)
  const xml = getDefaultXml(processKey.value, processName.value)
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

const getDefaultXml = (key, name) => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
  id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${key}" name="${name}" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
    <bpmn:endEvent id="EndEvent_1" name="结束" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${key}">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="160" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1">
        <dc:Bounds x="350" y="160" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1">
        <di:waypoint x="216" y="178" />
        <di:waypoint x="350" y="178" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
}

const loadProcess = async () => {
  try {
    const res = await getWorkflow(workflowId)
    const process = res.data || res
    processName.value = process.name || '未命名流程'
    processKey.value = process.key || ''
    if (process.xml) {
      await modeler.value.importXML(process.xml)
    } else {
      await createNewProcess()
    }
    modeler.value.get('canvas').zoom('fit-viewport')
  } catch (error) {
    console.error('加载流程失败:', error)
    await createNewProcess()
  }
}

const onDragStart = (event, type) => {
  event.dataTransfer.setData('elementType', type)
  event.dataTransfer.effectAllowed = 'move'
}

const onDrop = async (event) => {
  const type = event.dataTransfer.getData('elementType')
  if (type) {
    await addElement(type)
  }
}

const addElement = async (type) => {
  const elementFactory = modeler.value.get('elementFactory')
  const create = modeler.value.get('create')
  const canvas = modeler.value.get('canvas')
  const viewbox = canvas.viewbox()
  const x = viewbox.x + viewbox.width / 2 - 50
  const y = viewbox.y + viewbox.height / 2 - 30

  let shape
  const typeMap = {
    'start': 'bpmn:StartEvent',
    'end': 'bpmn:EndEvent',
    'endTerminate': 'bpmn:EndEvent',
    'endCancel': 'bpmn:EndEvent',
    'userTask': 'bpmn:UserTask',
    'serviceTask': 'bpmn:ServiceTask',
    'scriptTask': 'bpmn:ScriptTask',
    'businessRuleTask': 'bpmn:BusinessRuleTask',
    'manualTask': 'bpmn:ManualTask',
    'receiveTask': 'bpmn:ReceiveTask',
    'sendTask': 'bpmn:SendTask',
    'exclusiveGateway': 'bpmn:ExclusiveGateway',
    'parallelGateway': 'bpmn:ParallelGateway',
    'inclusiveGateway': 'bpmn:InclusiveGateway',
    'eventBasedGateway': 'bpmn:EventBasedGateway',
    'intermediateTimer': 'bpmn:IntermediateCatchEvent',
    'intermediateMessage': 'bpmn:IntermediateCatchEvent',
    'intermediateSignal': 'bpmn:IntermediateCatchEvent',
    'subProcess': 'bpmn:SubProcess',
    'eventSubProcess': 'bpmn:SubProcess',
    'callActivity': 'bpmn:CallActivity',
    'transaction': 'bpmn:Transaction'
  }

  const bpmnType = typeMap[type]
  if (!bpmnType) return

  const isTask = bpmnType.includes('Task')
  const isGateway = bpmnType.includes('Gateway')
  const isEvent = bpmnType.includes('Event') || bpmnType.includes('CatchEvent')
  const isSubProcess = bpmnType.includes('SubProcess') || bpmnType.includes('Transaction') || bpmnType === 'bpmn:CallActivity'

  if (isTask) {
    shape = elementFactory.createShape({ type: bpmnType, x, y, width: 100, height: 80 })
  } else if (isGateway) {
    shape = elementFactory.createShape({ type: bpmnType, x, y, width: 50, height: 50 })
  } else if (isEvent) {
    shape = elementFactory.createShape({ type: bpmnType, x, y })
  } else if (isSubProcess) {
    shape = elementFactory.createShape({ type: bpmnType, x, y, width: 200, height: 150 })
  } else {
    shape = elementFactory.createShape({ type: bpmnType, x, y })
  }

  if (shape) {
    create.start(null, shape)
  }
}

const updateElementName = () => {
  if (!selectedElement.value || !modeler.value) return
  const modeling = modeler.value.get('modeling')
  modeling.updateProperties(selectedElement.value, { name: elementName.value })
}

const closePropertiesPanel = () => {
  selectedElement.value = null
  const selection = modeler.value.get('selection')
  selection.clear()
}

const handleAssigneeTypeChange = () => {
  assigneeUsers.value = []
  assigneeRoles.value = []
  assigneeFormField.value = ''
  assigneeExpression.value = ''
}

const handleFormTypeChange = () => {
  selectedForm.value = ''
}

const removeFormField = (field) => {
  formFields.value = formFields.value.filter(f => f !== field)
}

const addFormField = () => {
  ElMessage.info('表单字段选择器开发中')
}

const addListener = () => {
  listenerDialogVisible.value = true
}

const confirmAddListener = () => {
  if (newListener.value.event && newListener.value.class) {
    executionListeners.value.push({ ...newListener.value })
    newListener.value = { event: '', class: '' }
    listenerDialogVisible.value = false
  }
}

const removeListener = (index) => {
  executionListeners.value.splice(index, 1)
}

const addExtension = () => {
  extensionProperties.value.push({ name: '', value: '' })
}

const removeExtension = (index) => {
  extensionProperties.value.splice(index, 1)
}

const handleBack = () => router.back()

const handleUndo = () => modeler.value.get('commandStack').undo()
const handleRedo = () => modeler.value.get('commandStack').redo()
const handleZoomIn = () => modeler.value.get('canvas').zoom(zoomLevel.value * 1.2)
const handleZoomOut = () => modeler.value.get('canvas').zoom(zoomLevel.value / 1.2)
const handleZoomReset = () => modeler.value.get('canvas').zoom('fit-viewport')

const handleAlignLeft = () => ElMessage.info('对齐功能开发中')
const handleAlignCenter = () => ElMessage.info('对齐功能开发中')
const handleAlignRight = () => ElMessage.info('对齐功能开发中')
const handleAlignTop = () => ElMessage.info('对齐功能开发中')
const handleAlignBottom = () => ElMessage.info('对齐功能开发中')

const handleValidate = async () => {
  validationResults.value = []
  const elementRegistry = modeler.value.get('elementRegistry')
  const elements = elementRegistry.filter(e => e.parent)
  
  const startEvents = elements.filter(e => e.type === 'bpmn:StartEvent')
  const endEvents = elements.filter(e => e.type === 'bpmn:EndEvent')
  
  if (startEvents.length === 0) validationResults.value.push('流程至少需要一个开始事件')
  if (endEvents.length === 0) validationResults.value.push('流程至少需要一个结束事件')
  
  elements.forEach(element => {
    if (element.type === 'bpmn:SequenceFlow') return
    const incoming = element.incoming || []
    const outgoing = element.outgoing || []
    if (element.type !== 'bpmn:StartEvent' && incoming.length === 0) {
      validationResults.value.push(`节点 "${element.name || element.id}" 没有入口连线`)
    }
    if (element.type !== 'bpmn:EndEvent' && outgoing.length === 0) {
      validationResults.value.push(`节点 "${element.name || element.id}" 没有出口连线`)
    }
  })
  
  validateDialogVisible.value = true
}

const handlePreview = async () => {
  const { xml } = await modeler.value.saveXML({ format: true })
  xmlContent.value = xml
  xmlPreviewVisible.value = true
}

const copyXml = async () => {
  await navigator.clipboard.writeText(xmlContent.value)
  ElMessage.success('已复制到剪贴板')
}

const downloadXml = () => {
  const blob = new Blob([xmlContent.value], { type: 'application/xml' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${processKey.value}.bpmn`
  a.click()
  URL.revokeObjectURL(url)
}

const handleSave = async () => {
  try {
    const { xml } = await modeler.value.saveXML({ format: true })
    const data = { name: processName.value, key: processKey.value, xml }
    
    if (workflowId) {
      await updateWorkflow(workflowId, data)
      ElMessage.success('保存成功')
    } else {
      const res = await createWorkflow(data)
      ElMessage.success('创建成功')
      router.replace(`/workflow/designer/${res.data.id}`)
    }
  } catch (error) {
    ElMessage.error('保存失败: ' + error.message)
  }
}

const handleDeploy = async () => {
  try {
    const { xml } = await modeler.value.saveXML({ format: true })
    await convertAndDeployProcess({
      processKey: processKey.value,
      processName: processName.value,
      xml
    })
    ElMessage.success('部署成功')
  } catch (error) {
    ElMessage.error('部署失败: ' + error.message)
  }
}

const handleProcessNameChange = () => {
  if (modeler.value) {
    const modeling = modeler.value.get('modeling')
    const elementRegistry = modeler.value.get('elementRegistry')
    const process = elementRegistry.get('process')
    if (process) modeling.updateProperties(process, { name: processName.value })
  }
}

const insertSimpleProcess = async () => {
  const xml = getDefaultXml(processKey.value, processName.value)
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

const insertTwoLevelProcess = async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${processKey.value}" name="${processName.value}" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
    <bpmn:userTask id="Task_1" name="部门审批" />
    <bpmn:userTask id="Task_2" name="总经理审批" />
    <bpmn:endEvent id="EndEvent_1" name="结束" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="Task_2" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${processKey.value}">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="100" y="100" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1"><dc:Bounds x="180" y="78" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2"><dc:Bounds x="330" y="78" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1"><dc:Bounds x="480" y="100" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1"><di:waypoint x="136" y="118" /><di:waypoint x="180" y="118" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2"><di:waypoint x="280" y="118" /><di:waypoint x="330" y="118" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3"><di:waypoint x="430" y="118" /><di:waypoint x="480" y="118" /></bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

const insertThreeLevelProcess = async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${processKey.value}" name="${processName.value}" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
    <bpmn:userTask id="Task_1" name="部门审批" />
    <bpmn:userTask id="Task_2" name="财务审批" />
    <bpmn:userTask id="Task_3" name="总经理审批" />
    <bpmn:endEvent id="EndEvent_1" name="结束" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="Task_2" targetRef="Task_3" />
    <bpmn:sequenceFlow id="Flow_4" sourceRef="Task_3" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${processKey.value}">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="80" y="100" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1"><dc:Bounds x="160" y="78" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2"><dc:Bounds x="300" y="78" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_3_di" bpmnElement="Task_3"><dc:Bounds x="440" y="78" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1"><dc:Bounds x="580" y="100" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1"><di:waypoint x="116" y="118" /><di:waypoint x="160" y="118" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2"><di:waypoint x="260" y="118" /><di:waypoint x="300" y="118" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3"><di:waypoint x="400" y="118" /><di:waypoint x="440" y="118" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4"><di:waypoint x="540" y="118" /><di:waypoint x="580" y="118" /></bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

const insertParallelProcess = async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${processKey.value}" name="${processName.value}" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
    <bpmn:parallelGateway id="Gateway_1" name="并行分裂" />
    <bpmn:userTask id="Task_1" name="财务审批" />
    <bpmn:userTask id="Task_2" name="法务审批" />
    <bpmn:parallelGateway id="Gateway_2" name="并行汇合" />
    <bpmn:endEvent id="EndEvent_1" name="结束" />
    <bpmn:sequenceFlow id="Flow_0" sourceRef="StartEvent_1" targetRef="Gateway_1" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="Gateway_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Gateway_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="Task_1" targetRef="Gateway_2" />
    <bpmn:sequenceFlow id="Flow_4" sourceRef="Task_2" targetRef="Gateway_2" />
    <bpmn:sequenceFlow id="Flow_5" sourceRef="Gateway_2" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${processKey.value}">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="100" y="118" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="Gateway_1"><dc:Bounds x="185" y="111" width="50" height="50" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1"><dc:Bounds x="280" y="50" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2"><dc:Bounds x="280" y="160" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_2_di" bpmnElement="Gateway_2"><dc:Bounds x="430" y="111" width="50" height="50" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1"><dc:Bounds x="530" y="118" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_0_di" bpmnElement="Flow_0"><di:waypoint x="136" y="136" /><di:waypoint x="185" y="136" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1"><di:waypoint x="210" y="111" /><di:waypoint x="210" y="90" /><di:waypoint x="280" y="90" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2"><di:waypoint x="210" y="161" /><di:waypoint x="210" y="200" /><di:waypoint x="280" y="200" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3"><di:waypoint x="380" y="90" /><di:waypoint x="455" y="90" /><di:waypoint x="455" y="111" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4"><di:waypoint x="380" y="200" /><di:waypoint x="455" y="200" /><di:waypoint x="455" y="161" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5"><di:waypoint x="480" y="136" /><di:waypoint x="530" y="136" /></bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

const insertExclusiveProcess = async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${processKey.value}" name="${processName.value}" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
    <bpmn:userTask id="Task_1" name="提交申请" />
    <bpmn:exclusiveGateway id="Gateway_1" name="金额判断" />
    <bpmn:userTask id="Task_2" name="部门审批" />
    <bpmn:userTask id="Task_3" name="总经理审批" />
    <bpmn:endEvent id="EndEvent_1" name="结束" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Gateway_1" />
    <bpmn:sequenceFlow id="Flow_3" name="金额<=10000" sourceRef="Gateway_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_4" name="金额>10000" sourceRef="Gateway_1" targetRef="Task_3" />
    <bpmn:sequenceFlow id="Flow_5" sourceRef="Task_2" targetRef="EndEvent_1" />
    <bpmn:sequenceFlow id="Flow_6" sourceRef="Task_3" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="${processKey.value}">
      <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="80" y="118" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1"><dc:Bounds x="160" y="96" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="Gateway_1"><dc:Bounds x="320" y="111" width="50" height="50" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2"><dc:Bounds x="430" y="50" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_3_di" bpmnElement="Task_3"><dc:Bounds x="430" y="160" width="100" height="80" /></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1"><dc:Bounds x="580" y="118" width="36" height="36" /></bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1"><di:waypoint x="116" y="136" /><di:waypoint x="160" y="136" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2"><di:waypoint x="260" y="136" /><di:waypoint x="320" y="136" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3"><di:waypoint x="370" y="111" /><di:waypoint x="480" y="90" /><di:waypoint x="480" y="130" /><di:waypoint x="580" y="136" /></bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4"><di:waypoint x="370" y="161" /><di:waypoint x="480" y="200" /><di:waypoint x="480" y="154" /><di:waypoint x="580" y="136" /></bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  await modeler.value.importXML(xml)
  modeler.value.get('canvas').zoom('fit-viewport')
}

onMounted(() => initModeler())
onBeforeUnmount(() => modeler.value?.destroy())
</script>

<style scoped>
.workflow-designer {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
}

.designer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.header-left, .header-center, .header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.process-name-input {
  width: 180px;
}

.zoom-btn {
  min-width: 60px;
  cursor: default;
}

.designer-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.palette-panel {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.search-input {
  margin: 12px;
  width: calc(100% - 24px);
}

.palette-collapse {
  flex: 1;
  overflow-y: auto;
  border: none;
}

.palette-collapse :deep(.el-collapse-item__header) {
  padding: 0 12px;
  font-weight: 500;
  font-size: 13px;
  background: #fafafa;
}

.palette-collapse :deep(.el-collapse-item__content) {
  padding: 8px 12px;
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.palette-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 6px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.palette-item:hover {
  background: #f5f7fa;
  border-color: #e4e7ed;
}

.palette-item:active {
  background: #ecf5ff;
  border-color: #409eff;
}

.palette-item span {
  font-size: 11px;
  color: #606266;
  margin-top: 4px;
}

.node-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
}

.node-icon.rect {
  border-radius: 4px;
}

.node-icon.diamond {
  transform: rotate(45deg);
  width: 24px;
  height: 24px;
}

.node-icon.diamond .el-icon {
  transform: rotate(-45deg);
  font-size: 12px;
}

.node-icon.circle {
  border-radius: 50%;
}

.start-color { background: #52c41a; }
.end-color { background: #ff4d4f; }
.terminate-color { background: #722ed1; }
.cancel-color { background: #fa8c16; }
.user-task-color { background: #1890ff; }
.service-task-color { background: #faad14; }
.script-task-color { background: #722ed1; }
.business-task-color { background: #13c2c2; }
.manual-task-color { background: #eb2f96; }
.receive-task-color { background: #fa8c16; }
.send-task-color { background: #52c41a; }
.exclusive-color { background: #faad14; }
.parallel-color { background: #722ed1; }
.inclusive-color { background: #eb2f96; }
.event-gateway-color { background: #13c2c2; }
.timer-color { background: #faad14; }
.message-color { background: #1890ff; }
.signal-color { background: #722ed1; }
.boundary-timer-color { background: #faad14; }
.boundary-message-color { background: #1890ff; }
.boundary-error-color { background: #ff4d4f; }
.boundary-signal-color { background: #722ed1; }
.sub-process-color { background: #13c2c2; }
.event-sub-color { background: #fa8c16; }
.call-activity-color { background: #1890ff; }
.transaction-color { background: #722ed1; }

.quick-templates {
  padding: 12px;
  border-top: 1px solid #e8e8e8;
}

.template-title {
  font-size: 13px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 8px;
}

.template-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.canvas-panel {
  flex: 1;
  background: #fafafa;
  position: relative;
  overflow: hidden;
}

.modeler-container {
  width: 100%;
  height: 100%;
}

:deep(.djs-palette) {
  display: none !important;
}

:deep(.bjs-powered-by) {
  display: none !important;
}

:deep(.djs-container) {
  background: #fff;
}

.properties-panel {
  width: 320px;
  background: #fff;
  border-left: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e8e8e8;
  font-weight: 500;
  font-size: 14px;
  gap: 8px;
}

.panel-header .close-btn {
  margin-left: auto;
}

.panel-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 12px;
}

.panel-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-fields {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.field-tag {
  margin: 0;
}

.listeners-list, .extensions-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.listener-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
}

.listener-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.listener-class {
  font-size: 12px;
  color: #606266;
}

.extension-item {
  display: flex;
  gap: 8px;
  align-items: center;
}

.extension-item .el-input {
  flex: 1;
}

.xml-toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.xml-content {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 12px;
}

.validation-errors {
  margin-top: 16px;
  max-height: 300px;
  overflow-y: auto;
}

.error-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 13px;
}

.error-item:last-child {
  border-bottom: none;
}
</style>
