import { aU as useRouter, aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, u as unref, Y as createTextVNode, V as withDirectives, I as createBlock, F as Fragment, ab as renderList, X as createCommentVNode, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { B as plus_default, F as search_default, aq as ElMessageBox, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { b as getBusinessFlowList, c as getRunningProcessInstances, d as getHistoricProcessInstances, e as getTasks, s as saveBusinessFlow, t as toggleBusinessFlowStatus, f as deleteBusinessFlow, h as copyProcess, i as activateProcessDefinition, j as suspendProcessDefinition, k as deleteProcessDefinition, l as getProcessDefinitions, m as getProcessInstance, n as suspendProcessInstance, o as activateProcessInstance, p as terminateProcessInstance, q as claimTask, r as getHistoricTasks, u as approveTask, v as rejectTask } from "./index-D0RHhzFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-B_xaox_r.js";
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
const _hoisted_18 = { class: "stat-label" };
const _hoisted_19 = { class: "stat-card" };
const _hoisted_20 = { class: "stat-value" };
const _hoisted_21 = { class: "stat-label" };
const _hoisted_22 = { class: "stat-card" };
const _hoisted_23 = { class: "stat-value" };
const _hoisted_24 = { class: "stat-label" };
const _hoisted_25 = { class: "stat-card" };
const _hoisted_26 = { class: "stat-value" };
const _hoisted_27 = { class: "stat-label" };
const _hoisted_28 = { class: "tab-content" };
const _hoisted_29 = { class: "search-bar" };
const _hoisted_30 = { class: "pagination-container" };
const _hoisted_31 = { class: "form-tip" };
const _hoisted_32 = { style: { "color": "#999", "font-size": "12px", "margin-left": "10px" } };
const _hoisted_33 = { class: "form-tip" };
const _sfc_main = {
  __name: "manage",
  setup(__props) {
    const router = useRouter();
    const { t } = useI18n();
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
        { required: true, message: t("workflow.businessFlow.businessKeyRequired"), trigger: "blur" },
        { pattern: /^[a-z_][a-z0-9_]*$/, message: t("workflow.businessFlow.businessKeyPattern"), trigger: "blur" }
      ],
      businessName: [
        { required: true, message: t("workflow.businessFlow.businessNameRequired"), trigger: "blur" }
      ]
    };
    const defaultBusinessTypes = [
      { businessKey: "contract_approval", businessName: t("workflow.businessFlow.defaultTypes.contractApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractApproval.description") },
      { businessKey: "contract_template_approval", businessName: t("workflow.businessFlow.defaultTypes.contractTemplateApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractTemplateApproval.description") },
      { businessKey: "contract_renewal_approval", businessName: t("workflow.businessFlow.defaultTypes.contractRenewalApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractRenewalApproval.description") },
      { businessKey: "contract_termination_approval", businessName: t("workflow.businessFlow.defaultTypes.contractTerminationApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractTerminationApproval.description") }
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
          t("workflow.businessFlow.initConfirm"),
          t("workflow.businessFlow.initConfirmTitle"),
          { confirmButtonText: t("workflow.messages.confirm"), cancelButtonText: t("workflow.messages.cancel"), type: "info" }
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
        ElMessage.success(t("workflow.businessFlow.initSuccess", { count: addedCount }));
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
        ElMessage.success(isBusinessEdit.value ? t("workflow.messages.saveSuccess") : t("workflow.messages.addSuccess"));
        businessDialogVisible.value = false;
        loadBusinessList();
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error(t("workflow.messages.saveFailed"));
      } finally {
        businessSubmitting.value = false;
      }
    };
    const handleToggleBusinessStatus = async (row) => {
      const disabling = row.status === 1;
      try {
        await ElMessageBox.confirm(
          disabling ? t("workflow.businessFlow.disableConfirm") : t("workflow.businessFlow.enableConfirm"),
          t("workflow.messages.prompt"),
          {
            confirmButtonText: t("workflow.messages.confirm"),
            cancelButtonText: t("workflow.messages.cancel"),
            type: "warning"
          }
        );
        await toggleBusinessFlowStatus(row.id, disabling ? 0 : 1);
        ElMessage.success(disabling ? t("workflow.businessFlow.disableSuccess") : t("workflow.businessFlow.enableSuccess"));
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("操作失败:", error);
        }
      }
    };
    const handleDeleteBusiness = async (row) => {
      try {
        await ElMessageBox.confirm(t("workflow.businessFlow.deleteConfirm"), t("workflow.messages.prompt"), {
          confirmButtonText: t("workflow.messages.confirm"),
          cancelButtonText: t("workflow.messages.cancel"),
          type: "warning"
        });
        await deleteBusinessFlow(row.id);
        ElMessage.success(t("workflow.messages.deleteSuccess"));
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
        await ElMessageBox.confirm(t("workflow.manage.copyConfirm"), t("workflow.messages.prompt"), {
          confirmButtonText: t("workflow.messages.confirm"),
          cancelButtonText: t("workflow.messages.cancel"),
          type: "info"
        });
        await copyProcess(row.id);
        ElMessage.success(t("workflow.manage.copySuccess"));
        loadDefinitions();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("workflow.manage.copyFailed"));
        }
      }
    };
    const handleToggleStatus = async (row) => {
      try {
        if (row.suspended) {
          await activateProcessDefinition(row.id);
          ElMessage.success(t("workflow.manage.activateSuccess"));
        } else {
          await suspendProcessDefinition(row.id);
          ElMessage.success(t("workflow.manage.suspendSuccess"));
        }
        loadDefinitions();
      } catch (error) {
        ElMessage.error(t("workflow.messages.operationFailed"));
      }
    };
    const handleDeleteProcess = async (row) => {
      try {
        await ElMessageBox.confirm(t("workflow.manage.deleteProcessConfirm"), t("workflow.messages.warning"), {
          confirmButtonText: t("workflow.messages.confirm"),
          cancelButtonText: t("workflow.messages.cancel"),
          type: "warning"
        });
        await deleteProcessDefinition(row.id, true);
        ElMessage.success(t("workflow.messages.deleteSuccess"));
        loadDefinitions();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("workflow.messages.deleteFailed"));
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
        ElMessage.error(t("workflow.manage.loadDetailFailed"));
      }
    };
    const handleSuspendInstance = async (row) => {
      try {
        await suspendProcessInstance(row.id);
        ElMessage.success(t("workflow.manage.pauseSuccess"));
        loadInstances();
      } catch (error) {
        ElMessage.error(t("workflow.manage.pauseFailed"));
      }
    };
    const handleActivateInstance = async (row) => {
      try {
        await activateProcessInstance(row.id);
        ElMessage.success(t("workflow.manage.activateSuccess"));
        loadInstances();
      } catch (error) {
        ElMessage.error(t("workflow.manage.activateFailed"));
      }
    };
    const handleTerminateInstance = async (row) => {
      try {
        await ElMessageBox.confirm(t("workflow.manage.terminateConfirm"), t("workflow.messages.warning"), {
          confirmButtonText: t("workflow.messages.confirm"),
          cancelButtonText: t("workflow.messages.cancel"),
          type: "warning"
        });
        await terminateProcessInstance(row.id);
        ElMessage.success(t("workflow.manage.terminateSuccess"));
        loadInstances();
        loadMonitorData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("workflow.manage.terminateFailed"));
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
        tasks = allTasks.filter((t2) => {
          if (t2.assignee && String(t2.assignee) === currentUserId) {
            return true;
          }
          if (t2.candidateUsers && t2.candidateUsers.includes(currentUserId)) {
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
            const existingIds = new Set(tasks.map((t2) => t2.id));
            groupTasks.forEach((t2) => {
              if (!existingIds.has(t2.id)) {
                tasks.push(t2);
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
        ElMessage.success(t("workflow.manage.claimSuccess"));
        loadTasks();
      } catch (error) {
        ElMessage.error(t("workflow.manage.claimFailed"));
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
        ElMessage.success(t("workflow.messages.submitSuccess"));
        taskCompleteVisible.value = false;
        loadTasks();
        loadMonitorData();
      } catch (error) {
        ElMessage.error(t("workflow.messages.submitFailed"));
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
        ElMessage.error(t("workflow.manage.loadHistoryTasksFailed"));
      }
    };
    const formatDuration = (millis) => {
      if (!millis) return "-";
      const seconds = Math.floor(millis / 1e3);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      if (days > 0) return t("workflow.manage.durationDaysHours", { days, hours: hours % 24 });
      if (hours > 0) return t("workflow.manage.durationHoursMinutes", { hours, minutes: minutes % 60 });
      if (minutes > 0) return t("workflow.manage.durationMinutesSeconds", { minutes, seconds: seconds % 60 });
      return t("workflow.manage.durationSeconds", { seconds });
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
          createBaseVNode("h2", null, toDisplayString(_ctx.$t("workflow.manage.title")), 1),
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
                createTextVNode(" " + toDisplayString(_ctx.$t("workflow.manage.createProcess")), 1)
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
              label: _ctx.$t("workflow.businessFlow.title"),
              name: "business-flow"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_4, [
                  createVNode(_component_el_alert, {
                    title: _ctx.$t("workflow.businessFlow.alertTitle"),
                    type: "info",
                    closable: false,
                    "show-icon": "",
                    style: { "margin-bottom": "16px" }
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("workflow.businessFlow.alertDesc")), 1)
                    ]),
                    _: 1
                  }, 8, ["title"]),
                  createBaseVNode("div", _hoisted_5, [
                    createVNode(_component_el_button, {
                      onClick: handleInitDefaultBusiness,
                      loading: initializing.value
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("workflow.businessFlow.initDefault")), 1)
                      ]),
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
                        createTextVNode(" " + toDisplayString(_ctx.$t("workflow.businessFlow.addBusiness")), 1)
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
                        label: _ctx.$t("workflow.businessFlow.businessKey"),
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
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "businessName",
                        label: _ctx.$t("workflow.businessFlow.businessName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "description",
                        label: _ctx.$t("workflow.messages.description"),
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.businessFlow.relatedProcess"),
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
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.notConfigured")), 1)
                            ]),
                            _: 1
                          }))
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.status"),
                        width: "80"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.status === 1 ? "success" : "info",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.status === 1 ? _ctx.$t("workflow.messages.enabled") : _ctx.$t("workflow.messages.disabled")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "180",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleEditBusiness(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.edit")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: row.status === 1 ? "warning" : "success",
                            link: "",
                            onClick: ($event) => handleToggleBusinessStatus(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.status === 1 ? _ctx.$t("workflow.businessFlow.disable") : _ctx.$t("workflow.businessFlow.enable")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type", "onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleDeleteBusiness(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.delete")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, businessLoading.value]
                  ])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("workflow.manage.definitions"),
              name: "definitions"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_6, [
                  createBaseVNode("div", _hoisted_7, [
                    createVNode(_component_el_input, {
                      modelValue: definitionSearch.value,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => definitionSearch.value = $event),
                      placeholder: _ctx.$t("workflow.manage.searchDefinitionPlaceholder"),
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
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: definitionList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: _ctx.$t("workflow.manage.processName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "key",
                        label: _ctx.$t("workflow.manage.processKey"),
                        "min-width": "120"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "version",
                        label: _ctx.$t("workflow.manage.version"),
                        width: "80"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.status"),
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.suspended ? "danger" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? _ctx.$t("workflow.manage.suspended") : _ctx.$t("workflow.manage.active")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "deploymentTime",
                        label: _ctx.$t("workflow.manage.deploymentTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "250",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleEditProcess(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.edit")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewProcess(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.view")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleCopyProcess(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.copy")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: row.suspended ? "success" : "warning",
                            link: "",
                            onClick: ($event) => handleToggleStatus(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? _ctx.$t("workflow.manage.activate") : _ctx.$t("workflow.manage.suspend")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type", "onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleDeleteProcess(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.delete")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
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
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("workflow.manage.instances"),
              name: "instances"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_9, [
                  createBaseVNode("div", _hoisted_10, [
                    createVNode(_component_el_input, {
                      modelValue: instanceSearch.value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => instanceSearch.value = $event),
                      placeholder: _ctx.$t("workflow.manage.searchInstancePlaceholder"),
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
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: instanceList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: _ctx.$t("workflow.manage.instanceId"),
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: _ctx.$t("workflow.manage.processKey"),
                        "min-width": "120"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: _ctx.$t("workflow.manage.businessKey"),
                        "min-width": "100"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: _ctx.$t("workflow.manage.instanceName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.status"),
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.suspended ? "warning" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.suspended ? _ctx.$t("workflow.manage.paused") : _ctx.$t("workflow.manage.running")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: _ctx.$t("workflow.manage.startTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "200",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewInstance(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.detail")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "warning",
                            link: "",
                            onClick: ($event) => handleSuspendInstance(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.pause")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "success",
                            link: "",
                            onClick: ($event) => handleActivateInstance(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.manage.activate")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "danger",
                            link: "",
                            onClick: ($event) => handleTerminateInstance(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.terminate")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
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
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("workflow.manage.myTasks"),
              name: "tasks"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("div", _hoisted_13, [
                    createVNode(_component_el_input, {
                      modelValue: taskSearch.value,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => taskSearch.value = $event),
                      placeholder: _ctx.$t("workflow.manage.searchTaskPlaceholder"),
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
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: taskList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: _ctx.$t("workflow.manage.taskName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "description",
                        label: _ctx.$t("workflow.manage.taskDescription"),
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "assignee",
                        label: _ctx.$t("workflow.manage.assignee"),
                        "min-width": "100"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "createTime",
                        label: _ctx.$t("workflow.manage.createTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "dueDate",
                        label: _ctx.$t("workflow.manage.dueDate"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "150",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleClaimTask(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.manage.claim")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "success",
                            link: "",
                            onClick: ($event) => handleCompleteTask(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.manage.handle")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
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
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("workflow.manage.monitor"),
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
                            createBaseVNode("div", _hoisted_18, toDisplayString(_ctx.$t("workflow.manage.running")), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_19, [
                            createBaseVNode("div", _hoisted_20, toDisplayString(monitorData.suspendedCount), 1),
                            createBaseVNode("div", _hoisted_21, toDisplayString(_ctx.$t("workflow.manage.paused")), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_22, [
                            createBaseVNode("div", _hoisted_23, toDisplayString(monitorData.completedCount), 1),
                            createBaseVNode("div", _hoisted_24, toDisplayString(_ctx.$t("workflow.manage.completed")), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 6 }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_25, [
                            createBaseVNode("div", _hoisted_26, toDisplayString(monitorData.terminatedCount), 1),
                            createBaseVNode("div", _hoisted_27, toDisplayString(_ctx.$t("workflow.manage.terminated")), 1)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createBaseVNode("h3", null, toDisplayString(_ctx.$t("workflow.manage.runningProcesses")), 1),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: runningInstances.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: _ctx.$t("workflow.manage.instanceId"),
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: _ctx.$t("workflow.manage.processKey"),
                        "min-width": "120"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: _ctx.$t("workflow.manage.businessKey"),
                        "min-width": "100"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: _ctx.$t("workflow.manage.instanceName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: _ctx.$t("workflow.manage.startTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewInstance(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.detail")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, runningLoading.value]
                  ])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("workflow.manage.history"),
              name: "history"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_28, [
                  createBaseVNode("div", _hoisted_29, [
                    createVNode(_component_el_input, {
                      modelValue: historySearch.value,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => historySearch.value = $event),
                      placeholder: _ctx.$t("workflow.manage.searchHistoryPlaceholder"),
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
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  withDirectives((openBlock(), createBlock(_component_el_table, {
                    data: historyList.value,
                    stripe: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "id",
                        label: _ctx.$t("workflow.manage.instanceId"),
                        "min-width": "200",
                        "show-overflow-tooltip": ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "processDefinitionKey",
                        label: _ctx.$t("workflow.manage.processKey"),
                        "min-width": "120"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "businessKey",
                        label: _ctx.$t("workflow.manage.businessKey"),
                        "min-width": "100"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "name",
                        label: _ctx.$t("workflow.manage.instanceName"),
                        "min-width": "150"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.status"),
                        width: "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            type: row.endTime ? "info" : "success",
                            size: "small"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.endTime ? _ctx.$t("workflow.manage.completed") : _ctx.$t("workflow.manage.inProgress")), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "startTime",
                        label: _ctx.$t("workflow.manage.startTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "endTime",
                        label: _ctx.$t("workflow.manage.endTime"),
                        width: "180"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "durationInMillis",
                        label: _ctx.$t("workflow.manage.duration"),
                        width: "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(formatDuration(row.durationInMillis)), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: _ctx.$t("workflow.messages.actions"),
                        width: "150",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: ($event) => handleViewHistoryDetail(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.messages.detail")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            type: "info",
                            link: "",
                            onClick: ($event) => handleViewHistoryTasks(row)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("workflow.manage.tasks")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [_directive_loading, historyLoading.value]
                  ]),
                  createBaseVNode("div", _hoisted_30, [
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
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: businessDialogVisible.value,
          "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => businessDialogVisible.value = $event),
          title: isBusinessEdit.value ? _ctx.$t("workflow.businessFlow.editTitle") : _ctx.$t("workflow.businessFlow.addTitle"),
          width: "600px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[17] || (_cache[17] = ($event) => businessDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleBusinessSubmit,
              loading: businessSubmitting.value
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.confirm")), 1)
              ]),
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
                  label: _ctx.$t("workflow.businessFlow.businessKey"),
                  prop: "businessKey"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.businessKey,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => businessForm.businessKey = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.businessKeyPlaceholder"),
                      disabled: isBusinessEdit.value
                    }, null, 8, ["modelValue", "placeholder", "disabled"]),
                    createBaseVNode("div", _hoisted_31, toDisplayString(_ctx.$t("workflow.businessFlow.businessKeyTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.businessName"),
                  prop: "businessName"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.businessName,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => businessForm.businessName = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.businessNamePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.messages.description"),
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: businessForm.description,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => businessForm.description = $event),
                      type: "textarea",
                      rows: 2,
                      placeholder: _ctx.$t("workflow.businessFlow.descriptionPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.relatedProcess"),
                  prop: "processDefinitionId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: businessForm.processDefinitionId,
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => businessForm.processDefinitionId = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.selectProcess"),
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
                              createBaseVNode("span", _hoisted_32, "V" + toDisplayString(proc.version), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"]),
                    createBaseVNode("div", _hoisted_33, toDisplayString(_ctx.$t("workflow.businessFlow.selectProcessTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: instanceDetailVisible.value,
          "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => instanceDetailVisible.value = $event),
          title: _ctx.$t("workflow.manage.instanceDetailTitle"),
          width: "70%"
        }, {
          default: withCtx(() => [
            instanceDetail.value ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.instanceId")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.id), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.processDefinitionId")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.processDefinitionId), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.processKey")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.processDefinitionKey), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.businessKey")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.businessKey), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.instanceName")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.messages.description")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.description), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.manage.startTime")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(instanceDetail.value.startTime), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("workflow.messages.status")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tag, {
                      type: instanceDetail.value.suspended ? "warning" : "success"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(instanceDetail.value.suspended ? _ctx.$t("workflow.manage.paused") : _ctx.$t("workflow.manage.running")), 1)
                      ]),
                      _: 1
                    }, 8, ["type"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })) : createCommentVNode("", true),
            createVNode(_component_el_divider, { "content-position": "left" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.manage.processVariables")), 1)
              ]),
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
                  label: _ctx.$t("workflow.manage.variableName")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "value",
                  label: _ctx.$t("workflow.manage.variableValue"),
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"]),
            createVNode(_component_el_divider, { "content-position": "left" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.manage.currentTasks")), 1)
              ]),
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
                  label: _ctx.$t("workflow.manage.taskName")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "assignee",
                  label: _ctx.$t("workflow.manage.assignee")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "createTime",
                  label: _ctx.$t("workflow.manage.createTime")
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: taskCompleteVisible.value,
          "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => taskCompleteVisible.value = $event),
          title: _ctx.$t("workflow.manage.completeTaskTitle"),
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[23] || (_cache[23] = ($event) => taskCompleteVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: submitTaskComplete
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.submit")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: taskForm,
              "label-width": "80px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.manage.taskName")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: taskForm.name,
                      "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => taskForm.name = $event),
                      disabled: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.manage.approvalComment")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: taskForm.comment,
                      "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => taskForm.comment = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: _ctx.$t("workflow.manage.approvalCommentPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.manage.approvalResult")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: taskForm.approved,
                      "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => taskForm.approved = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio, { value: true }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("workflow.manage.approve")), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_radio, { value: false }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("workflow.manage.reject")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: historyTasksVisible.value,
          "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => historyTasksVisible.value = $event),
          title: _ctx.$t("workflow.manage.historyTasksTitle"),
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
                  label: _ctx.$t("workflow.manage.taskName")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "assignee",
                  label: _ctx.$t("workflow.manage.assignee")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "createTime",
                  label: _ctx.$t("workflow.manage.createTime")
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "deleteReason",
                  label: _ctx.$t("workflow.manage.completionStatus")
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.deleteReason === "completed" ? _ctx.$t("workflow.manage.completed") : _ctx.$t("workflow.manage.rejected")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const manage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7b753934"]]);
export {
  manage as default
};
