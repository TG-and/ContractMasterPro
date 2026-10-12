<template>
  <div class="workflow-designer">
    <div class="designer-header">
      <div class="header-left">
        <el-button @click="handleBack" :icon="ArrowLeft" text> {{ $t('workflow.messages.back') }}</el-button>
        <el-divider direction="vertical" />
        <el-input
          v-model="processName"
          :placeholder="$t('workflow.bpmnDesigner.processNamePlaceholder')"
          class="process-name-input"
          @blur="handleProcessNameChange"
        >
          <template #prefix>
            <el-icon><Edit /></el-icon>
          </template>
        </el-input>
        <el-tag v-if="workflowId" type="success" size="small" effect="plain"> {{ $t('workflow.bpmnDesigner.saved') }}</el-tag>
      </div>
      <div class="header-center">
        <el-button-group>
          <el-button @click="handleUndo" :disabled="!canUndo" :title="$t('workflow.bpmnDesigner.undo')">
            <el-icon><RefreshLeft /></el-icon>
          </el-button>
          <el-button @click="handleRedo" :disabled="!canRedo" :title="$t('workflow.bpmnDesigner.redo')">
            <el-icon><RefreshRight /></el-icon>
          </el-button>
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button @click="handleZoomOut" :title="$t('workflow.bpmnDesigner.zoomOut')">
            <el-icon><ZoomOut /></el-icon>
          </el-button>
          <el-button disabled class="zoom-btn">{{ Math.round(zoomLevel * 100) }}%</el-button>
          <el-button @click="handleZoomIn" :title="$t('workflow.bpmnDesigner.zoomIn')">
            <el-icon><ZoomIn /></el-icon>
          </el-button>
          <el-button @click="handleZoomReset" :title="$t('workflow.bpmnDesigner.fitCanvas')">{{ $t('workflow.bpmnDesigner.fit') }}</el-button>
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button @click="handleAlignLeft" :title="$t('workflow.bpmnDesigner.alignLeft')">
            <el-icon><Back /></el-icon>
          </el-button>
          <el-button @click="handleAlignCenter" :title="$t('workflow.bpmnDesigner.alignCenter')">
            <el-icon><Minus /></el-icon>
          </el-button>
          <el-button @click="handleAlignRight" :title="$t('workflow.bpmnDesigner.alignRight')">
            <el-icon><Right /></el-icon>
          </el-button>
          <el-button @click="handleAlignTop" :title="$t('workflow.bpmnDesigner.alignTop')">
            <el-icon><Top /></el-icon>
          </el-button>
          <el-button @click="handleAlignBottom" :title="$t('workflow.bpmnDesigner.alignBottom')">
            <el-icon><Bottom /></el-icon>
          </el-button>
        </el-button-group>
      </div>
      <div class="header-right">
        <el-button @click="handleValidate" :icon="CircleCheck"> {{ $t('workflow.bpmnDesigner.validate') }}</el-button>
        <el-button @click="handlePreview" :icon="View"> {{ $t('workflow.bpmnDesigner.preview') }}</el-button>
        <el-button @click="handleSave" type="primary" :icon="FolderChecked"> {{ $t('workflow.bpmnDesigner.save') }}</el-button>
        <el-button @click="handleDeploy" type="success" :icon="Position"> {{ $t('workflow.bpmnDesigner.deploy') }}</el-button>
      </div>
    </div>

    <div class="designer-body">
      <div class="palette-panel">
        <el-input
          v-model="searchKeyword"
          :placeholder="$t('workflow.bpmnDesigner.searchNodePlaceholder')"
          :prefix-icon="Search"
          clearable
          size="small"
          class="search-input"
        />
        
        <el-collapse v-model="activeCollapse" class="palette-collapse">
          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupEvents')" name="events">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupTasks')" name="tasks">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupGateways')" name="gateways">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupIntermediate')" name="intermediate">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupBoundary')" name="boundary">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>

          <el-collapse-item :title="$t('workflow.bpmnDesigner.groupContainers')" name="containers">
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
                <span>{{ $t(item.nameKey) }}</span>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>

        <div class="quick-templates">
          <div class="template-title">{{ $t('workflow.bpmnDesigner.quickTemplates') }}</div>
          <div class="template-list">
            <el-button size="small" type="primary" plain @click="insertSimpleProcess">
              {{ $t('workflow.bpmnDesigner.tmplSimple') }}
            </el-button>
            <el-button size="small" type="success" plain @click="insertTwoLevelProcess">
              {{ $t('workflow.bpmnDesigner.tmplTwoLevel') }}
            </el-button>
            <el-button size="small" type="warning" plain @click="insertThreeLevelProcess">
              {{ $t('workflow.bpmnDesigner.tmplThreeLevel') }}
            </el-button>
            <el-button size="small" type="info" plain @click="insertParallelProcess">
              {{ $t('workflow.bpmnDesigner.tmplParallel') }}
            </el-button>
            <el-button size="small" type="danger" plain @click="insertExclusiveProcess">
              {{ $t('workflow.bpmnDesigner.tmplExclusive') }}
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
          <span>{{ $t('workflow.bpmnDesigner.properties') }}</span>
          <el-button text @click="closePropertiesPanel" class="close-btn">
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
        
        <div class="panel-body" v-if="selectedElement">
          <el-collapse v-model="activePropertyCollapse">
            <el-collapse-item :title="$t('workflow.bpmnDesigner.basicInfo')" name="basic">
              <el-form label-width="80px" size="small">
                <el-form-item :label="$t('workflow.bpmnDesigner.nodeId')">
                  <el-input v-model="elementId" disabled />
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.nodeName')">
                  <el-input v-model="elementName" @blur="updateElementName" />
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.nodeType')">
                  <el-tag>{{ getElementTypeLabel(selectedElement?.type) }}</el-tag>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.assigneeConfig')" name="assignee" v-if="showAssigneeConfig">
              <el-form label-width="80px" size="small">
                <el-form-item :label="$t('workflow.bpmnDesigner.approvalType')">
                  <el-select v-model="assigneeType" @change="handleAssigneeTypeChange">
                    <el-option :label="$t('workflow.bpmnDesigner.specifyUser')" value="user" />
                    <el-option :label="$t('workflow.bpmnDesigner.specifyRole')" value="role" />
                    <el-option :label="$t('workflow.bpmnDesigner.deptManager')" value="dept" />
                    <el-option :label="$t('workflow.bpmnDesigner.initiatorSelf')" value="self" />
                    <el-option :label="$t('workflow.bpmnDesigner.formField')" value="form" />
                    <el-option :label="$t('workflow.bpmnDesigner.processExpression')" value="expression" />
                  </el-select>
                </el-form-item>
                
                <el-form-item :label="$t('workflow.bpmnDesigner.approver')" v-if="assigneeType === 'user'">
                  <el-select v-model="assigneeUsers" multiple filterable :placeholder="$t('workflow.bpmnDesigner.selectApprover')">
                    <el-option
                      v-for="user in userList"
                      :key="user.id"
                      :label="user.realName"
                      :value="user.id"
                    />
                  </el-select>
                </el-form-item>
                
                <el-form-item :label="$t('workflow.bpmnDesigner.approverRole')" v-if="assigneeType === 'role'">
                  <el-select v-model="assigneeRoles" multiple filterable :placeholder="$t('workflow.bpmnDesigner.selectRole')">
                    <el-option
                      v-for="role in roleList"
                      :key="role.id"
                      :label="role.name"
                      :value="role.id"
                    />
                  </el-select>
                </el-form-item>
                
                <el-form-item :label="$t('workflow.bpmnDesigner.formField')" v-if="assigneeType === 'form'">
                  <el-select v-model="assigneeFormField" :placeholder="$t('workflow.bpmnDesigner.selectFormField')">
                    <el-option :label="$t('workflow.bpmnDesigner.approverField')" value="approver" />
                    <el-option :label="$t('workflow.bpmnDesigner.deptManagerField')" value="deptManager" />
                  </el-select>
                </el-form-item>
                
                <el-form-item :label="$t('workflow.bpmnDesigner.expression')" v-if="assigneeType === 'expression'">
                  <el-input v-model="assigneeExpression" :placeholder="$t('workflow.bpmnDesigner.expressionPlaceholder')" />
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.formConfig')" name="form" v-if="showFormConfig">
              <el-form label-width="80px" size="small">
                <el-form-item :label="$t('workflow.bpmnDesigner.formType')">
                  <el-select v-model="formType" @change="handleFormTypeChange">
                    <el-option :label="$t('workflow.bpmnDesigner.innerForm')" value="inner" />
                    <el-option :label="$t('workflow.bpmnDesigner.outerForm')" value="outer" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.selectForm')" v-if="formType === 'outer'">
                  <el-select v-model="selectedForm" :placeholder="$t('workflow.bpmnDesigner.selectRelatedForm')">
                    <el-option :label="$t('workflow.bpmnDesigner.formContract')" value="contract" />
                    <el-option :label="$t('workflow.bpmnDesigner.formLeave')" value="leave" />
                    <el-option :label="$t('workflow.bpmnDesigner.formExpense')" value="expense" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.formField')">
                  <div class="form-fields">
                    <el-tag
                      v-for="field in formFields"
                      :key="field"
                      closable
                      @close="removeFormField(field)"
                      class="field-tag"
                    >
                      {{ $t(field) }}
                    </el-tag>
                    <el-button size="small" text type="primary" @click="addFormField">
                      {{ $t('workflow.bpmnDesigner.addField') }}
                    </el-button>
                  </div>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.conditionConfig')" name="condition" v-if="showConditionConfig">
              <el-form label-width="80px" size="small">
                <el-form-item :label="$t('workflow.bpmnDesigner.conditionType')">
                  <el-select v-model="conditionType">
                    <el-option :label="$t('workflow.bpmnDesigner.expression')" value="expression" />
                    <el-option :label="$t('workflow.bpmnDesigner.script')" value="script" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.conditionExpression')" v-if="conditionType === 'expression'">
                  <el-input
                    v-model="conditionExpression"
                    type="textarea"
                    :rows="3"
                    placeholder="${amount > 10000}"
                  />
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.conditionScript')" v-if="conditionType === 'script'">
                  <el-input
                    v-model="conditionScript"
                    type="textarea"
                    :rows="3"
                    placeholder="execution.getVariable('amount') > 10000"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" text size="small" @click="showConditionHelper = true">
                    {{ $t('workflow.bpmnDesigner.conditionEditor') }}
                  </el-button>
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.multiInstanceConfig')" name="multiInstance" v-if="showMultiInstanceConfig">
              <el-form label-width="80px" size="small">
                <el-form-item :label="$t('workflow.bpmnDesigner.multiInstanceType')">
                  <el-select v-model="multiInstanceType">
                    <el-option :label="$t('workflow.bpmnDesigner.none')" value="none" />
                    <el-option :label="$t('workflow.bpmnDesigner.parallelSign')" value="parallel" />
                    <el-option :label="$t('workflow.bpmnDesigner.sequentialSign')" value="sequential" />
                  </el-select>
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.completionCondition')" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="completionCondition" :placeholder="$t('workflow.bpmnDesigner.completionConditionPlaceholder')" />
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.collectionVariable')" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="collectionVariable" :placeholder="$t('workflow.bpmnDesigner.collectionVariablePlaceholder')" />
                </el-form-item>
                <el-form-item :label="$t('workflow.bpmnDesigner.elementVariable')" v-if="multiInstanceType !== 'none'">
                  <el-input v-model="elementVariable" :placeholder="$t('workflow.bpmnDesigner.elementVariablePlaceholder')" />
                </el-form-item>
              </el-form>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.listeners')" name="listeners">
              <div class="listeners-list">
                <div v-for="(listener, index) in executionListeners" :key="index" class="listener-item">
                  <div class="listener-info">
                    <el-tag size="small">{{ listener.event }}</el-tag>
                    <span class="listener-class">{{ listener.class }}</span>
                  </div>
                  <el-button text type="danger" size="small" @click="removeListener(index)">
                    {{ $t('workflow.bpmnDesigner.delete') }}
                  </el-button>
                </div>
                <el-button size="small" type="primary" plain @click="addListener">
                  {{ $t('workflow.bpmnDesigner.addListener') }}
                </el-button>
              </div>
            </el-collapse-item>

            <el-collapse-item :title="$t('workflow.bpmnDesigner.extensions')" name="extensions">
              <div class="extensions-list">
                <div v-for="(ext, index) in extensionProperties" :key="index" class="extension-item">
                  <el-input v-model="ext.name" :placeholder="$t('workflow.bpmnDesigner.attrName')" size="small" />
                  <el-input v-model="ext.value" :placeholder="$t('workflow.bpmnDesigner.attrValue')" size="small" />
                  <el-button text type="danger" size="small" @click="removeExtension(index)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
                <el-button size="small" type="primary" plain @click="addExtension">
                  {{ $t('workflow.bpmnDesigner.addAttribute') }}
                </el-button>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>

        <div class="panel-empty" v-else>
          <el-empty :description="$t('workflow.bpmnDesigner.selectNode')" :image-size="80" />
        </div>
      </div>
    </div>

    <el-dialog v-model="xmlPreviewVisible" :title="$t('workflow.bpmnDesigner.xmlPreviewTitle')" width="70%" top="5vh">
      <div class="xml-toolbar">
        <el-button @click="copyXml" :icon="DocumentCopy">{{ $t('workflow.bpmnDesigner.copy') }}</el-button>
        <el-button @click="downloadXml" :icon="Download">{{ $t('workflow.bpmnDesigner.download') }}</el-button>
      </div>
      <el-input
        v-model="xmlContent"
        type="textarea"
        :rows="25"
        readonly
        class="xml-content"
      />
    </el-dialog>

    <el-dialog v-model="validateDialogVisible" :title="$t('workflow.bpmnDesigner.validateTitle')" width="500px">
      <div v-if="validationResults.length === 0">
        <el-result icon="success" :title="$t('workflow.bpmnDesigner.validatePassed')" :sub-title="$t('workflow.bpmnDesigner.validatePassedSubtitle')" />
      </div>
      <div v-else>
        <el-alert type="warning" :title="$t('workflow.bpmnDesigner.validateProblems')" :closable="false" show-icon />
        <div class="validation-errors">
          <div v-for="(error, index) in validationResults" :key="index" class="error-item">
            <el-icon color="#E6A23C"><WarningFilled /></el-icon>
            <span>{{ error }}</span>
          </div>
        </div>
      </div>
    </el-dialog>

    <el-dialog v-model="listenerDialogVisible" :title="$t('workflow.bpmnDesigner.addListenerTitle')" width="450px">
      <el-form label-width="80px" size="default">
        <el-form-item :label="$t('workflow.bpmnDesigner.eventType')">
          <el-select v-model="newListener.event" :placeholder="$t('workflow.bpmnDesigner.selectEvent')">
            <el-option :label="$t('workflow.bpmnDesigner.eventStart')" value="start" />
            <el-option :label="$t('workflow.bpmnDesigner.eventEnd')" value="end" />
            <el-option :label="$t('workflow.bpmnDesigner.eventExecution')" value="execution" />
          </el-select>
        </el-form-item>
        <el-form-item :label="$t('workflow.bpmnDesigner.listenerClass')">
          <el-input v-model="newListener.class" placeholder="com.example.Listener" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="listenerDialogVisible = false"> {{ $t('workflow.messages.cancel') }}</el-button>
        <el-button type="primary" @click="confirmAddListener"> {{ $t('workflow.messages.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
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
const { t } = useI18n()
const workflowId = route.params.id || route.query.id

const canvasPanel = ref(null)
const modelerContainer = ref(null)
const modeler = ref(null)

const processName = ref(t('workflow.bpmnDesigner.newProcess'))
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
  { id: '1', realName: t('workflow.sampleUsers.zhang') },
  { id: '2', realName: t('workflow.sampleUsers.li') },
  { id: '3', realName: t('workflow.sampleUsers.wang') },
  { id: '4', realName: t('workflow.sampleUsers.zhao') }
])
const roleList = computed(() => [
  { id: '1', name: t('workflow.sampleRoles.deptManager') },
  { id: '2', name: t('workflow.sampleRoles.financeManager') },
  { id: '3', name: t('workflow.sampleRoles.generalManager') }
])

const formType = ref('inner')
const selectedForm = ref('')
const formFields = ref(['workflow.bpmnDesigner.fieldApplicant', 'workflow.bpmnDesigner.fieldDept', 'workflow.bpmnDesigner.fieldTime'])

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
  { type: 'start', nameKey: 'workflow.bpmnDesigner.nodes.startEvent', icon: 'VideoPlay', color: 'start-color' },
  { type: 'end', nameKey: 'workflow.bpmnDesigner.nodes.endEvent', icon: 'VideoPause', color: 'end-color' },
  { type: 'endTerminate', nameKey: 'workflow.bpmnDesigner.nodes.endTerminate', icon: 'CircleClose', color: 'terminate-color' },
  { type: 'endCancel', nameKey: 'workflow.bpmnDesigner.nodes.endCancel', icon: 'Warning', color: 'cancel-color' }
]

