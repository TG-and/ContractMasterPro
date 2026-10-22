const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CkTa7h34.js","assets/index-Bypkg7xv.js","assets/vue-vendor-BdjcYOWI.js","assets/element-plus-Umc74ZnZ.js","assets/index-DpFwYLxC.css"])))=>i.map(i=>d[i]);
import { u as useAuthStore, _ as __vitePreload, s as service } from "./index-Bypkg7xv.js";
import { aV as useI18n, aU as useRouter, r as ref, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, Y as createTextVNode, M as createVNode, O as withCtx, F as Fragment, ab as renderList, R as normalizeClass, X as createCommentVNode, Q as normalizeStyle, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { getContractStats, getContractTypeDistribution, getExpiringContracts, getUpcomingObligations, getOverdueObligations, getUpcomingRenewals } from "./index-CkTa7h34.js";
import { g as getTodoList } from "./index-mwvH2ym3.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "dashboard-page" };
const _hoisted_2 = { class: "welcome-section" };
const _hoisted_3 = { class: "welcome-content" };
const _hoisted_4 = { class: "welcome-title" };
const _hoisted_5 = { class: "welcome-desc" };
const _hoisted_6 = { class: "quick-actions" };
const _hoisted_7 = { class: "widget-config" };
const _hoisted_8 = { class: "config-desc" };
const _hoisted_9 = { class: "widget-toggles" };
const _hoisted_10 = {
  key: 0,
  class: "stats-grid"
};
const _hoisted_11 = ["innerHTML"];
const _hoisted_12 = { class: "stat-info" };
const _hoisted_13 = { class: "stat-value" };
const _hoisted_14 = { class: "stat-label" };
const _hoisted_15 = { class: "main-grid" };
const _hoisted_16 = {
  key: 0,
  class: "card todo-card"
};
const _hoisted_17 = { class: "card-header" };
const _hoisted_18 = { class: "card-title" };
const _hoisted_19 = { class: "todo-list" };
const _hoisted_20 = { class: "todo-content" };
const _hoisted_21 = { class: "todo-title" };
const _hoisted_22 = { class: "todo-meta" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_25 = {
  key: 1,
  class: "card recent-card"
};
const _hoisted_26 = { class: "card-header" };
const _hoisted_27 = { class: "card-title" };
const _hoisted_28 = { class: "contract-list" };
const _hoisted_29 = { class: "contract-info" };
const _hoisted_30 = { class: "contract-title" };
const _hoisted_31 = { class: "contract-no" };
const _hoisted_32 = { class: "bottom-grid" };
const _hoisted_33 = {
  key: 0,
  class: "card chart-card"
};
const _hoisted_34 = { class: "card-header" };
const _hoisted_35 = { class: "card-title" };
const _hoisted_36 = { class: "chart-placeholder" };
const _hoisted_37 = { class: "chart-bars" };
const _hoisted_38 = { class: "bar-label" };
const _hoisted_39 = { class: "bar-value" };
const _hoisted_40 = {
  key: 1,
  class: "card shortcut-card"
};
const _hoisted_41 = { class: "card-header" };
const _hoisted_42 = { class: "card-title" };
const _hoisted_43 = { class: "shortcut-grid" };
const _hoisted_44 = {
  key: 2,
  class: "card reminder-card"
};
const _hoisted_45 = { class: "card-header" };
const _hoisted_46 = { class: "card-title" };
const _hoisted_47 = { class: "reminder-list" };
const _hoisted_48 = { class: "reminder-info" };
const _hoisted_49 = { class: "reminder-title" };
const _hoisted_50 = { class: "reminder-date" };
const _hoisted_51 = {
  key: 3,
  class: "card contract-todo-card",
  "data-testid": "contract-todo-card"
};
const _hoisted_52 = { class: "card-header" };
const _hoisted_53 = { class: "card-title" };
const _hoisted_54 = { class: "todo-mini-list" };
const _hoisted_55 = { class: "mini-title" };
const _hoisted_56 = { class: "mini-meta" };
const _hoisted_57 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_58 = { class: "todo-mini-list" };
const _hoisted_59 = { class: "mini-title" };
const _hoisted_60 = { class: "mini-meta" };
const _hoisted_61 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_62 = { class: "todo-mini-list" };
const _hoisted_63 = { class: "mini-title" };
const _hoisted_64 = { class: "mini-meta" };
const _hoisted_65 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_66 = {
  key: 4,
  class: "card activity-card"
};
const _hoisted_67 = { class: "card-header" };
const _hoisted_68 = { class: "card-title" };
const _hoisted_69 = { class: "activity-list" };
const _hoisted_70 = { class: "activity-content" };
const _hoisted_71 = { class: "activity-text" };
const _hoisted_72 = { class: "activity-time" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const authStore = useAuthStore();
    const showWidgetConfig = ref(false);
    const userName = computed(() => {
      return authStore.userInfo.realName || authStore.userInfo.username || t("dashboard.userFallback");
    });
    const defaultWidgets = {
      stats: { visible: true },
      todo: { visible: true },
      recentContracts: { visible: true },
      chart: { visible: true },
      shortcuts: { visible: true },
      reminder: { visible: true },
      activity: { visible: true },
      contractTodo: { visible: true }
    };
    const widgets = ref({ ...defaultWidgets });
    const widgetDefinitions = computed(() => {
      return Object.entries(widgets.value).map(([key, value]) => ({
        key,
        title: t(`dashboard.widget.${key}`),
        visible: value.visible
      }));
    });
    function loadWidgetConfig() {
      const saved = localStorage.getItem("dashboardWidgets");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          widgets.value = { ...defaultWidgets, ...parsed };
        } catch (e) {
          console.warn("加载Widget配置失败", e);
        }
      }
    }
    function saveWidgetConfig() {
      localStorage.setItem("dashboardWidgets", JSON.stringify(widgets.value));
      showWidgetConfig.value = false;
      ElMessage.success(t("dashboard.layoutSaved"));
    }
    function resetWidgets() {
      widgets.value = { ...defaultWidgets };
      localStorage.removeItem("dashboardWidgets");
      showWidgetConfig.value = false;
      ElMessage.success(t("dashboard.layoutReset"));
    }
    const statsCards = ref([
      { key: "total", labelKey: "totalContracts", value: 156, color: "blue", icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
      { key: "pending", labelKey: "pendingApproval", value: 8, color: "orange", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
      { key: "approved", labelKey: "approved", value: 124, color: "green", icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
      { key: "expiring", labelKey: "expiring", value: 5, color: "purple", icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
    ]);
    const stats = ref({
      total: 156,
      pending: 8,
      approved: 124,
      expiring: 5
    });
    const todoList = ref([
      { id: 1, title: t("dashboard.mock.todo1Title"), type: t("dashboard.mock.todo1Type"), priority: "high", time: t("dashboard.time.hoursAgo", { count: 2 }) },
      { id: 2, title: t("dashboard.mock.todo2Title"), type: t("dashboard.mock.todo2Type"), priority: "medium", time: t("dashboard.time.hoursAgo", { count: 5 }) },
      { id: 3, title: t("dashboard.mock.todo3Title"), type: t("dashboard.mock.todo3Type"), priority: "low", time: t("dashboard.time.yesterday") }
    ]);
    const recentContracts = ref([
      { id: 1, title: t("dashboard.mock.contract1"), no: "CTR-20260227001", status: "approved", statusText: t("dashboard.status.approved") },
      { id: 2, title: t("dashboard.mock.contract2"), no: "CTR-20260227002", status: "pending", statusText: t("dashboard.status.pending") },
      { id: 3, title: t("dashboard.mock.contract3"), no: "CTR-20260227003", status: "draft", statusText: t("dashboard.status.draft") }
    ]);
    const typeStats = ref([
      { name: t("dashboard.mock.typeService"), value: 45, percent: 80 },
      { name: t("dashboard.mock.typePurchase"), value: 38, percent: 65 },
      { name: t("dashboard.mock.typeLease"), value: 28, percent: 50 },
      { name: t("dashboard.mock.typeLabor"), value: 18, percent: 30 }
    ]);
    const expiringContracts = ref([
      { id: 1, title: t("dashboard.mock.expiring1"), endDate: "2026-03-05", daysLeft: 5 },
      { id: 2, title: t("dashboard.mock.expiring2"), endDate: "2026-03-15", daysLeft: 15 },
      { id: 3, title: t("dashboard.mock.expiring3"), endDate: "2026-03-20", daysLeft: 20 }
    ]);
    const contractTodoTab = ref("obligations");
    const contractTodo = ref({
      upcomingObligations: [],
      overdueObligations: [],
      upcomingRenewals: []
    });
    function asList(res) {
      if (Array.isArray(res)) return res;
      if (Array.isArray(res == null ? void 0 : res.content)) return res.content;
      if (Array.isArray(res == null ? void 0 : res.data)) return res.data;
      return [];
    }
    async function loadContractTodo() {
      try {
        const [upcomingObligations, overdueObligations, upcomingRenewals] = await Promise.all([
          getUpcomingObligations(30),
          getOverdueObligations(),
          getUpcomingRenewals()
        ]);
        contractTodo.value = {
          upcomingObligations: asList(upcomingObligations),
          overdueObligations: asList(overdueObligations),
          upcomingRenewals: asList(upcomingRenewals)
        };
      } catch (error) {
        console.error("加载合同待办失败:", error);
      }
    }
    const recentActivities = ref([]);
    async function loadRecentActivities() {
      var _a;
      try {
        const res = await service.get("/system/logs", { params: { page: 0, size: 5 } });
        const logs = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        recentActivities.value = logs.map((log) => ({
          action: `${log.action || t("dashboard.logActionFallback")}: ${log.description || ""}`.trim(),
          time: formatTimeAgo(log.createdAt)
        }));
      } catch (error) {
        console.error("加载最近操作失败:", error);
        recentActivities.value = [];
      }
    }
    function handleCreateContract() {
      router.push("/contracts/create");
    }
    function handleApprove(item) {
      router.push("/approval/todo");
    }
    async function loadStats() {
      var _a, _b, _c;
      try {
        const statsData = await getContractStats();
        const total = statsData.totalCount || 0;
        const pending = (((_a = statsData.statusCount) == null ? void 0 : _a.pending) || 0) + (((_b = statsData.statusCount) == null ? void 0 : _b.reviewing) || 0);
        const approved = ((_c = statsData.statusCount) == null ? void 0 : _c.approved) || 0;
        const expiring = statsData.expiringCount || 0;
        stats.value = {
          total,
          pending,
          approved,
          expiring
        };
        statsCards.value = [
          { key: "total", labelKey: "totalContracts", value: total, color: "blue", icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
          { key: "pending", labelKey: "pendingApproval", value: pending, color: "orange", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
          { key: "approved", labelKey: "approved", value: approved, color: "green", icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
          { key: "expiring", labelKey: "expiring", value: expiring, color: "purple", icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
        ];
      } catch (error) {
        console.error("加载统计数据失败:", error);
      }
    }
    async function loadTodoList() {
      try {
        const response = await getTodoList({ page: 0, size: 5 });
        const items = response.content || response.data || response || [];
        todoList.value = items.map((item) => {
          var _a, _b;
          return {
            id: item.id,
            title: ((_a = item.variables) == null ? void 0 : _a.contractTitle) || item.name || t("dashboard.taskFallback"),
            type: ((_b = item.variables) == null ? void 0 : _b.contractType) || t("dashboard.contractApprovalType"),
            priority: item.priority >= 50 ? "high" : "medium",
            time: formatTimeAgo(item.createTime)
          };
        });
      } catch (error) {
        console.error("加载待办任务失败:", error);
      }
    }
    async function loadRecentContracts() {
      try {
        const { getContractList } = await __vitePreload(async () => {
          const { getContractList: getContractList2 } = await import("./index-CkTa7h34.js");
          return { getContractList: getContractList2 };
        }, true ? __vite__mapDeps([0,1,2,3,4]) : void 0);
        const response = await getContractList({ page: 0, size: 5 });
        const items = response.content || response.data || response || [];
        recentContracts.value = items.map((item) => ({
          id: item.id,
          title: item.title,
          no: item.contractNo || item.no,
          status: item.status,
          statusText: getStatusText(item.status)
        }));
      } catch (error) {
        console.error("加载最近合同失败:", error);
      }
    }
    async function loadTypeStats() {
      try {
        const data = await getContractTypeDistribution();
        const maxValue = Math.max(...data.map((item) => item.count), 1);
        typeStats.value = data.map((item) => ({
          name: item.type,
          value: item.count,
          percent: item.count / maxValue * 100
        }));
      } catch (error) {
        console.error("加载类型分布失败:", error);
      }
    }
    async function loadExpiringContracts() {
      try {
        const data = await getExpiringContracts(30);
        expiringContracts.value = data.map((item) => ({
          id: item.id,
          title: item.title,
          endDate: item.endDate,
          daysLeft: item.daysLeft || calculateDaysLeft(item.endDate)
        }));
      } catch (error) {
        console.error("加载到期提醒失败:", error);
      }
    }
    function formatTimeAgo(dateString) {
      if (!dateString) return "";
      const date = new Date(dateString);
      const now = /* @__PURE__ */ new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 6e4);
      const diffHours = Math.floor(diffMs / 36e5);
      const diffDays = Math.floor(diffMs / 864e5);
      if (diffMins < 60) return t("dashboard.time.minutesAgo", { count: diffMins });
      if (diffHours < 24) return t("dashboard.time.hoursAgo", { count: diffHours });
      if (diffDays < 7) return t("dashboard.time.daysAgo", { count: diffDays });
      return t("dashboard.time.weeksAgo", { count: Math.floor(diffDays / 7) });
    }
    function calculateDaysLeft(endDate) {
      if (!endDate) return 0;
      const now = /* @__PURE__ */ new Date();
      const end = new Date(endDate);
      const diffMs = end - now;
      return Math.ceil(diffMs / 864e5);
    }
    function getStatusText(status) {
      const statusMap = {
        draft: t("dashboard.status.draft"),
        pending: t("dashboard.status.pending"),
        reviewing: t("dashboard.status.reviewing"),
        approved: t("dashboard.status.approved"),
        rejected: t("dashboard.status.rejected"),
        terminated: t("dashboard.status.terminated"),
        completed: t("dashboard.status.completed"),
        archived: t("dashboard.status.archived")
      };
      return statusMap[status] || status;
    }
    onMounted(async () => {
      loadWidgetConfig();
      await Promise.all([
        loadStats(),
        loadTodoList(),
        loadRecentContracts(),
        loadTypeStats(),
        loadExpiringContracts(),
        loadRecentActivities(),
        loadContractTodo()
      ]);
    });
    return (_ctx, _cache) => {
      const _component_el_checkbox = resolveComponent("el-checkbox");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_router_link = resolveComponent("router-link");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_tabs = resolveComponent("el-tabs");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("dashboard.greeting", { name: userName.value })), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("dashboard.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("button", {
              class: "action-btn primary",
              onClick: handleCreateContract
            }, [
              _cache[3] || (_cache[3] = createBaseVNode("svg", {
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
              createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.createContract")), 1)
            ]),
            createBaseVNode("button", {
              class: "action-btn config",
              onClick: _cache[0] || (_cache[0] = ($event) => showWidgetConfig.value = true)
            }, [
              _cache[4] || (_cache[4] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("circle", {
                  cx: "12",
                  cy: "12",
                  r: "3"
                }),
                createBaseVNode("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
              ], -1)),
              createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.layoutConfig")), 1)
            ])
          ])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: showWidgetConfig.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showWidgetConfig.value = $event),
          title: _ctx.$t("dashboard.layoutConfig"),
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, { onClick: resetWidgets }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("dashboard.restoreDefault")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: saveWidgetConfig
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.save")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("p", _hoisted_8, toDisplayString(_ctx.$t("dashboard.selectWidgets")), 1),
              createBaseVNode("div", _hoisted_9, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(widgetDefinitions.value, (widget) => {
                  return openBlock(), createElementBlock("div", {
                    key: widget.key,
                    class: "widget-toggle"
                  }, [
                    createVNode(_component_el_checkbox, {
                      modelValue: widget.visible,
                      "onUpdate:modelValue": ($event) => widget.visible = $event
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(widget.title), 1)
                      ]),
                      _: 2
                    }, 1032, ["modelValue", "onUpdate:modelValue"])
                  ]);
                }), 128))
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        widgets.value.stats.visible ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(statsCards.value, (stat) => {
            return openBlock(), createElementBlock("div", {
              class: "stat-card",
              key: stat.key
            }, [
              createBaseVNode("div", {
                class: normalizeClass(["stat-icon", stat.color])
              }, [
                (openBlock(), createElementBlock("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  innerHTML: stat.icon
                }, null, 8, _hoisted_11))
              ], 2),
              createBaseVNode("div", _hoisted_12, [
                createBaseVNode("span", _hoisted_13, toDisplayString(stat.value), 1),
                createBaseVNode("span", _hoisted_14, toDisplayString(_ctx.$t("dashboard." + stat.labelKey)), 1)
              ])
            ]);
          }), 128))
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_15, [
          widgets.value.todo.visible ? (openBlock(), createElementBlock("div", _hoisted_16, [
            createBaseVNode("div", _hoisted_17, [
              createBaseVNode("h3", _hoisted_18, [
                _cache[5] || (_cache[5] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M9 11l3 3L22 4" }),
                  createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.todoTasks")), 1)
              ]),
              createVNode(_component_router_link, {
                to: "/approval/todo",
                class: "card-link"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("dashboard.viewAll")), 1)
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_19, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(todoList.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "todo-item",
                  key: item.id
                }, [
                  createBaseVNode("div", {
                    class: normalizeClass(["todo-priority", item.priority])
                  }, null, 2),
                  createBaseVNode("div", _hoisted_20, [
                    createBaseVNode("span", _hoisted_21, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_22, toDisplayString(item.type) + " · " + toDisplayString(item.time), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "todo-action",
                    onClick: ($event) => handleApprove()
                  }, toDisplayString(_ctx.$t("dashboard.handleAction")), 9, _hoisted_23)
                ]);
              }), 128)),
              todoList.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createBaseVNode("p", null, toDisplayString(_ctx.$t("dashboard.noTasks")), 1)
              ])) : createCommentVNode("", true)
            ])
          ])) : createCommentVNode("", true),
          widgets.value.recentContracts.visible ? (openBlock(), createElementBlock("div", _hoisted_25, [
            createBaseVNode("div", _hoisted_26, [
              createBaseVNode("h3", _hoisted_27, [
                _cache[6] || (_cache[6] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.recentContracts")), 1)
              ]),
              createVNode(_component_router_link, {
                to: "/contracts",
                class: "card-link"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("dashboard.viewAll")), 1)
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_28, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(recentContracts.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "contract-item",
                  key: item.id
                }, [
                  createBaseVNode("div", _hoisted_29, [
                    createBaseVNode("span", _hoisted_30, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_31, toDisplayString(item.no), 1)
                  ]),
                  createBaseVNode("div", {
                    class: normalizeClass(["contract-status", item.status])
                  }, toDisplayString(item.statusText), 3)
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_32, [
          widgets.value.chart.visible ? (openBlock(), createElementBlock("div", _hoisted_33, [
            createBaseVNode("div", _hoisted_34, [
              createBaseVNode("h3", _hoisted_35, [
                _cache[7] || (_cache[7] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("line", {
                    x1: "18",
                    y1: "20",
                    x2: "18",
                    y2: "10"
                  }),
                  createBaseVNode("line", {
                    x1: "12",
                    y1: "20",
                    x2: "12",
                    y2: "4"
                  }),
                  createBaseVNode("line", {
                    x1: "6",
                    y1: "20",
                    x2: "6",
                    y2: "14"
                  })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.contractTypeDistribution")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_36, [
              createBaseVNode("div", _hoisted_37, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(typeStats.value, (item, index2) => {
                  return openBlock(), createElementBlock("div", {
                    class: "bar-item",
                    key: index2
                  }, [
                    createBaseVNode("div", {
                      class: "bar",
                      style: normalizeStyle({ height: item.percent + "%" })
                    }, null, 4),
                    createBaseVNode("span", _hoisted_38, toDisplayString(item.name), 1),
                    createBaseVNode("span", _hoisted_39, toDisplayString(item.value), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          widgets.value.shortcuts.visible ? (openBlock(), createElementBlock("div", _hoisted_40, [
            createBaseVNode("div", _hoisted_41, [
              createBaseVNode("h3", _hoisted_42, [
                _cache[8] || (_cache[8] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.shortcuts")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_43, [
              createVNode(_component_router_link, {
                to: "/templates",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [
                  _cache[9] || (_cache[9] = createBaseVNode("div", { class: "shortcut-icon" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("rect", {
                        x: "3",
                        y: "3",
                        width: "18",
                        height: "18",
                        rx: "2"
                      }),
                      createBaseVNode("path", { d: "M3 9h18M9 21V9" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("dashboard.templates")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/ai/review",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [
                  _cache[10] || (_cache[10] = createBaseVNode("div", { class: "shortcut-icon" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("dashboard.aiReview")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/reports",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [
                  _cache[11] || (_cache[11] = createBaseVNode("div", { class: "shortcut-icon" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("line", {
                        x1: "18",
                        y1: "20",
                        x2: "18",
                        y2: "10"
                      }),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "20",
                        x2: "12",
                        y2: "4"
                      }),
                      createBaseVNode("line", {
                        x1: "6",
                        y1: "20",
                        x2: "6",
                        y2: "14"
                      })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("dashboard.statisticsReport")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/workflow/designer",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [
                  _cache[12] || (_cache[12] = createBaseVNode("div", { class: "shortcut-icon" }, [
                    createBaseVNode("svg", {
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
                      createBaseVNode("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("dashboard.processDesign")), 1)
                ]),
                _: 1
              })
            ])
          ])) : createCommentVNode("", true),
          widgets.value.reminder.visible ? (openBlock(), createElementBlock("div", _hoisted_44, [
            createBaseVNode("div", _hoisted_45, [
              createBaseVNode("h3", _hoisted_46, [
                _cache[13] || (_cache[13] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                  createBaseVNode("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.expiryReminder")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_47, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(expiringContracts.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "reminder-item",
                  key: item.id
                }, [
                  createBaseVNode("div", _hoisted_48, [
                    createBaseVNode("span", _hoisted_49, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_50, toDisplayString(_ctx.$t("dashboard.dueDate", { date: item.endDate })), 1)
                  ]),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: item.daysLeft <= 7 ? "danger" : "warning"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("dashboard.daysLeft", { days: item.daysLeft })), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true),
          widgets.value.contractTodo.visible ? (openBlock(), createElementBlock("div", _hoisted_51, [
            createBaseVNode("div", _hoisted_52, [
              createBaseVNode("h3", _hoisted_53, [
                _cache[14] || (_cache[14] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M9 11l3 3L22 4" }),
                  createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("obligation.todo.title")), 1)
              ]),
              createVNode(_component_router_link, {
                to: "/contracts",
                class: "card-link"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("dashboard.viewAll")), 1)
                ]),
                _: 1
              })
            ]),
            createVNode(_component_el_tabs, {
              modelValue: contractTodoTab.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => contractTodoTab.value = $event),
              class: "contract-todo-tabs"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: `${_ctx.$t("obligation.todo.upcomingObligations")} (${contractTodo.value.upcomingObligations.length})`,
                  name: "obligations"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_54, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(contractTodo.value.upcomingObligations, (item) => {
                        return openBlock(), createElementBlock("div", {
                          class: "todo-mini-item",
                          key: "uo-" + item.id
                        }, [
                          createBaseVNode("span", _hoisted_55, toDisplayString(item.title), 1),
                          createBaseVNode("span", _hoisted_56, toDisplayString(item.dueDate), 1)
                        ]);
                      }), 128)),
                      contractTodo.value.upcomingObligations.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_57, [
                        createBaseVNode("p", null, toDisplayString(_ctx.$t("obligation.todo.empty")), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: `${_ctx.$t("obligation.todo.overdueObligations")} (${contractTodo.value.overdueObligations.length})`,
                  name: "overdue"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_58, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(contractTodo.value.overdueObligations, (item) => {
                        return openBlock(), createElementBlock("div", {
                          class: "todo-mini-item overdue",
                          key: "oo-" + item.id
                        }, [
                          createBaseVNode("span", _hoisted_59, toDisplayString(item.title), 1),
                          createBaseVNode("span", _hoisted_60, toDisplayString(item.dueDate), 1)
                        ]);
                      }), 128)),
                      contractTodo.value.overdueObligations.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_61, [
                        createBaseVNode("p", null, toDisplayString(_ctx.$t("obligation.todo.empty")), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: `${_ctx.$t("obligation.todo.upcomingRenewals")} (${contractTodo.value.upcomingRenewals.length})`,
                  name: "renewals"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_62, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(contractTodo.value.upcomingRenewals, (item) => {
                        return openBlock(), createElementBlock("div", {
                          class: "todo-mini-item",
                          key: "ur-" + item.id
                        }, [
                          createBaseVNode("span", _hoisted_63, toDisplayString(_ctx.$t("contract.no")) + " #" + toDisplayString(item.contractId), 1),
                          createBaseVNode("span", _hoisted_64, toDisplayString(item.expiryDate), 1)
                        ]);
                      }), 128)),
                      contractTodo.value.upcomingRenewals.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_65, [
                        createBaseVNode("p", null, toDisplayString(_ctx.$t("obligation.todo.empty")), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])) : createCommentVNode("", true),
          widgets.value.activity.visible ? (openBlock(), createElementBlock("div", _hoisted_66, [
            createBaseVNode("div", _hoisted_67, [
              createBaseVNode("h3", _hoisted_68, [
                _cache[15] || (_cache[15] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("polyline", { points: "22 12 18 12 15 21 9 3 6 12 2 12" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("dashboard.recentOperations")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_69, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(recentActivities.value, (item, index2) => {
                return openBlock(), createElementBlock("div", {
                  class: "activity-item",
                  key: index2
                }, [
                  _cache[16] || (_cache[16] = createBaseVNode("div", { class: "activity-dot" }, null, -1)),
                  createBaseVNode("div", _hoisted_70, [
                    createBaseVNode("span", _hoisted_71, toDisplayString(item.action), 1),
                    createBaseVNode("span", _hoisted_72, toDisplayString(item.time), 1)
                  ])
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true)
        ])
      ]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-59034a27"]]);
export {
  index as default
};
