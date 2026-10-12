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
        {{ $t('workflow.messages.delete') }}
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
          <el-collapse-item :title="$t('workflow.propertyPanel.basicInfo')" name="basic">
            <el-form-item label="ID" prop="id">
              <el-input v-model="formData.id" disabled :placeholder="$t('workflow.propertyPanel.idPlaceholder')" />
            </el-form-item>
            <el-form-item :label="$t('workflow.propertyPanel.name')" prop="name">
              <el-input v-model="formData.name" :placeholder="$t('workflow.propertyPanel.namePlaceholder')" @blur="handleNameChange" />
            </el-form-item>
            <el-form-item :label="$t('workflow.messages.description')" prop="description">
              <el-input
                v-model="formData.description"
                type="textarea"
                :rows="2"
                :placeholder="$t('workflow.propertyPanel.descriptionPlaceholder')"
                @blur="handleDescriptionChange"
              />
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isTask" :title="$t('workflow.propertyPanel.taskConfig')" name="task">
            <el-form-item :label="$t('workflow.propertyPanel.taskType')" prop="taskType">
              <el-select v-model="formData.taskType" :placeholder="$t('workflow.propertyPanel.selectTaskType')" style="width: 100%" @change="handleTaskTypeChange">
                <el-option :label="$t('workflow.propertyPanel.userTask')" value="userTask">
                  <el-icon><User /></el-icon>
                  <span>{{ $t('workflow.propertyPanel.userTask') }}</span>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.serviceTask')" value="serviceTask">
                  <el-icon><Cpu /></el-icon>
                  <span>{{ $t('workflow.propertyPanel.serviceTask') }}</span>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.scriptTask')" value="scriptTask">
                  <el-icon><Document /></el-icon>
                  <span>{{ $t('workflow.propertyPanel.scriptTask') }}</span>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.businessRuleTask')" value="businessRuleTask">
                  <el-icon><Grid /></el-icon>
                  <span>{{ $t('workflow.propertyPanel.businessRuleTask') }}</span>
                </el-option>
              </el-select>
            </el-form-item>

            <template v-if="formData.taskType === 'userTask'">
              <el-form-item :label="$t('workflow.propertyPanel.assigneeType')" prop="assigneeType">
                <el-radio-group v-model="formData.assigneeType" @change="handleAssigneeTypeChange">
                  <el-radio value="user"> {{ $t('workflow.propertyPanel.specifyUser') }}</el-radio>
                  <el-radio value="role"> {{ $t('workflow.propertyPanel.specifyRole') }}</el-radio>
                  <el-radio value="expression"> {{ $t('workflow.propertyPanel.expression') }}</el-radio>
                </el-radio-group>
              </el-form-item>

              <el-form-item v-if="formData.assigneeType === 'user'" :label="$t('workflow.propertyPanel.selectUser')" prop="assigneeUsers">
                <el-select
                  v-model="formData.assigneeUsers"
                  multiple
                  filterable
                  :placeholder="$t('workflow.propertyPanel.selectUserPlaceholder')"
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

              <el-form-item v-if="formData.assigneeType === 'role'" :label="$t('workflow.propertyPanel.selectRole')" prop="assigneeRoles">
                <el-select
                  v-model="formData.assigneeRoles"
                  multiple
                  filterable
                  :placeholder="$t('workflow.propertyPanel.selectRolePlaceholder')"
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

              <el-form-item v-if="formData.assigneeType === 'expression'" :label="$t('workflow.propertyPanel.expression')" prop="assigneeExpression">
                <el-input
                  v-model="formData.assigneeExpression"
                  placeholder="${initiator}"
                  @blur="handleAssigneeChange"
                />
                <div class="form-tip">{{ $t('workflow.propertyPanel.assigneeExpressionTip') }}</div>
              </el-form-item>

              <el-divider content-position="left">{{ $t('workflow.propertyPanel.multiInstanceConfig') }}</el-divider>

              <el-form-item :label="$t('workflow.propertyPanel.multiInstanceType')" prop="multiInstanceType">
                <el-radio-group v-model="formData.multiInstanceType" @change="handleMultiInstanceChange">
                  <el-radio value="none"> {{ $t('workflow.propertyPanel.none') }}</el-radio>
                  <el-radio value="parallel"> {{ $t('workflow.propertyPanel.parallel') }}</el-radio>
                  <el-radio value="sequential"> {{ $t('workflow.propertyPanel.sequential') }}</el-radio>
                </el-radio-group>
              </el-form-item>

              <template v-if="formData.multiInstanceType !== 'none'">
                <el-form-item :label="$t('workflow.propertyPanel.collection')" prop="collection">
                  <el-input
                    v-model="formData.collection"
                    placeholder="${userList}"
                    @blur="handleMultiInstanceChange"
                  />
                </el-form-item>
                <el-form-item :label="$t('workflow.propertyPanel.elementVariable')" prop="elementVariable">
                  <el-input
                    v-model="formData.elementVariable"
                    placeholder="assignee"
                    @blur="handleMultiInstanceChange"
                  />
                </el-form-item>
                <el-form-item :label="$t('workflow.propertyPanel.completionCondition')" prop="completionCondition">
                  <el-input
                    v-model="formData.completionCondition"
                    placeholder="${nrOfCompletedInstances >= 1}"
                    @blur="handleMultiInstanceChange"
                  />
                  <div class="form-tip">{{ $t('workflow.propertyPanel.builtInVariablesTip') }}</div>
                </el-form-item>
              </template>
            </template>

            <template v-if="formData.taskType === 'serviceTask'">
              <el-form-item :label="$t('workflow.propertyPanel.implementationType')" prop="implementationType">
                <el-radio-group v-model="formData.implementationType">
                  <el-radio value="class"> {{ $t('workflow.propertyPanel.javaClass') }}</el-radio>
                  <el-radio value="expression"> {{ $t('workflow.propertyPanel.expression') }}</el-radio>
                  <el-radio value="delegateExpression"> {{ $t('workflow.propertyPanel.delegateExpression') }}</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'class'" :label="$t('workflow.propertyPanel.javaClass')" prop="className">
                <el-input v-model="formData.className" placeholder="com.example.ServiceTask" @blur="handleImplementationChange" />
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'expression'" :label="$t('workflow.propertyPanel.expression')" prop="expression">
                <el-input v-model="formData.expression" placeholder="${service.execute()}" @blur="handleImplementationChange" />
              </el-form-item>
              <el-form-item v-if="formData.implementationType === 'delegateExpression'" :label="$t('workflow.propertyPanel.delegateExpression')" prop="delegateExpression">
                <el-input v-model="formData.delegateExpression" placeholder="${serviceTask}" @blur="handleImplementationChange" />
              </el-form-item>
            </template>

            <template v-if="formData.taskType === 'scriptTask'">
              <el-form-item :label="$t('workflow.propertyPanel.scriptFormat')" prop="scriptFormat">
                <el-select v-model="formData.scriptFormat" style="width: 100%" @change="handleScriptChange">
                  <el-option label="JavaScript" value="javascript" />
                  <el-option label="Groovy" value="groovy" />
                  <el-option label="JUEL" value="juel" />
                </el-select>
              </el-form-item>
              <el-form-item :label="$t('workflow.propertyPanel.scriptContent')" prop="script">
                <el-input
                  v-model="formData.script"
                  type="textarea"
                  :rows="4"
                  placeholder="execution.setVariable('result', 'success');"
                  @blur="handleScriptChange"
                />
              </el-form-item>
              <el-form-item :label="$t('workflow.propertyPanel.resultVariable')" prop="resultVariable">
                <el-input v-model="formData.resultVariable" placeholder="result" @blur="handleScriptChange" />
              </el-form-item>
            </template>

            <el-divider content-position="left">{{ $t('workflow.propertyPanel.otherConfig') }}</el-divider>
            
            <el-form-item :label="$t('workflow.propertyPanel.priority')" prop="priority">
              <el-slider v-model="formData.priority" :min="0" :max="100" show-input @change="handlePriorityChange" />
            </el-form-item>
            <el-form-item :label="$t('workflow.propertyPanel.dueDate')" prop="dueDate">
              <el-input v-model="formData.dueDate" :placeholder="$t('workflow.propertyPanel.dueDatePlaceholder')" @blur="handleDueDateChange" />
              <div class="form-tip">{{ $t('workflow.propertyPanel.dueDateTip') }}</div>
            </el-form-item>
            <el-form-item :label="$t('workflow.propertyPanel.formKey')" prop="formKey">
              <el-input v-model="formData.formKey" placeholder="form:approval" @blur="handleFormKeyChange" />
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isGateway" :title="$t('workflow.propertyPanel.gatewayConfig')" name="gateway">
            <el-form-item :label="$t('workflow.propertyPanel.gatewayType')" prop="gatewayType">
              <el-select v-model="formData.gatewayType" :placeholder="$t('workflow.propertyPanel.selectGatewayType')" style="width: 100%" @change="handleGatewayTypeChange">
                <el-option :label="$t('workflow.propertyPanel.gatewayExclusive')" value="exclusiveGateway">
                  <div class="option-content">
                    <span>{{ $t('workflow.propertyPanel.gatewayExclusive') }}</span>
                    <span class="option-desc">{{ $t('workflow.propertyPanel.gatewayExclusiveDesc') }}</span>
                  </div>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.gatewayParallel')" value="parallelGateway">
                  <div class="option-content">
                    <span>{{ $t('workflow.propertyPanel.gatewayParallel') }}</span>
                    <span class="option-desc">{{ $t('workflow.propertyPanel.gatewayParallelDesc') }}</span>
                  </div>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.gatewayInclusive')" value="inclusiveGateway">
                  <div class="option-content">
                    <span>{{ $t('workflow.propertyPanel.gatewayInclusive') }}</span>
                    <span class="option-desc">{{ $t('workflow.propertyPanel.gatewayInclusiveDesc') }}</span>
                  </div>
                </el-option>
                <el-option :label="$t('workflow.propertyPanel.gatewayEvent')" value="eventBasedGateway">
                  <div class="option-content">
                    <span>{{ $t('workflow.propertyPanel.gatewayEvent') }}</span>
                    <span class="option-desc">{{ $t('workflow.propertyPanel.gatewayEventDesc') }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('workflow.propertyPanel.defaultFlow')" prop="defaultFlow">
              <el-select v-model="formData.defaultFlow" :placeholder="$t('workflow.propertyPanel.selectDefaultFlow')" style="width: 100%" clearable @change="handleDefaultFlowChange">
                <el-option
                  v-for="flow in outgoingFlows"
                  :key="flow.id"
                  :label="flow.name || flow.id"
                  :value="flow.id"
                />
              </el-select>
              <div class="form-tip">{{ $t('workflow.propertyPanel.defaultFlowTip') }}</div>
            </el-form-item>
          </el-collapse-item>

          <el-collapse-item v-if="isSequenceFlow" :title="$t('workflow.propertyPanel.flowConfig')" name="flow">
            <el-form-item :label="$t('workflow.propertyPanel.conditionType')" prop="conditionType">
              <el-radio-group v-model="formData.conditionType" @change="handleConditionTypeChange">
                <el-radio value="none"> {{ $t('workflow.propertyPanel.conditionNone') }}</el-radio>
                <el-radio value="expression"> {{ $t('workflow.propertyPanel.expression') }}</el-radio>
                <el-radio value="script"> {{ $t('workflow.propertyPanel.script') }}</el-radio>
              </el-radio-group>
            </el-form-item>

            <template v-if="formData.conditionType === 'expression'">
              <el-form-item :label="$t('workflow.propertyPanel.conditionExpression')" prop="conditionExpression">
                <el-input
                  v-model="formData.conditionExpression"
                  type="textarea"
                  :rows="3"
                  placeholder="${amount > 10000}"
                  @blur="handleConditionChange"
                />
                <div class="form-tip">{{ $t('workflow.propertyPanel.conditionExpressionTip') }}</div>
              </el-form-item>
            </template>

            <template v-if="formData.conditionType === 'script'">
              <el-form-item :label="$t('workflow.propertyPanel.scriptFormat')" prop="conditionScriptFormat">
                <el-select v-model="formData.conditionScriptFormat" style="width: 100%" @change="handleConditionChange">
                  <el-option label="JavaScript" value="javascript" />
                  <el-option label="Groovy" value="groovy" />
                </el-select>
              </el-form-item>
              <el-form-item :label="$t('workflow.propertyPanel.conditionScript')" prop="conditionScript">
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

          <el-collapse-item v-if="isEvent" :title="$t('workflow.propertyPanel.eventConfig')" name="event">
            <el-form-item :label="$t('workflow.propertyPanel.eventType')" prop="eventType">
              <el-select v-model="formData.eventType" :placeholder="$t('workflow.propertyPanel.selectEventType')" style="width: 100%" @change="handleEventTypeChange">
                <el-option :label="$t('workflow.propertyPanel.timerEvent')" value="timerEventDefinition" />
                <el-option :label="$t('workflow.propertyPanel.messageEvent')" value="messageEventDefinition" />
                <el-option :label="$t('workflow.propertyPanel.signalEvent')" value="signalEventDefinition" />
                <el-option :label="$t('workflow.propertyPanel.errorEvent')" value="errorEventDefinition" />
                <el-option :label="$t('workflow.propertyPanel.terminateEvent')" value="terminateEventDefinition" />
              </el-select>
            </el-form-item>

            <template v-if="formData.eventType === 'timerEventDefinition'">
              <el-form-item :label="$t('workflow.propertyPanel.timerType')" prop="timerType">
                <el-radio-group v-model="formData.timerType" @change="handleTimerChange">
                  <el-radio value="timeDate"> {{ $t('workflow.propertyPanel.timeDate') }}</el-radio>
                  <el-radio value="timeDuration"> {{ $t('workflow.propertyPanel.timeDuration') }}</el-radio>
                  <el-radio value="timeCycle"> {{ $t('workflow.propertyPanel.timeCycle') }}</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item :label="$t('workflow.propertyPanel.timerValue')" prop="timerValue">
                <el-input v-model="formData.timerValue" :placeholder="$t('workflow.propertyPanel.timerValuePlaceholder')" @blur="handleTimerChange" />
                <div class="form-tip">{{ $t('workflow.propertyPanel.timerValueTip') }}</div>
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'messageEventDefinition'">
              <el-form-item :label="$t('workflow.propertyPanel.messageName')" prop="messageName">
                <el-input v-model="formData.messageName" :placeholder="$t('workflow.propertyPanel.messageNamePlaceholder')" @blur="handleMessageChange" />
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'signalEventDefinition'">
              <el-form-item :label="$t('workflow.propertyPanel.signalName')" prop="signalName">
                <el-input v-model="formData.signalName" :placeholder="$t('workflow.propertyPanel.signalNamePlaceholder')" @blur="handleSignalChange" />
              </el-form-item>
            </template>

            <template v-if="formData.eventType === 'errorEventDefinition'">
              <el-form-item :label="$t('workflow.propertyPanel.errorCode')" prop="errorCode">
                <el-input v-model="formData.errorCode" :placeholder="$t('workflow.propertyPanel.errorCodePlaceholder')" @blur="handleErrorChange" />
              </el-form-item>
            </template>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.propertyPanel.executionListeners')" name="listeners">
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
                {{ $t('workflow.propertyPanel.addListener') }}
              </el-button>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.propertyPanel.extensions')" name="extensions">
            <div class="extensions-container">
              <div v-for="(ext, index) in formData.extensions" :key="index" class="extension-item">
                <el-input v-model="ext.name" :placeholder="$t('workflow.propertyPanel.attrName')" style="width: 120px" />
                <el-input v-model="ext.value" :placeholder="$t('workflow.propertyPanel.attrValue')" style="flex: 1" />
                <el-button type="danger" size="small" text @click="removeExtension(index)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
              <el-button size="small" type="primary" plain @click="addExtension">
                <el-icon><Plus /></el-icon>
                {{ $t('workflow.propertyPanel.addAttribute') }}
              </el-button>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-form>
    </el-scrollbar>

    <el-dialog v-model="listenerDialogVisible" :title="$t('workflow.propertyPanel.configureListener')" width="500px">
      <el-form :model="currentListener" label-width="100px" size="small">
        <el-form-item :label="$t('workflow.propertyPanel.eventType')">
          <el-select v-model="currentListener.event" style="width: 100%">
            <el-option :label="$t('workflow.propertyPanel.eventStart')" value="start" />
            <el-option :label="$t('workflow.propertyPanel.eventEnd')" value="end" />
            <el-option :label="$t('workflow.propertyPanel.eventTake')" value="take" />
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('workflow.propertyPanel.implementationType')">
          <el-radio-group v-model="currentListener.implementationType">
            <el-radio value="class"> {{ $t('workflow.propertyPanel.javaClass') }}</el-radio>
            <el-radio value="expression"> {{ $t('workflow.propertyPanel.expression') }}</el-radio>
            <el-radio value="delegateExpression"> {{ $t('workflow.propertyPanel.delegateExpression') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'class'" :label="$t('workflow.propertyPanel.javaClass')">
          <el-input v-model="currentListener.className" placeholder="com.example.Listener" />
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'expression'" :label="$t('workflow.propertyPanel.expression')">
          <el-input v-model="currentListener.expression" placeholder="${listener.execute()}" />
        </el-form-item>
        <el-form-item v-if="currentListener.implementationType === 'delegateExpression'" :label="$t('workflow.propertyPanel.delegateExpression')">
          <el-input v-model="currentListener.delegateExpression" placeholder="${executionListener}" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="listenerDialogVisible = false"> {{ $t('workflow.messages.cancel') }}</el-button>
        <el-button type="primary" @click="confirmListener"> {{ $t('workflow.messages.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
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

const { t } = useI18n()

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
const roleList = computed(() => [
  { id: 1, name: t('workflow.sampleRoles.deptManager'), code: 'dept_manager' },
  { id: 2, name: t('workflow.sampleRoles.financeManager'), code: 'finance_manager' },
  { id: 3, name: t('workflow.sampleRoles.generalManager'), code: 'general_manager' },
  { id: 4, name: t('workflow.sampleRoles.legal'), code: 'legal' }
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
    { required: true, message: t('workflow.propertyPanel.nameRequired'), trigger: 'blur' },
    { min: 2, max: 50, message: t('workflow.propertyPanel.nameLength'), trigger: 'blur' }
  ],
  taskType: [{ required: true, message: t('workflow.propertyPanel.taskTypeRequired'), trigger: 'change' }]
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
    'startEvent': t('workflow.propertyPanel.elementStartEvent'),
    'endEvent': t('workflow.propertyPanel.elementEndEvent'),
    'userTask': t('workflow.propertyPanel.elementUserTask'),
    'serviceTask': t('workflow.propertyPanel.elementServiceTask'),
    'scriptTask': t('workflow.propertyPanel.elementScriptTask'),
    'exclusiveGateway': t('workflow.propertyPanel.elementExclusiveGateway'),
    'parallelGateway': t('workflow.propertyPanel.elementParallelGateway'),
    'inclusiveGateway': t('workflow.propertyPanel.elementInclusiveGateway'),
    'sequenceFlow': t('workflow.propertyPanel.elementSequenceFlow'),
    'intermediateCatchEvent': t('workflow.propertyPanel.elementIntermediateCatchEvent'),
    'boundaryEvent': t('workflow.propertyPanel.elementBoundaryEvent')
  }
  return titles[type] || t('workflow.propertyPanel.elementDefault')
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