const taskNodes = [
  { type: 'userTask', nameKey: 'workflow.bpmnDesigner.nodes.userTask', icon: 'User', color: 'user-task-color' },
  { type: 'serviceTask', nameKey: 'workflow.bpmnDesigner.nodes.serviceTask', icon: 'Cpu', color: 'service-task-color' },
  { type: 'scriptTask', nameKey: 'workflow.bpmnDesigner.nodes.scriptTask', icon: 'Document', color: 'script-task-color' },
  { type: 'businessRuleTask', nameKey: 'workflow.bpmnDesigner.nodes.businessRule', icon: 'Connection', color: 'business-task-color' },
  { type: 'manualTask', nameKey: 'workflow.bpmnDesigner.nodes.manualTask', icon: 'Edit', color: 'manual-task-color' },
  { type: 'receiveTask', nameKey: 'workflow.bpmnDesigner.nodes.receiveTask', icon: 'Promotion', color: 'receive-task-color' },
  { type: 'sendTask', nameKey: 'workflow.bpmnDesigner.nodes.sendTask', icon: 'ChatDotRound', color: 'send-task-color' }
]

const gatewayNodes = [
  { type: 'exclusiveGateway', nameKey: 'workflow.bpmnDesigner.nodes.exclusiveGateway', icon: 'Switch', color: 'exclusive-color' },
  { type: 'parallelGateway', nameKey: 'workflow.bpmnDesigner.nodes.parallelGateway', icon: 'Plus', color: 'parallel-color' },
  { type: 'inclusiveGateway', nameKey: 'workflow.bpmnDesigner.nodes.inclusiveGateway', icon: 'MoreFilled', color: 'inclusive-color' },
  { type: 'eventBasedGateway', nameKey: 'workflow.bpmnDesigner.nodes.eventGateway', icon: 'Connection', color: 'event-gateway-color' }
]

