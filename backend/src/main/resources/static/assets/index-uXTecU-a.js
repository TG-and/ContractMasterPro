const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DgsD21HO.js","assets/request-CtLw092p.js","assets/index-Ekw3mdIN.js","assets/vue-vendor-QebvTgFF.js","assets/element-plus-GodikQFf.js","assets/index-DpFwYLxC.css"])))=>i.map(i=>d[i]);
import { u as useAuthStore, _ as __vitePreload } from "./index-Ekw3mdIN.js";
import { aV as useI18n, aU as useRouter, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, Y as createTextVNode, M as createVNode, O as withCtx, F as Fragment, ab as renderList, R as normalizeClass, X as createCommentVNode, aW as createStaticVNode, Q as normalizeStyle, c as computed, r as ref } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { getContractStats, getContractTypeDistribution, getExpiringContracts } from "./index-DgsD21HO.js";
import { g as getTodoList } from "./index-BUK58tMh.js";
import { s as service } from "./request-CtLw092p.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "dashboard-page" };
const _hoisted_2 = { class: "welcome-section" };
const _hoisted_3 = { class: "welcome-content" };
const _hoisted_4 = { class: "welcome-title" };
const _hoisted_5 = { class: "quick-actions" };
const _hoisted_6 = { class: "widget-config" };
const _hoisted_7 = { class: "widget-toggles" };
const _hoisted_8 = {
  key: 0,
  class: "stats-grid"
};
const _hoisted_9 = ["innerHTML"];
const _hoisted_10 = { class: "stat-info" };
const _hoisted_11 = { class: "stat-value" };
const _hoisted_12 = { class: "stat-label" };
const _hoisted_13 = { class: "main-grid" };
const _hoisted_14 = {
  key: 0,
  class: "card todo-card"
};
const _hoisted_15 = { class: "card-header" };
const _hoisted_16 = { class: "todo-list" };
const _hoisted_17 = { class: "todo-content" };
const _hoisted_18 = { class: "todo-title" };
const _hoisted_19 = { class: "todo-meta" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_22 = {
  key: 1,
  class: "card recent-card"
};
const _hoisted_23 = { class: "card-header" };
const _hoisted_24 = { class: "contract-list" };
const _hoisted_25 = { class: "contract-info" };
const _hoisted_26 = { class: "contract-title" };
const _hoisted_27 = { class: "contract-no" };
const _hoisted_28 = { class: "bottom-grid" };
const _hoisted_29 = {
  key: 0,
  class: "card chart-card"
};
const _hoisted_30 = { class: "chart-placeholder" };
const _hoisted_31 = { class: "chart-bars" };
const _hoisted_32 = { class: "bar-label" };
const _hoisted_33 = { class: "bar-value" };
const _hoisted_34 = {
  key: 1,
  class: "card shortcut-card"
};
const _hoisted_35 = { class: "shortcut-grid" };
const _hoisted_36 = {
  key: 2,
  class: "card reminder-card"
};
const _hoisted_37 = { class: "reminder-list" };
const _hoisted_38 = { class: "reminder-info" };
const _hoisted_39 = { class: "reminder-title" };
const _hoisted_40 = { class: "reminder-date" };
const _hoisted_41 = {
  key: 3,
  class: "card activity-card"
};
const _hoisted_42 = { class: "activity-list" };
const _hoisted_43 = { class: "activity-content" };
const _hoisted_44 = { class: "activity-text" };
const _hoisted_45 = { class: "activity-time" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const authStore = useAuthStore();
    const showWidgetConfig = ref(false);
    const userName = computed(() => {
      return authStore.userInfo.realName || authStore.userInfo.username || "用户";
    });
    const defaultWidgets = {
      stats: { visible: true, title: "统计卡片" },
      todo: { visible: true, title: "待办任务" },
      recentContracts: { visible: true, title: "最近合同" },
      chart: { visible: true, title: "类型分布图" },
      shortcuts: { visible: true, title: "快捷入口" },
      reminder: { visible: true, title: "到期提醒" },
      activity: { visible: true, title: "最近操作" }
    };
    const widgets = ref({ ...defaultWidgets });
    const widgetDefinitions = computed(() => {
      return Object.entries(widgets.value).map(([key, value]) => ({
        key,
        title: value.title,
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
      ElMessage.success("布局配置已保存");
    }
    function resetWidgets() {
      widgets.value = { ...defaultWidgets };
      localStorage.removeItem("dashboardWidgets");
      showWidgetConfig.value = false;
      ElMessage.success("已恢复默认布局");
    }
    const statsCards = ref([
      { key: "total", label: "合同总数", value: 156, color: "blue", icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
      { key: "pending", label: "待审批", value: 8, color: "orange", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
      { key: "approved", label: "已通过", value: 124, color: "green", icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
      { key: "expiring", label: "即将到期", value: 5, color: "purple", icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
    ]);
    const stats = ref({
      total: 156,
      pending: 8,
      approved: 124,
      expiring: 5
    });
    const todoList = ref([
      { id: 1, title: "软件开发服务合同审批", type: "服务合同", priority: "high", time: "2小时前" },
      { id: 2, title: "办公设备采购合同审批", type: "采购合同", priority: "medium", time: "5小时前" },
      { id: 3, title: "办公楼租赁合同审批", type: "租赁合同", priority: "low", time: "昨天" }
    ]);
    const recentContracts = ref([
      { id: 1, title: "软件开发服务合同", no: "CTR-20260227001", status: "approved", statusText: "已通过" },
      { id: 2, title: "办公设备采购合同", no: "CTR-20260227002", status: "pending", statusText: "待审批" },
      { id: 3, title: "办公楼租赁合同", no: "CTR-20260227003", status: "draft", statusText: "草稿" }
    ]);
    const typeStats = ref([
      { name: "服务合同", value: 45, percent: 80 },
      { name: "采购合同", value: 38, percent: 65 },
      { name: "租赁合同", value: 28, percent: 50 },
      { name: "劳动合同", value: 18, percent: 30 }
    ]);
    const expiringContracts = ref([
      { id: 1, title: "办公楼租赁合同", endDate: "2026-03-05", daysLeft: 5 },
      { id: 2, title: "设备维护服务合同", endDate: "2026-03-15", daysLeft: 15 },
      { id: 3, title: "办公用品采购合同", endDate: "2026-03-20", daysLeft: 20 }
    ]);
    const recentActivities = ref([]);
    async function loadRecentActivities() {
      var _a;
      try {
        const res = await service.get("/system/logs", { params: { page: 0, size: 5 } });
        const logs = res.content || ((_a = res.data) == null ? void 0 : _a.content) || [];
        recentActivities.value = logs.map((log) => ({
          action: `${log.action || "操作"}: ${log.description || ""}`.trim(),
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
          { key: "total", label: "合同总数", value: total, color: "blue", icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/>' },
          { key: "pending", label: "待审批", value: pending, color: "orange", icon: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>' },
          { key: "approved", label: "已通过", value: approved, color: "green", icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' },
          { key: "expiring", label: "即将到期", value: expiring, color: "purple", icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' }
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
            title: ((_a = item.variables) == null ? void 0 : _a.contractTitle) || item.name || "审批任务",
            type: ((_b = item.variables) == null ? void 0 : _b.contractType) || "合同审批",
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
          const { getContractList: getContractList2 } = await import("./index-DgsD21HO.js");
          return { getContractList: getContractList2 };
        }, true ? __vite__mapDeps([0,1,2,3,4,5]) : void 0);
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
      if (diffMins < 60) return `${diffMins}分钟前`;
      if (diffHours < 24) return `${diffHours}小时前`;
      if (diffDays < 7) return `${diffDays}天前`;
      return `${Math.floor(diffDays / 7)}周前`;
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
        draft: "草稿",
        pending: "待审批",
        reviewing: "审核中",
        approved: "已通过",
        rejected: "已驳回",
        terminated: "已终止",
        completed: "已完成",
        archived: "已归档"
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
        loadRecentActivities()
      ]);
    });
    return (_ctx, _cache) => {
      const _component_el_checkbox = resolveComponent("el-checkbox");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_router_link = resolveComponent("router-link");
      const _component_el_tag = resolveComponent("el-tag");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, "早上好，" + toDisplayString(userName.value), 1),
            _cache[2] || (_cache[2] = createBaseVNode("p", { class: "welcome-desc" }, "欢迎回到合同管理平台，这里是您今天的工作概览", -1))
          ]),
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("button", {
              class: "action-btn primary",
              onClick: handleCreateContract
            }, [..._cache[3] || (_cache[3] = [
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
              createTextVNode(" 新建合同 ", -1)
            ])]),
            createBaseVNode("button", {
              class: "action-btn config",
              onClick: _cache[0] || (_cache[0] = ($event) => showWidgetConfig.value = true)
            }, [..._cache[4] || (_cache[4] = [
              createBaseVNode("svg", {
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
              ], -1),
              createTextVNode(" 布局配置 ", -1)
            ])])
          ])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: showWidgetConfig.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showWidgetConfig.value = $event),
          title: "布局配置",
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, { onClick: resetWidgets }, {
              default: withCtx(() => [..._cache[6] || (_cache[6] = [
                createTextVNode("恢复默认", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: saveWidgetConfig
            }, {
              default: withCtx(() => [..._cache[7] || (_cache[7] = [
                createTextVNode("保存", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_6, [
              _cache[5] || (_cache[5] = createBaseVNode("p", { class: "config-desc" }, "选择要显示的工作台组件：", -1)),
              createBaseVNode("div", _hoisted_7, [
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
        }, 8, ["modelValue"]),
        widgets.value.stats.visible ? (openBlock(), createElementBlock("div", _hoisted_8, [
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
                }, null, 8, _hoisted_9))
              ], 2),
              createBaseVNode("div", _hoisted_10, [
                createBaseVNode("span", _hoisted_11, toDisplayString(stat.value), 1),
                createBaseVNode("span", _hoisted_12, toDisplayString(stat.label), 1)
              ])
            ]);
          }), 128))
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_13, [
          widgets.value.todo.visible ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createBaseVNode("div", _hoisted_15, [
              _cache[9] || (_cache[9] = createBaseVNode("h3", { class: "card-title" }, [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M9 11l3 3L22 4" }),
                  createBaseVNode("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                ]),
                createTextVNode(" 待办任务 ")
              ], -1)),
              createVNode(_component_router_link, {
                to: "/approval/todo",
                class: "card-link"
              }, {
                default: withCtx(() => [..._cache[8] || (_cache[8] = [
                  createTextVNode("查看全部", -1)
                ])]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_16, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(todoList.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "todo-item",
                  key: item.id
                }, [
                  createBaseVNode("div", {
                    class: normalizeClass(["todo-priority", item.priority])
                  }, null, 2),
                  createBaseVNode("div", _hoisted_17, [
                    createBaseVNode("span", _hoisted_18, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_19, toDisplayString(item.type) + " · " + toDisplayString(item.time), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "todo-action",
                    onClick: ($event) => handleApprove()
                  }, "处理", 8, _hoisted_20)
                ]);
              }), 128)),
              todoList.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_21, [..._cache[10] || (_cache[10] = [
                createBaseVNode("p", null, "暂无待办任务", -1)
              ])])) : createCommentVNode("", true)
            ])
          ])) : createCommentVNode("", true),
          widgets.value.recentContracts.visible ? (openBlock(), createElementBlock("div", _hoisted_22, [
            createBaseVNode("div", _hoisted_23, [
              _cache[12] || (_cache[12] = createBaseVNode("h3", { class: "card-title" }, [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ]),
                createTextVNode(" 最近合同 ")
              ], -1)),
              createVNode(_component_router_link, {
                to: "/contracts",
                class: "card-link"
              }, {
                default: withCtx(() => [..._cache[11] || (_cache[11] = [
                  createTextVNode("查看全部", -1)
                ])]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_24, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(recentContracts.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "contract-item",
                  key: item.id
                }, [
                  createBaseVNode("div", _hoisted_25, [
                    createBaseVNode("span", _hoisted_26, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_27, toDisplayString(item.no), 1)
                  ]),
                  createBaseVNode("div", {
                    class: normalizeClass(["contract-status", item.status])
                  }, toDisplayString(item.statusText), 3)
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_28, [
          widgets.value.chart.visible ? (openBlock(), createElementBlock("div", _hoisted_29, [
            _cache[13] || (_cache[13] = createStaticVNode('<div class="card-header" data-v-10e00acc><h3 class="card-title" data-v-10e00acc><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon" data-v-10e00acc><line x1="18" y1="20" x2="18" y2="10" data-v-10e00acc></line><line x1="12" y1="20" x2="12" y2="4" data-v-10e00acc></line><line x1="6" y1="20" x2="6" y2="14" data-v-10e00acc></line></svg> 合同类型分布 </h3></div>', 1)),
            createBaseVNode("div", _hoisted_30, [
              createBaseVNode("div", _hoisted_31, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(typeStats.value, (item, index2) => {
                  return openBlock(), createElementBlock("div", {
                    class: "bar-item",
                    key: index2
                  }, [
                    createBaseVNode("div", {
                      class: "bar",
                      style: normalizeStyle({ height: item.percent + "%" })
                    }, null, 4),
                    createBaseVNode("span", _hoisted_32, toDisplayString(item.name), 1),
                    createBaseVNode("span", _hoisted_33, toDisplayString(item.value), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          widgets.value.shortcuts.visible ? (openBlock(), createElementBlock("div", _hoisted_34, [
            _cache[18] || (_cache[18] = createBaseVNode("div", { class: "card-header" }, [
              createBaseVNode("h3", { class: "card-title" }, [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
                ]),
                createTextVNode(" 快捷入口 ")
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_35, [
              createVNode(_component_router_link, {
                to: "/templates",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [..._cache[14] || (_cache[14] = [
                  createBaseVNode("div", { class: "shortcut-icon" }, [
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
                  ], -1),
                  createBaseVNode("span", null, "合同模板", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/ai/review",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [..._cache[15] || (_cache[15] = [
                  createBaseVNode("div", { class: "shortcut-icon" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" })
                    ])
                  ], -1),
                  createBaseVNode("span", null, "AI审核", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/reports",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [..._cache[16] || (_cache[16] = [
                  createBaseVNode("div", { class: "shortcut-icon" }, [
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
                  ], -1),
                  createBaseVNode("span", null, "统计报表", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, {
                to: "/workflow/designer",
                class: "shortcut-item"
              }, {
                default: withCtx(() => [..._cache[17] || (_cache[17] = [
                  createBaseVNode("div", { class: "shortcut-icon" }, [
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
                  ], -1),
                  createBaseVNode("span", null, "流程设计", -1)
                ])]),
                _: 1
              })
            ])
          ])) : createCommentVNode("", true),
          widgets.value.reminder.visible ? (openBlock(), createElementBlock("div", _hoisted_36, [
            _cache[19] || (_cache[19] = createStaticVNode('<div class="card-header" data-v-10e00acc><h3 class="card-title" data-v-10e00acc><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon" data-v-10e00acc><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" data-v-10e00acc></path><path d="M13.73 21a2 2 0 0 1-3.46 0" data-v-10e00acc></path></svg> 合同到期提醒 </h3></div>', 1)),
            createBaseVNode("div", _hoisted_37, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(expiringContracts.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "reminder-item",
                  key: item.id
                }, [
                  createBaseVNode("div", _hoisted_38, [
                    createBaseVNode("span", _hoisted_39, toDisplayString(item.title), 1),
                    createBaseVNode("span", _hoisted_40, "到期日期: " + toDisplayString(item.endDate), 1)
                  ]),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: item.daysLeft <= 7 ? "danger" : "warning"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(item.daysLeft) + "天后 ", 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true),
          widgets.value.activity.visible ? (openBlock(), createElementBlock("div", _hoisted_41, [
            _cache[21] || (_cache[21] = createBaseVNode("div", { class: "card-header" }, [
              createBaseVNode("h3", { class: "card-title" }, [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  class: "card-icon"
                }, [
                  createBaseVNode("polyline", { points: "22 12 18 12 15 21 9 3 6 12 2 12" })
                ]),
                createTextVNode(" 最近操作 ")
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_42, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(recentActivities.value, (item, index2) => {
                return openBlock(), createElementBlock("div", {
                  class: "activity-item",
                  key: index2
                }, [
                  _cache[20] || (_cache[20] = createBaseVNode("div", { class: "activity-dot" }, null, -1)),
                  createBaseVNode("div", _hoisted_43, [
                    createBaseVNode("span", _hoisted_44, toDisplayString(item.action), 1),
                    createBaseVNode("span", _hoisted_45, toDisplayString(item.time), 1)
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
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-10e00acc"]]);
export {
  index as default
};
