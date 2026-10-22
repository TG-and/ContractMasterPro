import { H as openBlock, L as createElementBlock, P as createBaseVNode, F as Fragment, ab as renderList, R as normalizeClass, X as createCommentVNode, Z as toDisplayString, c as computed, aU as useRouter, aX as useRoute, m as onMounted, ag as resolveComponent, M as createVNode, Y as createTextVNode, aW as createStaticVNode, V as withDirectives, _ as vShow, O as withCtx, ap as vModelText, aY as vModelSelect, r as ref } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { getContractById, getMilestones, submitContract, cancelContractApproval, updateMilestone, createMilestone, deleteMilestone } from "./index-Dn7yxevV.js";
import { g as getContractReviewHistory } from "./index-Cl2bSQcW.js";
import { a as approve, r as reject, g as getTodoList } from "./index-CdjASSxT.js";
import { s as service } from "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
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
    const props = __props;
    const stages = [
      { key: "draft", label: "草稿", statusText: "草稿中", description: "合同正在起草，尚未提交审批", icon: "edit" },
      { key: "pending", label: "待审批", statusText: "等待审批", description: "合同已提交，等待审批人处理", icon: "clock" },
      { key: "reviewing", label: "审核中", statusText: "审核中", description: "合同正在审批流程中", icon: "search" },
      { key: "approved", label: "已通过", statusText: "已通过", description: "合同已通过审批，等待签署", icon: "check" },
      { key: "signed", label: "已签署", statusText: "已签署", description: "合同已签署生效，进入执行阶段", icon: "file-signature" },
      { key: "executing", label: "执行中", statusText: "执行中", description: "合同正在履行中", icon: "play" },
      { key: "completed", label: "已完成", statusText: "已完成", description: "合同已履行完成", icon: "flag" },
      { key: "archived", label: "已归档", statusText: "已归档", description: "合同已归档保存", icon: "archive" }
    ];
    const rejectedStage = { key: "rejected", label: "已驳回", statusText: "已驳回", description: "合同未通过审批，已被驳回", icon: "x" };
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
      if (stageKey === "rejected") return rejectedStage;
      return stages.find((s) => s.key === stageKey);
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
      const currentIndex = stages.findIndex((s) => s.key === statusToStage[props.status]);
      const targetIndex = stages.findIndex((s) => s.key === key);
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
      const currentIndex = stages.findIndex((s) => s.key === statusToStage[props.status]);
      if (props.status === "rejected") {
        return false;
      }
      return index <= currentIndex;
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          (openBlock(), createElementBlock(Fragment, null, renderList(stages, (stage, index) => {
            return createBaseVNode("div", {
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
          }), 64))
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
const ContractLifecycle = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-f60040f4"]]);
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
const _hoisted_16 = { class: "info-grid" };
const _hoisted_17 = { class: "info-item" };
const _hoisted_18 = { class: "info-value" };
const _hoisted_19 = { class: "info-item" };
const _hoisted_20 = { class: "info-value amount" };
const _hoisted_21 = { class: "info-item" };
const _hoisted_22 = { class: "info-value" };
const _hoisted_23 = { class: "info-item" };
const _hoisted_24 = { class: "info-value" };
const _hoisted_25 = {
  key: 0,
  class: "info-item"
};
const _hoisted_26 = { class: "info-value" };
const _hoisted_27 = { class: "info-item" };
const _hoisted_28 = { class: "info-value" };
const _hoisted_29 = { class: "info-item" };
const _hoisted_30 = { class: "info-value" };
const _hoisted_31 = { class: "section-card" };
const _hoisted_32 = {
  key: 0,
  class: "content-body"
};
const _hoisted_33 = {
  key: 1,
  class: "content-placeholder"
};
const _hoisted_34 = { class: "section-card" };
const _hoisted_35 = { class: "card-header" };
const _hoisted_36 = {
  key: 0,
  class: "workflow-info"
};
const _hoisted_37 = { class: "workflow-name" };
const _hoisted_38 = {
  key: 0,
  class: "pending-approval-bar"
};
const _hoisted_39 = { class: "pending-task-info" };
const _hoisted_40 = { class: "pending-actions" };
const _hoisted_41 = { class: "approval-flow" };
const _hoisted_42 = { class: "node-icon" };
const _hoisted_43 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_44 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_45 = { key: 2 };
const _hoisted_46 = { class: "node-content" };
const _hoisted_47 = { class: "node-title" };
const _hoisted_48 = { class: "node-handler" };
const _hoisted_49 = {
  key: 0,
  class: "node-time"
};
const _hoisted_50 = {
  key: 1,
  class: "node-opinion"
};
const _hoisted_51 = { class: "section-card" };
const _hoisted_52 = { class: "card-header" };
const _hoisted_53 = { class: "milestone-stats" };
const _hoisted_54 = { class: "stat-item" };
const _hoisted_55 = { class: "stat-value" };
const _hoisted_56 = { class: "stat-item" };
const _hoisted_57 = { class: "stat-value completed" };
const _hoisted_58 = { class: "stat-item" };
const _hoisted_59 = { class: "stat-value pending" };
const _hoisted_60 = { class: "stat-item" };
const _hoisted_61 = { class: "stat-value delayed" };
const _hoisted_62 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_63 = {
  key: 1,
  class: "milestone-list"
};
const _hoisted_64 = {
  key: 0,
  class: "milestone-line"
};
const _hoisted_65 = { class: "milestone-icon" };
const _hoisted_66 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_67 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_68 = { key: 2 };
const _hoisted_69 = { class: "milestone-content" };
const _hoisted_70 = { class: "milestone-header" };
const _hoisted_71 = { class: "milestone-name" };
const _hoisted_72 = { class: "milestone-dates" };
const _hoisted_73 = { class: "date-item" };
const _hoisted_74 = { class: "date-value" };
const _hoisted_75 = {
  key: 0,
  class: "date-item"
};
const _hoisted_76 = { class: "date-value completed" };
const _hoisted_77 = {
  key: 0,
  class: "milestone-remark"
};
const _hoisted_78 = { class: "remark-value" };
const _hoisted_79 = { class: "milestone-actions" };
const _hoisted_80 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_81 = { class: "approval-dialog-content" };
const _hoisted_82 = { class: "dialog-info" };
const _hoisted_83 = { class: "value" };
const _hoisted_84 = {
  key: 0,
  class: "dialog-info"
};
const _hoisted_85 = { class: "value" };
const _hoisted_86 = { class: "form-group" };
const _hoisted_87 = ["placeholder"];
const _hoisted_88 = { class: "milestone-dialog-content" };
const _hoisted_89 = { class: "form-group" };
const _hoisted_90 = { class: "form-row" };
const _hoisted_91 = { class: "form-group" };
const _hoisted_92 = { class: "form-group" };
const _hoisted_93 = { class: "form-group" };
const _hoisted_94 = { class: "form-group" };
const _hoisted_95 = { class: "section-card" };
const _hoisted_96 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_97 = {
  key: 1,
  class: "review-cards"
};
const _hoisted_98 = { class: "review-card-header" };
const _hoisted_99 = { class: "review-time" };
const _hoisted_100 = {
  key: 0,
  class: "review-focus-points"
};
const _hoisted_101 = { class: "value" };
const _hoisted_102 = {
  key: 1,
  class: "review-issues"
};
const _hoisted_103 = { class: "value" };
const _hoisted_104 = { class: "review-actions" };
const _hoisted_105 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_106 = { class: "info-side" };
const _hoisted_107 = { class: "section-card" };
const _hoisted_108 = { class: "card-header" };
const _hoisted_109 = { class: "attachment-list" };
const _hoisted_110 = { class: "file-info" };
const _hoisted_111 = { class: "file-name" };
const _hoisted_112 = { class: "file-size" };
const _hoisted_113 = ["onClick"];
const _hoisted_114 = {
  key: 0,
  class: "no-attachment"
};
const _hoisted_115 = { class: "section-card" };
const _hoisted_116 = { class: "timeline" };
const _hoisted_117 = { class: "timeline-content" };
const _hoisted_118 = { class: "log-action" };
const _hoisted_119 = { class: "log-time" };
const _hoisted_120 = { class: "log-user" };
const _sfc_main = {
  __name: "detail",
  setup(__props) {
    const router = useRouter();
    const route = useRoute();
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
            workflowName: "合同审批流程",
            workflowInstanceId: ((_b = data.processInstance) == null ? void 0 : _b.processInstanceId) || null,
            status: data.status || ""
          };
          if (((_c = data.processInstance) == null ? void 0 : _c.tasks) && data.processInstance.tasks.length > 0) {
            const tasks = data.processInstance.tasks;
            approvalNodes.value = tasks.map((task, index) => ({
              title: task.taskName || task.name || `审批节点${index + 1}`,
              handler: task.assignee || "待处理",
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
              title: task.taskName || task.name || "审批",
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
          ElMessage.success("审批已通过");
        } else {
          await reject(pendingTask.value.id, { comment: approvalComment.value });
          ElMessage.success("已驳回");
        }
        showApprovalDialog.value = false;
        fetchWorkflowTasks(route.params.id);
      } catch (error) {
        console.error("审批操作失败:", error);
        ElMessage.error("操作失败，请重试");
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
      const labels = {
        high: "高风险",
        medium: "中风险",
        low: "低风险"
      };
      return labels[riskLevel] || "未知";
    }
    function formatDateTime(dateTime) {
      if (!dateTime) return "-";
      const date = new Date(dateTime);
      return date.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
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
      const texts = {
        running: "审批中",
        completed: "已完成",
        rejected: "已驳回",
        withdrawn: "已撤回"
      };
      return texts[status] || "未知";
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
        ElMessage.warning("请输入里程碑名称");
        return;
      }
      try {
        const contractId = route.params.id;
        if (editingMilestone.value) {
          await updateMilestone(contractId, editingMilestone.value.id, milestoneForm.value);
          ElMessage.success("里程碑更新成功");
        } else {
          await createMilestone(contractId, milestoneForm.value);
          ElMessage.success("里程碑添加成功");
        }
        showMilestoneDialog.value = false;
        fetchMilestones();
      } catch (error) {
        console.error("保存里程碑失败:", error);
        ElMessage.error("操作失败，请重试");
      }
    }
    async function handleDeleteMilestone(id) {
      try {
        await deleteMilestone(route.params.id, id);
        ElMessage.success("里程碑删除成功");
        fetchMilestones();
      } catch (error) {
        console.error("删除里程碑失败:", error);
        ElMessage.error("删除失败，请重试");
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
      const texts = {
        completed: "已完成",
        pending: "待完成",
        delayed: "已延期"
      };
      return texts[status] || "未知";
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
        ElMessage.success("提交审批成功");
        contract.value.status = "pending";
        fetchApprovalProgress(id);
      }).catch((err) => {
        console.error("提交审批失败:", err);
        ElMessage.error("提交审批失败，请重试");
      });
    }
    function handleWithdraw() {
      const id = route.params.id;
      cancelContractApproval(id, "用户撤回").then(() => {
        ElMessage.success("已撤回");
        contract.value.status = "draft";
        fetchApprovalProgress(id);
      }).catch((err) => {
        console.error("撤回审批失败:", err);
        ElMessage.error("撤回失败，请重试");
      });
    }
    function handleComplete() {
      ElMessage.success("合同已完成");
      contract.value.status = "completed";
    }
    function handleArchive() {
      ElMessage.success("合同已归档");
      contract.value.status = "archived";
    }
    function handleUpload() {
      ElMessage.info("上传功能开发中");
    }
    function handleDownload(file) {
      ElMessage.success(`开始下载 ${file.name}`);
    }
    function getStatusText(status) {
      const texts = {
        draft: "草稿",
        pending: "待审批",
        reviewing: "审核中",
        approved: "已通过",
        rejected: "已驳回",
        completed: "已完成",
        archived: "已归档"
      };
      return texts[status] || status;
    }
    function formatCurrency(amount, currency) {
      if (!amount) return "-";
      const symbols = { CNY: "¥", USD: "$", EUR: "€" };
      return `${symbols[currency] || "¥"} ${parseInt(amount).toLocaleString()}`;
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
            }, [..._cache[19] || (_cache[19] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1),
              createTextVNode(" 返回 ", -1)
            ])]),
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
                  _cache[21] || (_cache[21] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-440dac9a><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-440dac9a></rect><line x1="16" y1="2" x2="16" y2="6" data-v-440dac9a></line><line x1="8" y1="2" x2="8" y2="6" data-v-440dac9a></line><line x1="3" y1="10" x2="21" y2="10" data-v-440dac9a></line></svg>', 1)),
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
              }, [..._cache[22] || (_cache[22] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                  createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                ], -1),
                createTextVNode(" 编辑 ", -1)
              ])]),
              createBaseVNode("button", {
                class: "btn-primary",
                onClick: handleSubmit
              }, [..._cache[23] || (_cache[23] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("polyline", { points: "9,11 12,14 22,4" }),
                  createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                ], -1),
                createTextVNode(" 提交审批 ", -1)
              ])])
            ], 64)) : contract.value.status === "pending" || contract.value.status === "reviewing" ? (openBlock(), createElementBlock("button", {
              key: 1,
              class: "btn-warning",
              onClick: handleWithdraw
            }, [..._cache[24] || (_cache[24] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("polyline", { points: "1,4 1,10 7,10" }),
                createBaseVNode("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
              ], -1),
              createTextVNode(" 撤回 ", -1)
            ])])) : contract.value.status === "approved" ? (openBlock(), createElementBlock("button", {
              key: 2,
              class: "btn-primary",
              onClick: handleComplete
            }, [..._cache[25] || (_cache[25] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ], -1),
              createTextVNode(" 确认完成 ", -1)
            ])])) : contract.value.status === "completed" ? (openBlock(), createElementBlock("button", {
              key: 3,
              class: "btn-secondary",
              onClick: handleArchive
            }, [..._cache[26] || (_cache[26] = [
              createBaseVNode("svg", {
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
              ], -1),
              createTextVNode(" 归档 ", -1)
            ])])) : createCommentVNode("", true)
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
                  }, [..._cache[27] || (_cache[27] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                      createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                    ], -1),
                    createTextVNode(" 基本信息 ", -1)
                  ])], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "content" }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => activeTab.value = "content")
                  }, [..._cache[28] || (_cache[28] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
                      createBaseVNode("polyline", { points: "14 2 14 8 20 8" })
                    ], -1),
                    createTextVNode(" 合同内容 ", -1)
                  ])], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "approval" }]),
                    onClick: _cache[2] || (_cache[2] = ($event) => activeTab.value = "approval")
                  }, [..._cache[29] || (_cache[29] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                      createBaseVNode("polyline", { points: "22 4 12 14.01 9 11.01" })
                    ], -1),
                    createTextVNode(" 审批流程 ", -1)
                  ])], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "milestone" }]),
                    onClick: _cache[3] || (_cache[3] = ($event) => activeTab.value = "milestone")
                  }, [..._cache[30] || (_cache[30] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
                    ], -1),
                    createTextVNode(" 里程碑 ", -1)
                  ])], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "ai-review" }]),
                    onClick: _cache[4] || (_cache[4] = ($event) => activeTab.value = "ai-review")
                  }, [..._cache[31] || (_cache[31] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                      createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                      createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                    ], -1),
                    createTextVNode(" AI审核 ", -1)
                  ])], 2)
                ])
              ])
            ]),
            withDirectives(createBaseVNode("div", _hoisted_15, [
              _cache[39] || (_cache[39] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "基本信息")
              ], -1)),
              createBaseVNode("div", _hoisted_16, [
                createBaseVNode("div", _hoisted_17, [
                  _cache[32] || (_cache[32] = createBaseVNode("span", { class: "info-label" }, "合同类型", -1)),
                  createBaseVNode("span", _hoisted_18, toDisplayString(contract.value.type), 1)
                ]),
                createBaseVNode("div", _hoisted_19, [
                  _cache[33] || (_cache[33] = createBaseVNode("span", { class: "info-label" }, "合同金额", -1)),
                  createBaseVNode("span", _hoisted_20, toDisplayString(formatCurrency(contract.value.amount, contract.value.currency)), 1)
                ]),
                createBaseVNode("div", _hoisted_21, [
                  _cache[34] || (_cache[34] = createBaseVNode("span", { class: "info-label" }, "甲方", -1)),
                  createBaseVNode("span", _hoisted_22, toDisplayString(contract.value.partyA), 1)
                ]),
                createBaseVNode("div", _hoisted_23, [
                  _cache[35] || (_cache[35] = createBaseVNode("span", { class: "info-label" }, "乙方", -1)),
                  createBaseVNode("span", _hoisted_24, toDisplayString(contract.value.partyB), 1)
                ]),
                contract.value.partyC ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  _cache[36] || (_cache[36] = createBaseVNode("span", { class: "info-label" }, "丙方", -1)),
                  createBaseVNode("span", _hoisted_26, toDisplayString(contract.value.partyC), 1)
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_27, [
                  _cache[37] || (_cache[37] = createBaseVNode("span", { class: "info-label" }, "签订日期", -1)),
                  createBaseVNode("span", _hoisted_28, toDisplayString(contract.value.signDate), 1)
                ]),
                createBaseVNode("div", _hoisted_29, [
                  _cache[38] || (_cache[38] = createBaseVNode("span", { class: "info-label" }, "合同期限", -1)),
                  createBaseVNode("span", _hoisted_30, toDisplayString(contract.value.startDate) + " 至 " + toDisplayString(contract.value.endDate), 1)
                ])
              ])
            ], 512), [
              [vShow, activeTab.value === "info"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_31, [
              _cache[41] || (_cache[41] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "合同内容")
              ], -1)),
              contract.value.content ? (openBlock(), createElementBlock("div", _hoisted_32, [
                createBaseVNode("p", null, toDisplayString(contract.value.content), 1)
              ])) : (openBlock(), createElementBlock("div", _hoisted_33, [..._cache[40] || (_cache[40] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ], -1),
                createBaseVNode("p", null, "暂无合同内容", -1)
              ])]))
            ], 512), [
              [vShow, activeTab.value === "content"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_34, [
              createBaseVNode("div", _hoisted_35, [
                _cache[42] || (_cache[42] = createBaseVNode("h2", { class: "card-title" }, "审批流程", -1)),
                contractWorkflowInfo.value.workflowName ? (openBlock(), createElementBlock("div", _hoisted_36, [
                  createBaseVNode("span", _hoisted_37, toDisplayString(contractWorkflowInfo.value.workflowName), 1),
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
              pendingTask.value ? (openBlock(), createElementBlock("div", _hoisted_38, [
                createBaseVNode("div", _hoisted_39, [
                  _cache[44] || (_cache[44] = createBaseVNode("svg", {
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
                  createBaseVNode("span", null, [
                    _cache[43] || (_cache[43] = createTextVNode("您有待处理的审批任务：", -1)),
                    createBaseVNode("strong", null, toDisplayString(pendingTask.value.taskName), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_40, [
                  createBaseVNode("button", {
                    class: "btn-approve",
                    onClick: _cache[5] || (_cache[5] = ($event) => openApprovalDialog("approve"))
                  }, [..._cache[45] || (_cache[45] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ], -1),
                    createTextVNode(" 通过 ", -1)
                  ])]),
                  createBaseVNode("button", {
                    class: "btn-reject",
                    onClick: _cache[6] || (_cache[6] = ($event) => openApprovalDialog("reject"))
                  }, [..._cache[46] || (_cache[46] = [
                    createBaseVNode("svg", {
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
                    ], -1),
                    createTextVNode(" 驳回 ", -1)
                  ])])
                ])
              ])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_41, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(approvalNodes.value, (node, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["flow-node", node.status])
                  }, [
                    createBaseVNode("div", _hoisted_42, [
                      node.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_43, [..._cache[47] || (_cache[47] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : node.status === "current" ? (openBlock(), createElementBlock("svg", _hoisted_44, [..._cache[48] || (_cache[48] = [
                        createBaseVNode("circle", {
                          cx: "12",
                          cy: "12",
                          r: "10"
                        }, null, -1),
                        createBaseVNode("polyline", { points: "12,6 12,12 16,14" }, null, -1)
                      ])])) : (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(index + 1), 1))
                    ]),
                    createBaseVNode("div", _hoisted_46, [
                      createBaseVNode("span", _hoisted_47, toDisplayString(node.title), 1),
                      createBaseVNode("span", _hoisted_48, toDisplayString(node.handler), 1),
                      node.time ? (openBlock(), createElementBlock("span", _hoisted_49, toDisplayString(node.time), 1)) : createCommentVNode("", true),
                      node.opinion ? (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(node.opinion), 1)) : createCommentVNode("", true)
                    ])
                  ], 2);
                }), 128))
              ])
            ], 512), [
              [vShow, activeTab.value === "approval"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_51, [
              createBaseVNode("div", _hoisted_52, [
                _cache[50] || (_cache[50] = createBaseVNode("h2", { class: "card-title" }, "里程碑跟踪", -1)),
                createBaseVNode("button", {
                  class: "btn-add-milestone",
                  onClick: _cache[7] || (_cache[7] = ($event) => openMilestoneDialog())
                }, [..._cache[49] || (_cache[49] = [
                  createBaseVNode("svg", {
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
                  ], -1),
                  createTextVNode(" 添加里程碑 ", -1)
                ])])
              ]),
              createBaseVNode("div", _hoisted_53, [
                createBaseVNode("div", _hoisted_54, [
                  createBaseVNode("span", _hoisted_55, toDisplayString(milestoneStats.value.total), 1),
                  _cache[51] || (_cache[51] = createBaseVNode("span", { class: "stat-label" }, "总里程碑", -1))
                ]),
                createBaseVNode("div", _hoisted_56, [
                  createBaseVNode("span", _hoisted_57, toDisplayString(milestoneStats.value.completed), 1),
                  _cache[52] || (_cache[52] = createBaseVNode("span", { class: "stat-label" }, "已完成", -1))
                ]),
                createBaseVNode("div", _hoisted_58, [
                  createBaseVNode("span", _hoisted_59, toDisplayString(milestoneStats.value.pending), 1),
                  _cache[53] || (_cache[53] = createBaseVNode("span", { class: "stat-label" }, "进行中", -1))
                ]),
                createBaseVNode("div", _hoisted_60, [
                  createBaseVNode("span", _hoisted_61, toDisplayString(milestoneStats.value.delayed), 1),
                  _cache[54] || (_cache[54] = createBaseVNode("span", { class: "stat-label" }, "已延期", -1))
                ])
              ]),
              loadingMilestones.value ? (openBlock(), createElementBlock("div", _hoisted_62, " 加载中... ")) : milestones.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_63, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(milestones.value, (milestone, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: milestone.id,
                    class: normalizeClass(["milestone-item", milestone.status])
                  }, [
                    index < milestones.value.length - 1 ? (openBlock(), createElementBlock("div", _hoisted_64)) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_65, [
                      milestone.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_66, [..._cache[55] || (_cache[55] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : milestone.status === "delayed" ? (openBlock(), createElementBlock("svg", _hoisted_67, [..._cache[56] || (_cache[56] = [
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
                      ])])) : (openBlock(), createElementBlock("span", _hoisted_68, toDisplayString(index + 1), 1))
                    ]),
                    createBaseVNode("div", _hoisted_69, [
                      createBaseVNode("div", _hoisted_70, [
                        createBaseVNode("span", _hoisted_71, toDisplayString(milestone.name), 1),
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
                      createBaseVNode("div", _hoisted_72, [
                        createBaseVNode("div", _hoisted_73, [
                          _cache[57] || (_cache[57] = createBaseVNode("span", { class: "date-label" }, "计划日期：", -1)),
                          createBaseVNode("span", _hoisted_74, toDisplayString(milestone.plannedDate || "-"), 1)
                        ]),
                        milestone.actualDate ? (openBlock(), createElementBlock("div", _hoisted_75, [
                          _cache[58] || (_cache[58] = createBaseVNode("span", { class: "date-label" }, "实际日期：", -1)),
                          createBaseVNode("span", _hoisted_76, toDisplayString(milestone.actualDate), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      milestone.remark ? (openBlock(), createElementBlock("div", _hoisted_77, [
                        _cache[59] || (_cache[59] = createBaseVNode("span", { class: "remark-label" }, "备注：", -1)),
                        createBaseVNode("span", _hoisted_78, toDisplayString(milestone.remark), 1)
                      ])) : createCommentVNode("", true),
                      createBaseVNode("div", _hoisted_79, [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          size: "small",
                          onClick: ($event) => openMilestoneDialog(milestone)
                        }, {
                          default: withCtx(() => [..._cache[60] || (_cache[60] = [
                            createTextVNode("编辑", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          type: "danger",
                          size: "small",
                          onClick: ($event) => handleDeleteMilestone(milestone.id)
                        }, {
                          default: withCtx(() => [..._cache[61] || (_cache[61] = [
                            createTextVNode("删除", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"])
                      ])
                    ])
                  ], 2);
                }), 128))
              ])) : (openBlock(), createElementBlock("div", _hoisted_80, [
                _cache[63] || (_cache[63] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
                ], -1)),
                _cache[64] || (_cache[64] = createBaseVNode("p", null, "暂无里程碑", -1)),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  onClick: _cache[8] || (_cache[8] = ($event) => openMilestoneDialog())
                }, {
                  default: withCtx(() => [..._cache[62] || (_cache[62] = [
                    createTextVNode("添加里程碑", -1)
                  ])]),
                  _: 1
                })
              ]))
            ], 512), [
              [vShow, activeTab.value === "milestone"]
            ]),
            createVNode(_component_el_dialog, {
              modelValue: showApprovalDialog.value,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => showApprovalDialog.value = $event),
              title: approvalAction.value === "approve" ? "审批通过" : "审批驳回",
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[10] || (_cache[10] = ($event) => showApprovalDialog.value = false)
                }, {
                  default: withCtx(() => [..._cache[68] || (_cache[68] = [
                    createTextVNode("取消", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: handleApproval
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(approvalAction.value === "approve" ? "确认通过" : "确认驳回"), 1)
                  ]),
                  _: 1
                })
              ]),
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_81, [
                  createBaseVNode("div", _hoisted_82, [
                    _cache[65] || (_cache[65] = createBaseVNode("span", { class: "label" }, "合同：", -1)),
                    createBaseVNode("span", _hoisted_83, toDisplayString(contract.value.title), 1)
                  ]),
                  pendingTask.value ? (openBlock(), createElementBlock("div", _hoisted_84, [
                    _cache[66] || (_cache[66] = createBaseVNode("span", { class: "label" }, "当前任务：", -1)),
                    createBaseVNode("span", _hoisted_85, toDisplayString(pendingTask.value.taskName), 1)
                  ])) : createCommentVNode("", true),
                  createBaseVNode("div", _hoisted_86, [
                    _cache[67] || (_cache[67] = createBaseVNode("label", { class: "form-label" }, "审批意见", -1)),
                    withDirectives(createBaseVNode("textarea", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => approvalComment.value = $event),
                      class: "form-textarea",
                      placeholder: approvalAction.value === "approve" ? "请输入审批意见（可选）" : "请输入驳回原因（必填）",
                      rows: "4"
                    }, null, 8, _hoisted_87), [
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
              title: editingMilestone.value ? "编辑里程碑" : "添加里程碑",
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[17] || (_cache[17] = ($event) => showMilestoneDialog.value = false)
                }, {
                  default: withCtx(() => [..._cache[75] || (_cache[75] = [
                    createTextVNode("取消", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: handleSaveMilestone
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(editingMilestone.value ? "保存" : "添加"), 1)
                  ]),
                  _: 1
                })
              ]),
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_88, [
                  createBaseVNode("div", _hoisted_89, [
                    _cache[69] || (_cache[69] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("里程碑名称 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => milestoneForm.value.name = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: "请输入里程碑名称"
                    }, null, 512), [
                      [vModelText, milestoneForm.value.name]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_90, [
                    createBaseVNode("div", _hoisted_91, [
                      _cache[70] || (_cache[70] = createBaseVNode("label", { class: "form-label" }, "计划日期", -1)),
                      createVNode(_component_el_date_picker, {
                        modelValue: milestoneForm.value.plannedDate,
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => milestoneForm.value.plannedDate = $event),
                        type: "date",
                        placeholder: "选择计划日期",
                        format: "YYYY-MM-DD",
                        "value-format": "YYYY-MM-DD",
                        class: "form-date-picker"
                      }, null, 8, ["modelValue"])
                    ]),
                    createBaseVNode("div", _hoisted_92, [
                      _cache[71] || (_cache[71] = createBaseVNode("label", { class: "form-label" }, "实际日期", -1)),
                      createVNode(_component_el_date_picker, {
                        modelValue: milestoneForm.value.actualDate,
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => milestoneForm.value.actualDate = $event),
                        type: "date",
                        placeholder: "选择实际日期",
                        format: "YYYY-MM-DD",
                        "value-format": "YYYY-MM-DD",
                        class: "form-date-picker"
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_93, [
                    _cache[73] || (_cache[73] = createBaseVNode("label", { class: "form-label" }, "状态", -1)),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => milestoneForm.value.status = $event),
                      class: "form-select"
                    }, [..._cache[72] || (_cache[72] = [
                      createBaseVNode("option", { value: "pending" }, "待完成", -1),
                      createBaseVNode("option", { value: "completed" }, "已完成", -1),
                      createBaseVNode("option", { value: "delayed" }, "已延期", -1)
                    ])], 512), [
                      [vModelSelect, milestoneForm.value.status]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_94, [
                    _cache[74] || (_cache[74] = createBaseVNode("label", { class: "form-label" }, "备注", -1)),
                    withDirectives(createBaseVNode("textarea", {
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => milestoneForm.value.remark = $event),
                      class: "form-textarea",
                      placeholder: "请输入备注信息",
                      rows: "3"
                    }, null, 512), [
                      [vModelText, milestoneForm.value.remark]
                    ])
                  ])
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"]),
            withDirectives(createBaseVNode("div", _hoisted_95, [
              createBaseVNode("div", { class: "card-header" }, [
                _cache[77] || (_cache[77] = createBaseVNode("h2", { class: "card-title" }, "AI审核历史", -1)),
                createBaseVNode("button", {
                  class: "btn-ai-review",
                  onClick: goToAIReview
                }, [..._cache[76] || (_cache[76] = [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                    createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                    createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                  ], -1),
                  createTextVNode(" AI审核 ", -1)
                ])])
              ]),
              loadingReviewHistory.value ? (openBlock(), createElementBlock("div", _hoisted_96, " 加载中... ")) : reviewHistory.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_97, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(reviewHistory.value, (record) => {
                  return openBlock(), createElementBlock("div", {
                    key: record.id,
                    class: "review-card"
                  }, [
                    createBaseVNode("div", _hoisted_98, [
                      createBaseVNode("span", _hoisted_99, toDisplayString(formatDateTime(record.createdAt)), 1),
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
                    record.focusPoints ? (openBlock(), createElementBlock("div", _hoisted_100, [
                      _cache[78] || (_cache[78] = createBaseVNode("span", { class: "label" }, "关注点：", -1)),
                      createBaseVNode("span", _hoisted_101, toDisplayString(record.focusPoints), 1)
                    ])) : createCommentVNode("", true),
                    record.issues && record.issues.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_102, [
                      _cache[79] || (_cache[79] = createBaseVNode("span", { class: "label" }, "发现问题：", -1)),
                      createBaseVNode("span", _hoisted_103, toDisplayString(record.issues.length) + " 个", 1)
                    ])) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_104, [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        onClick: ($event) => viewReviewDetail(record)
                      }, {
                        default: withCtx(() => [..._cache[80] || (_cache[80] = [
                          createTextVNode("查看详情", -1)
                        ])]),
                        _: 1
                      }, 8, ["onClick"])
                    ])
                  ]);
                }), 128))
              ])) : (openBlock(), createElementBlock("div", _hoisted_105, [
                _cache[82] || (_cache[82] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.5"
                }, [
                  createBaseVNode("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }),
                  createBaseVNode("path", { d: "M2 17l10 5 10-5" }),
                  createBaseVNode("path", { d: "M2 12l10 5 10-5" })
                ], -1)),
                _cache[83] || (_cache[83] = createBaseVNode("p", null, "暂无AI审核记录", -1)),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "small",
                  onClick: goToAIReview
                }, {
                  default: withCtx(() => [..._cache[81] || (_cache[81] = [
                    createTextVNode("发起AI审核", -1)
                  ])]),
                  _: 1
                })
              ]))
            ], 512), [
              [vShow, activeTab.value === "ai-review"]
            ])
          ]),
          createBaseVNode("div", _hoisted_106, [
            createBaseVNode("div", _hoisted_107, [
              createBaseVNode("div", _hoisted_108, [
                _cache[85] || (_cache[85] = createBaseVNode("h2", { class: "card-title" }, "合同附件", -1)),
                contract.value.status === "draft" ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "btn-add-file",
                  onClick: handleUpload
                }, [..._cache[84] || (_cache[84] = [
                  createBaseVNode("svg", {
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
                  ], -1),
                  createTextVNode(" 上传 ", -1)
                ])])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_109, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (file, index) => {
                  return openBlock(), createElementBlock("div", {
                    class: "attachment-item",
                    key: index
                  }, [
                    _cache[87] || (_cache[87] = createBaseVNode("div", { class: "file-icon" }, [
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
                    createBaseVNode("div", _hoisted_110, [
                      createBaseVNode("span", _hoisted_111, toDisplayString(file.name), 1),
                      createBaseVNode("span", _hoisted_112, toDisplayString(file.size), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-icon",
                      onClick: ($event) => handleDownload(file),
                      title: "下载"
                    }, [..._cache[86] || (_cache[86] = [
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
                    ])], 8, _hoisted_113)
                  ]);
                }), 128)),
                attachments.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_114, [..._cache[88] || (_cache[88] = [
                  createBaseVNode("p", null, "暂无附件", -1)
                ])])) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_115, [
              _cache[90] || (_cache[90] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "操作记录")
              ], -1)),
              createBaseVNode("div", _hoisted_116, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(operationLogs.value, (log) => {
                  return openBlock(), createElementBlock("div", {
                    class: "timeline-item",
                    key: log.id
                  }, [
                    _cache[89] || (_cache[89] = createBaseVNode("div", { class: "timeline-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_117, [
                      createBaseVNode("span", _hoisted_118, toDisplayString(log.action), 1),
                      createBaseVNode("span", _hoisted_119, toDisplayString(log.time), 1),
                      createBaseVNode("span", _hoisted_120, toDisplayString(log.user), 1)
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
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-440dac9a"]]);
export {
  detail as default
};
