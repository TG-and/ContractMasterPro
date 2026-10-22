import { aV as useI18n, H as openBlock, L as createElementBlock, P as createBaseVNode, F as Fragment, ab as renderList, R as normalizeClass, X as createCommentVNode, Z as toDisplayString, c as computed, m as onMounted, ag as resolveComponent, ah as resolveDirective, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, V as withDirectives, I as createBlock, j as reactive, r as ref, a9 as withModifiers, aU as useRouter, aX as useRoute, aW as createStaticVNode, _ as vShow, ap as vModelText, aY as vModelSelect } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { reopenObligation, cancelObligation, deleteObligation, updateObligation, createObligation, completeObligation, getObligations, getObligationStats, refreshOverdueObligations, deleteRenewal, updateRenewal, createRenewal, executeRenewal, getRenewals, getRenewalStats, getRenewalHistory, getContractById, getMilestones, submitContract, cancelContractApproval, updateMilestone, createMilestone, deleteMilestone } from "./index-CkTa7h34.js";
import { g as getContractReviewHistory } from "./index-2MAlw4ju.js";
import { a as approve, r as reject, g as getTodoList } from "./index-mwvH2ym3.js";
import { s as service } from "./index-Bypkg7xv.js";
import { u as useFormat } from "./useFormat-CsuenwZW.js";
const _hoisted_1$3 = { class: "lifecycle-tracker" };
const _hoisted_2$3 = { class: "lifecycle-stages" };
const _hoisted_3$3 = { class: "stage-node" };
const _hoisted_4$3 = { class: "node-circle" };
const _hoisted_5$3 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "3"
};
const _hoisted_6$3 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "3"
};
const _hoisted_7$3 = { key: 2 };
const _hoisted_8$3 = { class: "stage-label" };
const _hoisted_9$3 = {
  key: 0,
  class: "current-stage-info"
};
const _hoisted_10$3 = { class: "info-header" };
const _hoisted_11$3 = {
  key: 0,
  class: "stage-time"
};
const _hoisted_12$3 = { class: "stage-desc" };
const _sfc_main$3 = {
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
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("div", _hoisted_2$3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stages.value, (stage, index) => {
            return openBlock(), createElementBlock("div", {
              key: stage.key,
              class: normalizeClass(["stage-item", { completed: isCompleted(stage.key), current: isCurrent(stage.key), rejected: isRejected(stage.key) }])
            }, [
              index > 0 ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: normalizeClass(["stage-line", { active: isLineActive(index) }])
              }, null, 2)) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_3$3, [
                createBaseVNode("div", _hoisted_4$3, [
                  isCompleted(stage.key) && !isRejected(stage.key) ? (openBlock(), createElementBlock("svg", _hoisted_5$3, [..._cache[0] || (_cache[0] = [
                    createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                  ])])) : isRejected(stage.key) ? (openBlock(), createElementBlock("svg", _hoisted_6$3, [..._cache[1] || (_cache[1] = [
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
                  ])])) : (openBlock(), createElementBlock("span", _hoisted_7$3, toDisplayString(index + 1), 1))
                ]),
                createBaseVNode("span", _hoisted_8$3, toDisplayString(stage.label), 1)
              ])
            ], 2);
          }), 128))
        ]),
        currentStage.value ? (openBlock(), createElementBlock("div", _hoisted_9$3, [
          createBaseVNode("div", _hoisted_10$3, [
            createBaseVNode("span", {
              class: normalizeClass(["stage-status", currentStatusClass.value])
            }, toDisplayString(currentStageInfo.value.statusText), 3),
            currentStageInfo.value.time ? (openBlock(), createElementBlock("span", _hoisted_11$3, toDisplayString(currentStageInfo.value.time), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("p", _hoisted_12$3, toDisplayString(currentStageInfo.value.description), 1)
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const ContractLifecycle = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-c53bc870"]]);
const _hoisted_1$2 = {
  class: "obligation-panel",
  "data-testid": "obligation-panel"
};
const _hoisted_2$2 = { class: "obligation-stats" };
const _hoisted_3$2 = { class: "stat-item" };
const _hoisted_4$2 = { class: "stat-value pending" };
const _hoisted_5$2 = { class: "stat-label" };
const _hoisted_6$2 = { class: "stat-item" };
const _hoisted_7$2 = { class: "stat-value overdue" };
const _hoisted_8$2 = { class: "stat-label" };
const _hoisted_9$2 = { class: "stat-item" };
const _hoisted_10$2 = { class: "stat-value upcoming" };
const _hoisted_11$2 = { class: "stat-label" };
const _hoisted_12$2 = { class: "stat-item" };
const _hoisted_13$2 = { class: "stat-value completed" };
const _hoisted_14$2 = { class: "stat-label" };
const _hoisted_15$2 = { class: "obligation-toolbar" };
const _hoisted_16$2 = { class: "obligation-filters" };
const _hoisted_17$2 = { class: "obligation-actions" };
const _hoisted_18$2 = {
  key: 0,
  class: "obligation-empty",
  "data-testid": "obligation-empty"
};
const _sfc_main$2 = {
  __name: "ObligationPanel",
  props: {
    contractId: { type: [String, Number], required: true }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const typeOptions = ["PAYMENT", "DELIVERY", "REPORT", "COMPLIANCE", "OTHER"];
    const statusOptions = ["PENDING", "IN_PROGRESS", "DONE", "OVERDUE", "CANCELLED"];
    const partyOptions = ["OURS", "THEIRS", "BOTH"];
    const recurrenceOptions = ["NONE", "MONTHLY", "QUARTERLY", "YEARLY"];
    const loading = ref(false);
    const obligations = ref([]);
    const stats = reactive({ pending: 0, overdue: 0, upcoming: 0, completed: 0 });
    const filters = reactive({ status: "", type: "", overdue: "" });
    const dialogVisible = ref(false);
    const editing = ref(null);
    const form = reactive(emptyForm());
    const completeVisible = ref(false);
    const completeTarget = ref(null);
    const completeNote = ref("");
    function emptyForm() {
      return {
        type: "PAYMENT",
        title: "",
        description: "",
        responsibleParty: "",
        responsibleName: "",
        startDate: "",
        dueDate: "",
        recurrence: "NONE",
        recurrenceCount: void 0,
        remindDaysBefore: 7
      };
    }
    function toList(res) {
      if (Array.isArray(res)) return res;
      if (Array.isArray(res == null ? void 0 : res.content)) return res.content;
      if (Array.isArray(res == null ? void 0 : res.data)) return res.data;
      return [];
    }
    async function loadObligations() {
      loading.value = true;
      try {
        const params = {};
        if (filters.status) params.status = filters.status;
        if (filters.type) params.type = filters.type;
        if (filters.overdue === "overdue") params.overdue = true;
        if (filters.overdue === "not") params.overdue = false;
        const res = await getObligations(props.contractId, params);
        obligations.value = toList(res);
      } catch (e) {
        console.error("加载义务失败:", e);
        obligations.value = [];
      } finally {
        loading.value = false;
      }
    }
    async function loadStats() {
      try {
        const res = await getObligationStats(30);
        const data = (res == null ? void 0 : res.data) ?? res ?? {};
        stats.pending = data.pending || 0;
        stats.overdue = data.overdue || 0;
        stats.upcoming = data.upcoming || 0;
        stats.completed = data.completed || 0;
      } catch (e) {
        console.error("加载义务统计失败:", e);
      }
    }
    function effectiveStatus(row) {
      return row.overdue ? "OVERDUE" : row.status;
    }
    function statusTagType(row) {
      const map = {
        OVERDUE: "danger",
        IN_PROGRESS: "primary",
        DONE: "success",
        CANCELLED: "info",
        PENDING: "warning"
      };
      return map[effectiveStatus(row)] || "info";
    }
    function rowClassName({ row }) {
      return row.overdue ? "obligation-overdue-row" : "";
    }
    function openDialog(row = null) {
      if (row) {
        editing.value = row;
        Object.assign(form, {
          type: row.type,
          title: row.title,
          description: row.description || "",
          responsibleParty: row.responsibleParty || "",
          responsibleName: row.responsibleName || "",
          startDate: row.startDate || "",
          dueDate: row.dueDate || "",
          recurrence: row.recurrence || "NONE",
          recurrenceCount: row.recurrenceCount ?? void 0,
          remindDaysBefore: row.remindDaysBefore ?? 7
        });
      } else {
        editing.value = null;
        Object.assign(form, emptyForm());
      }
      dialogVisible.value = true;
    }
    async function handleSubmit() {
      if (!form.title || !form.dueDate) {
        ElMessage.warning(t("obligation.message.required"));
        return;
      }
      const payload = { ...form };
      if (payload.recurrenceCount === void 0) delete payload.recurrenceCount;
      if (!payload.startDate) delete payload.startDate;
      if (!payload.responsibleParty) delete payload.responsibleParty;
      try {
        if (editing.value) {
          await updateObligation(editing.value.id, payload);
          ElMessage.success(t("obligation.message.updated"));
        } else {
          await createObligation(props.contractId, payload);
          ElMessage.success(t("obligation.message.created"));
        }
        dialogVisible.value = false;
        await refreshAll();
      } catch (e) {
        console.error("保存义务失败:", e);
      }
    }
    function openComplete(row) {
      completeTarget.value = row;
      completeNote.value = "";
      completeVisible.value = true;
    }
    async function handleComplete() {
      if (!completeTarget.value) return;
      try {
        const res = await completeObligation(completeTarget.value.id, { completionNote: completeNote.value });
        const result = (res == null ? void 0 : res.data) ?? res ?? {};
        if (result.generatedNext) {
          ElMessage.success(t("obligation.complete.generatedNext"));
        } else {
          ElMessage.success(t("obligation.complete.done"));
        }
        completeVisible.value = false;
        await refreshAll();
      } catch (e) {
        console.error("标记完成失败:", e);
      }
    }
    async function handleCancel(row) {
      try {
        await cancelObligation(row.id);
        ElMessage.success(t("obligation.message.cancelled"));
        await refreshAll();
      } catch (e) {
        console.error("取消义务失败:", e);
      }
    }
    async function handleReopen(row) {
      try {
        await reopenObligation(row.id);
        ElMessage.success(t("obligation.message.reopened"));
        await refreshAll();
      } catch (e) {
        console.error("重新打开义务失败:", e);
      }
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(t("obligation.action.delete") + "?", "", { type: "warning" });
      } catch {
        return;
      }
      try {
        await deleteObligation(row.id);
        ElMessage.success(t("obligation.message.deleted"));
        await refreshAll();
      } catch (e) {
        console.error("删除义务失败:", e);
      }
    }
    async function handleRefreshOverdue() {
      try {
        const res = await refreshOverdueObligations();
        const count = ((res == null ? void 0 : res.data) ?? res ?? {}).refreshed || 0;
        ElMessage.success(t("obligation.refreshSuccess", { count }));
        await refreshAll();
      } catch (e) {
        console.error("刷新逾期状态失败:", e);
      }
    }
    async function refreshAll() {
      await Promise.all([loadObligations(), loadStats()]);
    }
    onMounted(() => {
      refreshAll();
    });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_drawer = resolveComponent("el-drawer");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$2, [
            createBaseVNode("span", _hoisted_4$2, toDisplayString(stats.pending), 1),
            createBaseVNode("span", _hoisted_5$2, toDisplayString(unref(t)("obligation.stats.pending")), 1)
          ]),
          createBaseVNode("div", _hoisted_6$2, [
            createBaseVNode("span", _hoisted_7$2, toDisplayString(stats.overdue), 1),
            createBaseVNode("span", _hoisted_8$2, toDisplayString(unref(t)("obligation.stats.overdue")), 1)
          ]),
          createBaseVNode("div", _hoisted_9$2, [
            createBaseVNode("span", _hoisted_10$2, toDisplayString(stats.upcoming), 1),
            createBaseVNode("span", _hoisted_11$2, toDisplayString(unref(t)("obligation.stats.upcoming")), 1)
          ]),
          createBaseVNode("div", _hoisted_12$2, [
            createBaseVNode("span", _hoisted_13$2, toDisplayString(stats.completed), 1),
            createBaseVNode("span", _hoisted_14$2, toDisplayString(unref(t)("obligation.stats.completed")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_15$2, [
          createBaseVNode("div", _hoisted_16$2, [
            createVNode(_component_el_select, {
              modelValue: filters.status,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filters.status = $event),
              class: "obligation-filter-status",
              placeholder: unref(t)("obligation.filter.status"),
              clearable: "",
              onChange: loadObligations
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: unref(t)("obligation.filter.allStatus"),
                  value: ""
                }, null, 8, ["label"]),
                (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (s) => {
                  return createVNode(_component_el_option, {
                    key: s,
                    label: unref(t)("obligation.status." + s),
                    value: s
                  }, null, 8, ["label", "value"]);
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"]),
            createVNode(_component_el_select, {
              modelValue: filters.type,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filters.type = $event),
              class: "obligation-filter-type",
              placeholder: unref(t)("obligation.filter.type"),
              clearable: "",
              onChange: loadObligations
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: unref(t)("obligation.filter.allType"),
                  value: ""
                }, null, 8, ["label"]),
                (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (ty) => {
                  return createVNode(_component_el_option, {
                    key: ty,
                    label: unref(t)("obligation.type." + ty),
                    value: ty
                  }, null, 8, ["label", "value"]);
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"]),
            createVNode(_component_el_select, {
              modelValue: filters.overdue,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filters.overdue = $event),
              class: "obligation-filter-overdue",
              placeholder: unref(t)("obligation.filter.overdue"),
              onChange: loadObligations
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: unref(t)("obligation.filter.allStatus"),
                  value: ""
                }, null, 8, ["label"]),
                createVNode(_component_el_option, {
                  label: unref(t)("obligation.filter.overdueOnly"),
                  value: "overdue"
                }, null, 8, ["label"]),
                createVNode(_component_el_option, {
                  label: unref(t)("obligation.filter.notOverdueOnly"),
                  value: "not"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ]),
          createBaseVNode("div", _hoisted_17$2, [
            createVNode(_component_el_button, {
              size: "small",
              class: "obligation-refresh",
              onClick: handleRefreshOverdue
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.refreshOverdue")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              size: "small",
              "data-testid": "obligation-add",
              onClick: _cache[3] || (_cache[3] = ($event) => openDialog())
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.add")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: obligations.value,
          class: "obligation-table",
          "data-testid": "obligation-table",
          "row-class-name": rowClassName,
          size: "small",
          "empty-text": " "
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.type"),
              width: "90"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  effect: "plain"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.type." + row.type)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.title"),
              prop: "title",
              "min-width": "160",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.responsible"),
              "min-width": "100"
            }, {
              default: withCtx(({ row }) => [
                createBaseVNode("span", null, toDisplayString(row.responsibleName || "-"), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.dueDate"),
              prop: "dueDate",
              width: "110"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.status"),
              width: "100"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  class: "obligation-status-tag",
                  size: "small",
                  type: statusTagType(row),
                  "data-status": effectiveStatus(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.status." + effectiveStatus(row))), 1)
                  ]),
                  _: 2
                }, 1032, ["type", "data-status"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.remind"),
              width: "110"
            }, {
              default: withCtx(({ row }) => [
                createBaseVNode("span", null, toDisplayString(unref(t)("obligation.remindText", { days: row.remindDaysBefore })), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("obligation.column.actions"),
              width: "230",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                row.status !== "DONE" && row.status !== "CANCELLED" ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  link: "",
                  type: "success",
                  size: "small",
                  class: "obligation-complete",
                  onClick: ($event) => openComplete(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.action.complete")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])) : createCommentVNode("", true),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  class: "obligation-edit",
                  onClick: ($event) => openDialog(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.action.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                row.status === "DONE" || row.status === "CANCELLED" ? (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  link: "",
                  type: "warning",
                  size: "small",
                  class: "obligation-reopen",
                  onClick: ($event) => handleReopen(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.action.reopen")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (openBlock(), createBlock(_component_el_button, {
                  key: 2,
                  link: "",
                  type: "info",
                  size: "small",
                  class: "obligation-cancel",
                  onClick: ($event) => handleCancel(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.action.cancel")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])),
                createVNode(_component_el_button, {
                  link: "",
                  type: "danger",
                  size: "small",
                  class: "obligation-delete",
                  onClick: ($event) => handleDelete(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("obligation.action.delete")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.value]
        ]),
        !loading.value && obligations.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_18$2, toDisplayString(unref(t)("obligation.empty")), 1)) : createCommentVNode("", true),
        createVNode(_component_el_drawer, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => dialogVisible.value = $event),
          title: editing.value ? unref(t)("obligation.edit") : unref(t)("obligation.add"),
          size: "480px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[14] || (_cache[14] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.action.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              "data-testid": "obligation-submit",
              onClick: handleSubmit
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.action.save")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              "label-position": "top",
              class: "obligation-form"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.type"),
                  class: "obligation-form-type"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.type,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.type = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (ty) => {
                          return createVNode(_component_el_option, {
                            key: ty,
                            label: unref(t)("obligation.type." + ty),
                            value: ty
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.title"),
                  class: "obligation-form-title"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.title,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.title = $event),
                      placeholder: unref(t)("obligation.form.titlePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.description"),
                  class: "obligation-form-description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: unref(t)("obligation.form.descriptionPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.responsibleParty"),
                  class: "obligation-form-party"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.responsibleParty,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.responsibleParty = $event),
                      clearable: "",
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(partyOptions, (p) => {
                          return createVNode(_component_el_option, {
                            key: p,
                            label: unref(t)("obligation.party." + p),
                            value: p
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.responsibleName"),
                  class: "obligation-form-responsible"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.responsibleName,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.responsibleName = $event),
                      placeholder: unref(t)("obligation.form.responsibleNamePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.startDate"),
                  class: "obligation-form-start"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_date_picker, {
                      modelValue: form.startDate,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => form.startDate = $event),
                      type: "date",
                      "value-format": "YYYY-MM-DD",
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.dueDate"),
                  class: "obligation-form-due"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_date_picker, {
                      modelValue: form.dueDate,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => form.dueDate = $event),
                      type: "date",
                      "value-format": "YYYY-MM-DD",
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.recurrence"),
                  class: "obligation-form-recurrence"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.recurrence,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => form.recurrence = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(recurrenceOptions, (r) => {
                          return createVNode(_component_el_option, {
                            key: r,
                            label: unref(t)("obligation.recurrence." + r),
                            value: r
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.recurrenceCount"),
                  class: "obligation-form-count"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.recurrenceCount,
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => form.recurrenceCount = $event),
                      min: 1,
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("obligation.form.remindDaysBefore"),
                  class: "obligation-form-remind"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.remindDaysBefore,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => form.remindDaysBefore = $event),
                      min: 0,
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: completeVisible.value,
          "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => completeVisible.value = $event),
          title: unref(t)("obligation.complete.title"),
          width: "460px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[17] || (_cache[17] = ($event) => completeVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.action.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              "data-testid": "obligation-complete-submit",
              onClick: handleComplete
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("obligation.complete.confirm")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: completeNote.value,
              "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => completeNote.value = $event),
              class: "obligation-complete-note",
              type: "textarea",
              rows: 3,
              placeholder: unref(t)("obligation.complete.notePlaceholder")
            }, null, 8, ["modelValue", "placeholder"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const ObligationPanel = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-4deea74a"]]);
const _hoisted_1$1 = {
  class: "renewal-panel",
  "data-testid": "renewal-panel"
};
const _hoisted_2$1 = { class: "renewal-stats" };
const _hoisted_3$1 = { class: "stat-item" };
const _hoisted_4$1 = { class: "stat-value pending" };
const _hoisted_5$1 = { class: "stat-label" };
const _hoisted_6$1 = { class: "stat-item" };
const _hoisted_7$1 = { class: "stat-value upcoming" };
const _hoisted_8$1 = { class: "stat-label" };
const _hoisted_9$1 = { class: "stat-item" };
const _hoisted_10$1 = { class: "stat-value renewed" };
const _hoisted_11$1 = { class: "stat-label" };
const _hoisted_12$1 = { class: "stat-item" };
const _hoisted_13$1 = { class: "stat-value expired" };
const _hoisted_14$1 = { class: "stat-label" };
const _hoisted_15$1 = { class: "renewal-toolbar" };
const _hoisted_16$1 = { class: "renewal-toolbar-title" };
const _hoisted_17$1 = { class: "renewal-new-expiry" };
const _hoisted_18$1 = {
  key: 0,
  class: "renewal-empty",
  "data-testid": "renewal-empty"
};
const _hoisted_19$1 = {
  class: "renewal-history",
  "data-testid": "renewal-history"
};
const _hoisted_20$1 = { class: "history-title" };
const _hoisted_21$1 = {
  key: 0,
  class: "history-list"
};
const _hoisted_22$1 = { class: "history-content" };
const _hoisted_23$1 = { class: "history-dates" };
const _hoisted_24$1 = { class: "history-meta" };
const _hoisted_25$1 = {
  key: 0,
  class: "history-remark"
};
const _hoisted_26$1 = {
  key: 1,
  class: "history-empty"
};
const _sfc_main$1 = {
  __name: "RenewalPanel",
  props: {
    contractId: { type: [String, Number], required: true }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const typeOptions = ["AUTO", "MANUAL", "NONE"];
    const statusOptions = ["PENDING", "IN_PROGRESS", "RENEWED", "EXPIRED", "NOT_RENEWING"];
    const loading = ref(false);
    const renewals = ref([]);
    const history = ref([]);
    const stats = reactive({ pending: 0, upcoming: 0, renewed: 0, expired: 0 });
    const selectedRenewalId = ref(null);
    const dialogVisible = ref(false);
    const editing = ref(null);
    const form = reactive(emptyForm());
    const executeVisible = ref(false);
    const executeTarget = ref(null);
    const executeForm = reactive({ newExpiryDate: "", remark: "" });
    function emptyForm() {
      return {
        renewalType: "MANUAL",
        expiryDate: "",
        remindDaysBefore: 90,
        status: "PENDING",
        remark: ""
      };
    }
    function toList(res) {
      if (Array.isArray(res)) return res;
      if (Array.isArray(res == null ? void 0 : res.content)) return res.content;
      if (Array.isArray(res == null ? void 0 : res.data)) return res.data;
      return [];
    }
    async function loadRenewals() {
      loading.value = true;
      try {
        const res = await getRenewals(props.contractId);
        renewals.value = toList(res);
        if (renewals.value.length > 0) {
          const exists = renewals.value.some((r) => r.id === selectedRenewalId.value);
          if (!exists) {
            selectedRenewalId.value = renewals.value[0].id;
          }
          await loadHistory(selectedRenewalId.value);
        } else {
          selectedRenewalId.value = null;
          history.value = [];
        }
      } catch (e) {
        console.error("加载续约失败:", e);
        renewals.value = [];
      } finally {
        loading.value = false;
      }
    }
    async function loadHistory(renewalId) {
      if (!renewalId) {
        history.value = [];
        return;
      }
      try {
        const res = await getRenewalHistory(renewalId);
        history.value = toList(res);
      } catch (e) {
        console.error("加载续约历史失败:", e);
        history.value = [];
      }
    }
    async function loadStats() {
      try {
        const res = await getRenewalStats();
        const data = (res == null ? void 0 : res.data) ?? res ?? {};
        stats.pending = data.pending || 0;
        stats.upcoming = data.upcoming || 0;
        stats.renewed = data.renewed || 0;
        stats.expired = data.expired || 0;
      } catch (e) {
        console.error("加载续约统计失败:", e);
      }
    }
    function statusTagType(status) {
      const map = {
        PENDING: "warning",
        IN_PROGRESS: "primary",
        RENEWED: "success",
        EXPIRED: "danger",
        NOT_RENEWING: "info"
      };
      return map[status] || "info";
    }
    function formatTime(value) {
      if (!value) return "-";
      return String(value).replace("T", " ").slice(0, 19);
    }
    function handleRowClick(row) {
      selectedRenewalId.value = row.id;
      loadHistory(row.id);
    }
    function openDialog(row = null) {
      if (row) {
        editing.value = row;
        Object.assign(form, {
          renewalType: row.renewalType,
          expiryDate: row.expiryDate,
          remindDaysBefore: row.remindDaysBefore ?? 90,
          status: row.status,
          remark: row.remark || ""
        });
      } else {
        editing.value = null;
        Object.assign(form, emptyForm());
      }
      dialogVisible.value = true;
    }
    async function handleSubmit() {
      if (!form.expiryDate) {
        ElMessage.warning(t("renewal.message.required"));
        return;
      }
      try {
        if (editing.value) {
          await updateRenewal(editing.value.id, { ...form });
          ElMessage.success(t("renewal.message.updated"));
        } else {
          await createRenewal(props.contractId, { ...form });
          ElMessage.success(t("renewal.message.created"));
        }
        dialogVisible.value = false;
        await refreshAll();
      } catch (e) {
        console.error("保存续约失败:", e);
      }
    }
    function openExecute(row) {
      executeTarget.value = row;
      executeForm.newExpiryDate = "";
      executeForm.remark = "";
      executeVisible.value = true;
    }
    async function handleExecute() {
      if (!executeForm.newExpiryDate) {
        ElMessage.warning(t("renewal.execute.required"));
        return;
      }
      try {
        await ElMessageBox.confirm(t("renewal.execute.confirmText"), t("renewal.execute.title"), {
          type: "warning"
        });
      } catch {
        return;
      }
      try {
        const res = await executeRenewal(executeTarget.value.id, { ...executeForm });
        const updated = (res == null ? void 0 : res.data) ?? res;
        executeVisible.value = false;
        ElMessage.success(t("renewal.execute.success"));
        await refreshAll();
        if (updated) {
          selectedRenewalId.value = updated.id;
          await loadHistory(updated.id);
        }
      } catch (e) {
        console.error("执行续约失败:", e);
      }
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(t("renewal.action.delete") + "?", "", { type: "warning" });
      } catch {
        return;
      }
      try {
        await deleteRenewal(row.id);
        ElMessage.success(t("renewal.message.deleted"));
        if (selectedRenewalId.value === row.id) {
          selectedRenewalId.value = null;
        }
        await refreshAll();
      } catch (e) {
        console.error("删除续约失败:", e);
      }
    }
    async function refreshAll() {
      await Promise.all([loadRenewals(), loadStats()]);
    }
    onMounted(() => {
      refreshAll();
    });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_drawer = resolveComponent("el-drawer");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("div", _hoisted_3$1, [
            createBaseVNode("span", _hoisted_4$1, toDisplayString(stats.pending), 1),
            createBaseVNode("span", _hoisted_5$1, toDisplayString(unref(t)("renewal.stats.pending")), 1)
          ]),
          createBaseVNode("div", _hoisted_6$1, [
            createBaseVNode("span", _hoisted_7$1, toDisplayString(stats.upcoming), 1),
            createBaseVNode("span", _hoisted_8$1, toDisplayString(unref(t)("renewal.stats.upcoming")), 1)
          ]),
          createBaseVNode("div", _hoisted_9$1, [
            createBaseVNode("span", _hoisted_10$1, toDisplayString(stats.renewed), 1),
            createBaseVNode("span", _hoisted_11$1, toDisplayString(unref(t)("renewal.stats.renewed")), 1)
          ]),
          createBaseVNode("div", _hoisted_12$1, [
            createBaseVNode("span", _hoisted_13$1, toDisplayString(stats.expired), 1),
            createBaseVNode("span", _hoisted_14$1, toDisplayString(unref(t)("renewal.stats.expired")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_15$1, [
          createBaseVNode("span", _hoisted_16$1, toDisplayString(unref(t)("renewal.title")), 1),
          createVNode(_component_el_button, {
            type: "primary",
            size: "small",
            "data-testid": "renewal-add",
            onClick: _cache[0] || (_cache[0] = ($event) => openDialog())
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(unref(t)("renewal.add")), 1)
            ]),
            _: 1
          })
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: renewals.value,
          class: "renewal-table",
          "data-testid": "renewal-table",
          size: "small",
          "highlight-current-row": "",
          "empty-text": " ",
          onRowClick: handleRowClick
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.renewalType"),
              width: "110"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  effect: "plain"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("renewal.type." + row.renewalType)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.expiryDate"),
              prop: "expiryDate",
              width: "120"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.remindDaysBefore"),
              prop: "remindDaysBefore",
              width: "100"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.status"),
              width: "110"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  type: statusTagType(row.status)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("renewal.status." + row.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.newExpiryDate"),
              width: "130"
            }, {
              default: withCtx(({ row }) => [
                createBaseVNode("span", _hoisted_17$1, toDisplayString(row.newExpiryDate || "-"), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("renewal.column.actions"),
              width: "220",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "success",
                  size: "small",
                  class: "renewal-execute",
                  onClick: withModifiers(($event) => openExecute(row), ["stop"])
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("renewal.execute")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  size: "small",
                  class: "renewal-edit",
                  onClick: withModifiers(($event) => openDialog(row), ["stop"])
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("renewal.action.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "danger",
                  size: "small",
                  class: "renewal-delete",
                  onClick: withModifiers(($event) => handleDelete(row), ["stop"])
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("renewal.action.delete")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.value]
        ]),
        !loading.value && renewals.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_18$1, toDisplayString(unref(t)("renewal.empty")), 1)) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_19$1, [
          createBaseVNode("h4", _hoisted_20$1, toDisplayString(unref(t)("renewal.history.title")), 1),
          history.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_21$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(history.value, (item) => {
              return openBlock(), createElementBlock("div", {
                key: item.id,
                class: "history-item"
              }, [
                _cache[12] || (_cache[12] = createBaseVNode("div", { class: "history-dot" }, null, -1)),
                createBaseVNode("div", _hoisted_22$1, [
                  createBaseVNode("span", _hoisted_23$1, toDisplayString(item.oldExpiryDate || "-") + " → " + toDisplayString(item.newExpiryDate || "-"), 1),
                  createBaseVNode("span", _hoisted_24$1, toDisplayString(item.createBy || "-") + " · " + toDisplayString(formatTime(item.createTime)), 1),
                  item.remark ? (openBlock(), createElementBlock("span", _hoisted_25$1, toDisplayString(item.remark), 1)) : createCommentVNode("", true)
                ])
              ]);
            }), 128))
          ])) : (openBlock(), createElementBlock("div", _hoisted_26$1, toDisplayString(unref(t)("renewal.history.empty")), 1))
        ]),
        createVNode(_component_el_drawer, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dialogVisible.value = $event),
          title: editing.value ? unref(t)("renewal.edit") : unref(t)("renewal.add"),
          size: "460px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[6] || (_cache[6] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("renewal.action.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              "data-testid": "renewal-submit",
              onClick: handleSubmit
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("renewal.action.save")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              "label-position": "top",
              class: "renewal-form"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.form.renewalType"),
                  class: "renewal-form-type"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.renewalType,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.renewalType = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (ty) => {
                          return createVNode(_component_el_option, {
                            key: ty,
                            label: unref(t)("renewal.type." + ty),
                            value: ty
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.form.expiryDate"),
                  class: "renewal-form-expiry"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_date_picker, {
                      modelValue: form.expiryDate,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.expiryDate = $event),
                      type: "date",
                      "value-format": "YYYY-MM-DD",
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.form.remindDaysBefore"),
                  class: "renewal-form-remind"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.remindDaysBefore,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.remindDaysBefore = $event),
                      min: 0,
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                editing.value ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  label: unref(t)("renewal.form.status"),
                  class: "renewal-form-status"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.status,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.status = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (s) => {
                          return createVNode(_component_el_option, {
                            key: s,
                            label: unref(t)("renewal.status." + s),
                            value: s
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.form.remark"),
                  class: "renewal-form-remark"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.remark,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.remark = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: unref(t)("renewal.form.remarkPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: executeVisible.value,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => executeVisible.value = $event),
          title: unref(t)("renewal.execute.title"),
          width: "460px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[10] || (_cache[10] = ($event) => executeVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("renewal.action.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              "data-testid": "renewal-execute-submit",
              onClick: handleExecute
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("renewal.execute.confirm")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, { "label-position": "top" }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.execute.newExpiryDate"),
                  class: "renewal-execute-new-expiry"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_date_picker, {
                      modelValue: executeForm.newExpiryDate,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => executeForm.newExpiryDate = $event),
                      type: "date",
                      "value-format": "YYYY-MM-DD",
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("renewal.execute.remark"),
                  class: "renewal-execute-remark"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: executeForm.remark,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => executeForm.remark = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: unref(t)("renewal.execute.remarkPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const RenewalPanel = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-9a076eef"]]);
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
const _hoisted_143 = {
  key: 0,
  class: "section-card"
};
const _hoisted_144 = {
  key: 1,
  class: "section-card"
};
const _hoisted_145 = { class: "info-side" };
const _hoisted_146 = { class: "section-card" };
const _hoisted_147 = { class: "card-header" };
const _hoisted_148 = { class: "card-title" };
const _hoisted_149 = { class: "attachment-list" };
const _hoisted_150 = { class: "file-info" };
const _hoisted_151 = { class: "file-name" };
const _hoisted_152 = { class: "file-size" };
const _hoisted_153 = ["onClick", "title"];
const _hoisted_154 = {
  key: 0,
  class: "no-attachment"
};
const _hoisted_155 = { class: "section-card" };
const _hoisted_156 = { class: "card-header" };
const _hoisted_157 = { class: "card-title" };
const _hoisted_158 = { class: "timeline" };
const _hoisted_159 = { class: "timeline-content" };
const _hoisted_160 = { class: "log-action" };
const _hoisted_161 = { class: "log-time" };
const _hoisted_162 = { class: "log-user" };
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
              _cache[21] || (_cache[21] = createBaseVNode("svg", {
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
                  _cache[22] || (_cache[22] = createBaseVNode("svg", {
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
                  _cache[23] || (_cache[23] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-a84d1c97><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-a84d1c97></rect><line x1="16" y1="2" x2="16" y2="6" data-v-a84d1c97></line><line x1="8" y1="2" x2="8" y2="6" data-v-a84d1c97></line><line x1="3" y1="10" x2="21" y2="10" data-v-a84d1c97></line></svg>', 1)),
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
                _cache[24] || (_cache[24] = createBaseVNode("svg", {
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
                _cache[25] || (_cache[25] = createBaseVNode("svg", {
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
              _cache[26] || (_cache[26] = createBaseVNode("svg", {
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
              _cache[27] || (_cache[27] = createBaseVNode("svg", {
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
              _cache[28] || (_cache[28] = createBaseVNode("svg", {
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
                    _cache[29] || (_cache[29] = createBaseVNode("svg", {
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
                    _cache[30] || (_cache[30] = createBaseVNode("svg", {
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
                    _cache[31] || (_cache[31] = createBaseVNode("svg", {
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
                    _cache[32] || (_cache[32] = createBaseVNode("svg", {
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
                    _cache[33] || (_cache[33] = createBaseVNode("svg", {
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
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "obligation" }]),
                    "data-testid": "tab-obligation",
                    onClick: _cache[5] || (_cache[5] = ($event) => activeTab.value = "obligation")
                  }, [
                    _cache[34] || (_cache[34] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M9 11l3 3L22 4" }),
                      createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("obligation.tab")), 1)
                  ], 2),
                  createBaseVNode("div", {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "renewal" }]),
                    "data-testid": "tab-renewal",
                    onClick: _cache[6] || (_cache[6] = ($event) => activeTab.value = "renewal")
                  }, [
                    _cache[35] || (_cache[35] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polyline", { points: "23 4 23 10 17 10" }),
                      createBaseVNode("path", { d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10" })
                    ], -1)),
                    createTextVNode(" " + toDisplayString(unref(t)("renewal.tab")), 1)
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
                _cache[36] || (_cache[36] = createBaseVNode("svg", {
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
                  _cache[37] || (_cache[37] = createBaseVNode("svg", {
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
                    onClick: _cache[7] || (_cache[7] = ($event) => openApprovalDialog("approve"))
                  }, [
                    _cache[38] || (_cache[38] = createBaseVNode("svg", {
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
                    onClick: _cache[8] || (_cache[8] = ($event) => openApprovalDialog("reject"))
                  }, [
                    _cache[39] || (_cache[39] = createBaseVNode("svg", {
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
                      node.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_55, [..._cache[40] || (_cache[40] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : node.status === "current" ? (openBlock(), createElementBlock("svg", _hoisted_56, [..._cache[41] || (_cache[41] = [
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
                  onClick: _cache[9] || (_cache[9] = ($event) => openMilestoneDialog())
                }, [
                  _cache[42] || (_cache[42] = createBaseVNode("svg", {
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
                      milestone.status === "completed" ? (openBlock(), createElementBlock("svg", _hoisted_83, [..._cache[43] || (_cache[43] = [
                        createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                      ])])) : milestone.status === "delayed" ? (openBlock(), createElementBlock("svg", _hoisted_84, [..._cache[44] || (_cache[44] = [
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
                _cache[45] || (_cache[45] = createBaseVNode("svg", {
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
                  onClick: _cache[10] || (_cache[10] = ($event) => openMilestoneDialog())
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
              "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => showApprovalDialog.value = $event),
              title: approvalAction.value === "approve" ? unref(t)("contract.detail.approveTitle") : unref(t)("contract.detail.rejectTitle"),
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[12] || (_cache[12] = ($event) => showApprovalDialog.value = false)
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
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => approvalComment.value = $event),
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
              "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => showMilestoneDialog.value = $event),
              title: editingMilestone.value ? unref(t)("contract.detail.editMilestone") : unref(t)("contract.detail.addMilestone"),
              width: "500px"
            }, {
              footer: withCtx(() => [
                createVNode(_component_el_button, {
                  onClick: _cache[19] || (_cache[19] = ($event) => showMilestoneDialog.value = false)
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
                      _cache[46] || (_cache[46] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => milestoneForm.value.name = $event),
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
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => milestoneForm.value.plannedDate = $event),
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
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => milestoneForm.value.actualDate = $event),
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
                      "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => milestoneForm.value.status = $event),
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
                      "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => milestoneForm.value.remark = $event),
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
                  _cache[47] || (_cache[47] = createBaseVNode("svg", {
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
                _cache[48] || (_cache[48] = createBaseVNode("svg", {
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
            ]),
            activeTab.value === "obligation" && contract.value.id ? (openBlock(), createElementBlock("div", _hoisted_143, [
              createVNode(ObligationPanel, {
                "contract-id": contract.value.id
              }, null, 8, ["contract-id"])
            ])) : createCommentVNode("", true),
            activeTab.value === "renewal" && contract.value.id ? (openBlock(), createElementBlock("div", _hoisted_144, [
              createVNode(RenewalPanel, {
                "contract-id": contract.value.id
              }, null, 8, ["contract-id"])
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_145, [
            createBaseVNode("div", _hoisted_146, [
              createBaseVNode("div", _hoisted_147, [
                createBaseVNode("h2", _hoisted_148, toDisplayString(unref(t)("contract.detail.attachments")), 1),
                contract.value.status === "draft" ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "btn-add-file",
                  onClick: handleUpload
                }, [
                  _cache[49] || (_cache[49] = createBaseVNode("svg", {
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
              createBaseVNode("div", _hoisted_149, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (file, index) => {
                  return openBlock(), createElementBlock("div", {
                    class: "attachment-item",
                    key: index
                  }, [
                    _cache[51] || (_cache[51] = createBaseVNode("div", { class: "file-icon" }, [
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
                    createBaseVNode("div", _hoisted_150, [
                      createBaseVNode("span", _hoisted_151, toDisplayString(file.name), 1),
                      createBaseVNode("span", _hoisted_152, toDisplayString(file.size), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-icon",
                      onClick: ($event) => handleDownload(file),
                      title: unref(t)("contract.actions.download")
                    }, [..._cache[50] || (_cache[50] = [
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
                    ])], 8, _hoisted_153)
                  ]);
                }), 128)),
                attachments.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_154, [
                  createBaseVNode("p", null, toDisplayString(unref(t)("contract.detail.noAttachments")), 1)
                ])) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_155, [
              createBaseVNode("div", _hoisted_156, [
                createBaseVNode("h2", _hoisted_157, toDisplayString(unref(t)("contract.detail.operationLogs")), 1)
              ]),
              createBaseVNode("div", _hoisted_158, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(operationLogs.value, (log) => {
                  return openBlock(), createElementBlock("div", {
                    class: "timeline-item",
                    key: log.id
                  }, [
                    _cache[52] || (_cache[52] = createBaseVNode("div", { class: "timeline-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_159, [
                      createBaseVNode("span", _hoisted_160, toDisplayString(log.action), 1),
                      createBaseVNode("span", _hoisted_161, toDisplayString(log.time), 1),
                      createBaseVNode("span", _hoisted_162, toDisplayString(log.user), 1)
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
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a84d1c97"]]);
export {
  detail as default
};
