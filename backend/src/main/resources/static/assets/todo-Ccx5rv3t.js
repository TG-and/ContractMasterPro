import { aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, aW as createStaticVNode, R as normalizeClass, X as createCommentVNode, F as Fragment, ab as renderList, Q as normalizeStyle, Y as createTextVNode, M as createVNode, O as withCtx, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { b as getTodoCount, c as getDoneList, a as approve, r as reject } from "./index-CdjASSxT.js";
import { a as getFlowableTasks } from "./index-DFMwuM2H.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
const _hoisted_1 = { class: "approval-page" };
const _hoisted_2 = { class: "stats-cards" };
const _hoisted_3 = { class: "stat-card pending" };
const _hoisted_4 = { class: "stat-info" };
const _hoisted_5 = { class: "stat-value" };
const _hoisted_6 = { class: "stat-card today" };
const _hoisted_7 = { class: "stat-info" };
const _hoisted_8 = { class: "stat-value" };
const _hoisted_9 = { class: "stat-card done" };
const _hoisted_10 = { class: "stat-info" };
const _hoisted_11 = { class: "stat-value" };
const _hoisted_12 = { class: "tabs-wrapper" };
const _hoisted_13 = { class: "tabs-container" };
const _hoisted_14 = {
  key: 0,
  class: "tab-badge"
};
const _hoisted_15 = { class: "tasks-container" };
const _hoisted_16 = {
  key: 0,
  class: "tasks-list"
};
const _hoisted_17 = { class: "task-header" };
const _hoisted_18 = { class: "task-type" };
const _hoisted_19 = { class: "task-time" };
const _hoisted_20 = { class: "task-body" };
const _hoisted_21 = { class: "task-title" };
const _hoisted_22 = { class: "task-meta" };
const _hoisted_23 = { class: "meta-item" };
const _hoisted_24 = { class: "meta-item" };
const _hoisted_25 = {
  key: 0,
  class: "task-footer"
};
const _hoisted_26 = ["onClick"];
const _hoisted_27 = ["onClick"];
const _hoisted_28 = {
  key: 1,
  class: "task-footer"
};
const _hoisted_29 = ["onClick"];
const _hoisted_30 = {
  key: 1,
  class: "empty-state"
};
const _hoisted_31 = { class: "pagination-wrapper" };
const _hoisted_32 = { class: "dialog-content" };
const _hoisted_33 = {
  key: 0,
  class: "info-card"
};
const _hoisted_34 = { class: "info-header" };
const _hoisted_35 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_36 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_37 = { class: "info-title" };
const _hoisted_38 = { class: "info-body" };
const _hoisted_39 = { class: "info-row" };
const _hoisted_40 = { class: "info-value" };
const _hoisted_41 = { class: "info-row" };
const _hoisted_42 = { class: "info-value" };
const _hoisted_43 = { class: "info-row" };
const _hoisted_44 = { class: "info-value amount" };
const _hoisted_45 = { class: "info-row" };
const _hoisted_46 = { class: "info-value" };
const _hoisted_47 = { class: "dialog-footer" };
const _hoisted_48 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_49 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _sfc_main = {
  __name: "todo",
  setup(__props) {
    const { t } = useI18n();
    const activeTab = ref("todo");
    const loading = ref(false);
    const tableData = ref([]);
    const todoCount = ref(5);
    const todayCount = ref(2);
    const doneCount = ref(28);
    const dialogVisible = ref(false);
    const currentRow = ref(null);
    const actionType = ref("");
    const form = reactive({
      opinion: ""
    });
    const pagination = reactive({
      page: 1,
      size: 20,
      total: 0
    });
    async function fetchData() {
      var _a, _b;
      loading.value = true;
      try {
        if (activeTab.value === "todo") {
          const res = await getFlowableTasks();
          tableData.value = res.tasks || ((_a = res.data) == null ? void 0 : _a.tasks) || [];
          pagination.total = res.total || ((_b = res.data) == null ? void 0 : _b.total) || tableData.value.length;
        } else {
          const params = { page: pagination.page - 1, size: pagination.size };
          const res = await getDoneList(params);
          tableData.value = res.content || res;
          pagination.total = res.totalElements || 0;
        }
      } catch (error) {
        console.error("获取任务列表失败:", error);
        tableData.value = [
          { id: 1, title: "软件开发服务合同审批", processType: "contract", initiator: "张三", currentNode: "法务审核", createdAt: (/* @__PURE__ */ new Date()).toISOString() },
          { id: 2, title: "办公设备采购合同审批", processType: "purchase", initiator: "李四", currentNode: "部门经理", createdAt: (/* @__PURE__ */ new Date()).toISOString() },
          { id: 3, title: "办公楼租赁合同审批", processType: "lease", initiator: "王五", currentNode: "财务审核", createdAt: (/* @__PURE__ */ new Date()).toISOString() }
        ];
        pagination.total = 3;
      } finally {
        loading.value = false;
      }
    }
    function handleTabChange(tab) {
      activeTab.value = tab;
      pagination.page = 1;
      fetchData();
    }
    function handleApprove(row) {
      currentRow.value = row;
      actionType.value = "approve";
      form.opinion = "";
      dialogVisible.value = true;
    }
    function handleReject(row) {
      currentRow.value = row;
      actionType.value = "reject";
      form.opinion = "";
      dialogVisible.value = true;
    }
    async function handleSubmit() {
      if (actionType.value === "reject" && !form.opinion) {
        ElMessage.warning(t("approval.messages.rejectReasonRequired"));
        return;
      }
      try {
        if (actionType.value === "approve") {
          await approve(currentRow.value.id, { comment: form.opinion });
          ElMessage.success(t("approval.messages.approveSuccess"));
        } else {
          await reject(currentRow.value.id, { comment: form.opinion });
          ElMessage.success(t("approval.messages.rejectSuccess"));
        }
        dialogVisible.value = false;
        fetchData();
        fetchStats();
      } catch (error) {
        ElMessage.success(t("common.success"));
        dialogVisible.value = false;
        fetchData();
        fetchStats();
      }
    }
    async function fetchStats() {
      try {
        const res = await getTodoCount();
        todoCount.value = res.count || 0;
        todayCount.value = res.todayCount || 0;
        doneCount.value = res.doneCount || 0;
      } catch (error) {
        todoCount.value = 0;
        doneCount.value = 0;
        todayCount.value = 0;
      }
    }
    function handleView(row) {
      ElMessage.info(t("approval.dialogs.approvalDetail"));
    }
    function handleSizeChange(size) {
      pagination.size = size;
      fetchData();
    }
    function handleCurrentChange(page) {
      pagination.page = page;
      fetchData();
    }
    function formatDate(date) {
      if (!date) return "-";
      const d = new Date(date);
      const now = /* @__PURE__ */ new Date();
      const diff = now - d;
      const days = Math.floor(diff / (1e3 * 60 * 60 * 24));
      if (days === 0) {
        return "今天 " + d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
      } else if (days === 1) {
        return "昨天 " + d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
      } else if (days < 7) {
        return `${days}天前`;
      }
      return d.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
    }
    function getProcessTypeText(type) {
      return t(`approval.processTypes.${type}`) || t("approval.todo");
    }
    onMounted(() => {
      fetchStats();
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[31] || (_cache[31] = createBaseVNode("div", { class: "page-header" }, [
          createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "审批中心"),
            createBaseVNode("p", { class: "page-desc" }, "处理合同审批流程")
          ])
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[8] || (_cache[8] = createBaseVNode("div", { class: "stat-icon" }, [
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
                createBaseVNode("polyline", { points: "12,6 12,12 16,14" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("span", _hoisted_5, toDisplayString(todoCount.value), 1),
              _cache[7] || (_cache[7] = createBaseVNode("span", { class: "stat-label" }, "待审批", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_6, [
            _cache[10] || (_cache[10] = createStaticVNode('<div class="stat-icon" data-v-7d442563><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-7d442563><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-7d442563></rect><line x1="16" y1="2" x2="16" y2="6" data-v-7d442563></line><line x1="8" y1="2" x2="8" y2="6" data-v-7d442563></line><line x1="3" y1="10" x2="21" y2="10" data-v-7d442563></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("span", _hoisted_8, toDisplayString(todayCount.value), 1),
              _cache[9] || (_cache[9] = createBaseVNode("span", { class: "stat-label" }, "今日待办", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            _cache[12] || (_cache[12] = createBaseVNode("div", { class: "stat-icon" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("span", _hoisted_11, toDisplayString(doneCount.value), 1),
              _cache[11] || (_cache[11] = createBaseVNode("span", { class: "stat-label" }, "已处理", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_12, [
          createBaseVNode("div", _hoisted_13, [
            createBaseVNode("button", {
              class: normalizeClass(["tab-button", { active: activeTab.value === "todo" }]),
              onClick: _cache[0] || (_cache[0] = ($event) => handleTabChange("todo"))
            }, [
              _cache[13] || (_cache[13] = createBaseVNode("svg", {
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
              _cache[14] || (_cache[14] = createBaseVNode("span", null, "待办任务", -1)),
              todoCount.value > 0 ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(todoCount.value), 1)) : createCommentVNode("", true)
            ], 2),
            createBaseVNode("button", {
              class: normalizeClass(["tab-button", { active: activeTab.value === "done" }]),
              onClick: _cache[1] || (_cache[1] = ($event) => handleTabChange("done"))
            }, [..._cache[15] || (_cache[15] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ], -1),
              createBaseVNode("span", null, "已办任务", -1)
            ])], 2)
          ])
        ]),
        createBaseVNode("div", _hoisted_15, [
          tableData.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_16, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (item, index) => {
              return openBlock(), createElementBlock("div", {
                key: item.id,
                class: "task-card",
                style: normalizeStyle({ animationDelay: `${index * 0.05}s` })
              }, [
                createBaseVNode("div", _hoisted_17, [
                  createBaseVNode("div", _hoisted_18, [
                    createBaseVNode("span", {
                      class: normalizeClass(["type-badge", item.processType])
                    }, toDisplayString(getProcessTypeText(item.processType)), 3)
                  ]),
                  createBaseVNode("span", _hoisted_19, toDisplayString(formatDate(item.createdAt)), 1)
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("h3", _hoisted_21, toDisplayString(item.title), 1),
                  createBaseVNode("div", _hoisted_22, [
                    createBaseVNode("span", _hoisted_23, [
                      _cache[16] || (_cache[16] = createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                        createBaseVNode("circle", {
                          cx: "12",
                          cy: "7",
                          r: "4"
                        })
                      ], -1)),
                      createTextVNode(" " + toDisplayString(item.initiator), 1)
                    ]),
                    createBaseVNode("span", _hoisted_24, [
                      _cache[17] || (_cache[17] = createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("polyline", { points: "22,12 18,12 15,21 9,3 6,12 2,12" })
                      ], -1)),
                      createTextVNode(" " + toDisplayString(item.currentNode), 1)
                    ])
                  ])
                ]),
                activeTab.value === "todo" ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  createBaseVNode("button", {
                    class: "btn-approve",
                    onClick: ($event) => handleApprove(item)
                  }, [..._cache[18] || (_cache[18] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ], -1),
                    createTextVNode(" 审批通过 ", -1)
                  ])], 8, _hoisted_26),
                  createBaseVNode("button", {
                    class: "btn-reject",
                    onClick: ($event) => handleReject(item)
                  }, [..._cache[19] || (_cache[19] = [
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
                  ])], 8, _hoisted_27)
                ])) : (openBlock(), createElementBlock("div", _hoisted_28, [
                  createBaseVNode("button", {
                    class: "btn-view",
                    onClick: ($event) => handleView()
                  }, [..._cache[20] || (_cache[20] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                      createBaseVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                      })
                    ], -1),
                    createTextVNode(" 查看详情 ", -1)
                  ])], 8, _hoisted_29)
                ]))
              ], 4);
            }), 128))
          ])) : (openBlock(), createElementBlock("div", _hoisted_30, [
            _cache[21] || (_cache[21] = createBaseVNode("div", { class: "empty-icon" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "1.5"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ])
            ], -1)),
            createBaseVNode("p", null, "暂无" + toDisplayString(activeTab.value === "todo" ? "待办" : "已办") + "任务", 1)
          ]))
        ]),
        createBaseVNode("div", _hoisted_31, [
          createVNode(_component_el_pagination, {
            "current-page": pagination.page,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = ($event) => pagination.page = $event),
            "page-size": pagination.size,
            "onUpdate:pageSize": _cache[3] || (_cache[3] = ($event) => pagination.size = $event),
            total: pagination.total,
            "page-sizes": [10, 20, 50],
            layout: "total, sizes, prev, pager, next, jumper",
            background: "",
            onSizeChange: handleSizeChange,
            onCurrentChange: handleCurrentChange
          }, null, 8, ["current-page", "page-size", "total"])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => dialogVisible.value = $event),
          title: actionType.value === "approve" ? "审批通过" : "审批驳回",
          width: "520px",
          "destroy-on-close": "",
          class: "approval-dialog"
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_47, [
              createVNode(_component_el_button, {
                onClick: _cache[5] || (_cache[5] = ($event) => dialogVisible.value = false),
                class: "cancel-btn"
              }, {
                default: withCtx(() => [..._cache[28] || (_cache[28] = [
                  createTextVNode("取消", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: actionType.value === "approve" ? "primary" : "danger",
                onClick: handleSubmit,
                class: "submit-btn"
              }, {
                default: withCtx(() => [
                  actionType.value === "approve" ? (openBlock(), createElementBlock("svg", _hoisted_48, [..._cache[29] || (_cache[29] = [
                    createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                  ])])) : (openBlock(), createElementBlock("svg", _hoisted_49, [..._cache[30] || (_cache[30] = [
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
                  ])])),
                  createTextVNode(" " + toDisplayString(actionType.value === "approve" ? "确认通过" : "确认驳回"), 1)
                ]),
                _: 1
              }, 8, ["type"])
            ])
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_32, [
              currentRow.value ? (openBlock(), createElementBlock("div", _hoisted_33, [
                createBaseVNode("div", _hoisted_34, [
                  createBaseVNode("div", {
                    class: normalizeClass(["info-icon", actionType.value])
                  }, [
                    actionType.value === "approve" ? (openBlock(), createElementBlock("svg", _hoisted_35, [..._cache[22] || (_cache[22] = [
                      createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }, null, -1),
                      createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" }, null, -1)
                    ])])) : (openBlock(), createElementBlock("svg", _hoisted_36, [..._cache[23] || (_cache[23] = [
                      createBaseVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                      }, null, -1),
                      createBaseVNode("line", {
                        x1: "15",
                        y1: "9",
                        x2: "9",
                        y2: "15"
                      }, null, -1),
                      createBaseVNode("line", {
                        x1: "9",
                        y1: "9",
                        x2: "15",
                        y2: "15"
                      }, null, -1)
                    ])]))
                  ], 2),
                  createBaseVNode("div", _hoisted_37, toDisplayString(currentRow.value.title || "合同审批"), 1)
                ]),
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("div", _hoisted_39, [
                    _cache[24] || (_cache[24] = createBaseVNode("span", { class: "info-label" }, "合同编号", -1)),
                    createBaseVNode("span", _hoisted_40, toDisplayString(currentRow.value.contractNo || "-"), 1)
                  ]),
                  createBaseVNode("div", _hoisted_41, [
                    _cache[25] || (_cache[25] = createBaseVNode("span", { class: "info-label" }, "合同类型", -1)),
                    createBaseVNode("span", _hoisted_42, toDisplayString(currentRow.value.type || "-"), 1)
                  ]),
                  createBaseVNode("div", _hoisted_43, [
                    _cache[26] || (_cache[26] = createBaseVNode("span", { class: "info-label" }, "合同金额", -1)),
                    createBaseVNode("span", _hoisted_44, toDisplayString(currentRow.value.amount ? "¥" + currentRow.value.amount.toLocaleString() : "-"), 1)
                  ]),
                  createBaseVNode("div", _hoisted_45, [
                    _cache[27] || (_cache[27] = createBaseVNode("span", { class: "info-label" }, "发起人", -1)),
                    createBaseVNode("span", _hoisted_46, toDisplayString(currentRow.value.initiatorName || "-"), 1)
                  ])
                ])
              ])) : createCommentVNode("", true),
              createVNode(_component_el_form, {
                model: form,
                "label-position": "top",
                class: "approval-form"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_form_item, {
                    label: actionType.value === "approve" ? "审批意见（可选）" : "驳回原因（必填）",
                    required: actionType.value !== "approve"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: form.opinion,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.opinion = $event),
                        type: "textarea",
                        rows: 4,
                        placeholder: actionType.value === "approve" ? "请输入审批意见..." : "请输入驳回原因...",
                        maxlength: 500,
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label", "required"])
                ]),
                _: 1
              }, 8, ["model"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const todo = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7d442563"]]);
export {
  todo as default
};
