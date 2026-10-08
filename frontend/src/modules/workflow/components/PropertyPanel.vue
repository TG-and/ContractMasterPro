<template>
  <div class="enhanced-property-panel">
    <div class="panel-header">
      <div class="header-left">
        <el-icon class="element-icon" :style="{ color: elementColor }">
          <component :is="elementIcon" />
        </el-icon>
        <span class="element-title">{{ elementTitle }}</span>
      </div>
      <el-button type="danger" size="small" text @click="handleDelete">
        <el-icon><Delete /></el-icon>
        删除
      </el-button>
    </div>

    <el-scrollbar class="panel-body">
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="90px"
        size="small"
        @submit.prevent
      >
        <el-collapse v-model="activeCollapse">
          <el-collapse-item title="基本信息" name="basic">
            <el-form-item label="ID" prop="id">
              <el-input v-model="formData.id" disabled placeholder="自动生成" />
            </el-form-item>
            <el-form-item label="名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入名称" @blur="handleNameChange" />
            </el-form-item>
            <el-form-item label="描述" prop="description">
              <el-input
                v-model="formData.description"
                type="textarea"
                :rows="2"
                placeholder="请输入描述"
                @blur="handleDescriptionChange"
              />
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isTask" title="任务配置" name="task">
            <el-form-item label="任务类型" prop="taskType">
              <el-select v-model="formData.taskType" placeholder="请选择任务类型" style="width: 100%" @change="handleTaskTypeChange">
                <el-option label="用户任务" value="userTask">
                  <el-icon><User /></el-icon>
                  <span>用户任务</span>
                </el-option>
                <el-option label="服务任务" value="serviceTask">
                  <el-icon><Cpu /></el-icon>
                  <span>服务任务</span>
                </el-option>
                <el-option label="脚本任务" value="scriptTask">
                  <el-icon><Document /></el-icon>
                  <span>脚本任务</span>
                </el-option>
                <el-option label="业务规则任务" value="businessRuleTask">
                  <el-icon><Grid /></el-icon>
                  <span>业务规则任务</span>
                </el-option>
              </el-select>
            </el-form-item>

            <template v-if="formData.taskType === 'userTask'">
              <el-form-item label="审批人类型" prop="assigneeType">
                <el-radio-group v-model="formData.assigneeType" @change="handleAssigneeTypeChange">
                  <el-radio value="user">指定用户</el-radio>
                  <el-radio value="role">指定角色</el-radio>
                  <el-radio value="expression">表达式</el-radio>
                </el-radio-group>
              </el-form-item>

              <el-form-item v-if="formData.assigneeType === 'user'" label="选择用户" prop="assigneeUsers">
                <el-select
                  v-model="formData.assigneeUsers"
                  multiple
                  filterable
                  placeholder="请选择用户"
                  style="width: 100%"
                  @change="handleAssigneeChange"
                >
                  <el-option
                    v-for="user in userList"
                    :key="user.id"
                    :label="user.realName || user.username"
                    :value="user.id"
                  />
                </el-select>
              </el-form-item>

              <el-form-item v-if="formData.assigneeType === 'role'" label="选择角色" prop="assigneeRoles">
                <el-select
                  v-model="formData.assigneeRoles"
                  multiple
                  filterable
                  placeholder="请选择角色"
                  style="width: 100%"
                  @change="handleAssigneeChange"
                >
                  <el-option
                    v-for="role in roleList"
                    :key="role.id"
                    :label="role.name"
                    :value="role.code"
                  />
                </el-select>
              </el-form-item>

              <el-form-item v-if="formData.assigneeType === 'expression'" label="表达式" prop="assigneeExpression">
                <el-input
                  v-model="formData.assigneeExpression"
                  placeholder="${initiator}"
                  @blur="handleAssigneeChange"
                />
                <div class="form-tip">支持变量: ${initiator}, ${manager}, ${dept}</div>
              </el-form-item>

              <el-divider content-position="left">多实例配置</el-divider>

              <el-form-item label="多实例类型" prop="multiInstanceType">
                <el-radio-group v-model="formData.multiInstanceType" @change="handleMultiInstanceChange">
                  <el-radio value="none">无</el-radio>
                  <el-radio value="parallel">并行</el-radio>
                  <el-radio value="sequential">串行</el-radio>
                </el-radio-group>
              </el-form-item>

              <template v-if="formData.multiInstanceType !== 'none'">
                <el-form-item label="集合" prop="collection">
                  <el-input
                    v-model="formData.collection"
                    placeholder="${userList}"
                    @blur="handleMultiInstanceChange"
                  />
                </el-form-item>
                <el-form-item label="元素变量" prop="elementVariable">
                  <el-input
                    v-model="formData.elementVariable"
                    placeholder="assignee"
                    @blur="handleMultiInstanceChange"
                  />
                </el-form-item>
                <el-form-item label="完成条件" prop="completionCondition">
                  <el-input
                    v-model="formData.completionCondition"
                    placeholder="${nrOfCompletedInstances >= 1}"
                    @blur="handleMultiInstanceChange"
                  />
                  <div class="form-tip">内置变量: nrOfInstances, nrOfActiveInstances, nrOfCompletedInstances</div>
                </el-form-item>
              </template>
            </template>

            <template v-if="formData.taskType === 'serviceTask'">
              <el-form-item label="实现方式" prop="implementationType">
                <el-radio-group v-model="formData.implementationType">
                  <el-radio value="class">Java类</el-radio>
                  <el-radio value="expression">表达式</el-radio>
                  <el-radio value="delegateExpression">代理表达式</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'class'" label="Java类" prop="className">
                <el-input v-model="formData.className" placeholder="com.example.ServiceTask" @blur="handleImplementationChange" />
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'expression'" label="表达式" prop="expression">
                <el-input v-model="formData.expression" placeholder="${service.execute()}" @blur="handleImplementationChange" />
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'delegateExpression'" label="代理表达式" prop="delegateExpression">
                <el-input v-model="formData.delegateExpression" placeholder="${serviceTask}" @blur="handleImplementationChange" />
              </el-form-item>
            </template>

            <template v-if="formData.taskType === 'scriptTask'">
              <el-form-item label="脚本格式" prop="scriptFormat">
                <el-select v-model="formData.scriptFormat" style="width: 100%" @change="handleScriptChange">
                  <el-option label="JavaScript" value="javascript" />
                  <el-option label="Groovy" value="groovy" />
                  <el-option label="JUEL" value="juel" />
                </el-select>
              </el-form-item>
              <el-form-item label="脚本内容" prop="script">
                <el-input
                  v-model="formData.script"
                  type="textarea"
                  :rows="4"
                  placeholder="execution.setVariable('result', 'success');"
                  @blur="handleScriptChange"
                />
              </el-form-item>
              <el-form-item label="结果变量" prop="resultVariable">
                <el-input v-model="formData.resultVariable" placeholder="result" @blur="handleScriptChange" />
              </el-form-item>
            </template>

            <el-divider content-position="left">其他配置</el-divider>
            
            <el-form-item label="优先级" prop="priority">
              <el-slider v-model="formData.priority" :min="0" :max="100" show-input @change="handlePriorityChange" />
            </el-form-item>
            <el-form-item label="到期时间" prop="dueDate">
              <el-input v-model="formData.dueDate" placeholder="P3D (3天) 或 ${dueDate}" @blur="handleDueDateChange" />
              <div class="form-tip">ISO 8601格式: P3D (3天), PT8H (8小时)</div>
            </el-form-item>
            <el-form-item label="表单Key" prop="formKey">
              <el-input v-model="formData.formKey" placeholder="form:approval" @blur="handleFormKeyChange" />
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isGateway" title="网关配置" name="gateway">
            <el-form-item label="网关类型" prop="gatewayType">
              <el-select v-model="formData.gatewayType" placeholder="请选择网关类型" style="width: 100%" @change="handleGatewayTypeChange">
                <el-option label="排他网关 (XOR)" value="exclusiveGateway">
                  <div class="option-content">
                    <span>排他网关 (XOR)</span>
                    <span class="option-desc">只选择一条路径执行</span>
                  </div>
                </el-option>
                <el-option label="并行网关 (AND)" value="parallelGateway">
                  <div class="option-content">
                    <span>并行网关 (AND)</span>
                    <span class="option-desc">所有路径同时执行</span>
                  </div>
                </el-option>
                <el-option label="包容网关 (OR)" value="inclusiveGateway">
                  <div class="option-content">
                    <span>包容网关 (OR)</span>
                    <span class="option-desc">选择一条或多条路径执行</span>
                  </div>
                </el-option>
                <el-option label="事件网关" value="eventBasedGateway">
                  <div class="option-content">
                    <span>事件网关</span>
                    <span class="option-desc">基于事件选择路径</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="默认路径" prop="defaultFlow">
              <el-select v-model="formData.defaultFlow" placeholder="请选择默认路径" style="width: 100%" clearable @change="handleDefaultFlowChange">
                <el-option
                  v-for="flow in outgoingFlows"
                  :key="flow.id"
                  :label="flow.name || flow.id"
                  :value="flow.id"
                />
              </el-select>
              <div class="form-tip">当所有条件都不满足时执行的路径</div>
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isSequenceFlow" title="连线配置" name="flow">
            <el-form-item label="条件类型" prop="conditionType">
              <el-radio-group v-model="formData.conditionType" @change="handleConditionTypeChange">
                <el-radio value="none">无条件</el-radio>
                <el-radio value="expression">表达式</el-radio>
                <el-radio value="script">脚本</el-radio>
              </el-radio-group>
            </el-form-item>

            <template v-if="formData.conditionType === 'expression'">
              <el-form-item label="条件表达式" prop="conditionExpression">
                <el-input
                  v-model="formData.conditionExpression"
                  type="textarea"
                  :rows="3"
                  placeholder="${amount > 10000}"
                  @blur="handleConditionChange"
                />
                <div class="form-tip">支持变量: ${amount}, ${type}, ${status}</div>
              </el-form-item>
            </template>

            <template v-if="formData.conditionType === 'script'">
              <el-form-item label="脚本格式" prop="conditionScriptFormat">
                <el-select v-model="formData.conditionScriptFormat" style="width: 100%" @change="handleConditionChange">
                  <el-option label="JavaScript" value="javascript" />
                  <el-option label="Groovy" value="groovy" />
                </el-select>
              </el-form-item>
              <el-form-item label="条件脚本" prop="conditionScript">
                <el-input
                  v-model="formData.conditionScript"
                  type="textarea"
                  :rows="4"
                  placeholder="return amount > 10000;"
                  @blur="handleConditionChange"
                />
              </el-form-item>
            </template>
          </el-collapse-item>

          <el-collapse-item v-if="isEvent" title="事件配置" name="event">
            <el-form-item label="事件类型" prop="eventType">
              <el-select v-model="formData.eventType" placeholder="请选择事件类型" style="width: 100%" @change="handleEventTypeChange">
                <el-option label="定时器事件" value="timerEventDefinition" />
                <el-option label="消息事件" value="messageEventDefinition" />
                <el-option label="信号事件" value="signalEventDefinition" />
                <el-option label="错误事件" value="errorEventDefinition" />
                <el-option label="终止事件" value="terminateEventDefinition" />
              </el-select>
            </el-form-item>

            <template v-if="formData.eventType === 'timerEventDefinition'">
              <el-form-item label="定时类型" prop="timerType">
                <el-radio-group v-model="formData.timerType" @change="handleTimerChange">
                  <el-radio value="timeDate">指定时间</el-radio>
                  <el-radio value="timeDuration">持续时间</el-radio>
                  <el-radio value="timeCycle">循环周期</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="定时表达式" prop="timerValue">
                <el-input v-model="formData.timerValue" placeholder="P3D 或 ${deadline}" @blur="handleTimerChange" />
                <div class="form-tip">ISO 8601格式: 2024-12-31T23:59:59, P3D, R5/P1D</div>
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'messageEventDefinition'">
              <el-form-item label="消息名称" prop="messageName">
                <el-input v-model="formData.messageName" placeholder="请输入消息名称" @blur="handleMessageChange" />
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'signalEventDefinition'">
              <el-form-item label="信号名称" prop="signalName">
                <el-input v-model="formData.signalName" placeholder="请输入信号名称" @blur="handleSignalChange" />
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'errorEventDefinition'">
              <el-form-item label="错误代码" prop="errorCode">
                <el-input v-model="formData.errorCode" placeholder="请输入错误代码" @blur="handleErrorChange" />
              </el-form-item>
            </template>
          </el-collapse-item>

          <el-collapse-item title="执行监听器" name="listeners">
            <div class="listeners-container">
              <div v-for="(listener, index) in formData.executionListeners" :key="index" class="listener-item">
                <div class="listener-header">
                  <span class="listener-name">{{ listener.className || listener.expression }}</span>
                  <el-button type="danger" size="small" text @click="removeListener(index)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
                <div class="listener-event">{{ listener.event }}</div>
              </div>
              <el-button size="small" type="primary" plain @click="addListener">
                <el-icon><Plus /></el-icon>
                添加监听器
              </el-button>
            </div>
          </el-collapse-item>

          <el-collapse-item title="扩展属性" name="extensions">
            <div class="extensions-container">
              <div v-for="(ext, index) in formData.extensions" :key="index" class="extension-item">
                <el-input v-model="ext.name" placeholder="属性名" style="width: 120px" />
                <el-input v-model="ext.value" placeholder="属性值" style="flex: 1" />
                <el-button type="danger" size="small" text @click="removeExtension(index)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
              <el-button size="small" type="primary" plain @click="addExtension">
                <el-icon><Plus /></el-icon>
                添加属性
              </el-button>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-form>
    </el-scrollbar>

    <el-dialog v-model="listenerDialogVisible" title="配置执行监听器" width="500px">
      <el-form :model="currentListener" label-width="100px" size="small">
        <el-form-item label="事件类型">
          <el-select v-model="currentListener.event" style="width: 100%">
            <el-option label="开始" value="start" />
            <el-option label="结束" value="end" />
            <el-option label="执行" value="take" />
          </el-select>
        </el-form-item>
        <el-form-item label="实现方式">
          <el-radio-group v-model="currentListener.implementationType">
            <el-radio value="class">Java类</el-radio>
            <el-radio value="expression">表达式</el-radio>
            <el-radio value="delegateExpression">代理表达式</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'class'" label="Java类">
          <el-input v-model="currentListener.className" placeholder="com.example.Listener" />
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'expression'" label="表达式">
          <el-input v-model="currentListener.expression" placeholder="${listener.execute()}" />
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'delegateExpression'" label="代理表达式">
          <el-input v-model="currentListener.delegateExpression" placeholder="${executionListener}" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="listenerDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmListener">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Delete,
  Plus,
  Document,
  User,
  Cpu,
  Switch,
  VideoPlay,
  VideoPause,
  Timer,
  Message,
  Grid
} from '@element-plus/icons-vue'
import { getUserList } from '@/modules/system/api/index'

