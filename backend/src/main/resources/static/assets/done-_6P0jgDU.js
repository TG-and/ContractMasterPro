import { aV as useI18n, aU as useRouter, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, aW as createStaticVNode, V as withDirectives, ap as vModelText, ao as withKeys, aY as vModelSelect, F as Fragment, ab as renderList, Q as normalizeStyle, R as normalizeClass, Y as createTextVNode, X as createCommentVNode, M as createVNode, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { b as getTodoCount, c as getDoneList } from "./index-CvqtWlwb.js";
import { u as useFormat } from "./useFormat-C90R51cy.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-B_xaox_r.js";
const _hoisted_1 = { class: "approval-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "stats-cards" };
const _hoisted_7 = { class: "stat-card approved" };
const _hoisted_8 = { class: "stat-info" };
const _hoisted_9 = { class: "stat-value" };
const _hoisted_10 = { class: "stat-label" };
const _hoisted_11 = { class: "stat-card rejected" };
const _hoisted_12 = { class: "stat-info" };
const _hoisted_13 = { class: "stat-value" };
const _hoisted_14 = { class: "stat-label" };
const _hoisted_15 = { class: "stat-card total" };
const _hoisted_16 = { class: "stat-info" };
const _hoisted_17 = { class: "stat-value" };
const _hoisted_18 = { class: "stat-label" };
const _hoisted_19 = { class: "filter-bar" };
const _hoisted_20 = { class: "search-wrapper" };
const _hoisted_21 = ["placeholder"];
const _hoisted_22 = { class: "filter-group" };
const _hoisted_23 = { value: "" };
const _hoisted_24 = { value: "approved" };
const _hoisted_25 = { value: "rejected" };
const _hoisted_26 = { value: "" };
const _hoisted_27 = { value: "contract" };
const _hoisted_28 = { value: "purchase" };
const _hoisted_29 = { value: "lease" };
const _hoisted_30 = { class: "tasks-container" };
const _hoisted_31 = {
  key: 0,
  class: "tasks-list"
};
const _hoisted_32 = { class: "task-header" };
const _hoisted_33 = { class: "task-type" };
const _hoisted_34 = { class: "task-time" };
const _hoisted_35 = { class: "task-body" };
const _hoisted_36 = { class: "task-title" };
const _hoisted_37 = { class: "task-meta" };
const _hoisted_38 = { class: "meta-item" };
const _hoisted_39 = { class: "meta-item" };
const _hoisted_40 = {
  key: 0,
  class: "task-opinion"
};
const _hoisted_41 = { class: "opinion-label" };
const _hoisted_42 = { class: "opinion-text" };
const _hoisted_43 = { class: "task-footer" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 1,
  class: "empty-state"
};
const _hoisted_46 = { class: "pagination-wrapper" };
const _sfc_main = {
  __name: "done",
  setup(__props) {
    const { t, locale } = useI18n();
    const { formatDateTime: formatDateTimeTz } = useFormat();
    useRouter();
    const searchKeyword = ref("");
    const filterResult = ref("");
    const filterType = ref("");
    const loading = ref(false);
    const tableData = ref([]);
    const approvedCount = ref(0);
    const rejectedCount = ref(0);
    const totalCount = ref(0);
    const pagination = reactive({
      page: 1,
      size: 20,
      total: 0
    });
    async function fetchData() {
      loading.value = true;
      try {
        const params = {
          page: pagination.page - 1,
          size: pagination.size,
          keyword: searchKeyword.value,
          result: filterResult.value,
          type: filterType.value
        };
        const res = await getDoneList(params);
        tableData.value = res.content || res;
        pagination.total = res.totalElements || 0;
      } catch (error) {
        tableData.value = [
          {
            id: 1,
            title: "软件开发服务合同审批",
            processType: "contract",
            result: "approved",
            initiator: "张三",
            currentNode: "法务审核",
            completedAt: (/* @__PURE__ */ new Date()).toISOString(),
            opinion: "合同条款符合规范，同意通过"
          },
          {
            id: 2,
            title: "办公设备采购合同审批",
            processType: "purchase",
            result: "approved",
            initiator: "李四",
            currentNode: "部门经理",
            completedAt: new Date(Date.now() - 864e5).toISOString(),
            opinion: "采购流程合规"
          },
          {
            id: 3,
            title: "办公楼租赁合同审批",
            processType: "lease",
            result: "rejected",
            initiator: "王五",
            currentNode: "财务审核",
            completedAt: new Date(Date.now() - 1728e5).toISOString(),
            opinion: "租赁价格高于市场标准，需要重新评估"
          }
        ];
        pagination.total = 3;
      } finally {
        loading.value = false;
      }
    }
    function handleSearch() {
      pagination.page = 1;
      fetchData();
    }
    function handleView(row) {
      ElMessage.info(t("approval.messages.detailInDevelopment"));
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
      const time = formatDateTimeTz(d, { type: "time" });
      if (days === 0) {
        return `${t("approval.today")} ${time}`;
      } else if (days === 1) {
        return `${t("approval.yesterday")} ${time}`;
      } else if (days < 7) {
        return t("approval.daysAgo", { days });
      }
      return d.toLocaleDateString(locale.value, { month: "short", day: "numeric" });
    }
    function getProcessTypeText(type) {
      const keys = {
        contract: "approval.processTypes.contract",
        purchase: "approval.processTypes.purchase",
        lease: "approval.processTypes.lease",
        contract_review: "approval.processTypes.contract_review"
      };
      return keys[type] ? t(keys[type]) : t("approval.defaultProcessType");
    }
    function getResultText(result) {
      return result === "approved" ? t("approval.approved") : t("approval.rejected");
    }
    async function fetchStats() {
      try {
        const res = await getTodoCount();
        approvedCount.value = res.approvedCount || 0;
        rejectedCount.value = res.rejectedCount || 0;
        totalCount.value = res.totalCount || 0;
      } catch (error) {
        approvedCount.value = 0;
        rejectedCount.value = 0;
        totalCount.value = 0;
      }
    }
    onMounted(() => {
      fetchStats();
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_pagination = resolveComponent("el-pagination");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("approval.done")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("approval.doneDesc")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "stat-icon" }, [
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
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(approvedCount.value), 1),
              createBaseVNode("span", _hoisted_10, toDisplayString(_ctx.$t("approval.approved")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            _cache[6] || (_cache[6] = createStaticVNode('<div class="stat-icon" data-v-12c9854a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-12c9854a><circle cx="12" cy="12" r="10" data-v-12c9854a></circle><line x1="15" y1="9" x2="9" y2="15" data-v-12c9854a></line><line x1="9" y1="9" x2="15" y2="15" data-v-12c9854a></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("span", _hoisted_13, toDisplayString(rejectedCount.value), 1),
              createBaseVNode("span", _hoisted_14, toDisplayString(_ctx.$t("approval.rejected")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_15, [
            _cache[7] || (_cache[7] = createStaticVNode('<div class="stat-icon" data-v-12c9854a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-12c9854a><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-12c9854a></rect><line x1="3" y1="9" x2="21" y2="9" data-v-12c9854a></line><line x1="9" y1="21" x2="9" y2="9" data-v-12c9854a></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("span", _hoisted_17, toDisplayString(totalCount.value), 1),
              createBaseVNode("span", _hoisted_18, toDisplayString(_ctx.$t("approval.allCount")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_19, [
          createBaseVNode("div", _hoisted_20, [
            _cache[8] || (_cache[8] = createBaseVNode("svg", {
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
              placeholder: _ctx.$t("approval.searchTaskPlaceholder"),
              class: "search-input",
              onKeyup: withKeys(handleSearch, ["enter"])
            }, null, 40, _hoisted_21), [
              [vModelText, searchKeyword.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_22, [
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filterResult.value = $event),
              class: "filter-select"
            }, [
              createBaseVNode("option", _hoisted_23, toDisplayString(_ctx.$t("approval.allResults")), 1),
              createBaseVNode("option", _hoisted_24, toDisplayString(_ctx.$t("approval.approved")), 1),
              createBaseVNode("option", _hoisted_25, toDisplayString(_ctx.$t("approval.rejected")), 1)
            ], 512), [
              [vModelSelect, filterResult.value]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterType.value = $event),
              class: "filter-select"
            }, [
              createBaseVNode("option", _hoisted_26, toDisplayString(_ctx.$t("approval.allTypes")), 1),
              createBaseVNode("option", _hoisted_27, toDisplayString(_ctx.$t("approval.processTypes.contract")), 1),
              createBaseVNode("option", _hoisted_28, toDisplayString(_ctx.$t("approval.processTypes.purchase")), 1),
              createBaseVNode("option", _hoisted_29, toDisplayString(_ctx.$t("approval.processTypes.lease")), 1)
            ], 512), [
              [vModelSelect, filterType.value]
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_30, [
          tableData.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_31, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (item, index) => {
              return openBlock(), createElementBlock("div", {
                key: item.id,
                class: "task-card",
                style: normalizeStyle({ animationDelay: `${index * 0.05}s` })
              }, [
                createBaseVNode("div", _hoisted_32, [
                  createBaseVNode("div", _hoisted_33, [
                    createBaseVNode("span", {
                      class: normalizeClass(["type-badge", item.processType])
                    }, toDisplayString(getProcessTypeText(item.processType)), 3),
                    createBaseVNode("span", {
                      class: normalizeClass(["result-badge", item.result])
                    }, toDisplayString(getResultText(item.result)), 3)
                  ]),
                  createBaseVNode("span", _hoisted_34, toDisplayString(formatDate(item.completedAt)), 1)
                ]),
                createBaseVNode("div", _hoisted_35, [
                  createBaseVNode("h3", _hoisted_36, toDisplayString(item.title), 1),
                  createBaseVNode("div", _hoisted_37, [
                    createBaseVNode("span", _hoisted_38, [
                      _cache[9] || (_cache[9] = createBaseVNode("svg", {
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
                    createBaseVNode("span", _hoisted_39, [
                      _cache[10] || (_cache[10] = createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("polyline", { points: "22,12 18,12 15,21 9,3 6,12 2,12" })
                      ], -1)),
                      createTextVNode(" " + toDisplayString(item.currentNode), 1)
                    ])
                  ]),
                  item.opinion ? (openBlock(), createElementBlock("div", _hoisted_40, [
                    createBaseVNode("span", _hoisted_41, toDisplayString(_ctx.$t("approval.opinionLabel")), 1),
                    createBaseVNode("span", _hoisted_42, toDisplayString(item.opinion), 1)
                  ])) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", _hoisted_43, [
                  createBaseVNode("button", {
                    class: "btn-view",
                    onClick: ($event) => handleView()
                  }, [
                    _cache[11] || (_cache[11] = createBaseVNode("svg", {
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
                    ], -1)),
                    createTextVNode(" " + toDisplayString(_ctx.$t("approval.buttons.viewDetail")), 1)
                  ], 8, _hoisted_44)
                ])
              ], 4);
            }), 128))
          ])) : (openBlock(), createElementBlock("div", _hoisted_45, [
            _cache[12] || (_cache[12] = createBaseVNode("div", { class: "empty-icon" }, [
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
            createBaseVNode("p", null, toDisplayString(_ctx.$t("approval.empty.done")), 1)
          ]))
        ]),
        createBaseVNode("div", _hoisted_46, [
          createVNode(_component_el_pagination, {
            "current-page": pagination.page,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = ($event) => pagination.page = $event),
            "page-size": pagination.size,
            "onUpdate:pageSize": _cache[4] || (_cache[4] = ($event) => pagination.size = $event),
            total: pagination.total,
            "page-sizes": [10, 20, 50],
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
const done = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-12c9854a"]]);
export {
  done as default
};