const intermediateEvents = [
  { type: 'intermediateTimer', nameKey: 'workflow.bpmnDesigner.nodes.intermediateTimer', icon: 'Timer', color: 'timer-color' },
  { type: 'intermediateMessage', nameKey: 'workflow.bpmnDesigner.nodes.intermediateMessage', icon: 'Promotion', color: 'message-color' },
  { type: 'intermediateSignal', nameKey: 'workflow.bpmnDesigner.nodes.intermediateSignal', icon: 'Bell', color: 'signal-color' }
]

const boundaryEvents = [
  { type: 'boundaryTimer', nameKey: 'workflow.bpmnDesigner.nodes.boundaryTimer', icon: 'Clock', color: 'boundary-timer-color' },
  { type: 'boundaryMessage', nameKey: 'workflow.bpmnDesigner.nodes.boundaryMessage', icon: 'Promotion', color: 'boundary-message-color' },
  { type: 'boundaryError', nameKey: 'workflow.bpmnDesigner.nodes.boundaryError', icon: 'Warning', color: 'boundary-error-color' },
  { type: 'boundarySignal', nameKey: 'workflow.bpmnDesigner.nodes.boundarySignal', icon: 'Bell', color: 'boundary-signal-color' }
]

const containerNodes = [
  { type: 'subProcess', nameKey: 'workflow.bpmnDesigner.nodes.subProcess', icon: 'FolderOpened', color: 'sub-process-color' },
  { type: 'eventSubProcess', nameKey: 'workflow.bpmnDesigner.nodes.eventSubProcess', icon: 'Warning', color: 'event-sub-color' },
  { type: 'callActivity', nameKey: 'workflow.bpmnDesigner.nodes.callActivity', icon: 'Connection', color: 'call-activity-color' },
  { type: 'transaction', nameKey: 'workflow.bpmnDesigner.nodes.transaction', icon: 'Finished', color: 'transaction-color' }
]

