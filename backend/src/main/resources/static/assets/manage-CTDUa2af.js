import { aU as useRouter, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, u as unref, Y as createTextVNode, V as withDirectives, I as createBlock, Z as toDisplayString, F as Fragment, ab as renderList, X as createCommentVNode, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { B as plus_default, F as search_default, aq as ElMessageBox, f as ElMessage } from "./element-plus-GodikQFf.js";
import { b as getBusinessFlowList, c as getRunningProcessInstances, d as getHistoricProcessInstances, e as getTasks, s as saveBusinessFlow, t as toggleBusinessFlowStatus, f as deleteBusinessFlow, h as copyProcess, i as activateProcessDefinition, j as suspendProcessDefinition, k as deleteProcessDefinition, l as getProcessDefinitions, m as getProcessInstance, n as suspendProcessInstance, o as activateProcessInstance, p as terminateProcessInstance, q as claimTask, r as getHistoricTasks, u as approveTask, v as rejectTask } from "./index-xh9WE2Yo.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "workflow-manage" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-actions" };
const _hoisted_4 = { class: "tab-content" };
const _hoisted_5 = { class: "search-bar" };
const _hoisted_6 = { class: "tab-content" };
const _hoisted_7 = { class: "search-bar" };
const _hoisted_8 = { class: "pagination-container" };
const _hoisted_9 = { class: "tab-content" };
const _hoisted_10 = { class: "search-bar" };
const _hoisted_11 = { class: "pagination-container" };
const _hoisted_12 = { class: "tab-content" };
const _hoisted_13 = { class: "search-bar" };
const _hoisted_14 = { class: "pagination-container" };
const _hoisted_15 = { class: "tab-content" };
const _hoisted_16 = { class: "stat-card" };
const _hoisted_17 = { class: "stat-value" };
const _hoisted_18 = { class: "stat-card" };
const _hoisted_19 = { class: "stat-value" };
const _hoisted_20 = { class: "stat-card" };
const _hoisted_21 = { class: "stat-value" };
const _hoisted_22 = { class: "stat-card" };
const _hoisted_23 = { class: "stat-value" };
const _hoisted_24 = { class: "tab-content" };
const _hoisted_25 = { class: "search-bar" };
const _hoisted_26 = { class: "pagination-container" };
const _hoisted_27 = { style: { "color": "#999", "font-size": "12px", "margin-left": "10px" } };
const _sfc_main = {
  __name: "manage",
  setup(__props) {
    const router = useRouter();
    const activeTab = ref("business-flow");
    const businessList = ref([]);
    const businessLoading = ref(false);
    const initializing = ref(false);
    const businessDialogVisible = ref(false);
    const isBusinessEdit = ref(false);
    const businessSubmitting = ref(false);
    const processList = ref([]);
    const businessFormRef = ref(null);
    const businessForm = reactive({
      id: null,
      businessKey: "",
      businessName: "",
      description: "",
      processDefinitionId: "",
      status: 1
    });
    const businessRules = {
      businessKey: [
        { required: true, message: "请输入业务标识", trigger: "blur" },
        { pattern: /^[a-z_][a-z0-9_]*$/, message: "只能包含小写字母、数字、下划线", trigger: "blur" }
      ],
      businessName: [
        { required: true, message: "请输入业务名称", trigger: "blur" }
      ]
    };
    const defaultBusinessTypes = [
      { businessKey: "contract_approval", businessName: "合同审批", description: "合同签订前的审批流程" },
      { businessKey: "contract_template_approval", businessName: "合同模板审批", description: "合同模板的审批流程" },
      { businessKey: "contract_renewal_approval", businessName: "合同续签审批", description: "合同到期续签的审批流程" },
      { businessKey: "contract_termination_approval", businessName: "合同终止审批", description: "合同提前终止的审批流程" }
    ];
    const loadBusinessList = async () => {
      businessLoading.value = true;
      try {
        const res = await getBusinessFlowList();
        businessList.value = res.data || res || [];
      } catch (error) {
        console.error("加载业务列表失败:", error);
        businessList.value = [];
      } finally {
        businessLoading.value = false;
      }
    };
    const loadProcessDefinitionsForBusiness = async () => {
      if (processList.value.length > 0) return;
      try {
        const res = await getProcessDefinitions();
        processList.value = res.data || res || [];
      } catch (error) {
        console.error("加载流程定义失败:", error);
        processList.value = [];
      }
    };
    const handleInitDefaultBusiness = async () => {
      try {
        await ElMessageBox.confirm(
          "将自动创建系统中常用的业务类型配置（已存在的不影响）。是否继续？",
          "初始化确认",
          { confirmButtonText: "确定", cancelButtonText: "取消", type: "info" }
        );
        initializing.value = true;
        let addedCount = 0;
        for (const biz of defaultBusinessTypes) {
          const exists = businessList.value.some((b) => b.businessKey === biz.businessKey);
          if (!exists) {
            try {
              await saveBusinessFlow(null, {
                ...biz,
                processDefinitionId: "",
                status: 0
              });
              addedCount++;
            } catch (e) {
              console.error(`创建业务类型失败: ${biz.businessKey}`, e);
            }
          }
        }
        await loadBusinessList();
        ElMessage.success(`已添加 ${addedCount} 个业务类型配置`);
      } catch (error) {
        if (error !== "cancel") {
          console.error("初始化失败:", error);
        }
      } finally {
        initializing.value = false;
      }
    };
    const handleAddBusiness = () => {
      isBusinessEdit.value = false;
      Object.assign(businessForm, {
        id: null,
        businessKey: "",
        businessName: "",
        description: "",
        processDefinitionId: "",
        status: 1
      });
      loadProcessDefinitionsForBusiness();
      businessDialogVisible.value = true;
    };
    const handleEditBusiness = (row) => {
      isBusinessEdit.value = true;
      Object.assign(businessForm, {
        id: row.id,
        businessKey: row.businessKey,
        businessName: row.businessName,
        description: row.description || "",
        processDefinitionId: row.processDefinitionId || "",
        status: row.status
      });
      loadProcessDefinitionsForBusiness();
      businessDialogVisible.value = true;
    };
    const handleBusinessSubmit = async () => {
      var _a;
      const valid = await ((_a = businessFormRef.value) == null ? void 0 : _a.validate());
      if (!valid) return;
      businessSubmitting.value = true;
      try {
        const data = {
          businessKey: businessForm.businessKey,
          businessName: businessForm.businessName,
          description: businessForm.description,
          processDefinitionId: businessForm.processDefinitionId,
          status: businessForm.status
        };
        await saveBusinessFlow(businessForm.id, data);
        ElMessage.success(isBusinessEdit.value ? "保存成功" : "添加成功");
        businessDialogVisible.value = false;
        loadBusinessList();
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error("保存失败");
      } finally {
        businessSubmitting.value = false;
      }
    };
    const handleToggleBusinessStatus = async (row) => {
      const action = row.status === 1 ? "禁用" : "启用";
      try {
        await ElMessageBox.confirm(`确定要${action}该业务配置吗？`, "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await toggleBusinessFlowStatus(row.id, row.status === 1 ? 0 : 1);
        ElMessage.success(`${action}成功`);
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("操作失败:", error);
        }
      }
    };
    const handleDeleteBusiness = async (row) => {
      try {
        await ElMessageBox.confirm("确定要删除该业务配置吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await deleteBusinessFlow(row.id);
        ElMessage.success("删除成功");
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("删除失败:", error);
        }
      }
    };
    const definitionList = ref([]);
    const definitionLoading = ref(false);
    const definitionSearch = ref("");
    const definitionPage = ref(1);
    const definitionSize = ref(10);
    const definitionTotal = ref(0);
    const loadDefinitions = async () => {
      var _a, _b;
      definitionLoading.value = true;
      try {
        const res = await getProcessDefinitions({
          page: definitionPage.value - 1,
          size: definitionSize.value
        });
        definitionList.value = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        definitionTotal.value = res.totalElements || ((_b = res.data) == null ? void 0 : _b.totalElements) || definitionList.value.length;
      } catch (error) {
        console.error("加载流程定义失败:", error);
        definitionList.value = [];
      } finally {
        definitionLoading.value = false;
      }
    };
    const handleDefinitionSearch = () => {
      definitionPage.value = 1;
      loadDefinitions();
    };
    const handleCreate = () => {
      router.push("/workflow/designer");
    };
    const handleEditProcess = (row) => {
      router.push(`/workflow/designer/${row.id}`);
    };
    const handleViewProcess = async (row) => {
      router.push(`/workflow/designer?id=${row.id}&mode=view`);
    };
    const handleCopyProcess = async (row) => {
      try {
        await ElMessageBox.confirm("确定要复制该流程吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "info"
        });
        await copyProcess(row.id);
        ElMessage.success("复制成功");
        loadDefinitions();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("复制失败");
        }
      }
    };
    const handleToggleStatus = async (row) => {
      try {
        if (row.suspended) {
          await activateProcessDefinition(row.id);
          ElMessage.success("激活成功");
        } else {
          await suspendProcessDefinition(row.id);
          ElMessage.success("挂起成功");
        }
        loadDefinitions();
      } catch (error) {
        ElMessage.error("操作失败");
      }
    };
    const handleDeleteProcess = async (row) => {
      try {
        await ElMessageBox.confirm("确定要删除该流程吗？此操作不可恢复。", "警告", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await deleteProcessDefinition(row.id, true);
        ElMessage.success("删除成功");
        loadDefinitions();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("删除失败");
        }
      }
    };
    const instanceList = ref([]);
    const instanceLoading = ref(false);
    const instanceSearch = ref("");
    const instancePage = ref(1);
    const instanceSize = ref(10);
    const instanceTotal = ref(0);
    const loadInstances = async () => {
      var _a, _b;
      instanceLoading.value = true;
      try {
        const res = await getRunningProcessInstances({
          page: instancePage.value - 1,
          size: instanceSize.value
        });
        instanceList.value = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        instanceTotal.value = res.totalElements || ((_b = res.data) == null ? void 0 : _b.totalElements) || instanceList.value.length;
      } catch (error) {
        console.error("加载流程实例失败:", error);
        instanceList.value = [];
      } finally {
        instanceLoading.value = false;
      }
    };
    const handleInstanceSearch = () => {
      instancePage.value = 1;
      loadInstances();
    };
    const instanceDetailVisible = ref(false);
    const instanceDetail = ref(null);
    const instanceVariables = ref([]);
    const instanceTasks = ref([]);
    const handleViewInstance = async (row) => {
      try {
        const [detailRes, tasksRes] = await Promise.all([
          getProcessInstance(row.id),
          getTasks({ processInstanceId: row.id })
        ]);
        instanceDetail.value = detailRes || {};
        instanceTasks.value = tasksRes || [];
        instanceVariables.value = [];
        instanceDetailVisible.value = true;
      } catch (error) {
        ElMessage.error("加载详情失败");
      }
    };
    const handleSuspendInstance = async (row) => {
      try {
        await suspendProcessInstance(row.id);
        ElMessage.success("暂停成功");
        loadInstances();
      } catch (error) {
        ElMessage.error("暂停失败");
      }
    };
    const handleActivateInstance = async (row) => {
      try {
        await activateProcessInstance(row.id);
        ElMessage.success("激活成功");
        loadInstances();
      } catch (error) {
        ElMessage.error("激活失败");
      }
    };
    const handleTerminateInstance = async (row) => {
      try {
        await ElMessageBox.confirm("确定要终止该流程实例吗？", "警告", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await terminateProcessInstance(row.id);
        ElMessage.success("终止成功");
        loadInstances();
        loadMonitorData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("终止失败");
        }
      }
    };
    const taskList = ref([]);
    const taskLoading = ref(false);
    const taskSearch = ref("");
    const taskPage = ref(1);
    const taskSize = ref(10);
    const taskTotal = ref(0);
    const loadTasks = async () => {
      var _a, _b, _c;
      taskLoading.value = true;
      try {
        const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
        const userId = userInfo.id || userInfo.username || "1";
        const roleCode = ((_a = userInfo.role) == null ? void 0 : _a.code) || "";
        let tasks = [];
        const allTasksRes = await getTasks({});
        let allTasks = [];
        if (Array.isArray(allTasksRes)) {
          allTasks = allTasksRes;
        } else if (allTasksRes.content) {
          allTasks = allTasksRes.content;
        } else if (Array.isArray(allTasksRes.data)) {
          allTasks = allTasksRes.data;
        } else if ((_b = allTasksRes.data) == null ? void 0 : _b.content) {
          allTasks = allTasksRes.data.content;
        }
        const currentUserId = String(userId);
        tasks = allTasks.filter((t) => {
          if (t.assignee && String(t.assignee) === currentUserId) {
            return true;
          }
          if (t.candidateUsers && t.candidateUsers.includes(currentUserId)) {
            return true;
          }
          return false;
        });
        if (roleCode) {
          const roleToGroup = {
            "manager": "manager",
            "legal": "legal",
            "finance": "finance",
            "general_manager": "general_manager",
            "admin": ""
          };
          const flowableGroup = roleToGroup[roleCode];
          if (flowableGroup) {
            const groupRes = await getTasks({ groupId: flowableGroup });
            let groupTasks = [];
            if (groupRes.content) {
              groupTasks = groupRes.content;
            } else if (Array.isArray(groupRes)) {
              groupTasks = groupRes;
            } else if ((_c = groupRes.data) == null ? void 0 : _c.content) {
              groupTasks = groupRes.data.content;
            } else if (Array.isArray(groupRes.data)) {
              groupTasks = groupRes.data;
            }
            const existingIds = new Set(tasks.map((t) => t.id));
            groupTasks.forEach((t) => {
              if (!existingIds.has(t.id)) {
                tasks.push(t);
              }
            });
          }
        }
        taskList.value = tasks;
        taskTotal.value = tasks.length;
      } catch (error) {
        console.error("加载任务失败:", error);
        taskList.value = [];
      } finally {
        taskLoading.value = false;
      }
    };
    const handleTaskSearch = () => {
      taskPage.value = 1;
      loadTasks();
    };
    const taskCompleteVisible = ref(false);
    const taskForm = reactive({
      taskId: "",
      name: "",
      comment: "",
      approved: true
    });
    const handleClaimTask = async (row) => {
      try {
        const userId = localStorage.getItem("userId") || "admin";
        await claimTask(row.id, { userId });
        ElMessage.success("签收成功");
        loadTasks();
      } catch (error) {
        ElMessage.error("签收失败");
      }
    };
    const handleCompleteTask = (row) => {
      taskForm.taskId = row.id;
      taskForm.name = row.name;
      taskForm.comment = "";
      taskForm.approved = true;
      taskCompleteVisible.value = true;
    };
    const submitTaskComplete = async () => {
      try {
        if (taskForm.approved) {
          const userId = localStorage.getItem("userId") || "admin";
          await approveTask(taskForm.taskId, {
            userId,
            comment: taskForm.comment
          });
        } else {
          const userId = localStorage.getItem("userId") || "admin";
          await rejectTask(taskForm.taskId, {
            userId,
            comment: taskForm.comment
          });
        }
        ElMessage.success("提交成功");
        taskCompleteVisible.value = false;
        loadTasks();
        loadMonitorData();
      } catch (error) {
        ElMessage.error("提交失败");
      }
    };
    const monitorData = reactive({
      runningCount: 0,
      suspendedCount: 0,
      completedCount: 0,
      terminatedCount: 0
    });
    const runningInstances = ref([]);
    const runningLoading = ref(false);
    const loadMonitorData = async () => {
      var _a;
      try {
        const res = await getRunningProcessInstances({});
        runningInstances.value = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        monitorData.runningCount = runningInstances.value.filter((p) => !p.suspended).length;
        monitorData.suspendedCount = runningInstances.value.filter((p) => p.suspended).length;
        monitorData.completedCount = 0;
        monitorData.terminatedCount = 0;
      } catch (error) {
        console.error("加载监控数据失败:", error);
      }
    };
    const historyList = ref([]);
    const historyLoading = ref(false);
    const historySearch = ref("");
    const historyPage = ref(1);
    const historySize = ref(10);
    const historyTotal = ref(0);
    const loadHistory = async () => {
      var _a, _b;
      historyLoading.value = true;
      try {
        const res = await getHistoricProcessInstances({
          page: historyPage.value - 1,
          size: historySize.value
        });
        historyList.value = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        historyTotal.value = res.totalElements || ((_b = res.data) == null ? void 0 : _b.totalElements) || historyList.value.length;
      } catch (error) {
        console.error("加载历史记录失败:", error);
        historyList.value = [];
      } finally {
        historyLoading.value = false;
      }
    };
    const handleHistorySearch = () => {
      historyPage.value = 1;
      loadHistory();
    };
    const historyTasksVisible = ref(false);
    const historyTaskList = ref([]);
    const handleViewHistoryDetail = (row) => {
      handleViewInstance({ id: row.id });
    };
    const handleViewHistoryTasks = async (row) => {
      try {
        const res = await getHistoricTasks(row.id);
        historyTaskList.value = res || res.data || [];
        historyTasksVisible.value = true;
      } catch (error) {
        ElMessage.error("加载历史任务失败");
      }
    };
    const formatDuration = (millis) => {
      if (!millis) return "-";
      const seconds = Math.floor(millis / 1e3);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      if (days > 0) return `${days}天${hours % 24}小时`;
      if (hours > 0) return `${hours}小时${minutes % 60}分钟`;
      if (minutes > 0) return `${minutes}分钟${seconds % 60}秒`;
      return `${seconds}秒`;
    };
    const handleTabChange = (tabName) => {
      if (tabName === "business-flow") {
        loadBusinessList();
      } else if (tabName === "definitions") {
        loadDefinitions();
      } else if (tabName === "instances") {
        loadInstances();
      } else if (tabName === "tasks") {
        loadTasks();
      } else if (tabName === "monitor") {
        loadMonitorData();
      } else if (tabName === "history") {
        loadHistory();
      }
    };
    onMounted(() => {
      loadBusinessList();
      loadInstances();
      loadHistory();
      loadTasks();
      loadMonitorData();
    });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_alert = resolveComponent("el-alert");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_col = resolveComponent("el-col");
      const _component_el_row = resolveComponent("el-row");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_el_radio = resolveComponent("el-radio");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[27] || (_cache[27] = createBaseVNode("h2", null, "流程管理", -1)),
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleCreate
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(plus_default))
                  ]),
                  _: 1
                }),
                _cache[26] || (_cache[26] = createTextVNode(" 新建流程 ", -1))
              ]),
              _: 1
            })
          ])
        ]),
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => activeTab.value = $event),
          class: "workflow-tabs",
          onTabChange: handleTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "业务流程配置",
              name: "business-flow"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_4, [
                  createVNode(_component_el_alert, {
                    title: "业务流程配置说明",
                    type: "info",
                    closable: false,
                    "show-icon": "",
                    style: { "margin-bottom": "16px" }
                  }, {
                    default: withCtx(() => [..._cache[28] || (_cache[28] = [
                      createTextVNode(" 在此配置系统中各业务类型对应的审批流程。当业务触发审批时，系统将根据此配置自动选择对应的流程模板。 ", -1)
                    ])]),
                    _: 1
                  }),
                  createBaseVNode("div", _hoisted_5, [
                    createVNode(_component_el_button, {
                      onClick: handleInitDefaultBusiness,
                      loading: initializing.value
                    }, {
                      default: withCtx(() => [..._cache[29] || (_cache[29] = [
                        createTextVNode(" 初始化常用业务 ", -1)
                      ])]),
                      _: 1
                    }, 8, ["loading"]),
                    createVNode(_component_el_button, {
                      type: "primary",
                      onClick: handleAddBusiness
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(plus_default))
                          ]),
                          _: 1
                        }),
                        _cache[30] || (_cache[30] = createTextVNode(" 新增业务 ", -1))
                      ]),
                      _: 1
                    })
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: businessList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: "业务标识",
                        "min-width": "150"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, { type: "info" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.businessKey), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "businessName",
                        label: "业务名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "description",
                        label: "描述",
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "关联流程",
                        "min-width": "200"
                      }, {
                        default: withCtx(({ row }) => [
                          row.processDefinitionName ? (openBlock(), createBlock(_component_el_tag, {
                            key: 0,
                            type: "success"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.processDefinitionName), 1)
                            ]),
                            _: 2
                          }, 1024)) : (openBlock(), createBlock(_component_el_tag, {
                            key: 1,
                            type: "danger"
                          }, {
                            default: withCtx(() => [..._cache[31] || (_cache[31] = [
                              createTextVNode("未配置", -1)
                            ])]),
                            _: 1
                          }))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "80"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.status === 1 ? "success" : "info",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.status === 1 ? "启用" : "禁用"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "180",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleEditBusiness(row)
                          }, {
                            default: withCtx(() => [..._cache[32] || (_cache[32] = [
                              createTextVNode("编辑", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: row.status === 1 ? "warning" : "success",
                            link: "",
                            onClick: ($event) => handleToggleBusinessStatus(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.status === 1 ? "禁用" : "启用"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type", "onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleDeleteBusiness(row)
                          }, {
                            default: withCtx(() => [..._cache[33] || (_cache[33] = [
                              createTextVNode("删除", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, businessLoading.value]
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "流程定义",
              name: "definitions"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_6, [
                  createBaseVNode("div", _hoisted_7, [
                    createVNode(_component_el_input, {
                      modelValue: definitionSearch.value,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => definitionSearch.value = $event),
                      placeholder: "搜索流程名称或Key",
                      clearable: "",
                      style: { "width": "300px" },
                      onInput: handleDefinitionSearch
                    }, {
                      prefix: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(search_default))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: definitionList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: "流程名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "key",
                        label: "流程Key",
                        "min-width": "120"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "version",
                        label: "版本",
                        width: "80"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.suspended ? "danger" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? "已挂起" : "激活"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "deploymentTime",
                        label: "部署时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "250",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleEditProcess(row)
                          }, {
                            default: withCtx(() => [..._cache[34] || (_cache[34] = [
                              createTextVNode("编辑", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewProcess(row)
                          }, {
                            default: withCtx(() => [..._cache[35] || (_cache[35] = [
                              createTextVNode("查看", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleCopyProcess(row)
                          }, {
                            default: withCtx(() => [..._cache[36] || (_cache[36] = [
                              createTextVNode("复制", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: row.suspended ? "success" : "warning",
                            link: "",
                            onClick: ($event) => handleToggleStatus(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? "激活" : "挂起"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type", "onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleDeleteProcess(row)
                          }, {
                            default: withCtx(() => [..._cache[37] || (_cache[37] = [
                              createTextVNode("删除", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, definitionLoading.value]
                  ]),
                  createBaseVNode("div", _hoisted_8, [
                    createVNode(_component_el_pagination, {
                      "current-page": definitionPage.value,
                      "onUpdate:currentPage": _cache[1] || (_cache[1] = ($event) => definitionPage.value = $event),
                      "page-size": definitionSize.value,
                      "onUpdate:pageSize": _cache[2] || (_cache[2] = ($event) => definitionSize.value = $event),
                      total: definitionTotal.value,
                      "page-sizes": [10, 20, 50],
                      layout: "total, sizes, prev, pager, next",
                      onSizeChange: loadDefinitions,
                      onCurrentChange: loadDefinitions
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "流程实例",
              name: "instances"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_9, [
                  createBaseVNode("div", _hoisted_10, [
                    createVNode(_component_el_input, {
                      modelValue: instanceSearch.value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => instanceSearch.value = $event),
                      placeholder: "搜索流程Key或业务Key",
                      clearable: "",
                      style: { "width": "300px" },
                      onInput: handleInstanceSearch
                    }, {
                      prefix: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(search_default))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: instanceList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: "实例ID",
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: "流程Key",
                        "min-width": "120"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: "业务Key",
                        "min-width": "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: "实例名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.suspended ? "warning" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? "已暂停" : "运行中"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: "开始时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "200",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewInstance(row)
                          }, {
                            default: withCtx(() => [..._cache[38] || (_cache[38] = [
                              createTextVNode("详情", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "warning",
                            link: "",
                            onClick: ($event) => handleSuspendInstance(row)
                          }, {
                            default: withCtx(() => [..._cache[39] || (_cache[39] = [
                              createTextVNode("暂停", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "success",
                            link: "",
                            onClick: ($event) => handleActivateInstance(row)
                          }, {
                            default: withCtx(() => [..._cache[40] || (_cache[40] = [
                              createTextVNode("激活", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleTerminateInstance(row)
                          }, {
                            default: withCtx(() => [..._cache[41] || (_cache[41] = [
                              createTextVNode("终止", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, instanceLoading.value]
                  ]),
                  createBaseVNode("div", _hoisted_11, [
                    createVNode(_component_el_pagination, {
                      "current-page": instancePage.value,
                      "onUpdate:currentPage": _cache[4] || (_cache[4] = ($event) => instancePage.value = $event),
                      "page-size": instanceSize.value,
                      "onUpdate:pageSize": _cache[5] || (_cache[5] = ($event) => instanceSize.value = $event),
                      total: instanceTotal.value,
                      "page-sizes": [10, 20, 50],
                      layout: "total, sizes, prev, pager, next",
                      onSizeChange: loadInstances,
                      onCurrentChange: loadInstances
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "我的任务",
              name: "tasks"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("div", _hoisted_13, [
                    createVNode(_component_el_input, {
                      modelValue: taskSearch.value,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => taskSearch.value = $event),
                      placeholder: "搜索任务名称",
                      clearable: "",
                      style: { "width": "300px" },
                      onInput: handleTaskSearch
                    }, {
                      prefix: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(search_default))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: taskList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: "任务名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "description",
                        label: "任务描述",
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "assignee",
                        label: "处理人",
                        "min-width": "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "createTime",
                        label: "创建时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "dueDate",
                        label: "到期时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "150",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleClaimTask(row)
                          }, {
                            default: withCtx(() => [..._cache[42] || (_cache[42] = [
                              createTextVNode("签收", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "success",
                            link: "",
                            onClick: ($event) => handleCompleteTask(row)
                          }, {
                            default: withCtx(() => [..._cache[43] || (_cache[43] = [
                              createTextVNode("办理", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, taskLoading.value]
                  ]),
                  createBaseVNode("div", _hoisted_14, [
                    createVNode(_component_el_pagination, {
                      "current-page": taskPage.value,
                      "onUpdate:currentPage": _cache[7] || (_cache[7] = ($event) => taskPage.value = $event),
                      "page-size": taskSize.value,
                      "onUpdate:pageSize": _cache[8] || (_cache[8] = ($event) => taskSize.value = $event),
                      total: taskTotal.value,
                      "page-sizes": [10, 20, 50],
                      layout: "total, sizes, prev, pager, next",
                      onSizeChange: loadTasks,
                      onCurrentChange: loadTasks
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "流程监控",
              name: "monitor"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_15, [
                  createVNode(_component_el_row, {
                    gutter: 20,
                    class: "monitor-stats"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_16, [
                            createBaseVNode("div", _hoisted_17, toDisplayString(monitorData.runningCount), 1),
                            _cache[44] || (_cache[44] = createBaseVNode("div", { class: "stat-label" }, "运行中", -1))
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_18, [
                            createBaseVNode("div", _hoisted_19, toDisplayString(monitorData.suspendedCount), 1),
                            _cache[45] || (_cache[45] = createBaseVNode("div", { class: "stat-label" }, "已暂停", -1))
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_20, [
                            createBaseVNode("div", _hoisted_21, toDisplayString(monitorData.completedCount), 1),
                            _cache[46] || (_cache[46] = createBaseVNode("div", { class: "stat-label" }, "已完成", -1))
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_22, [
                            createBaseVNode("div", _hoisted_23, toDisplayString(monitorData.terminatedCount), 1),
                            _cache[47] || (_cache[47] = createBaseVNode("div", { class: "stat-label" }, "已终止", -1))
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  _cache[49] || (_cache[49] = createBaseVNode("h3", null, "运行中的流程", -1)),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: runningInstances.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: "实例ID",
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: "流程Key",
                        "min-width": "120"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: "业务Key",
                        "min-width": "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: "实例名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: "开始时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewInstance(row)
                          }, {
                            default: withCtx(() => [..._cache[48] || (_cache[48] = [
                              createTextVNode("详情", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, runningLoading.value]
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "历史记录",
              name: "history"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_24, [
                  createBaseVNode("div", _hoisted_25, [
                    createVNode(_component_el_input, {
                      modelValue: historySearch.value,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => historySearch.value = $event),
                      placeholder: "搜索业务Key",
                      clearable: "",
                      style: { "width": "300px" },
                      onInput: handleHistorySearch
                    }, {
                      prefix: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(search_default))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: historyList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: "实例ID",
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: "流程Key",
                        "min-width": "120"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: "业务Key",
                        "min-width": "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: "实例名称",
                        "min-width": "150"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.endTime ? "info" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.endTime ? "已完成" : "进行中"), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: "开始时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "endTime",
                        label: "结束时间",
                        width: "180"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "durationInMillis",
                        label: "耗时",
                        width: "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(formatDuration(row.durationInMillis)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "150",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewHistoryDetail(row)
                          }, {
                            default: withCtx(() => [..._cache[50] || (_cache[50] = [
                              createTextVNode("详情", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "info",
                            link: "",
                            onClick: ($event) => handleViewHistoryTasks(row)
                          }, {
                            default: withCtx(() => [..._cache[51] || (_cache[51] = [
                              createTextVNode("任务", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, historyLoading.value]
                  ]),
                  createBaseVNode("div", _hoisted_26, [
                    createVNode(_component_el_pagination, {
                      "current-page": historyPage.value,
                      "onUpdate:currentPage": _cache[10] || (_cache[10] = ($event) => historyPage.value = $event),
                      "page-size": historySize.value,
                      "onUpdate:pageSize": _cache[11] || (_cache[11] = ($event) => historySize.value = $event),
                      total: historyTotal.value,
                      "page-sizes": [10, 20, 50],
                      layout: "total, sizes, prev, pager, next",
                      onSizeChange: loadHistory,
                      onCurrentChange: loadHistory
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: businessDialogVisible.value,
          "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => businessDialogVisible.value = $event),
          title: isBusinessEdit.value ? "编辑业务配置" : "新增业务配置",
          width: "600px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[17] || (_cache[17] = ($event) => businessDialogVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[54] || (_cache[54] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleBusinessSubmit,
              loading: businessSubmitting.value
            }, {
              default: withCtx(() => [..._cache[55] || (_cache[55] = [
                createTextVNode("确定", -1)
              ])]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "businessFormRef",
              ref: businessFormRef,
              model: businessForm,
              rules: businessRules,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: "业务标识",
                  prop: "businessKey"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.businessKey,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => businessForm.businessKey = $event),
                      placeholder: "如: contract_approval",
                      disabled: isBusinessEdit.value
                    }, null, 8, ["modelValue", "disabled"]),
                    _cache[52] || (_cache[52] = createBaseVNode("div", { class: "form-tip" }, "唯一标识，用于代码中调用", -1))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "业务名称",
                  prop: "businessName"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.businessName,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => businessForm.businessName = $event),
                      placeholder: "如: 合同审批"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "描述",
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.description,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => businessForm.description = $event),
                      type: "textarea",
                      rows: 2,
                      placeholder: "业务描述"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "关联流程",
                  prop: "processDefinitionId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: businessForm.processDefinitionId,
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => businessForm.processDefinitionId = $event),
                      placeholder: "请选择流程",
                      filterable: "",
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(processList.value, (proc) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: proc.id,
                            label: proc.name,
                            value: proc.id
                          }, {
                            default: withCtx(() => [
                              createBaseVNode("span", null, toDisplayString(proc.name), 1),
                              createBaseVNode("span", _hoisted_27, "V" + toDisplayString(proc.version), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    _cache[53] || (_cache[53] = createBaseVNode("div", { class: "form-tip" }, "选择该业务对应的审批流程", -1))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: instanceDetailVisible.value,
          "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => instanceDetailVisible.value = $event),
          title: "流程实例详情",
          width: "70%"
        }, {
          default: withCtx(() => [
            instanceDetail.value ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "实例ID" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.id), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "流程定义ID" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.processDefinitionId), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "流程Key" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.processDefinitionKey), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "业务Key" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.businessKey), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "实例名称" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "描述" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.description), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "开始时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.startTime), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tag, {
                      type: instanceDetail.value.suspended ? "warning" : "success"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(instanceDetail.value.suspended ? "已暂停" : "运行中"), 1)
                      ]),
                      _: 1
                    }, 8, ["type"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })) : createCommentVNode("", true),
            createVNode(_component_el_divider, { "content-position": "left" }, {
              default: withCtx(() => [..._cache[56] || (_cache[56] = [
                createTextVNode("流程变量", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_table, {
              data: instanceVariables.value,
              size: "small",
              "max-height": "300"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "name",
                  label: "变量名"
                }),
                createVNode(_component_el_table_column, {
                  prop: "value",
                  label: "变量值",
                  "show-overflow-tooltip": ""
                })
              ]),
              _: 1
            }, 8, ["data"]),
            createVNode(_component_el_divider, { "content-position": "left" }, {
              default: withCtx(() => [..._cache[57] || (_cache[57] = [
                createTextVNode("当前任务", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_table, {
              data: instanceTasks.value,
              size: "small",
              "max-height": "200"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "name",
                  label: "任务名称"
                }),
                createVNode(_component_el_table_column, {
                  prop: "assignee",
                  label: "处理人"
                }),
                createVNode(_component_el_table_column, {
                  prop: "createTime",
                  label: "创建时间"
                })
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: taskCompleteVisible.value,
          "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => taskCompleteVisible.value = $event),
          title: "办理任务",
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[23] || (_cache[23] = ($event) => taskCompleteVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[60] || (_cache[60] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: submitTaskComplete
            }, {
              default: withCtx(() => [..._cache[61] || (_cache[61] = [
                createTextVNode("提交", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: taskForm,
              "label-width": "80px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, { label: "任务名称" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: taskForm.name,
                      "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => taskForm.name = $event),
                      disabled: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "审批意见" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: taskForm.comment,
                      "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => taskForm.comment = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: "请输入审批意见"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "审批结果" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: taskForm.approved,
                      "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => taskForm.approved = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio, { value: true }, {
                          default: withCtx(() => [..._cache[58] || (_cache[58] = [
                            createTextVNode("通过", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_radio, { value: false }, {
                          default: withCtx(() => [..._cache[59] || (_cache[59] = [
                            createTextVNode("驳回", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: historyTasksVisible.value,
          "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => historyTasksVisible.value = $event),
          title: "历史任务",
          width: "70%"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table, {
              data: historyTaskList.value,
              stripe: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "name",
                  label: "任务名称"
                }),
                createVNode(_component_el_table_column, {
                  prop: "assignee",
                  label: "处理人"
                }),
                createVNode(_component_el_table_column, {
                  prop: "createTime",
                  label: "创建时间"
                }),
                createVNode(_component_el_table_column, {
                  prop: "deleteReason",
                  label: "完成状态"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.deleteReason === "completed" ? "已完成" : "已驳回"), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const manage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9cbce634"]]);
export {
  manage as default
};
