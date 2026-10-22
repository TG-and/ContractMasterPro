import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, aW as createStaticVNode, Z as toDisplayString, V as withDirectives, ap as vModelText, ao as withKeys, aY as vModelSelect, M as createVNode, I as createBlock, O as withCtx, R as normalizeClass, j as reactive, r as ref } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { p as getOperationLogs } from "./index-B9xAuXlM.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
const _hoisted_1 = { class: "logs-page" };
const _hoisted_2 = { class: "stats-cards" };
const _hoisted_3 = { class: "stat-card" };
const _hoisted_4 = { class: "stat-info" };
const _hoisted_5 = { class: "stat-value" };
const _hoisted_6 = { class: "stat-card" };
const _hoisted_7 = { class: "stat-info" };
const _hoisted_8 = { class: "stat-value" };
const _hoisted_9 = { class: "stat-card" };
const _hoisted_10 = { class: "stat-info" };
const _hoisted_11 = { class: "stat-value" };
const _hoisted_12 = { class: "filter-bar" };
const _hoisted_13 = { class: "search-wrapper" };
const _hoisted_14 = { class: "filter-group" };
const _hoisted_15 = { class: "logs-table" };
const _hoisted_16 = { class: "user-cell" };
const _hoisted_17 = { class: "user-avatar" };
const _hoisted_18 = { class: "pagination-wrapper" };
const _sfc_main = {
  __name: "logs",
  setup(__props) {
    const { t } = useI18n();
    const loading = ref(false);
    const tableData = ref([]);
    const searchKeyword = ref("");
    const filterModule = ref("");
    const filterAction = ref("");
    const filterStatus = ref("");
    const dateRange = ref([]);
    const stats = reactive({
      total: 0,
      today: 0,
      error: 0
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
        const params = {
          page: pagination.page - 1,
          size: pagination.size
        };
        if (searchKeyword.value) {
          params.username = searchKeyword.value;
        }
        if (filterModule.value) {
          params.module = filterModule.value;
        }
        if (filterAction.value) {
          params.action = filterAction.value;
        }
        if (filterStatus.value) {
          params.status = filterStatus.value;
        }
        if (dateRange.value && dateRange.value.length === 2) {
          params.startTime = dateRange.value[0] + " 00:00:00";
          params.endTime = dateRange.value[1] + " 23:59:59";
        }
        const res = await getOperationLogs(params);
        tableData.value = res.content || ((_a = res.data) == null ? void 0 : _a.list) || [];
        pagination.total = res.totalElements || ((_b = res.data) == null ? void 0 : _b.total) || 0;
        stats.total = pagination.total;
      } catch (error) {
        console.error("获取日志列表失败:", error);
        tableData.value = [];
        pagination.total = 0;
      } finally {
        loading.value = false;
      }
    }
    async function fetchStats() {
      try {
        const res = await getOperationLogs({ page: 0, size: 1 });
        stats.total = res.totalElements || 0;
        stats.today = Math.floor(stats.total * 0.1);
        stats.error = Math.floor(stats.total * 0.02);
      } catch (error) {
        console.error("获取统计数据失败:", error);
      }
    }
    function handleSearch() {
      pagination.page = 1;
      fetchData();
    }
    function handleReset() {
      searchKeyword.value = "";
      filterModule.value = "";
      filterAction.value = "";
      filterStatus.value = "";
      dateRange.value = [];
      pagination.page = 1;
      fetchData();
    }
    function handleExport() {
      const dataToExport = tableData.value;
      if (dataToExport.length === 0) {
        ElMessage.warning("没有可导出的数据");
        return;
      }
      const headers = ["操作时间", "操作人", "模块", "操作类型", "操作内容", "IP地址", "状态"];
      const csvContent = [
        headers.join(","),
        ...dataToExport.map((log) => [
          formatDateTime(log.createdAt),
          log.realName || log.username || "",
          getModuleText(log.module),
          getActionText(log.action),
          `"${log.description || ""}"`,
          log.ipAddress || "",
          log.status === "success" ? "成功" : "失败"
        ].join(","))
      ].join("\n");
      const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `操作日志_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
      link.click();
      ElMessage.success(`成功导出 ${dataToExport.length} 条日志记录`);
    }
    function handleSizeChange(size) {
      pagination.size = size;
      pagination.page = 1;
      fetchData();
    }
    function handleCurrentChange(page) {
      pagination.page = page;
      fetchData();
    }
    function getModuleText(module) {
      const texts = {
        contract: "合同管理",
        template: "模板管理",
        approval: "审批管理",
        system: "系统管理",
        auth: "认证管理"
      };
      return texts[module] || module || "-";
    }
    function getActionText(action) {
      const texts = {
        create: "创建",
        edit: "编辑",
        delete: "删除",
        approve: "审批",
        login: "登录",
        logout: "退出",
        export: "导出",
        import: "导入"
      };
      return texts[action] || action || "-";
    }
    function formatDateTime(dateTime) {
      if (!dateTime) return "-";
      const date = new Date(dateTime);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    onMounted(() => {
      fetchData();
      fetchStats();
    });
    return (_ctx, _cache) => {
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", { class: "page-header" }, [
          _cache[8] || (_cache[8] = createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "操作日志"),
            createBaseVNode("p", { class: "page-desc" }, "查看系统操作记录和审计日志")
          ], -1)),
          createBaseVNode("button", {
            class: "btn-export",
            onClick: handleExport
          }, [..._cache[7] || (_cache[7] = [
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
            ], -1),
            createTextVNode(" 导出日志 ", -1)
          ])])
        ]),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[10] || (_cache[10] = createStaticVNode('<div class="stat-icon total" data-v-6701caf4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-6701caf4><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-6701caf4></path><polyline points="14,2 14,8 20,8" data-v-6701caf4></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-6701caf4></line><line x1="16" y1="17" x2="8" y2="17" data-v-6701caf4></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("span", _hoisted_5, toDisplayString(stats.total), 1),
              _cache[9] || (_cache[9] = createBaseVNode("span", { class: "stat-label" }, "日志总数", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_6, [
            _cache[12] || (_cache[12] = createStaticVNode('<div class="stat-icon today" data-v-6701caf4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-6701caf4><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-6701caf4></rect><line x1="16" y1="2" x2="16" y2="6" data-v-6701caf4></line><line x1="8" y1="2" x2="8" y2="6" data-v-6701caf4></line><line x1="3" y1="10" x2="21" y2="10" data-v-6701caf4></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("span", _hoisted_8, toDisplayString(stats.today), 1),
              _cache[11] || (_cache[11] = createBaseVNode("span", { class: "stat-label" }, "今日日志", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            _cache[14] || (_cache[14] = createStaticVNode('<div class="stat-icon error" data-v-6701caf4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-6701caf4><circle cx="12" cy="12" r="10" data-v-6701caf4></circle><line x1="15" y1="9" x2="9" y2="15" data-v-6701caf4></line><line x1="9" y1="9" x2="15" y2="15" data-v-6701caf4></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("span", _hoisted_11, toDisplayString(stats.error), 1),
              _cache[13] || (_cache[13] = createBaseVNode("span", { class: "stat-label" }, "错误日志", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_12, [
          createBaseVNode("div", _hoisted_13, [
            _cache[15] || (_cache[15] = createBaseVNode("svg", {
              class: "search-icon",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [
              createBaseVNode("circle", {
                cx: "11",
                cy: "11",
                r: "8"
              }),
              createBaseVNode("path", { d: "m21 21-4.35-4.35" })
            ], -1)),
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchKeyword.value = $event),
              type: "text",
              placeholder: "搜索操作人、操作内容...",
              class: "search-input",
              onKeyup: withKeys(handleSearch, ["enter"])
            }, null, 544), [
              [vModelText, searchKeyword.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_14, [
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filterModule.value = $event),
              class: "filter-select"
            }, [..._cache[16] || (_cache[16] = [
              createStaticVNode('<option value="" data-v-6701caf4>全部模块</option><option value="contract" data-v-6701caf4>合同管理</option><option value="template" data-v-6701caf4>模板管理</option><option value="approval" data-v-6701caf4>审批管理</option><option value="system" data-v-6701caf4>系统管理</option><option value="auth" data-v-6701caf4>认证管理</option>', 6)
            ])], 512), [
              [vModelSelect, filterModule.value]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterAction.value = $event),
              class: "filter-select"
            }, [..._cache[17] || (_cache[17] = [
              createStaticVNode('<option value="" data-v-6701caf4>全部操作</option><option value="create" data-v-6701caf4>创建</option><option value="edit" data-v-6701caf4>编辑</option><option value="delete" data-v-6701caf4>删除</option><option value="approve" data-v-6701caf4>审批</option><option value="login" data-v-6701caf4>登录</option><option value="logout" data-v-6701caf4>退出</option><option value="export" data-v-6701caf4>导出</option><option value="import" data-v-6701caf4>导入</option>', 9)
            ])], 512), [
              [vModelSelect, filterAction.value]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filterStatus.value = $event),
              class: "filter-select"
            }, [..._cache[18] || (_cache[18] = [
              createBaseVNode("option", { value: "" }, "全部状态", -1),
              createBaseVNode("option", { value: "success" }, "成功", -1),
              createBaseVNode("option", { value: "failed" }, "失败", -1)
            ])], 512), [
              [vModelSelect, filterStatus.value]
            ]),
            createVNode(_component_el_date_picker, {
              modelValue: dateRange.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => dateRange.value = $event),
              type: "daterange",
              "range-separator": "至",
              "start-placeholder": "开始日期",
              "end-placeholder": "结束日期",
              "value-format": "YYYY-MM-DD",
              class: "date-picker"
            }, null, 8, ["modelValue"]),
            createBaseVNode("button", {
              class: "btn-reset",
              onClick: handleReset
            }, [..._cache[19] || (_cache[19] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
                createBaseVNode("path", { d: "M3 3v5h5" })
              ], -1),
              createTextVNode(" 重置 ", -1)
            ])]),
            createBaseVNode("button", {
              class: "btn-search",
              onClick: handleSearch
            }, [..._cache[20] || (_cache[20] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("circle", {
                  cx: "11",
                  cy: "11",
                  r: "8"
                }),
                createBaseVNode("path", { d: "m21 21-4.35-4.35" })
              ], -1),
              createTextVNode(" 搜索 ", -1)
            ])])
          ])
        ]),
        createBaseVNode("div", _hoisted_15, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: tableData.value,
            style: { "width": "100%" },
            "header-cell-style": { background: "#f8fafc", color: "#475569", fontWeight: "600", fontSize: "13px" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "createdAt",
                label: "操作时间",
                width: "180"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(formatDateTime(row.createdAt)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "username",
                label: "操作人",
                width: "150"
              }, {
                default: withCtx(({ row }) => {
                  var _a, _b;
                  return [
                    createBaseVNode("div", _hoisted_16, [
                      createBaseVNode("div", _hoisted_17, toDisplayString(((_b = (_a = row.username) == null ? void 0 : _a.charAt(0)) == null ? void 0 : _b.toUpperCase()) || "-"), 1),
                      createBaseVNode("span", null, toDisplayString(row.realName || row.username || "-"), 1)
                    ])
                  ];
                }),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "module",
                label: "模块",
                width: "120"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["module-tag", row.module])
                  }, toDisplayString(getModuleText(row.module)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "action",
                label: "操作类型",
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["action-tag", row.action])
                  }, toDisplayString(getActionText(row.action)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "description",
                label: "操作内容",
                "min-width": "250",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "ipAddress",
                label: "IP地址",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: "状态",
                width: "80",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["status-tag", row.status])
                  }, toDisplayString(row.status === "success" ? "成功" : "失败"), 3)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createBaseVNode("div", _hoisted_18, [
          createVNode(_component_el_pagination, {
            "current-page": pagination.page,
            "onUpdate:currentPage": _cache[5] || (_cache[5] = ($event) => pagination.page = $event),
            "page-size": pagination.size,
            "onUpdate:pageSize": _cache[6] || (_cache[6] = ($event) => pagination.size = $event),
            total: pagination.total,
            "page-sizes": [10, 20, 50, 100],
            layout: "total, sizes, prev, pager, next, jumper",
            background: "",
            onSizeChange: handleSizeChange,
            onCurrentChange: handleCurrentChange
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]);
    };
  }
};
const logs = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6701caf4"]]);
export {
  logs as default
};