const filterNodes = (nodes) => {
  if (!searchKeyword.value) return nodes
  return nodes.filter(n => t(n.nameKey).includes(searchKeyword.value))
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
    'bpmn:StartEvent': t('workflow.bpmnDesigner.nodes.startEvent'),
    'bpmn:EndEvent': t('workflow.bpmnDesigner.nodes.endEvent'),
    'bpmn:UserTask': t('workflow.bpmnDesigner.nodes.userTask'),
    'bpmn:ServiceTask': t('workflow.bpmnDesigner.nodes.serviceTask'),
    'bpmn:ScriptTask': t('workflow.bpmnDesigner.nodes.scriptTask'),
    'bpmn:ExclusiveGateway': t('workflow.bpmnDesigner.nodes.exclusiveGateway'),
    'bpmn:ParallelGateway': t('workflow.bpmnDesigner.nodes.parallelGateway'),
    'bpmn:InclusiveGateway': t('workflow.bpmnDesigner.nodes.inclusiveGateway'),
    'bpmn:SequenceFlow': t('workflow.bpmnDesigner.elementSequenceFlow'),
    'bpmn:SubProcess': t('workflow.bpmnDesigner.nodes.subProcess')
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
    <bpmn:startEvent id="StartEvent_1" name="${t('workflow.bpmnDesigner.startEventName')}" />
    <bpmn:endEvent id="EndEvent_1" name="${t('workflow.bpmnDesigner.endEventName')}" />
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
    processName.value = process.name || t('workflow.bpmnDesigner.unnamedProcess')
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
  ElMessage.info(t('workflow.bpmnDesigner.formFieldDev'))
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

const handleAlignLeft = () => ElMessage.info(t('workflow.bpmnDesigner.alignDev'))
const handleAlignCenter = () => ElMessage.info(t('workflow.bpmnDesigner.alignDev'))
const handleAlignRight = () => ElMessage.info(t('workflow.bpmnDesigner.alignDev'))
const handleAlignTop = () => ElMessage.info(t('workflow.bpmnDesigner.alignDev'))
const handleAlignBottom = () => ElMessage.info(t('workflow.bpmnDesigner.alignDev'))

const handleValidate = async () => {
  validationResults.value = []
  const elementRegistry = modeler.value.get('elementRegistry')
  const elements = elementRegistry.filter(e => e.parent)
  
  const startEvents = elements.filter(e => e.type === 'bpmn:StartEvent')
  const endEvents = elements.filter(e => e.type === 'bpmn:EndEvent')
  
  if (startEvents.length === 0) validationResults.value.push(t('workflow.bpmnDesigner.validationStartRequired'))
  if (endEvents.length === 0) validationResults.value.push(t('workflow.bpmnDesigner.validationEndRequired'))
  
  elements.forEach(element => {
    if (element.type === 'bpmn:SequenceFlow') return
    const incoming = element.incoming || []
    const outgoing = element.outgoing || []
    if (element.type !== 'bpmn:StartEvent' && incoming.length === 0) {
      validationResults.value.push(t('workflow.bpmnDesigner.validationNoIncoming', { name: element.name || element.id }))
    }
    if (element.type !== 'bpmn:EndEvent' && outgoing.length === 0) {
      validationResults.value.push(t('workflow.bpmnDesigner.validationNoOutgoing', { name: element.name || element.id }))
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
  ElMessage.success(t('workflow.bpmnDesigner.copied'))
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
      ElMessage.success(t('workflow.messages.saveSuccess'))
    } else {
      const res = await createWorkflow(data)
      ElMessage.success(t('workflow.messages.createSuccess'))
      router.replace(`/workflow/designer/${res.data.id}`)
    }
  } catch (error) {
    ElMessage.error(t('workflow.bpmnDesigner.saveFailed') + error.message)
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
    ElMessage.success(t('workflow.bpmnDesigner.deploySuccess'))
  } catch (error) {
    ElMessage.error(t('workflow.bpmnDesigner.deployFailed') + error.message)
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
    <bpmn:startEvent id="StartEvent_1" name="${t('workflow.bpmnDesigner.startEventName')}" />
    <bpmn:userTask id="Task_1" name="${t('workflow.bpmnDesigner.deptApproval')}" />
    <bpmn:userTask id="Task_2" name="${t('workflow.bpmnDesigner.gmApproval')}" />
    <bpmn:endEvent id="EndEvent_1" name="${t('workflow.bpmnDesigner.endEventName')}" />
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
    <bpmn:startEvent id="StartEvent_1" name="${t('workflow.bpmnDesigner.startEventName')}" />
    <bpmn:userTask id="Task_1" name="${t('workflow.bpmnDesigner.deptApproval')}" />
    <bpmn:userTask id="Task_2" name="${t('workflow.bpmnDesigner.financeApproval')}" />
    <bpmn:userTask id="Task_3" name="${t('workflow.bpmnDesigner.gmApproval')}" />
    <bpmn:endEvent id="EndEvent_1" name="${t('workflow.bpmnDesigner.endEventName')}" />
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
    <bpmn:startEvent id="StartEvent_1" name="${t('workflow.bpmnDesigner.startEventName')}" />
    <bpmn:parallelGateway id="Gateway_1" name="${t('workflow.bpmnDesigner.parallelSplit')}" />
    <bpmn:userTask id="Task_1" name="${t('workflow.bpmnDesigner.financeApproval')}" />
    <bpmn:userTask id="Task_2" name="${t('workflow.bpmnDesigner.legalApproval')}" />
    <bpmn:parallelGateway id="Gateway_2" name="${t('workflow.bpmnDesigner.parallelJoin')}" />
    <bpmn:endEvent id="EndEvent_1" name="${t('workflow.bpmnDesigner.endEventName')}" />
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
    <bpmn:startEvent id="StartEvent_1" name="${t('workflow.bpmnDesigner.startEventName')}" />
    <bpmn:userTask id="Task_1" name="${t('workflow.bpmnDesigner.submitApplication')}" />
    <bpmn:exclusiveGateway id="Gateway_1" name="${t('workflow.bpmnDesigner.amountDecision')}" />
    <bpmn:userTask id="Task_2" name="${t('workflow.bpmnDesigner.deptApproval')}" />
    <bpmn:userTask id="Task_3" name="${t('workflow.bpmnDesigner.gmApproval')}" />
    <bpmn:endEvent id="EndEvent_1" name="${t('workflow.bpmnDesigner.endEventName')}" />
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Gateway_1" />
    <bpmn:sequenceFlow id="Flow_3" name="${t('workflow.bpmnDesigner.amountLe')}" sourceRef="Gateway_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_4" name="${t('workflow.bpmnDesigner.amountGt')}" sourceRef="Gateway_1" targetRef="Task_3" />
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