const props = defineProps({
  selectedElement: {
    type: Object,
    default: null
  },
  elementData: {
    type: Object,
    default: () => ({})
  },
  outgoingFlows: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update', 'delete'])

const formRef = ref(null)
const userList = ref([])
const roleList = ref([
  { id: 1, name: '部门经理', code: 'dept_manager' },
  { id: 2, name: '财务经理', code: 'finance_manager' },
  { id: 3, name: '总经理', code: 'general_manager' },
  { id: 4, name: '法务', code: 'legal' }
])

const activeCollapse = ref(['basic', 'task', 'gateway', 'flow', 'event', 'listeners', 'extensions'])
const listenerDialogVisible = ref(false)
const currentListener = ref({
  event: 'start',
  implementationType: 'class',
  className: '',
  expression: '',
  delegateExpression: ''
})

const formData = ref({
  id: '',
  name: '',
  description: '',
  taskType: 'userTask',
  assigneeType: 'user',
  assigneeUsers: [],
  assigneeRoles: [],
  assigneeExpression: '',
  multiInstanceType: 'none',
  completionCondition: '',
  collection: '',
  elementVariable: '',
  implementationType: 'class',
  className: '',
  expression: '',
  delegateExpression: '',
  scriptFormat: 'javascript',
  script: '',
  resultVariable: '',
  priority: 50,
  dueDate: '',
  formKey: '',
  gatewayType: 'exclusiveGateway',
  defaultFlow: '',
  conditionType: 'none',
  conditionExpression: '',
  conditionScriptFormat: 'javascript',
  conditionScript: '',
  eventType: '',
  timerType: 'timeDuration',
  timerValue: '',
  messageName: '',
  signalName: '',
  errorCode: '',
  executionListeners: [],
  extensions: []
})

const formRules = {
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  taskType: [{ required: true, message: '请选择任务类型', trigger: 'change' }]
}

const elementType = computed(() => {
  if (!props.selectedElement) return null
  return props.selectedElement.type || props.selectedElement.$type
})

const isTask = computed(() => {
  const type = elementType.value
  return type && (type.includes('Task') || type === 'userTask' || type === 'serviceTask' || type === 'scriptTask')
})

const isGateway = computed(() => {
  const type = elementType.value
  return type && (type.includes('Gateway') || type === 'exclusiveGateway' || type === 'parallelGateway' || type === 'inclusiveGateway')
})

const isSequenceFlow = computed(() => {
  const type = elementType.value
  return type && (type === 'sequenceFlow' || type.includes('SequenceFlow'))
})

const isEvent = computed(() => {
  const type = elementType.value
  return type && (type.includes('Event') || type === 'startEvent' || type === 'endEvent' || type === 'intermediateCatchEvent')
})

const elementTitle = computed(() => {
  const type = elementType.value
  const titles = {
    'startEvent': '开始事件',
    'endEvent': '结束事件',
    'userTask': '用户任务',
    'serviceTask': '服务任务',
    'scriptTask': '脚本任务',
    'exclusiveGateway': '排他网关',
    'parallelGateway': '并行网关',
    'inclusiveGateway': '包容网关',
    'sequenceFlow': '顺序流',
    'intermediateCatchEvent': '中间捕获事件',
    'boundaryEvent': '边界事件'
  }
  return titles[type] || '元素属性'
})

const elementIcon = computed(() => {
  const type = elementType.value
  const icons = {
    'startEvent': VideoPlay,
    'endEvent': VideoPause,
    'userTask': User,
    'serviceTask': Cpu,
    'scriptTask': Document,
    'exclusiveGateway': Switch,
    'parallelGateway': Switch,
    'inclusiveGateway': Switch,
    'sequenceFlow': Document,
    'intermediateCatchEvent': Timer
  }
  return icons[type] || Document
})

const elementColor = computed(() => {
  const type = elementType.value
  const colors = {
    'startEvent': '#67C23A',
    'endEvent': '#F56C6C',
    'userTask': '#409EFF',
    'serviceTask': '#909399',
    'scriptTask': '#E6A23C',
    'exclusiveGateway': '#8E44AD',
    'parallelGateway': '#8E44AD',
    'inclusiveGateway': '#8E44AD',
    'sequenceFlow': '#909399',
    'intermediateCatchEvent': '#E6A23C'
  }
  return colors[type] || '#909399'
})

watch(() => props.elementData, (newData) => {
  if (newData) {
    formData.value = { ...formData.value, ...newData }
  }
}, { immediate: true, deep: true })

onMounted(async () => {
  try {
    const res = await getUserList({ page: 0, size: 100 })
    userList.value = res.content || res.data?.content || []
  } catch (error) {
    console.error('加载用户列表失败:', error)
  }
})

const emitUpdate = () => {
  emit('update', { ...formData.value })
}

const handleNameChange = () => emitUpdate()
const handleDescriptionChange = () => emitUpdate()
const handleTaskTypeChange = () => emitUpdate()
const handleAssigneeTypeChange = () => emitUpdate()
const handleAssigneeChange = () => emitUpdate()
const handleMultiInstanceChange = () => emitUpdate()
const handleImplementationChange = () => emitUpdate()
const handleScriptChange = () => emitUpdate()
const handlePriorityChange = () => emitUpdate()
const handleDueDateChange = () => emitUpdate()
const handleFormKeyChange = () => emitUpdate()
const handleGatewayTypeChange = () => emitUpdate()
const handleDefaultFlowChange = () => emitUpdate()
const handleConditionTypeChange = () => emitUpdate()
const handleConditionChange = () => emitUpdate()
const handleEventTypeChange = () => emitUpdate()
const handleTimerChange = () => emitUpdate()
const handleMessageChange = () => emitUpdate()
const handleSignalChange = () => emitUpdate()
const handleErrorChange = () => emitUpdate()

const handleDelete = () => {
  emit('delete', props.selectedElement)
}

const addListener = () => {
  currentListener.value = {
    event: 'start',
    implementationType: 'class',
    className: '',
    expression: '',
    delegateExpression: ''
  }
  listenerDialogVisible.value = true
}

const confirmListener = () => {
  const listener = { ...currentListener.value }
  if (listener.implementationType === 'class') {
    delete listener.expression
    delete listener.delegateExpression
  } else if (listener.implementationType === 'expression') {
    delete listener.className
    delete listener.delegateExpression
  } else {
    delete listener.className
    delete listener.expression
  }
  formData.value.executionListeners.push(listener)
  listenerDialogVisible.value = false
  emitUpdate()
}

const removeListener = (index) => {
  formData.value.executionListeners.splice(index, 1)
  emitUpdate()
}

const addExtension = () => {
  formData.value.extensions.push({ name: '', value: '' })
}

const removeExtension = (index) => {
  formData.value.extensions.splice(index, 1)
  emitUpdate()
}

const validate = async () => {
  try {
    await formRef.value?.validate()
    return true
  } catch {
    return false
  }
}

defineExpose({ validate })
</script>

<style scoped>
.enhanced-property-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e4e7ed;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.element-icon {
  font-size: 20px;
}

.element-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.panel-body {
  flex: 1;
  padding: 16px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
}

.option-content {
  display: flex;
  flex-direction: column;
}

.option-desc {
  font-size: 12px;
  color: #909399;
}

.listeners-container,
.extensions-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.listener-item,
.extension-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #f5f7fa;
  border-radius: 6px;
}

.listener-header {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.listener-name {
  font-size: 13px;
  color: #303133;
}

.listener-event {
  font-size: 12px;
  color: #909399;
}

:deep(.el-collapse-item__header) {
  font-weight: 500;
  color: #303133;
}

:deep(.el-form-item) {
  margin-bottom: 16px;
}

:deep(.el-divider__text) {
  font-size: 13px;
  color: #606266;
}
</style>
