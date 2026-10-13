import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, u as unref, ao as withKeys, Y as createTextVNode, V as withDirectives, I as createBlock, X as createCommentVNode, F as Fragment, ab as renderList, R as normalizeClass, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { F as search_default, y as view_default, A as download_default, x as warning_default, D as edit_default, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { a as getReviewHistory } from "./index-DNe77d6a.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-DIe86H0c.js";
const _hoisted_1 = { class: "ai-history-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "filter-bar" };
const _hoisted_7 = { class: "filter-item" };
const _hoisted_8 = { class: "filter-item" };
const _hoisted_9 = { class: "filter-item" };
const _hoisted_10 = { class: "filter-actions" };
const _hoisted_11 = { class: "table-container" };
const _hoisted_12 = { class: "table-actions" };
const _hoisted_13 = { class: "pagination-wrapper" };
const _hoisted_14 = {
  key: 0,
  class: "detail-content"
};
const _hoisted_15 = { class: "detail-header" };
const _hoisted_16 = { class: "detail-info" };
const _hoisted_17 = { class: "contract-no" };
const _hoisted_18 = { class: "review-time" };
const _hoisted_19 = { class: "detail-section" };
const _hoisted_20 = { class: "section-title" };
const _hoisted_21 = { class: "result-text" };
const _hoisted_22 = {
  key: 0,
  class: "detail-section"
};
const _hoisted_23 = { class: "section-title" };
const _hoisted_24 = { class: "risk-list" };
const _hoisted_25 = { class: "risk-header" };
const _hoisted_26 = { class: "risk-title" };
const _hoisted_27 = { class: "risk-desc" };
const _hoisted_28 = {
  key: 0,
  class: "risk-suggestion"
};
const _hoisted_29 = {
  key: 1,
  class: "detail-section"
};
const _hoisted_30 = { class: "section-title" };
const _hoisted_31 = { class: "suggestion-list" };
const _hoisted_32 = { class: "dialog-footer" };
const _sfc_main = {
  __name: "history",
  setup(__props) {
    const { t } = useI18n();
    const loading = ref(false);
    const searchKeyword = ref("");
    const filterDateRange = ref([]);
    const filterReviewer = ref("");
    const tableData = ref([]);
    const detailVisible = ref(false);
    const currentItem = ref(null);
    const pagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    async function fetchData() {
      loading.value = true;
      try {
        const response = await getReviewHistory({
          page: pagination.page - 1,
          size: pagination.size
        });
        const records = response.data.content || response.data.records || [];
        pagination.total = response.data.totalElements || response.data.total || records.length;
        tableData.value = records.map((record) => {
          let issues = [];
          let suggestions = [];
          try {
            if (record.result) {
              const resultObj = typeof record.result === "string" ? JSON.parse(record.result) : record.result;
              issues = resultObj.issues || [];
              suggestions = resultObj.suggestions || [];
            }
          } catch (e) {
            console.warn("解析审核结果失败:", e);
          }
          return {
            id: record.id,
            contractNo: record.contractNo || record.contractId || "-",
            title: record.contractType || t("ai.historyPage.defaultTitle"),
            contractType: record.contractType || "-",
            focusPoints: record.focusPoints || "-",
            riskLevel: record.riskLevel || "low",
            reviewTime: record.createdAt ? formatDate(record.createdAt) : "-",
            reviewer: record.reviewerName || t("ai.review"),
            summary: suggestions || "",
            risks: issues,
            suggestions: Array.isArray(suggestions) ? suggestions : [suggestions],
            fileUrl: record.fileUrl || ""
          };
        });
      } catch (error) {
        console.error("获取审核历史失败:", error);
        ElMessage.error(t("ai.historyPage.messages.fetchFailed"));
        tableData.value = [];
        pagination.total = 0;
      } finally {
        loading.value = false;
      }
    }
    function formatDate(dateString) {
      if (!dateString) return "-";
      const date = new Date(dateString);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    function handleSearch() {
      pagination.page = 1;
      fetchData();
    }
    function handleReset() {
      searchKeyword.value = "";
      filterDateRange.value = [];
      filterReviewer.value = "";
      pagination.page = 1;
      fetchData();
    }
    function handleView(row) {
      currentItem.value = row;
      detailVisible.value = true;
    }
    function handleDownloadReport(row) {
      ElMessage.success(t("ai.historyPage.messages.downloading", { contractNo: row.contractNo }));
    }
    function handleSizeChange(size) {
      pagination.size = size;
      fetchData();
    }
    function handleCurrentChange(page) {
      pagination.page = page;
      fetchData();
    }
    function getRiskText(level) {
      const texts = { high: t("ai.high"), medium: t("ai.medium"), low: t("ai.low") };
      return texts[level] || level;
    }
    function getRiskTagType(level) {
      const types = { high: "danger", medium: "warning", low: "success" };
      return types[level] || "info";
    }
    onMounted(() => {
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[8] || (_cache[8] = createBaseVNode("div", { class: "header-icon" }, [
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
            createBaseVNode("div", null, [
              createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("ai.history")), 1),
              createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("ai.historyPage.desc")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createVNode(_component_el_date_picker, {
              modelValue: filterDateRange.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filterDateRange.value = $event),
              type: "daterange",
              "range-separator": _ctx.$t("common.to"),
              "start-placeholder": _ctx.$t("common.startDate"),
              "end-placeholder": _ctx.$t("common.endDate"),
              format: "YYYY-MM-DD",
              "value-format": "YYYY-MM-DD",
              clearable: "",
              style: { "width": "280px" }
            }, null, 8, ["modelValue", "range-separator", "start-placeholder", "end-placeholder"])
          ]),
          createBaseVNode("div", _hoisted_8, [
            createVNode(_component_el_input, {
              modelValue: searchKeyword.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => searchKeyword.value = $event),
              placeholder: _ctx.$t("ai.historyPage.searchPlaceholder"),
              clearable: "",
              style: { "width": "220px" },
              onKeyup: withKeys(handleSearch, ["enter"])
            }, {
              prefix: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(search_default))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ]),
          createBaseVNode("div", _hoisted_9, [
            createVNode(_component_el_select, {
              modelValue: filterReviewer.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterReviewer.value = $event),
              placeholder: _ctx.$t("ai.historyPage.reviewerPlaceholder"),
              clearable: "",
              style: { "width": "150px" }
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: _ctx.$t("common.all"),
                  value: ""
                }, null, 8, ["label"]),
                createVNode(_component_el_option, {
                  label: _ctx.$t("ai.historyPage.reviewerOptions.ai"),
                  value: "AI审核"
                }, null, 8, ["label"]),
                createVNode(_component_el_option, {
                  label: _ctx.$t("ai.historyPage.reviewerOptions.zhangSan"),
                  value: "张三"
                }, null, 8, ["label"]),
                createVNode(_component_el_option, {
                  label: _ctx.$t("ai.historyPage.reviewerOptions.liSi"),
                  value: "李四"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ]),
          createBaseVNode("div", _hoisted_10, [
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSearch
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(search_default))
                  ]),
                  _: 1
                }),
                createTextVNode(" " + toDisplayString(_ctx.$t("common.search")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, { onClick: handleReset }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.reset")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        createBaseVNode("div", _hoisted_11, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: tableData.value,
            stripe: "",
            border: "",
            style: { "width": "100%" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "contractNo",
                label: _ctx.$t("ai.historyPage.columns.contractNo"),
                width: "180"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "contractType",
                label: _ctx.$t("ai.historyPage.columns.contractType"),
                width: "120"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "focusPoints",
                label: _ctx.$t("ai.historyPage.columns.focusPoints"),
                "min-width": "200",
                "show-overflow-tooltip": ""
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "riskLevel",
                label: _ctx.$t("ai.riskLevel"),
                width: "100",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: getRiskTagType(row.riskLevel),
                    effect: "plain"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(getRiskText(row.riskLevel)), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "reviewTime",
                label: _ctx.$t("ai.historyPage.columns.reviewTime"),
                width: "180"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "reviewer",
                label: _ctx.$t("ai.historyPage.columns.reviewer"),
                width: "100"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("common.actions"),
                width: "200",
                fixed: "right",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_12, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      link: "",
                      onClick: ($event) => handleView(row)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(view_default))
                          ]),
                          _: 1
                        }),
                        createTextVNode(" " + toDisplayString(_ctx.$t("common.detail")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    row.reportUrl ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "success",
                      link: "",
                      onClick: ($event) => handleDownloadReport(row)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(download_default))
                          ]),
                          _: 1
                        }),
                        createTextVNode(" " + toDisplayString(_ctx.$t("ai.historyPage.downloadReport")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])) : createCommentVNode("", true)
                  ])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createBaseVNode("div", _hoisted_13, [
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
        ]),
        createVNode(_component_el_dialog, {
          modelValue: detailVisible.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => detailVisible.value = $event),
          title: _ctx.$t("ai.historyPage.detailTitle"),
          width: "800px",
          "destroy-on-close": "",
          "close-on-click-modal": false
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_32, [
              currentItem.value && currentItem.value.reportUrl ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                type: "success",
                onClick: _cache[5] || (_cache[5] = ($event) => handleDownloadReport(currentItem.value))
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(download_default))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.historyPage.downloadWordReport")), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(_component_el_button, {
                onClick: _cache[6] || (_cache[6] = ($event) => detailVisible.value = false)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("common.close")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            currentItem.value ? (openBlock(), createElementBlock("div", _hoisted_14, [
              createBaseVNode("div", _hoisted_15, [
                createBaseVNode("div", _hoisted_16, [
                  createBaseVNode("span", _hoisted_17, toDisplayString(currentItem.value.contractNo), 1),
                  createVNode(_component_el_tag, {
                    type: getRiskTagType(currentItem.value.riskLevel),
                    effect: "plain"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(getRiskText(currentItem.value.riskLevel)), 1)
                    ]),
                    _: 1
                  }, 8, ["type"])
                ]),
                createBaseVNode("span", _hoisted_18, toDisplayString(currentItem.value.reviewTime), 1)
              ]),
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                class: "detail-descriptions"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, {
                    label: _ctx.$t("ai.historyPage.contractName")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_descriptions_item, {
                    label: _ctx.$t("ai.historyPage.columns.contractType")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.contractType), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_descriptions_item, {
                    label: _ctx.$t("ai.historyPage.columns.reviewer")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.reviewer), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_descriptions_item, {
                    label: _ctx.$t("ai.historyPage.columns.reviewTime")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.reviewTime), 1)
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_19, [
                createBaseVNode("h4", _hoisted_20, toDisplayString(_ctx.$t("ai.reviewResult")), 1),
                createBaseVNode("p", _hoisted_21, toDisplayString(currentItem.value.summary), 1)
              ]),
              currentItem.value.risks && currentItem.value.risks.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_22, [
                createBaseVNode("h4", _hoisted_23, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(warning_default))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.historyPage.risksFound", { count: currentItem.value.risks.length })), 1)
                ]),
                createBaseVNode("div", _hoisted_24, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.risks, (risk, idx) => {
                    return openBlock(), createElementBlock("div", {
                      key: idx,
                      class: normalizeClass(["risk-item", risk.level])
                    }, [
                      createBaseVNode("div", _hoisted_25, [
                        createVNode(_component_el_tag, {
                          type: getRiskTagType(risk.level),
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getRiskText(risk.level)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"]),
                        createBaseVNode("span", _hoisted_26, toDisplayString(risk.title), 1)
                      ]),
                      createBaseVNode("p", _hoisted_27, toDisplayString(risk.description), 1),
                      risk.suggestion ? (openBlock(), createElementBlock("div", _hoisted_28, [
                        createBaseVNode("strong", null, toDisplayString(_ctx.$t("ai.historyPage.suggestionLabel")), 1),
                        createTextVNode(toDisplayString(risk.suggestion), 1)
                      ])) : createCommentVNode("", true)
                    ], 2);
                  }), 128))
                ])
              ])) : createCommentVNode("", true),
              currentItem.value.suggestions && currentItem.value.suggestions.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_29, [
                createBaseVNode("h4", _hoisted_30, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(edit_default))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.suggestions")), 1)
                ]),
                createBaseVNode("ul", _hoisted_31, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.suggestions, (suggestion, idx) => {
                    return openBlock(), createElementBlock("li", { key: idx }, toDisplayString(suggestion), 1);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const history = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-008b5e5d"]]);
export {
  history as default
};
