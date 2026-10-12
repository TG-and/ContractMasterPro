import { aV as useI18n, aU as useRouter, m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, Y as createTextVNode, aW as createStaticVNode, V as withDirectives, ap as vModelText, ao as withKeys, X as createCommentVNode, F as Fragment, ab as renderList, R as normalizeClass, aY as vModelSelect, j as reactive, r as ref, c as computed } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { advancedSearch, getContractList, getContractStats, deleteContract } from "./index-DgsD21HO.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "contracts-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "page-info" };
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
const _hoisted_19 = { class: "stat-card total" };
const _hoisted_20 = { class: "stat-info" };
const _hoisted_21 = { class: "stat-value" };
const _hoisted_22 = { class: "stat-label" };
const _hoisted_23 = { class: "filter-section" };
const _hoisted_24 = { class: "filter-row" };
const _hoisted_25 = { class: "search-box" };
const _hoisted_26 = ["placeholder"];
const _hoisted_27 = { class: "table-container" };
const _hoisted_28 = { class: "data-table" };
const _hoisted_29 = { class: "text-right" };
const _hoisted_30 = { class: "contract-id" };
const _hoisted_31 = { class: "contract-name" };
const _hoisted_32 = { class: "party-cell" };
const _hoisted_33 = { class: "party-cell" };
const _hoisted_34 = { class: "amount" };
const _hoisted_35 = { class: "date" };
const _hoisted_36 = { class: "text-right" };
const _hoisted_37 = { class: "action-buttons" };
const _hoisted_38 = ["onClick", "title"];
const _hoisted_39 = ["onClick", "title"];
const _hoisted_40 = ["onClick"];
const _hoisted_41 = ["onClick", "title"];
const _hoisted_42 = { key: 0 };
const _hoisted_43 = { class: "pagination" };
const _hoisted_44 = { class: "pagination-left" };
const _hoisted_45 = { class: "pagination-info" };
const _hoisted_46 = { class: "font-semibold" };
const _hoisted_47 = { class: "font-semibold" };
const _hoisted_48 = { class: "font-semibold" };
const _hoisted_49 = { class: "page-size-selector" };
const _hoisted_50 = ["value"];
const _hoisted_51 = { class: "pagination-buttons" };
const _hoisted_52 = ["disabled"];
const _hoisted_53 = ["onClick"];
const _hoisted_54 = {
  key: 0,
  class: "page-dots"
};
const _hoisted_55 = ["disabled"];
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const loading = ref(false);
    const searchKeyword = ref("");
    const filterStatus = ref("");
    const filterType = ref("");
    const dateRange = ref("");
    const filterPartyA = ref("");
    const filterPartyB = ref("");
    const filterMinAmount = ref("");
    const filterMaxAmount = ref("");
    const tableData = ref([]);
    const pagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    const pageSizeOptions = [10, 20, 50, 100];
    const stats = reactive({
      draft: 0,
      pending: 0,
      active: 0,
      total: 0
    });
    const totalPages = computed(() => Math.ceil(pagination.total / pagination.size) || 1);
    const visiblePages = computed(() => {
      const pages = [];
      const total = totalPages.value;
      const current = pagination.page;
      let start = Math.max(1, current - 2);
      let end = Math.min(total, start + 4);
      if (end - start < 4) {
        start = Math.max(1, end - 4);
      }
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    });
    const showDots = computed(() => totalPages.value > 6 && pagination.page < totalPages.value - 2);
    async function fetchData() {
      loading.value = true;
      try {
        const params = {
          page: pagination.page - 1,
          size: pagination.size,
          sortBy: "createdAt",
          sortDir: "desc"
        };
        if (searchKeyword.value || filterStatus.value || filterType.value || filterPartyA.value || filterPartyB.value || filterMinAmount.value || filterMaxAmount.value) {
          params.keyword = searchKeyword.value || void 0;
          params.status = filterStatus.value || void 0;
          params.type = filterType.value || void 0;
          params.partyA = filterPartyA.value || void 0;
          params.partyB = filterPartyB.value || void 0;
          params.minAmount = filterMinAmount.value ? Number(filterMinAmount.value) : void 0;
          params.maxAmount = filterMaxAmount.value ? Number(filterMaxAmount.value) : void 0;
          if (dateRange.value && dateRange.value.length === 2) {
            params.startDateFrom = dateRange.value[0] || void 0;
            params.startDateTo = dateRange.value[1] || void 0;
          }
          const res = await advancedSearch(params);
          tableData.value = res.content || [];
          pagination.total = res.totalElements || 0;
        } else {
          const res = await getContractList(params);
          tableData.value = res.content || res;
          pagination.total = res.totalElements || 0;
        }
      } catch (error) {
        console.error("获取合同列表失败:", error);
        tableData.value = [
          { id: 1, contractNo: "#CT-8921-A", title: "Cloud Infrastructure Agreement", type: "服务合同", partyA: "Company Inc.", partyB: "Skyline Systems Inc.", amount: 145e3, currency: "USD", status: "approved", startDate: "Oct 12, 2023" },
          { id: 2, contractNo: "#CT-2044-C", title: "Vendor Partnership Renewal", type: "采购合同", partyA: "Company Inc.", partyB: "Nexus Logistics Ltd.", amount: 42300, currency: "USD", status: "pending", startDate: "Nov 05, 2023" },
          { id: 3, contractNo: "#CT-1102-K", title: "Marketing Services SOW", type: "服务合同", partyA: "Company Inc.", partyB: "Brandly Agency", amount: 8500, currency: "USD", status: "draft", startDate: "--" },
          { id: 4, contractNo: "#CT-9901-X", title: "Legacy Server Maintenance", type: "租赁合同", partyA: "Company Inc.", partyB: "Iron Data Corp.", amount: 29e4, currency: "USD", status: "rejected", startDate: "Jan 20, 2021" },
          { id: 5, contractNo: "#CT-7744-P", title: "Office Lease Extension", type: "租赁合同", partyA: "Company Inc.", partyB: "Global Real Estate Group", amount: 12e5, currency: "USD", status: "approved", startDate: "Dec 01, 2023" }
        ];
        pagination.total = 68;
        updateStats();
      } finally {
        loading.value = false;
      }
    }
    async function updateStats() {
      var _a, _b, _c, _d;
      try {
        const statsData = await getContractStats();
        stats.draft = ((_a = statsData.statusCount) == null ? void 0 : _a.draft) || 0;
        stats.pending = (((_b = statsData.statusCount) == null ? void 0 : _b.pending) || 0) + (((_c = statsData.statusCount) == null ? void 0 : _c.reviewing) || 0);
        stats.active = ((_d = statsData.statusCount) == null ? void 0 : _d.approved) || 0;
        stats.total = statsData.totalCount || 0;
      } catch (error) {
        console.error("获取统计数据失败:", error);
        stats.draft = tableData.value.filter((c) => c.status === "draft").length;
        stats.pending = tableData.value.filter((c) => c.status === "pending" || c.status === "reviewing").length;
        stats.active = tableData.value.filter((c) => c.status === "approved").length;
        stats.total = stats.draft + stats.pending + stats.active;
      }
    }
    function handleCreate() {
      router.push("/contracts/create");
    }
    function handleView(row) {
      router.push(`/contracts/${row.id}`);
    }
    function handleEdit(row) {
      router.push(`/contracts/${row.id}/edit`);
    }
    function handleApprove(row) {
      router.push(`/approval/todo?contractId=${row.id}`);
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(
          `Delete contract "${row.title}"?`,
          "Confirm Delete",
          { type: "warning" }
        );
        await deleteContract(row.id);
        ElMessage.success("Deleted successfully");
        fetchData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("Delete failed");
        }
      }
    }
    function handleSearch() {
      pagination.page = 1;
      fetchData();
    }
    function handleExport() {
      const exportData = tableData.value.map((row) => ({
        "合同编号": row.contractNo,
        "合同名称": row.title,
        "合同类型": row.type,
        "甲方": row.partyA,
        "乙方": row.partyB,
        "金额": formatCurrency(row.amount, row.currency),
        "开始日期": row.startDate || "--",
        "状态": getStatusText(row.status)
      }));
      if (exportData.length === 0) {
        ElMessage.warning("没有数据可导出");
        return;
      }
      const headers = Object.keys(exportData[0]);
      const csvContent = [
        headers.join(","),
        ...exportData.map((row) => headers.map((h) => `"${row[h]}"`).join(","))
      ].join("\n");
      const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `合同列表_${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
      link.click();
      URL.revokeObjectURL(link.href);
      ElMessage.success("导出成功");
    }
    function handlePrevPage() {
      if (pagination.page > 1) {
        pagination.page--;
        fetchData();
      }
    }
    function handleNextPage() {
      if (pagination.page < totalPages.value) {
        pagination.page++;
        fetchData();
      }
    }
    function goToPage(page) {
      pagination.page = page;
      fetchData();
    }
    function handleSizeChange() {
      pagination.page = 1;
      fetchData();
    }
    function handleReset() {
      searchKeyword.value = "";
      filterStatus.value = "";
      filterType.value = "";
      filterPartyA.value = "";
      filterPartyB.value = "";
      filterMinAmount.value = "";
      filterMaxAmount.value = "";
      dateRange.value = "";
      pagination.page = 1;
      pagination.size = 10;
      fetchData();
    }
    function getStatusText(status) {
      const texts = {
        draft: "Draft",
        pending: "Reviewing",
        approved: "Active",
        rejected: "Terminated",
        completed: "Completed",
        archived: "Archived"
      };
      return texts[status] || status;
    }
    function formatCurrency(amount, currency) {
      if (!amount) return "-";
      const locale = currency === "USD" ? "en-US" : "zh-CN";
      const curr = currency || "USD";
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: curr,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    }
    onMounted(async () => {
      await fetchData();
      await updateStats();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(unref(t)("contract.listTitle")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("contract.listDesc")), 1)
          ]),
          createBaseVNode("button", {
            class: "create-btn",
            onClick: handleCreate
          }, [
            _cache[4] || (_cache[4] = createBaseVNode("svg", {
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
            createTextVNode(" " + toDisplayString(unref(t)("contract.createNew")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "stat-icon draft" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(stats.draft), 1),
              createBaseVNode("span", _hoisted_10, toDisplayString(unref(t)("contract.draft")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            _cache[6] || (_cache[6] = createBaseVNode("div", { class: "stat-icon reviewing" }, [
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
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("span", _hoisted_13, toDisplayString(stats.pending), 1),
              createBaseVNode("span", _hoisted_14, toDisplayString(unref(t)("contract.pending")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_15, [
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "stat-icon active" }, [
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
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("span", _hoisted_17, toDisplayString(stats.active), 1),
              createBaseVNode("span", _hoisted_18, toDisplayString(unref(t)("contract.active")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_19, [
            _cache[8] || (_cache[8] = createStaticVNode('<div class="stat-icon" data-v-d8b0df73><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d8b0df73><rect x="3" y="3" width="18" height="18" rx="2" data-v-d8b0df73></rect><line x1="3" y1="9" x2="21" y2="9" data-v-d8b0df73></line><line x1="9" y1="21" x2="9" y2="9" data-v-d8b0df73></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_20, [
              createBaseVNode("span", _hoisted_21, toDisplayString(stats.total), 1),
              createBaseVNode("span", _hoisted_22, toDisplayString(unref(t)("contract.total")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_23, [
          createBaseVNode("div", _hoisted_24, [
            createBaseVNode("div", _hoisted_25, [
              _cache[10] || (_cache[10] = createBaseVNode("svg", {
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
                createBaseVNode("line", {
                  x1: "21",
                  y1: "21",
                  x2: "16.65",
                  y2: "16.65"
                })
              ], -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchKeyword.value = $event),
                type: "text",
                class: "search-input",
                placeholder: unref(t)("contract.search"),
                onKeyup: withKeys(handleSearch, ["enter"])
              }, null, 40, _hoisted_26), [
                [vModelText, searchKeyword.value]
              ]),
              searchKeyword.value ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "search-clear",
                onClick: _cache[1] || (_cache[1] = ($event) => {
                  searchKeyword.value = "";
                  handleSearch();
                })
              }, [..._cache[9] || (_cache[9] = [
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
                ], -1)
              ])])) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", { class: "filter-buttons" }, [
              createBaseVNode("button", {
                class: "filter-btn primary",
                onClick: handleSearch
              }, [..._cache[11] || (_cache[11] = [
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
                  createBaseVNode("line", {
                    x1: "21",
                    y1: "21",
                    x2: "16.65",
                    y2: "16.65"
                  })
                ], -1),
                createTextVNode(" 搜索 ", -1)
              ])]),
              createBaseVNode("button", {
                class: "filter-btn",
                onClick: handleReset
              }, [..._cache[12] || (_cache[12] = [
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
                class: "filter-btn",
                onClick: handleExport
              }, [..._cache[13] || (_cache[13] = [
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
                createTextVNode(" 导出Excel ", -1)
              ])])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_27, [
          createBaseVNode("table", _hoisted_28, [
            createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                _cache[14] || (_cache[14] = createBaseVNode("th", { class: "checkbox-col" }, [
                  createBaseVNode("input", {
                    type: "checkbox",
                    class: "checkbox"
                  })
                ], -1)),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.no")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.title")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.type")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.partyA")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.partyB")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.amount")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.startDate")), 1),
                createBaseVNode("th", null, toDisplayString(unref(t)("contract.columns.status")), 1),
                createBaseVNode("th", _hoisted_29, toDisplayString(unref(t)("contract.columns.actions")), 1)
              ])
            ]),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (row) => {
                return openBlock(), createElementBlock("tr", {
                  key: row.id
                }, [
                  _cache[19] || (_cache[19] = createBaseVNode("td", { class: "checkbox-col" }, [
                    createBaseVNode("input", {
                      type: "checkbox",
                      class: "checkbox"
                    })
                  ], -1)),
                  createBaseVNode("td", _hoisted_30, toDisplayString(row.contractNo), 1),
                  createBaseVNode("td", _hoisted_31, toDisplayString(row.title), 1),
                  createBaseVNode("td", null, toDisplayString(row.type), 1),
                  createBaseVNode("td", _hoisted_32, toDisplayString(row.partyA), 1),
                  createBaseVNode("td", _hoisted_33, toDisplayString(row.partyB), 1),
                  createBaseVNode("td", _hoisted_34, toDisplayString(formatCurrency(row.amount, row.currency)), 1),
                  createBaseVNode("td", _hoisted_35, toDisplayString(row.startDate || "--"), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["status-badge", row.status])
                    }, toDisplayString(getStatusText(row.status)), 3)
                  ]),
                  createBaseVNode("td", _hoisted_36, [
                    createBaseVNode("div", _hoisted_37, [
                      createBaseVNode("button", {
                        class: "action-btn",
                        onClick: ($event) => handleView(row),
                        title: unref(t)("contract.actions.view")
                      }, [..._cache[15] || (_cache[15] = [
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
                        ], -1)
                      ])], 8, _hoisted_38),
                      createBaseVNode("button", {
                        class: "action-btn",
                        onClick: ($event) => handleEdit(row),
                        title: unref(t)("contract.actions.edit")
                      }, [..._cache[16] || (_cache[16] = [
                        createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                          createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                        ], -1)
                      ])], 8, _hoisted_39),
                      row.status === "pending" ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "action-btn",
                        onClick: ($event) => handleApprove(row),
                        title: "Approve"
                      }, [..._cache[17] || (_cache[17] = [
                        createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                        ], -1)
                      ])], 8, _hoisted_40)) : createCommentVNode("", true),
                      createBaseVNode("button", {
                        class: "action-btn danger",
                        onClick: ($event) => handleDelete(row),
                        title: unref(t)("contract.actions.delete")
                      }, [..._cache[18] || (_cache[18] = [
                        createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                          createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                        ], -1)
                      ])], 8, _hoisted_41)
                    ])
                  ])
                ]);
              }), 128)),
              tableData.value.length === 0 && !loading.value ? (openBlock(), createElementBlock("tr", _hoisted_42, [..._cache[20] || (_cache[20] = [
                createBaseVNode("td", {
                  colspan: "10",
                  class: "empty-cell"
                }, [
                  createBaseVNode("div", { class: "empty-state" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.5"
                    }, [
                      createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                      createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                    ]),
                    createBaseVNode("p", null, "No contracts found")
                  ])
                ], -1)
              ])])) : createCommentVNode("", true)
            ])
          ]),
          createBaseVNode("div", _hoisted_43, [
            createBaseVNode("div", _hoisted_44, [
              createBaseVNode("span", _hoisted_45, [
                _cache[21] || (_cache[21] = createTextVNode(" 显示 ", -1)),
                createBaseVNode("span", _hoisted_46, toDisplayString((pagination.page - 1) * pagination.size + 1), 1),
                _cache[22] || (_cache[22] = createTextVNode(" 到 ", -1)),
                createBaseVNode("span", _hoisted_47, toDisplayString(Math.min(pagination.page * pagination.size, pagination.total)), 1),
                _cache[23] || (_cache[23] = createTextVNode(" 条，共 ", -1)),
                createBaseVNode("span", _hoisted_48, toDisplayString(pagination.total), 1),
                _cache[24] || (_cache[24] = createTextVNode(" 条 ", -1))
              ]),
              createBaseVNode("div", _hoisted_49, [
                _cache[25] || (_cache[25] = createBaseVNode("span", { class: "page-size-label" }, "每页", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => pagination.size = $event),
                  class: "page-size-select",
                  onChange: handleSizeChange
                }, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(pageSizeOptions, (size) => {
                    return createBaseVNode("option", {
                      key: size,
                      value: size
                    }, toDisplayString(size), 9, _hoisted_50);
                  }), 64))
                ], 544), [
                  [
                    vModelSelect,
                    pagination.size,
                    void 0,
                    { number: true }
                  ]
                ]),
                _cache[26] || (_cache[26] = createBaseVNode("span", { class: "page-size-label" }, "条", -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_51, [
              createBaseVNode("button", {
                class: "page-btn",
                disabled: pagination.page <= 1,
                onClick: handlePrevPage
              }, "上一页", 8, _hoisted_52),
              (openBlock(true), createElementBlock(Fragment, null, renderList(visiblePages.value, (p) => {
                return openBlock(), createElementBlock("button", {
                  key: p,
                  class: normalizeClass(["page-btn", "page-num", { active: p === pagination.page }]),
                  onClick: ($event) => goToPage(p)
                }, toDisplayString(p), 11, _hoisted_53);
              }), 128)),
              showDots.value ? (openBlock(), createElementBlock("span", _hoisted_54, "...")) : createCommentVNode("", true),
              pagination.page < totalPages.value - 2 ? (openBlock(), createElementBlock("button", {
                key: 1,
                class: "page-btn page-num",
                onClick: _cache[3] || (_cache[3] = ($event) => goToPage(totalPages.value))
              }, toDisplayString(totalPages.value), 1)) : createCommentVNode("", true),
              createBaseVNode("button", {
                class: "page-btn",
                disabled: pagination.page >= totalPages.value,
                onClick: handleNextPage
              }, "下一页", 8, _hoisted_55)
            ])
          ])
        ])
      ]);
    };
  }
};
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d8b0df73"]]);
export {
  list as default
};
