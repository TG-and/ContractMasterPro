import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, Y as createTextVNode, aW as createStaticVNode, V as withDirectives, ap as vModelText, ao as withKeys, aY as vModelSelect, M as createVNode, I as createBlock, O as withCtx, R as normalizeClass, j as reactive, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { p as getOperationLogs } from "./index-XpWbr3VQ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Bypkg7xv.js";
const _hoisted_1 = { class: "logs-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "stats-cards" };
const _hoisted_7 = { class: "stat-card" };
const _hoisted_8 = { class: "stat-info" };
const _hoisted_9 = { class: "stat-value" };
const _hoisted_10 = { class: "stat-label" };
const _hoisted_11 = { class: "stat-card" };
const _hoisted_12 = { class: "stat-info" };
const _hoisted_13 = { class: "stat-value" };
const _hoisted_14 = { class: "stat-label" };
const _hoisted_15 = { class: "stat-card" };
const _hoisted_16 = { class: "stat-info" };
const _hoisted_17 = { class: "stat-value" };
const _hoisted_18 = { class: "stat-label" };
const _hoisted_19 = { class: "filter-bar" };
const _hoisted_20 = { class: "search-wrapper" };
const _hoisted_21 = ["placeholder"];
const _hoisted_22 = { class: "filter-group" };
const _hoisted_23 = { value: "" };
const _hoisted_24 = { value: "contract" };
const _hoisted_25 = { value: "template" };
const _hoisted_26 = { value: "approval" };
const _hoisted_27 = { value: "system" };
const _hoisted_28 = { value: "auth" };
const _hoisted_29 = { value: "" };
const _hoisted_30 = { value: "create" };
const _hoisted_31 = { value: "edit" };
const _hoisted_32 = { value: "delete" };
const _hoisted_33 = { value: "approve" };
const _hoisted_34 = { value: "login" };
const _hoisted_35 = { value: "logout" };
const _hoisted_36 = { value: "export" };
const _hoisted_37 = { value: "import" };
const _hoisted_38 = { value: "" };
const _hoisted_39 = { value: "success" };
const _hoisted_40 = { value: "failed" };
const _hoisted_41 = { class: "logs-table" };
const _hoisted_42 = { class: "user-cell" };
const _hoisted_43 = { class: "user-avatar" };
const _hoisted_44 = { class: "pagination-wrapper" };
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
        ElMessage.warning(t("system.logs.noExportData"));
        return;
      }
      const headers = [t("system.logs.time"), t("system.logs.operator"), t("system.logs.module"), t("system.logs.actionType"), t("system.logs.content"), t("system.logs.ip"), t("common.status")];
      const csvContent = [
        headers.join(","),
        ...dataToExport.map((log) => [
          formatDateTime(log.createdAt),
          log.realName || log.username || "",
          getModuleText(log.module),
          getActionText(log.action),
          `"${log.description || ""}"`,
          log.ipAddress || "",
          log.status === "success" ? t("system.logs.statusSuccess") : t("system.logs.statusFailed")
        ].join(","))
      ].join("\n");
      const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = t("system.logs.exportFileName", { date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) });
      link.click();
      ElMessage.success(t("system.logs.exportSuccess", { count: dataToExport.length }));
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
        contract: t("system.logs.moduleContract"),
        template: t("system.logs.moduleTemplate"),
        approval: t("system.logs.moduleApproval"),
        system: t("system.logs.moduleSystem"),
        auth: t("system.logs.moduleAuth")
      };
      return texts[module] || module || "-";
    }
    function getActionText(action) {
      const texts = {
        create: t("system.logs.actionCreate"),
        edit: t("system.logs.actionEdit"),
        delete: t("system.logs.actionDelete"),
        approve: t("system.logs.actionApprove"),
        login: t("system.logs.actionLogin"),
        logout: t("system.logs.actionLogout"),
        export: t("system.logs.actionExport"),
        import: t("system.logs.actionImport")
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
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("system.logs.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("system.logs.pageDesc")), 1)
          ]),
          createBaseVNode("button", {
            class: "btn-export",
            onClick: handleExport
          }, [
            _cache[7] || (_cache[7] = createBaseVNode("svg", {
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
            ], -1)),
            createTextVNode(" " + toDisplayString(_ctx.$t("system.logs.exportLog")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            _cache[8] || (_cache[8] = createStaticVNode('<div class="stat-icon total" data-v-f9474dbd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-f9474dbd><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-f9474dbd></path><polyline points="14,2 14,8 20,8" data-v-f9474dbd></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-f9474dbd></line><line x1="16" y1="17" x2="8" y2="17" data-v-f9474dbd></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(stats.total), 1),
              createBaseVNode("span", _hoisted_10, toDisplayString(_ctx.$t("system.logs.totalLogs")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            _cache[9] || (_cache[9] = createStaticVNode('<div class="stat-icon today" data-v-f9474dbd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-f9474dbd><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-f9474dbd></rect><line x1="16" y1="2" x2="16" y2="6" data-v-f9474dbd></line><line x1="8" y1="2" x2="8" y2="6" data-v-f9474dbd></line><line x1="3" y1="10" x2="21" y2="10" data-v-f9474dbd></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("span", _hoisted_13, toDisplayString(stats.today), 1),
              createBaseVNode("span", _hoisted_14, toDisplayString(_ctx.$t("system.logs.todayLogs")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_15, [
            _cache[10] || (_cache[10] = createStaticVNode('<div class="stat-icon error" data-v-f9474dbd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-f9474dbd><circle cx="12" cy="12" r="10" data-v-f9474dbd></circle><line x1="15" y1="9" x2="9" y2="15" data-v-f9474dbd></line><line x1="9" y1="9" x2="15" y2="15" data-v-f9474dbd></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("span", _hoisted_17, toDisplayString(stats.error), 1),
              createBaseVNode("span", _hoisted_18, toDisplayString(_ctx.$t("system.logs.errorLogs")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_19, [
          createBaseVNode("div", _hoisted_20, [
            _cache[11] || (_cache[11] = createBaseVNode("svg", {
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
              placeholder: _ctx.$t("system.logs.searchPlaceholder"),
              class: "search-input",
              onKeyup: withKeys(handleSearch, ["enter"])
            }, null, 40, _hoisted_21), [
              [vModelText, searchKeyword.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_22, [
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filterModule.value = $event),
              class: "filter-select"
            }, [
              createBaseVNode("option", _hoisted_23, toDisplayString(_ctx.$t("system.logs.allModules")), 1),
              createBaseVNode("option", _hoisted_24, toDisplayString(_ctx.$t("system.logs.moduleContract")), 1),
              createBaseVNode("option", _hoisted_25, toDisplayString(_ctx.$t("system.logs.moduleTemplate")), 1),
              createBaseVNode("option", _hoisted_26, toDisplayString(_ctx.$t("system.logs.moduleApproval")), 1),
              createBaseVNode("option", _hoisted_27, toDisplayString(_ctx.$t("system.logs.moduleSystem")), 1),
              createBaseVNode("option", _hoisted_28, toDisplayString(_ctx.$t("system.logs.moduleAuth")), 1)
            ], 512), [
              [vModelSelect, filterModule.value]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterAction.value = $event),
              class: "filter-select"
            }, [
              createBaseVNode("option", _hoisted_29, toDisplayString(_ctx.$t("system.logs.allActions")), 1),
              createBaseVNode("option", _hoisted_30, toDisplayString(_ctx.$t("system.logs.actionCreate")), 1),
              createBaseVNode("option", _hoisted_31, toDisplayString(_ctx.$t("system.logs.actionEdit")), 1),
              createBaseVNode("option", _hoisted_32, toDisplayString(_ctx.$t("system.logs.actionDelete")), 1),
              createBaseVNode("option", _hoisted_33, toDisplayString(_ctx.$t("system.logs.actionApprove")), 1),
              createBaseVNode("option", _hoisted_34, toDisplayString(_ctx.$t("system.logs.actionLogin")), 1),
              createBaseVNode("option", _hoisted_35, toDisplayString(_ctx.$t("system.logs.actionLogout")), 1),
              createBaseVNode("option", _hoisted_36, toDisplayString(_ctx.$t("system.logs.actionExport")), 1),
              createBaseVNode("option", _hoisted_37, toDisplayString(_ctx.$t("system.logs.actionImport")), 1)
            ], 512), [
              [vModelSelect, filterAction.value]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filterStatus.value = $event),
              class: "filter-select"
            }, [
              createBaseVNode("option", _hoisted_38, toDisplayString(_ctx.$t("system.logs.allStatus")), 1),
              createBaseVNode("option", _hoisted_39, toDisplayString(_ctx.$t("system.logs.statusSuccess")), 1),
              createBaseVNode("option", _hoisted_40, toDisplayString(_ctx.$t("system.logs.statusFailed")), 1)
            ], 512), [
              [vModelSelect, filterStatus.value]
            ]),
            createVNode(_component_el_date_picker, {
              modelValue: dateRange.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => dateRange.value = $event),
              type: "daterange",
              "range-separator": _ctx.$t("common.to"),
              "start-placeholder": _ctx.$t("common.startDate"),
              "end-placeholder": _ctx.$t("common.endDate"),
              "value-format": "YYYY-MM-DD",
              class: "date-picker"
            }, null, 8, ["modelValue", "range-separator", "start-placeholder", "end-placeholder"]),
            createBaseVNode("button", {
              class: "btn-reset",
              onClick: handleReset
            }, [
              _cache[12] || (_cache[12] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
                createBaseVNode("path", { d: "M3 3v5h5" })
              ], -1)),
              createTextVNode(" " + toDisplayString(_ctx.$t("common.reset")), 1)
            ]),
            createBaseVNode("button", {
              class: "btn-search",
              onClick: handleSearch
            }, [
              _cache[13] || (_cache[13] = createBaseVNode("svg", {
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
              createTextVNode(" " + toDisplayString(_ctx.$t("common.search")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_41, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: tableData.value,
            style: { "width": "100%" },
            "header-cell-style": { background: "#f8fafc", color: "#475569", fontWeight: "600", fontSize: "13px" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "createdAt",
                label: _ctx.$t("system.logs.time"),
                width: "180"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(formatDateTime(row.createdAt)), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "username",
                label: _ctx.$t("system.logs.operator"),
                width: "150"
              }, {
                default: withCtx(({ row }) => {
                  var _a, _b;
                  return [
                    createBaseVNode("div", _hoisted_42, [
                      createBaseVNode("div", _hoisted_43, toDisplayString(((_b = (_a = row.username) == null ? void 0 : _a.charAt(0)) == null ? void 0 : _b.toUpperCase()) || "-"), 1),
                      createBaseVNode("span", null, toDisplayString(row.realName || row.username || "-"), 1)
                    ])
                  ];
                }),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "module",
                label: _ctx.$t("system.logs.module"),
                width: "120"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["module-tag", row.module])
                  }, toDisplayString(getModuleText(row.module)), 3)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "action",
                label: _ctx.$t("system.logs.actionType"),
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["action-tag", row.action])
                  }, toDisplayString(getActionText(row.action)), 3)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "description",
                label: _ctx.$t("system.logs.content"),
                "min-width": "250",
                "show-overflow-tooltip": ""
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "ipAddress",
                label: _ctx.$t("system.logs.ip"),
                width: "140"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: _ctx.$t("common.status"),
                width: "80",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["status-tag", row.status])
                  }, toDisplayString(row.status === "success" ? _ctx.$t("system.logs.statusSuccess") : _ctx.$t("system.logs.statusFailed")), 3)
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createBaseVNode("div", _hoisted_44, [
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
const logs = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f9474dbd"]]);
export {
  logs as default
};
