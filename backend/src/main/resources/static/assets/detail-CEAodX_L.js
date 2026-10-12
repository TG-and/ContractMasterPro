import { aV as useI18n, H as openBlock, L as createElementBlock, P as createBaseVNode, F as Fragment, ab as renderList, R as normalizeClass, X as createCommentVNode, Z as toDisplayString, c as computed, aU as useRouter, aX as useRoute, m as onMounted, ag as resolveComponent, M as createVNode, Y as createTextVNode, u as unref, aW as createStaticVNode, V as withDirectives, _ as vShow, O as withCtx, ap as vModelText, aY as vModelSelect, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { getContractById, getMilestones, submitContract, cancelContractApproval, updateMilestone, createMilestone, deleteMilestone } from "./index-B6hHEr6v.js";
import { g as getContractReviewHistory } from "./index-B6Ms70qh.js";
import { a as approve, r as reject, g as getTodoList } from "./index-Ce9Bo5Hv.js";
import { s as service } from "./index-Cvd6M3M0.js";
import { u as useFormat } from "./useFormat-CHwDhW6M.js";
const _hoisted_1$1 = { class: "lifecycle-tracker" };
const _hoisted_2$1 = { class: "lifecycle-stages" };
const _hoisted_3$1 = { class: "stage-node" };
const _hoisted_4$1 = { class: "node-circle" };
const _hoisted_5$1 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "3"
};
const _hoisted_6$1 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "3"
};
const _hoisted_7$1 = { key: 2 };
const _hoisted_8$1 = { class: "stage-label" };
const _hoisted_9$1 = {
  key: 0,
  class: "current-stage-info"
};
const _hoisted_10$1 = { class: "info-header" };
const _hoisted_11$1 = {
  key: 0,
  class: "stage-time"
};
const _hoisted_12$1 = { class: "stage-desc" };
const _sfc_main$1 = {
  __name: "ContractLifecycle",
  props: {
    status: {
      type: String,
      required: true
    },
    currentNode: {
      type: String,
      default: ""
    },
    updatedAt: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const { t } = useI18n();
    const props = __props;
    const stages = computed(() => [
      {
        key: "draft",
        label: t("contract.lifecycle.stages.draft.label"),
        statusText: t("contract.lifecycle.stages.draft.statusText"),
        description: t("contract.lifecycle.stages.draft.description"),
        icon: "edit"
      },
      {
        key: "pending",
        label: t("contract.lifecycle.stages.pending.label"),
        statusText: t("contract.lifecycle.stages.pending.statusText"),
        description: t("contract.lifecycle.stages.pending.description"),
        icon: "clock"
      },
      {
        key: "reviewing",
        label: t("contract.lifecycle.stages.reviewing.label"),
        statusText: t("contract.lifecycle.stages.reviewing.statusText"),
        description: t("contract.lifecycle.stages.reviewing.description"),
        icon: "search"
      },
      {
        key: "approved",
        label: t("contract.lifecycle.stages.approved.label"),
        statusText: t("contract.lifecycle.stages.approved.statusText"),
        description: t("contract.lifecycle.stages.approved.description"),
        icon: "check"
      },
      {
        key: "signed",
        label: t("contract.lifecycle.stages.signed.label"),
        statusText: t("contract.lifecycle.stages.signed.statusText"),
        description: t("contract.lifecycle.stages.signed.description"),
        icon: "file-signature"
      },
      {
        key: "executing",
        label: t("contract.lifecycle.stages.executing.label"),
        statusText: t("contract.lifecycle.stages.executing.statusText"),
        description: t("contract.lifecycle.stages.executing.description"),
        icon: "play"
      },
      {
        key: "completed",
        label: t("contract.lifecycle.stages.completed.label"),
        statusText: t("contract.lifecycle.stages.completed.statusText"),
        description: t("contract.lifecycle.stages.completed.description"),
        icon: "flag"
      },
      {
        key: "archived",
        label: t("contract.lifecycle.stages.archived.label"),
        statusText: t("contract.lifecycle.stages.archived.statusText"),
        description: t("contract.lifecycle.stages.archived.description"),
        icon: "archive"
      }
    ]);
    const rejectedStage = computed(() => ({
      key: "rejected",
      label: t("contract.lifecycle.rejected.label"),
      statusText: t("contract.lifecycle.rejected.statusText"),
      description: t("contract.lifecycle.rejected.description"),
      icon: "x"
    }));
    const statusToStage = {
      draft: "draft",
      pending: "pending",
      reviewing: "reviewing",
      approved: "approved",
      rejected: "rejected",
      signed: "signed",
      executing: "executing",
      completed: "completed",
      archived: "archived"
    };
    const currentStage = computed(() => {
      const stageKey = statusToStage[props.status];
      if (stageKey === "rejected") return rejectedStage.value;
      return stages.value.find((s) => s.key === stageKey);
    });
    const currentStatusClass = computed(() => {
      if (props.status === "rejected") return "rejected";
      if (props.status === "completed") return "completed";
      if (props.status === "archived") return "archived";
      return "active";
    });
    const currentStageInfo = computed(() => {
      if (!currentStage.value) return {};
      return {
        statusText: currentStage.value.statusText,
        description: currentStage.value.description,
        time: props.updatedAt
      };
    });
    function isCompleted(key) {
      const currentIndex = stages.value.findIndex((s) => s.key === statusToStage[props.status]);
      const targetIndex = stages.value.findIndex((s) => s.key === key);
      if (props.status === "rejected") {
        return targetIndex < currentIndex;
      }
      return targetIndex < currentIndex;
    }
    function isCurrent(key) {
      const stageKey = statusToStage[props.status];
      if (props.status === "rejected") {
        return key === "rejected";
      }
      return key === stageKey;
    }
    function isRejected(key) {
      return props.status === "rejected" && key === "rejected";
    }
    function isLineActive(index) {
      const currentIndex = stages.value.findIndex((s) => s.key === statusToStage[props.status]);
      if (props.status === "rejected") {
        return false;
      }
      return index <= currentIndex;
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (stage, index) => {
            return openBlock(), createElementBlock("div", {
              key: stage.key,
              class: normalizeClass(["stage-item", { completed: isCompleted(stage.key), current: isCurrent(stage.key), rejected: isRejected(stage.key) }])
            }, [
              index > 0 ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: normalizeClass(["stage-line", { active: isLineActive(index) }])
              }, null, 2)) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_3$1, [
                createBaseVNode("div", _hoisted_4$1, [
                  isCompleted(stage.key) && !isRejected(stage.key) ? (openBlock(), createElementBlock("svg", _hoisted_5$1, [..._cache[0] || (_cache[0] = [
                    createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                  ])])) : isRejected(stage.key) ? (openBlock(), createElementBlock("svg", _hoisted_6$1, [..._cache[1] || (_cache[1] = [
                    createBaseVNode("line", {
                      x1: "18",
                      y1: "6",
                      x2: "6",
                      y2: "18"
                    }, null, -1),
                    createBaseVNode("line", {
                      x1: "6",
                      y1: "6",
                      x2: "18",
                      y2: "18"
                    }, null, -1)
                  ])])) : (openBlock(), createElementBlock("span", _hoisted_7$1, toDisplayString(index + 1), 1))
                ]),
                createBaseVNode("span", _hoisted_8$1, toDisplayString(stage.label), 1)
              ])
            ], 2);
          }), 128))
        ]),
        currentStage.value ? (openBlock(), createElementBlock("div", _hoisted_9$1, [
          createBaseVNode("div", _hoisted_10$1, [
            createBaseVNode("span", {
              class: normalizeClass(["stage-status", currentStatusClass.value])
            }, toDisplayString(currentStageInfo.value.statusText), 3),
            currentStageInfo.value.time ? (openBlock(), createElementBlock("span", _hoisted_11$1, toDisplayString(currentStageInfo.value.time), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("p", _hoisted_12$1, toDisplayString(currentStageInfo.value.description), 1)
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const ContractLifecycle = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-c53bc870"]]);
const _hoisted_1 = { class: "contract-detail-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-left" };
const _hoisted_4 = { class: "header-info" };
const _hoisted_5 = { class: "page-title" };
const _hoisted_6 = { class: "contract-meta" };
const _hoisted_7 = { class: "meta-item" };
const _hoisted_8 = { class: "meta-item" };
const _hoisted_9 = { class: "header-actions" };
const _hoisted_10 = { class: "content-wrapper" };
const _hoisted_11 = { class: "info-main" };
const _hoisted_12 = { class: "section-card" };
const _hoisted_13 = { class: "tabs-container" };
const _hoisted_14 = { class: "tabs-header" };
const _hoisted_15 = { class: "section-card" };
const _hoisted_16 = { class: "card-header" };
const _hoisted_17 = { class: "card-title" };
const _hoisted_18 = { class: "info-grid" };
const _hoisted_19 = { class: "info-item" };
const _hoisted_20 = { class: "info-label" };
const _hoisted_21 = { class: "info-value" };
const _hoisted_22 = { class: "info-item" };
const _hoisted_23 = { class: "info-label" };
const _hoisted_24 = { class: "info-value amount" };
const _hoisted_25 = { class: "info-item" };
const _hoisted_26 = { class: "info-label" };
const _hoisted_27 = { class: "info-value" };
const _hoisted_28 = { class: "info-item" };
const _hoisted_29 = { class: "info-label" };
const _hoisted_30 = { class: "info-value" };
const _hoisted_31 = {
  key: 0,
  class: "info-item"
};
const _hoisted_32 = { class: "info-label" };
const _hoisted_33 = { class: "info-value" };
const _hoisted_34 = { class: "info-item" };
const _hoisted_35 = { class: "info-label" };
const _hoisted_36 = { class: "info-value" };
const _hoisted_37 = { class: "info-item" };
const _hoisted_38 = { class: "info-label" };
const _hoisted_39 = { class: "info-value" };
const _hoisted_40 = { class: "section-card" };
const _hoisted_41 = { class: "card-header" };
const _hoisted_42 = { class: "card-title" };
const _hoisted_43 = {
  key: 0,
  class: "content-body"
};
const _hoisted_44 = {
  key: 1,
  class: "content-placeholder"
};
const _hoisted_45 = { class: "section-card" };
const _hoisted_46 = { class: "card-header" };
const _hoisted_47 = { class: "card-title" };
const _hoisted_48 = {
  key: 0,
  class: "workflow-info"
};
const _hoisted_49 = { class: "workflow-name" };
const _hoisted_50 = {
  key: 0,
  class: "pending-approval-bar"
};
const _hoisted_51 = { class: "pending-task-info" };
const _hoisted_52 = { class: "pending-actions" };
const _hoisted_53 = { class: "approval-flow" };
const _hoisted_54 = { class: "node-icon" };
const _hoisted_55 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_56 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_57 = { key: 2 };
const _hoisted_58 = { class: "node-content" };
const _hoisted_59 = { class: "node-title" };
const _hoisted_60 = { class: "node-handler" };
const _hoisted_61 = {
  key: 0,
  class: "node-time"
};
const _hoisted_62 = {
  key: 1,
  class: "node-opinion"
};
const _hoisted_63 = { class: "section-card" };
const _hoisted_64 = { class: "card-header" };
const _hoisted_65 = { class: "card-title" };
const _hoisted_66 = { class: "milestone-stats" };
const _hoisted_67 = { class: "stat-item" };
const _hoisted_68 = { class: "stat-value" };
const _hoisted_69 = { class: "stat-label" };
const _hoisted_70 = { class: "stat-item" };
const _hoisted_71 = { class: "stat-value completed" };
const _hoisted_72 = { class: "stat-label" };
const _hoisted_73 = { class: "stat-item" };
const _hoisted_74 = { class: "stat-value pending" };
const _hoisted_75 = { class: "stat-label" };
const _hoisted_76 = { class: "stat-item" };
const _hoisted_77 = { class: "stat-value delayed" };
const _hoisted_78 = { class: "stat-label" };
const _hoisted_79 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_80 = {
  key: 1,
  class: "milestone-list"
};
const _hoisted_81 = {
  key: 0,
  class: "milestone-line"
};
const _hoisted_82 = { class: "milestone-icon" };
const _hoisted_83 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_84 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_85 = { key: 2 };
const _hoisted_86 = { class: "milestone-content" };
const _hoisted_87 = { class: "milestone-header" };
const _hoisted_88 = { class: "milestone-name" };
const _hoisted_89 = { class: "milestone-dates" };
const _hoisted_90 = { class: "date-item" };
const _hoisted_91 = { class: "date-label" };
const _hoisted_92 = { class: "date-value" };
const _hoisted_93 = {
  key: 0,
  class: "date-item"
};
const _hoisted_94 = { class: "date-label" };
const _hoisted_95 = { class: "date-value completed" };
const _hoisted_96 = {
  key: 0,
  class: "milestone-remark"
};
const _hoisted_97 = { class: "remark-label" };
const _hoisted_98 = { class: "remark-value" };
const _hoisted_99 = { class: "milestone-actions" };
const _hoisted_100 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_101 = { class: "approval-dialog-content" };
const _hoisted_102 = { class: "dialog-info" };
const _hoisted_103 = { class: "label" };
const _hoisted_104 = { class: "value" };
const _hoisted_105 = {
  key: 0,
  class: "dialog-info"
};
const _hoisted_106 = { class: "label" };
const _hoisted_107 = { class: "value" };
const _hoisted_108 = { class: "form-group" };
const _hoisted_109 = { class: "form-label" };
const _hoisted_110 = ["placeholder"];
const _hoisted_111 = { class: "milestone-dialog-content" };
const _hoisted_112 = { class: "form-group" };
const _hoisted_113 = { class: "form-label" };
const _hoisted_114 = ["placeholder"];
const _hoisted_115 = { class: "form-row" };
const _hoisted_116 = { class: "form-group" };
const _hoisted_117 = { class: "form-label" };
const _hoisted_118 = { class: "form-group" };
const _hoisted_119 = { class: "form-label" };
const _hoisted_120 = { class: "form-group" };
const _hoisted_121 = { class: "form-label" };
const _hoisted_122 = { value: "pending" };
const _hoisted_123 = { value: "completed" };
const _hoisted_124 = { value: "delayed" };
const _hoisted_125 = { class: "form-group" };
const _hoisted_126 = { class: "form-label" };
const _hoisted_127 = ["placeholder"];
const _hoisted_128 = { class: "section-card" };
const _hoisted_129 = { class: "card-header" };
const _hoisted_130 = { class: "card-title" };
const _hoisted_131 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_132 = {
  key: 1,
  class: "review-cards"
};
const _hoisted_133 = { class: "review-card-header" };
const _hoisted_134 = { class: "review-time" };
const _hoisted_135 = {
  key: 0,
  class: "review-focus-points"
};
const _hoisted_136 = { class: "label" };
const _hoisted_137 = { class: "value" };
const _hoisted_138 = {
  key: 1,
  class: "review-issues"
};
const _hoisted_139 = { class: "label" };
const _hoisted_140 = { class: "value" };
const _hoisted_141 = { class: "review-actions" };
const _hoisted_142 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_143 = { class: "info-side" };
const _hoisted_144 = { class: "section-card" };
const _hoisted_145 = { class: "card-header" };
const _hoisted_146 = { class: "card-title" };
const _hoisted_147 = { class: "attachment-list" };
const _hoisted_148 = { class: "file-info" };
const _hoisted_149 = { class: "file-name" };
const _hoisted_150 = { class: "file-size" };
const _hoisted_151 = ["onClick", "title"];
const _hoisted_152 = {
  key: 0,
  class: "no-attachment"
};
const _hoisted_153 = { class: "section-card" };
const _hoisted_154 = { class: "card-header" };
const _hoisted_155 = { class: "card-title" };
const _hoisted_156 = { class: "timeline" };
const _hoisted_157 = { class: "timeline-content" };
const _hoisted_158 = { class: "log-action" };
const _hoisted_159 = { class: "log-time" };
const _hoisted_160 = { class: "log-user" };
const _sfc_main = {
  __name: "detail",
  setup(__props) {
    const router = useRouter();
    const route = useRoute();
    const { t, te } = useI18n();
    const {
      formatDateTime: formatDateTimeTz,
      formatCurrency: formatCurrencyTz
    } = useFormat();
    const activeTab = ref("info");
    const contract = ref({
      id: null,
      title: "",
      contractNo: "",
      type: "",
      partyA: "",
      partyB: "",
      partyC: "",
      amount: "",
      currency: "CNY",
      signDate: "",
      startDate: "",
      endDate: "",
      status: "",
      content: ""
    });
    const attachments = ref([]);
    const operationLogs = ref([]);
    const approvalNodes = ref([]);
    const reviewHistory = ref([]);
    const loadingReviewHistory = ref(false);
    const pendingTask = ref(null);
    const loadingWorkflow = ref(false);
    const showApprovalDialog = ref(false);
    const approvalComment = ref("");
    const approvalAction = ref("approve");
    const contractWorkflowInfo = ref({
      workflowId: null,
      workflowName: "",
      workflowInstanceId: null,
      status: ""
    });
    const milestones = ref([]);
    const loadingMilestones = ref(false);
    const showMilestoneDialog = ref(false);
    const editingMilestone = ref(null);
    const milestoneForm = ref({
      name: "",
      plannedDate: "",
      actualDate: "",
      status: "pending",
      remark: ""
    });
    const milestoneStats = computed(() => {
      const total = milestones.value.length;
      const completed = milestones.value.filter((m) => m.status === "completed").length;
      const pending = milestones.value.filter((m) => m.status === "pending").length;
      const delayed = milestones.value.filter((m) => m.status === "delayed").length;
      return { total, completed, pending, delayed };
    });
    const mockContract = {
      id: 1,
      title: "某某项目软件开发服务合同",
      contractNo: "CT-20240215-001",
      type: "服务合同",
      partyA: "北京科技有限公司",
      partyB: "上海软件开发公司",
      partyC: "北京担保公司",
      amount: "500000",
      currency: "CNY",
      signDate: "2024-02-15",
      startDate: "2024-03-01",
      endDate: "2024-12-31",
      status: "reviewing",
      updatedAt: "2024-02-16 09:30",
      content: "本合同约定甲方委托乙方进行某某项目的软件开发工作，包括需求分析、系统设计、编码实现、测试验收等环节。合同金额为人民币伍拾万元整。"
    };
    function fetchContract() {
      const id = route.params.id;
      if (id) {
        getContractById(id).then((res) => {
          const data = res.data || res;
          if (data && data.id) {
            contract.value = {
              id: data.id,
              title: data.title || "",
              contractNo: data.contractNo || "",
              type: data.type || "",
              partyA: data.partyA || "",
              partyB: data.partyB || "",
              partyC: data.partyC || "",
              amount: data.amount || "",
              currency: data.currency || "CNY",
              signDate: data.signDate || "",
              startDate: data.startDate || "",
              endDate: data.endDate || "",
              status: data.status || "draft",
              content: data.content || "",
              updatedAt: data.updatedAt || ""
            };
            fetchApprovalProgress(id);
            fetchWorkflowTasks(id);
            fetchReviewHistory(id);
          }
        }).catch((err) => {
          console.error("获取合同详情失败:", err);
          contract.value = { ...mockContract, id: parseInt(id) };
        });
      }
    }
    async function fetchApprovalProgress(contractId) {
      var _a, _b, _c;
      try {
        const res = await service.get(`/contract-approval/progress/${contractId}`);
        const data = res.data || res;
        if (data && data.hasProcess) {
          contractWorkflowInfo.value = {
            workflowId: ((_a = data.processInstance) == null ? void 0 : _a.processInstanceId) || null,
            workflowName: t("contract.detail.approvalProcessName"),
            workflowInstanceId: ((_b = data.processInstance) == null ? void 0 : _b.processInstanceId) || null,
            status: data.status || ""
          };
          if (((_c = data.processInstance) == null ? void 0 : _c.tasks) && data.processInstance.tasks.length > 0) {
            const tasks = data.processInstance.tasks;
            approvalNodes.value = tasks.map((task, index) => ({
              title: task.taskName || task.name || t("contract.detail.approvalNode", { index: index + 1 }),
              handler: task.assignee || t("contract.detail.pendingHandler"),
              status: index === 0 ? "current" : "pending",
              time: "",
              opinion: ""
            }));
          }
        } else {
          contractWorkflowInfo.value = {
            workflowId: null,
            workflowName: "",
            workflowInstanceId: null,
            status: contract.value.status === "pending" || contract.value.status === "reviewing" ? "running" : contract.value.status
          };
        }
        const historyRes = await service.get(`/contract-approval/history/${contractId}`);
        const historyData = historyRes.data || historyRes;
        if (historyData && historyData.hasHistory && historyData.historicTasks) {
          const historicTasks = historyData.historicTasks;
          if (historicTasks.length > 0) {
            const historyNodes = historicTasks.map((task) => ({
              title: task.taskName || task.name || t("contract.detail.approvalNodeDefault"),
              handler: task.assignee || task.assigneeId || "-",
              status: "completed",
              time: task.endTime || task.time || "",
              opinion: task.comment || ""
            }));
            approvalNodes.value = [...historyNodes, ...approvalNodes.value];
          }
        }
      } catch (error) {
        console.error("获取审批进度失败:", error);
      }
    }
    async function fetchWorkflowTasks(contractId) {
      var _a;
      loadingWorkflow.value = true;
      try {
        const res = await getTodoList({ contractId, page: 0, size: 10 });
        const tasks = ((_a = res.data) == null ? void 0 : _a.content) || res.data || res.content || [];
        if (tasks.length > 0) {
          pendingTask.value = tasks[0];
        } else {
          pendingTask.value = null;
        }
      } catch (error) {
        console.error("获取待办任务失败:", error);
        pendingTask.value = null;
      } finally {
        loadingWorkflow.value = false;
      }
    }
    function openApprovalDialog(action) {
      approvalAction.value = action;
      approvalComment.value = "";
      showApprovalDialog.value = true;
    }
    async function handleApproval() {
      if (!pendingTask.value) return;
      try {
        if (approvalAction.value === "approve") {
          await approve(pendingTask.value.id, { comment: approvalComment.value });
          ElMessage.success(t("contract.messages.approvalSuccess"));
        } else {
          await reject(pendingTask.value.id, { comment: approvalComment.value });
          ElMessage.success(t("contract.messages.rejected"));
        }
        showApprovalDialog.value = false;
        fetchWorkflowTasks(route.params.id);
      } catch (error) {
        console.error("审批操作失败:", error);
        ElMessage.error(t("contract.messages.operationFailed"));
      }
    }
    async function fetchReviewHistory(contractId) {
      loadingReviewHistory.value = true;
      try {
        const res = await getContractReviewHistory(contractId, { page: 0, size: 10 });
        reviewHistory.value = res.data.content || [];
      } catch (error) {
        console.error("获取审核历史失败:", error);
      } finally {
        loadingReviewHistory.value = false;
      }
    }
    function getRiskTagType(riskLevel) {
      const types = {
        high: "danger",
        medium: "warning",
        low: "success"
      };
      return types[riskLevel] || "info";
    }
    function getRiskLabel(riskLevel) {
      const key = "contract.detail.risk." + riskLevel;
      return riskLevel && te(key) ? t(key) : t("contract.detail.risk.unknown");
    }
    function formatDateTime(dateTime) {
      if (!dateTime) return "-";
      return formatDateTimeTz(dateTime, { withSeconds: false });
    }
    function goToAIReview() {
      router.push({
        path: "/ai/review",
        query: { contractId: contract.value.id }
      });
    }
    function viewReviewDetail(record) {
      router.push({
        path: "/ai/history",
        query: { id: record.id }
      });
    }
    function getWorkflowStatusType(status) {
      const types = {
        running: "primary",
        completed: "success",
        rejected: "danger",
        withdrawn: "info"
      };
      return types[status] || "info";
    }
    function getWorkflowStatusText(status) {
      const key = "contract.detail.workflowStatus." + status;
      return status && te(key) ? t(key) : t("contract.detail.workflowStatus.unknown");
    }
    async function fetchMilestones() {
      loadingMilestones.value = true;
      try {
        const contractId = route.params.id;
        const res = await getMilestones(contractId);
        milestones.value = Array.isArray(res) ? res : res.data || [];
      } catch (error) {
        console.error("获取里程碑失败:", error);
        milestones.value = [];
      } finally {
        loadingMilestones.value = false;
      }
    }
    function openMilestoneDialog(milestone = null) {
      if (milestone) {
        editingMilestone.value = milestone;
        milestoneForm.value = {
          name: milestone.name,
          plannedDate: milestone.plannedDate,
          actualDate: milestone.actualDate,
          status: milestone.status,
          remark: milestone.remark || ""
        };
      } else {
        editingMilestone.value = null;
        milestoneForm.value = {
          name: "",
          plannedDate: "",
          actualDate: "",
          status: "pending",
          remark: ""
        };
      }
      showMilestoneDialog.value = true;
    }
    async function handleSaveMilestone() {
      if (!milestoneForm.value.name) {
        ElMessage.warning(t("contract.messages.milestoneNameRequired"));
        return;
      }
      try {
        const contractId = route.params.id;
        if (editingMilestone.value) {
          await updateMilestone(contractId, editingMilestone.value.id, milestoneForm.value);
          ElMessage.success(t("contract.messages.milestoneUpdated"));
        } else {
          await createMilestone(contractId, milestoneForm.value);
          ElMessage.success(t("contract.messages.milestoneAdded"));
        }
        showMilestoneDialog.value = false;
        fetchMilestones();
      } catch (error) {
        console.error("保存里程碑失败:", error);
        ElMessage.error(t("contract.messages.operationFailed"));
      }
    }
    async function handleDeleteMilestone(id) {
      try {
        await deleteMilestone(route.params.id, id);
        ElMessage.success(t("contract.messages.milestoneDeleted"));
        fetchMilestones();
      } catch (error) {
        console.error("删除里程碑失败:", error);
        ElMessage.error(t("contract.messages.deleteFailedRetry"));
      }
    }
    function getMilestoneStatusType(status) {
      const types = {
        completed: "success",
        pending: "warning",
        delayed: "danger"
      };
      return types[status] || "info";
    }
    function getMilestoneStatusText(status) {
      const key = "contract.detail.milestoneStatus." + status;
      return status && te(key) ? t(key) : t("contract.detail.milestoneStatus.unknown");
    }
    function goBack() {
      router.push("/contracts");
    }
    function handleEdit() {
      router.push(`/contracts/${contract.value.id}/edit`);
    }
    function handleSubmit() {
      const id = route.params.id;
      submitContract(id).then(() => {
        ElMessage.success(t("contract.messages.submitApprovalSuccess"));
        contract.value.status = "pending";
        fetchApprovalProgress(id);
      }).catch((err) => {
        console.error("提交审批失败:", err);
        ElMessage.error(t("contract.messages.submitApprovalFailed"));
      });
    }
    function handleWithdraw() {
      const id = route.params.id;
      cancelContractApproval(id, t("contract.messages.withdrawReason")).then(() => {
        ElMessage.success(t("contract.messages.withdrawn"));
        contract.value.status = "draft";
        fetchApprovalProgress(id);
      }).catch((err) => {
        console.error("撤回审批失败:", err);
        ElMessage.error(t("contract.messages.withdrawFailed"));
      });
    }
    function handleComplete() {
      ElMessage.success(t("contract.messages.contractCompleted"));
      contract.value.status = "completed";
    }
    function handleArchive() {
      ElMessage.success(t("contract.messages.contractArchived"));
      contract.value.status = "archived";
    }
    function handleUpload() {
      ElMessage.info(t("contract.messages.uploadInDevelopment"));
    }
    function handleDownload(file) {
      ElMessage.success(t("contract.messages.downloadStarted", { name: file.name }));
    }
    function getStatusText(status) {
      if (!status) return "-";
      const key = "contract.status." + status;
      return te(key) ? t(key) : status;
    }
    function getTypeText(type) {
      const typeKeys = {
        "采购合同": "purchase",
        "服务合同": "service",
        "租赁合同": "lease",
        "劳动合同": "labor",
        "其他合同": "other"
      };
      const key = typeKeys[type];
      return key ? t("contract.types." + key) : type || "-";
    }
    function formatCurrency(amount, currency) {
      var _a;
      if (amount === null || amount === void 0 || amount === "") return "-";
      return formatCurrencyTz(amount, currency || ((_a = contract.value) == null ? void 0 : _a.currency) || "CNY");
    }
    onMounted(() => {
      fetchContract();
      fetchMilestones();
    });
    return (_ctx, _cache) => {
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_date_picker = resolveComponent("el-date-picker");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(ContractLifecycle, {
          status: contract.value.status,
          "updated-at": contract.value.updatedAt,
          class: "lifecycle-section"
        }, null, 8, ["status", "updated-at"]),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("button", {
              class: "btn-back",
              onClick: goBack
            }, [
              _cache[19] || (_cache[19] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("contract.actions.back")), 1)
            ]),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("h1", _hoisted_5, toDisplayString(contract.value.title), 1),
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("span", _hoisted_7, [
                  _cache[20] || (_cache[20] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                    createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(contract.value.contractNo), 1)
                ]),
                createBaseVNode("span", {
                  class: normalizeClass(["status-tag", contract.value.status])
                }, toDisplayString(getStatusText(contract.value.status)), 3),
                createBaseVNode("span", _hoisted_8, [
                  _cache[21] || (_cache[21] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-3855255c><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-3855255c></rect><line x1="16" y1="2" x2="16" y2="6" data-v-3855255c></line><line x1="8" y1="2" x2="8" y2="6" data-v-3855255c></line><line x1="3" y1="10" x2="21" y2="10" data-v-3855255c></line></svg>', 1)),
                  createTextVNode(" " + toDisplayString(contract.value.signDate), 1)
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            contract.value.status === "draft" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("button", {
                class: "btn-secondary",
                onClick: handleEdit
              }, [
                _cache[22] || (_cache[22] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                  createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                ], -1)),
                createTextVNode(" " + toDisplayString(unref(t)("contract.actions.edit")), 1)
              ]),
              createBaseVNode("button", {
                class: "btn-primary",
                onClick: handleSubmit
              }, [
                _cache[23] || (_cache[23] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("polyline", { points: "9,11 12,14 22,4" }),
                  createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                ], -1)),
                createTextVNode(" " + toDisplayString(unref(t)("contract.actions.submit")), 1)
              ])
            ], 64)) : contract.value.status === "pending" || contract.value.status === "reviewing" ? (openBlock(), createElementBlock("button", {
              key: 1,
              class: "btn-warning",
              onClick: handleWithdraw
            }, [
              _cache[24] || (_cache[24] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("polyline", { points: "1,4 1,10 7,10" }),
                createBaseVNode("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("contract.actions.withdraw")), 1)
            ])) : contract.value.status === "approved" ? (openBlock(), createElementBlock("button", {
              key: 2,
              class: "btn-primary",
              onClick: handleComplete
            }, [
              _cache[25] || (_cache[25] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("contract.actions.complete")), 1)
            ])) : contract.value.status === "completed" ? (openBlock(), createElementBlock("button", {
              key: 3,
              class: "btn-secondary",
              onClick: handleArchive
            }, [
              _cache[26] || (_cache[26] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("polyline", { points: "21,8 21,21 3,21 3,8" }),
                createBaseVNode("rect", {
                  x: "1",
                  y: "3",
                  width: "22",
                  height: "5"
                }),
                createBaseVNode("line", {
                  x1: "10",
                  y1: "12",
                  x2: "14",
                  y2: "12"
                })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("contract.actions.archive")), 1)
            ])) : createCommentVNode("", true)
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("div", _hoisted_14, [
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "info" }]),
                    onClick: _cache[0] || (_cache[0] = ($event) => activeTab.value = "info")
                  }, [
                    _cache[27] || (_cache[27] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                      createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.detail.basicInfo")), 1)
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "content" }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => activeTab.value = "content")
                  }, [
                    _cache[28] || (_cache[28] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
                      createBaseVNode("polyline", { points: "14 2 14 8 20 8" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.detail.contractContent")), 1)
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "approval" }]),
                    onClick: _cache[2] || (_cache[2] = ($event) => activeTab.value = "approval")
                  }, [
                    _cache[29] || (_cache[29] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                      createBaseVNode("polyline", { points: "22 4 12 14.01 9 11.01" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.detail.approvalProcess")), 1)
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "milestone" }]),
                    onClick: _cache[3] || (_cache[3] = ($event) => activeTab.value = "milestone")
                  }, [
                    _cache[30] || (_cache[30] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.detail.milestoneTab")), 1)
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "ai-review" }]),
                    onClick: _cache[4] || (_cache[4] = ($event) => activeTab.value = "ai-review")
                  }, [
                    _cache[31] || (_cache[31] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                      createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                      createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.detail.aiReview")), 1)
                  ], 2)
                ])
              ])
            ]),
            withDirectives(createBaseVNode("div", _hoisted_15, [
              createBaseVNode("div", _hoisted_16, [
                createBaseVNode("h2", _hoisted_17, toDisplayString(unref(t)("contract.detail.basicInfo")), 1)
              ]),
              createBaseVNode("div", _hoisted_18, [
                createBaseVNode("div", _hoisted_19, [
                  createBaseVNode("span", _hoisted_20, toDisplayString(unref(t)("contract.type")), 1),
                  createBaseVNode("span", _hoisted_21, toDisplayString(getTypeText(contract.value.type)), 1)
                ]),
                createBaseVNode("div", _hoisted_22, [
                  createBaseVNode("span", _hoisted_23, toDisplayString(unref(t)("contract.amount")), 1),
                  createBaseVNode("span", _hoisted_24, toDisplayString(formatCurrency(contract.value.amount, contract.value.currency)), 1)
                ]),
                createBaseVNode("div", _hoisted_25, [
                  createBaseVNode("span", _hoisted_26, toDisplayString(unref(t)("contract.partyA")), 1),
                  createBaseVNode("span", _hoisted_27, toDisplayString(contract.value.partyA), 1)
                ]),
                createBaseVNode("div", _hoisted_28, [
                  createBaseVNode("span", _hoisted_29, toDisplayString(unref(t)("contract.partyB")), 1),
                  createBaseVNode("span", _hoisted_30, toDisplayString(contract.value.partyB), 1)
                ]),
                contract.value.partyC ? (openBlock(), createElementBlock("div", _hoisted_31, [
                  createBaseVNode("span", _hoisted_32, toDisplayString(unref(t)("contract.detail.partyC")), 1),
                  createBaseVNode("span", _hoisted_33, toDisplayString(contract.value.partyC), 1)
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_34, [
                  createBaseVNode("span", _hoisted_35, toDisplayString(unref(t)("contract.form.signDate")), 1),
                  createBaseVNode("span", _hoisted_36, toDisplayString(contract.value.signDate), 1)
                ]),
                createBaseVNode("div", _hoisted_37, [
                  createBaseVNode("span", _hoisted_38, toDisplayString(unref(t)("contract.detail.contractTerm")), 1),
                  createBaseVNode("span", _hoisted_39, toDisplayString(unref(t)("contract.detail.dateRange", { start: contract.value.startDate, end: contract.value.endDate })), 1)
                ])
              ])
            ], 512), [
              [vShow, activeTab.value === "info"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_40, [
              createBaseVNode("div", _hoisted_41, [
                createBaseVNode("h2", _hoisted_42, toDisplayString(unref(t)("contract.detail.contractContent")), 1)
              ]),
              contract.value.content ? (openBlock(), createElementBlock("div", _hoisted_43, [
                createBaseVNode("p", null, toDisplayString(contract.value.content), 1)
              ])) : (openBlock(), createElementBlock("div", _hoisted_44, [
                _cache[32] || (_cache[32] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ], -1)),
                createBaseVNode("p", null, toDisplayString(unref(t)("contract.detail.noContent")), 1)
              ]))
            ], 512), [
              [vShow, activeTab.value === "content"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_45, [
              createBaseVNode("div", _hoisted_46, [
                createBaseVNode("h2", _hoisted_47, toDisplayString(unref(t)("contract.detail.approvalProcess")), 1),
                contractWorkflowInfo.value.workflowName ? (openBlock(), createElementBlock("div", _hoisted_48, [
                  createBaseVNode("span", _hoisted_49, toDisplayString(contractWorkflowInfo.value.workflowName), 1),
                  createVNode(_component_el_tag, {
                    type: getWorkflowStatusType(contractWorkflowInfo.value.status),
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(getWorkflowStatusText(contractWorkflowInfo.value.status)), 1)
                    ]),
                    _: 1
                  }, 8, ["type"])
                ])) : createCommentVNode("", true)
              ]),
              pendingTask.value ? (openBlock(), createElementBlock("div", _hoisted_50, [
                createBaseVNode("div", _hoisted_51, [
                  _cache[33] || (_cache[33] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("circle", {
                      cx: "12",
                      cy: "12",
                      r: "10"
                    }),
                    createBaseVNode("polyline", { points: "12,6 12,12 16,14" })
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(unref(t)("contract.detail.pendingTask", { name: pendingTask.value.taskName })), 1)
                ]),
                createBaseVNode("div", _hoisted_52, [
                  createBaseVNode("button", {
                    class: "btn-approve",
                    onClick: _cache[5] || (_cache[5] = ($event) => openApprovalDialog("approve"))
                  }, [
                    _cache[34] || (_cache[34] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.actions.approve")), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-reject",
                    onClick: _cache[6] || (_cache[6] = ($event) => openApprovalDialog("reject"))
                  }, [
                    _cache[35] || (_cache[35] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("line", {
                        x1: "18",
                        y1: "6",
                        x2: "6",
                        y2: "18"
                      }),
                      createBaseVNode("line", {
                        x1: "6",
                        y1: "6",
                        x2: "18",
                        y2: "18"
                      })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("contract.actions.reject")), 1)
                  ])
                ])
              ])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_53, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(approvalNodes.value, (node, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["flow-node", node.status])
                  }, [
                    createBaseVNode("div", _hoisted_54, [
                      node.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_55, [..._cache[36] || (_cache[36] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : node.status === "current" ? (openBlock(), createElementBlock("svg", _hoisted_56, [..._cache[37] || (_cache[37] = [
                        createBaseVNode("circle", {
                          cx: "12",
                          cy: "12",
                          r: "10"
                        }, null, -1),
                        createBaseVNode("polyline", { points: "12,6 12,12 16,14" }, null, -1)
                      ])])) : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(index + 1), 1))
                    ]),
                    createBaseVNode("div", _hoisted_58, [
                      createBaseVNode("span", _hoisted_59, toDisplayString(node.title), 1),
                      createBaseVNode("span", _hoisted_60, toDisplayString(node.handler), 1),
                      node.time ? (openBlock(), createElementBlock("span", _hoisted_61, toDisplayString(node.time), 1)) : createCommentVNode("", true),
                      node.opinion ? (openBlock(), createElementBlock("span", _hoisted_62, toDisplayString(node.opinion), 1)) : createCommentVNode("", true)
                    ])
                  ], 2);
                }), 128))
              ])
            ], 512), [
              [vShow, activeTab.value === "approval"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_63, [
              createBaseVNode("div", _hoisted_64, [
                createBaseVNode("h2", _hoisted_65, toDisplayString(unref(t)("contract.detail.milestones")), 1),
                createBaseVNode("button", {
                  class: "btn-add-milestone",
                  onClick: _cache[7] || (_cache[7] = ($event) => openMilestoneDialog())
                }, [
                  _cache[38] || (_cache[38] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("line", {
                      x1: "12",
                      y1: "5",
                      x2: "12",
                      y2: "19"
                    }),
                    createBaseVNode("line", {
                      x1: "5",
                      y1: "12",
                      x2: "19",
                      y2: "12"
                    })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(unref(t)("contract.actions.addMilestone")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_66, [
                createBaseVNode("div", _hoisted_67, [
                  createBaseVNode("span", _hoisted_68, toDisplayString(milestoneStats.value.total), 1),
                  createBaseVNode("span", _hoisted_69, toDisplayString(unref(t)("contract.detail.totalMilestones")), 1)
                ]),
                createBaseVNode("div", _hoisted_70, [
                  createBaseVNode("span", _hoisted_71, toDisplayString(milestoneStats.value.completed), 1),
                  createBaseVNode("span", _hoisted_72, toDisplayString(unref(t)("contract.detail.milestoneStatus.completed")), 1)
                ]),
                createBaseVNode("div", _hoisted_73, [
                  createBaseVNode("span", _hoisted_74, toDisplayString(milestoneStats.value.pending), 1),
                  createBaseVNode("span", _hoisted_75, toDisplayString(unref(t)("contract.detail.inProgress")), 1)
                ]),
                createBaseVNode("div", _hoisted_76, [
                  createBaseVNode("span", _hoisted_77, toDisplayString(milestoneStats.value.delayed), 1),
                  createBaseVNode("span", _hoisted_78, toDisplayString(unref(t)("contract.detail.milestoneStatus.delayed")), 1)
                ])
              ]),
              loadingMilestones.value ? (openBlock(), createElementBlock("div", _hoisted_79, toDisplayString(unref(t)("contract.messages.loading")), 1)) : milestones.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_80, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(milestones.value, (milestone, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: milestone.id,
                    class: normalizeClass(["milestone-item", milestone.status])
                  }, [
                    index < milestones.value.length - 1 ? (openBlock(), createElementBlock("div", _hoisted_81)) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_82, [
                      milestone.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_83, [..._cache[39] || (_cache[39] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : milestone.status === "delayed" ? (openBlock(), createElementBlock("svg", _hoisted_84, [..._cache[40] || (_cache[40] = [
                        createBaseVNode("circle", {
                          cx: "12",
                          cy: "12",
                          r: "10"
                        }, null, -1),
                        createBaseVNode("line", {
                          x1: "12",
                          y1: "8",
                          x2: "12",
                          y2: "12"
                        }, null, -1),
                        createBaseVNode("line", {
                          x1: "12",
                          y1: "16",
                          x2: "12.01",
                          y2: "16"
                        }, null, -1)
                      ])])) : (openBlock(), createElementBlock("span", _hoisted_85, toDisplayString(index + 1), 1))
                    ]),
                    createBaseVNode("div", _hoisted_86, [
                      createBaseVNode("div", _hoisted_87, [
                        createBaseVNode("span", _hoisted_88, toDisplayString(milestone.name), 1),
                        createVNode(_component_el_tag, {
                          type: getMilestoneStatusType(milestone.status),
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getMilestoneStatusText(milestone.status)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      createBaseVNode("div", _hoisted_89, [
                        createBaseVNode("div", _hoisted_90, [
                          createBaseVNode("span", _hoisted_91, toDisplayString(unref(t)("contract.detail.plannedDateLabel")), 1),
                          createBaseVNode("span", _hoisted_92, toDisplayString(milestone.plannedDate || "-"), 1)
                        ]),
                        milestone.actualDate ? (openBlock(), createElementBlock("div", _hoisted_93, [
                          createBaseVNode("span", _hoisted_94, toDisplayString(unref(t)("contract.detail.actualDateLabel")), 1),
                          createBaseVNode("span", _hoisted_95, toDisplayString(milestone.actualDate), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      milestone.remark ? (openBlock(), createElementBlock("div", _hoisted_96, [
                        createBaseVNode("span", _hoisted_97, toDisplayString(unref(t)("contract.detail.remarkLabel")), 1),
                        createBaseVNode("span", _hoisted_98, toDisplayString(milestone.remark), 1)
                      ])) : createCommentVNode("", true),
                      createBaseVNode("div", _hoisted_99, [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: ($event) => openMilestoneDialog(milestone)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(t)("contract.actions.edit")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          type: "danger",
                          size: "small",
                          onClick: ($event) => handleDeleteMilestone(milestone.id)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(t)("contract.actions.delete")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"])
                      ])
                    ])
                  ], 2);
                }), 128))
              ])) : (openBlock(), createElementBlock("div", _hoisted_100, [
                _cache[41] || (_cache[41] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
                ], -1)),
                createBaseVNode("p", null, toDisplayString(unref(t)("contract.detail.noMilestones")), 1),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  onClick: _cache[8] || (_cache[8] = ($event) => openMilestoneDialog())
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("contract.actions.addMilestone")), 1)
                  ]),
                  _: 1
                })
              ]))
            ], 512), [
              [vShow, activeTab.value === "milestone"]
            ]),
            createVNode(_component_el_dialog, {
              modelValue: showApprovalDialog.value,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => showApprovalDialog.value = $event),
              title: approvalAction.value === "approve" ? unref(t)("contract.detail.approveTitle") : unref(t)("contract.detail.rejectTitle"),
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[10] || (_cache[10] = ($event) => showApprovalDialog.value = false)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("contract.actions.cancel")), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: handleApproval
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(approvalAction.value === "approve" ? unref(t)("contract.detail.confirmApprove") : unref(t)("contract.detail.confirmReject")), 1)
                  ]),
                  _: 1
                })
              ]),
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_101, [
                  createBaseVNode("div", _hoisted_102, [
                    createBaseVNode("span", _hoisted_103, toDisplayString(unref(t)("contract.detail.contractLabel")), 1),
                    createBaseVNode("span", _hoisted_104, toDisplayString(contract.value.title), 1)
                  ]),
                  pendingTask.value ? (openBlock(), createElementBlock("div", _hoisted_105, [
                    createBaseVNode("span", _hoisted_106, toDisplayString(unref(t)("contract.detail.currentTaskLabel")), 1),
                    createBaseVNode("span", _hoisted_107, toDisplayString(pendingTask.value.taskName), 1)
                  ])) : createCommentVNode("", true),
                  createBaseVNode("div", _hoisted_108, [
                    createBaseVNode("label", _hoisted_109, toDisplayString(unref(t)("contract.detail.approvalComment")), 1),
                    withDirectives(createBaseVNode("textarea", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => approvalComment.value = $event),
                      class: "form-textarea",
                      placeholder: approvalAction.value === "approve" ? unref(t)("contract.detail.approvalCommentPlaceholder") : unref(t)("contract.detail.rejectionReasonPlaceholder"),
                      rows: "4"
                    }, null, 8, _hoisted_110), [
                      [vModelText, approvalComment.value]
                    ])
                  ])
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"]),
            createVNode(_component_el_dialog, {
              modelValue: showMilestoneDialog.value,
              "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => showMilestoneDialog.value = $event),
              title: editingMilestone.value ? unref(t)("contract.detail.editMilestone") : unref(t)("contract.detail.addMilestone"),
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[17] || (_cache[17] = ($event) => showMilestoneDialog.value = false)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("contract.actions.cancel")), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: handleSaveMilestone
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(editingMilestone.value ? unref(t)("contract.actions.save") : unref(t)("contract.actions.add")), 1)
                  ]),
                  _: 1
                })
              ]),
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_111, [
                  createBaseVNode("div", _hoisted_112, [
                    createBaseVNode("label", _hoisted_113, [
                      createTextVNode(toDisplayString(unref(t)("contract.detail.milestoneName")) + " ", 1),
                      _cache[42] || (_cache[42] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => milestoneForm.value.name = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: unref(t)("contract.detail.milestoneNamePlaceholder")
                    }, null, 8, _hoisted_114), [
                      [vModelText, milestoneForm.value.name]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_115, [
                    createBaseVNode("div", _hoisted_116, [
                      createBaseVNode("label", _hoisted_117, toDisplayString(unref(t)("contract.detail.plannedDate")), 1),
                      createVNode(_component_el_date_picker, {
                        modelValue: milestoneForm.value.plannedDate,
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => milestoneForm.value.plannedDate = $event),
                        type: "date",
                        placeholder: unref(t)("contract.detail.selectPlannedDate"),
                        format: "YYYY-MM-DD",
                        "value-format": "YYYY-MM-DD",
                        class: "form-date-picker"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    createBaseVNode("div", _hoisted_118, [
                      createBaseVNode("label", _hoisted_119, toDisplayString(unref(t)("contract.detail.actualDate")), 1),
                      createVNode(_component_el_date_picker, {
                        modelValue: milestoneForm.value.actualDate,
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => milestoneForm.value.actualDate = $event),
                        type: "date",
                        placeholder: unref(t)("contract.detail.selectActualDate"),
                        format: "YYYY-MM-DD",
                        "value-format": "YYYY-MM-DD",
                        class: "form-date-picker"
                      }, null, 8, ["modelValue", "placeholder"])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_120, [
                    createBaseVNode("label", _hoisted_121, toDisplayString(unref(t)("contract.detail.status")), 1),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => milestoneForm.value.status = $event),
                      class: "form-select"
                    }, [
                      createBaseVNode("option", _hoisted_122, toDisplayString(unref(t)("contract.detail.milestoneStatus.pending")), 1),
                      createBaseVNode("option", _hoisted_123, toDisplayString(unref(t)("contract.detail.milestoneStatus.completed")), 1),
                      createBaseVNode("option", _hoisted_124, toDisplayString(unref(t)("contract.detail.milestoneStatus.delayed")), 1)
                    ], 512), [
                      [vModelSelect, milestoneForm.value.status]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_125, [
                    createBaseVNode("label", _hoisted_126, toDisplayString(unref(t)("contract.detail.remark")), 1),
                    withDirectives(createBaseVNode("textarea", {
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => milestoneForm.value.remark = $event),
                      class: "form-textarea",
                      placeholder: unref(t)("contract.detail.remarkPlaceholder"),
                      rows: "3"
                    }, null, 8, _hoisted_127), [
                      [vModelText, milestoneForm.value.remark]
                    ])
                  ])
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"]),
            withDirectives(createBaseVNode("div", _hoisted_128, [
              createBaseVNode("div", _hoisted_129, [
                createBaseVNode("h2", _hoisted_130, toDisplayString(unref(t)("contract.detail.aiReviewHistory")), 1),
                createBaseVNode("button", {
                  class: "btn-ai-review",
                  onClick: goToAIReview
                }, [
                  _cache[43] || (_cache[43] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                    createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                    createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(unref(t)("contract.detail.aiReview")), 1)
                ])
              ]),
              loadingReviewHistory.value ? (openBlock(), createElementBlock("div", _hoisted_131, toDisplayString(unref(t)("contract.messages.loading")), 1)) : reviewHistory.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_132, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(reviewHistory.value, (record) => {
                  return openBlock(), createElementBlock("div", {
                    key: record.id,
                    class: "review-card"
                  }, [
                    createBaseVNode("div", _hoisted_133, [
                      createBaseVNode("span", _hoisted_134, toDisplayString(formatDateTime(record.createdAt)), 1),
                      createVNode(_component_el_tag, {
                        type: getRiskTagType(record.riskLevel),
                        size: "small"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(getRiskLabel(record.riskLevel)), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    record.focusPoints ? (openBlock(), createElementBlock("div", _hoisted_135, [
                      createBaseVNode("span", _hoisted_136, toDisplayString(unref(t)("contract.detail.focusPoints")), 1),
                      createBaseVNode("span", _hoisted_137, toDisplayString(record.focusPoints), 1)
                    ])) : createCommentVNode("", true),
                    record.issues && record.issues.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_138, [
                      createBaseVNode("span", _hoisted_139, toDisplayString(unref(t)("contract.detail.issuesFound")), 1),
                      createBaseVNode("span", _hoisted_140, toDisplayString(unref(t)("contract.detail.issueCount", { count: record.issues.length })), 1)
                    ])) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_141, [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: ($event) => viewReviewDetail(record)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("contract.detail.viewDetail")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ])
                  ]);
                }), 128))
              ])) : (openBlock(), createElementBlock("div", _hoisted_142, [
                _cache[44] || (_cache[44] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                  createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                  createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                ], -1)),
                createBaseVNode("p", null, toDisplayString(unref(t)("contract.detail.noAIReview")), 1),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  onClick: goToAIReview
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("contract.detail.startAIReview")), 1)
                  ]),
                  _: 1
                })
              ]))
            ], 512), [
              [vShow, activeTab.value === "ai-review"]
            ])
          ]),
          createBaseVNode("div", _hoisted_143, [
            createBaseVNode("div", _hoisted_144, [
              createBaseVNode("div", _hoisted_145, [
                createBaseVNode("h2", _hoisted_146, toDisplayString(unref(t)("contract.detail.attachments")), 1),
                contract.value.status === "draft" ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "btn-add-file",
                  onClick: handleUpload
                }, [
                  _cache[45] || (_cache[45] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("line", {
                      x1: "12",
                      y1: "5",
                      x2: "12",
                      y2: "19"
                    }),
                    createBaseVNode("line", {
                      x1: "5",
                      y1: "12",
                      x2: "19",
                      y2: "12"
                    })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(unref(t)("contract.detail.upload")), 1)
                ])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_147, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (file, index) => {
                  return openBlock(), createElementBlock("div", {
                    class: "attachment-item",
                    key: index
                  }, [
                    _cache[47] || (_cache[47] = createBaseVNode("div", { class: "file-icon" }, [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "1.5"
                      }, [
                        createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                        createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                      ])
                    ], -1)),
                    createBaseVNode("div", _hoisted_148, [
                      createBaseVNode("span", _hoisted_149, toDisplayString(file.name), 1),
                      createBaseVNode("span", _hoisted_150, toDisplayString(file.size), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-icon",
                      onClick: ($event) => handleDownload(file),
                      title: unref(t)("contract.actions.download")
                    }, [..._cache[46] || (_cache[46] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                        createBaseVNode("polyline", { points: "7,10 12,15 17,10" }),
                        createBaseVNode("line", {
                          x1: "12",
                          y1: "15",
                          x2: "12",
                          y2: "3"
                        })
                      ], -1)
                    ])], 8, _hoisted_151)
                  ]);
                }), 128)),
                attachments.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_152, [
                  createBaseVNode("p", null, toDisplayString(unref(t)("contract.detail.noAttachments")), 1)
                ])) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_153, [
              createBaseVNode("div", _hoisted_154, [
                createBaseVNode("h2", _hoisted_155, toDisplayString(unref(t)("contract.detail.operationLogs")), 1)
              ]),
              createBaseVNode("div", _hoisted_156, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(operationLogs.value, (log) => {
                  return openBlock(), createElementBlock("div", {
                    class: "timeline-item",
                    key: log.id
                  }, [
                    _cache[48] || (_cache[48] = createBaseVNode("div", { class: "timeline-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_157, [
                      createBaseVNode("span", _hoisted_158, toDisplayString(log.action), 1),
                      createBaseVNode("span", _hoisted_159, toDisplayString(log.time), 1),
                      createBaseVNode("span", _hoisted_160, toDisplayString(log.user), 1)
                    ])
                  ]);
                }), 128))
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3855255c"]]);
export {
  detail as default
};
