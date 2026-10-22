import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, aW as createStaticVNode, P as createBaseVNode, M as createVNode, O as withCtx, u as unref, ao as withKeys, Y as createTextVNode, V as withDirectives, I as createBlock, Z as toDisplayString, X as createCommentVNode, F as Fragment, ab as renderList, R as normalizeClass, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { F as search_default, y as view_default, A as download_default, x as warning_default, D as edit_default, f as ElMessage } from "./element-plus-GodikQFf.js";
import { a as getReviewHistory } from "./index-Cl2bSQcW.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
const _hoisted_1 = { class: "ai-history-page" };
const _hoisted_2 = { class: "filter-bar" };
const _hoisted_3 = { class: "filter-item" };
const _hoisted_4 = { class: "filter-item" };
const _hoisted_5 = { class: "filter-item" };
const _hoisted_6 = { class: "filter-actions" };
const _hoisted_7 = { class: "table-container" };
const _hoisted_8 = { class: "table-actions" };
const _hoisted_9 = { class: "pagination-wrapper" };
const _hoisted_10 = {
  key: 0,
  class: "detail-content"
};
const _hoisted_11 = { class: "detail-header" };
const _hoisted_12 = { class: "detail-info" };
const _hoisted_13 = { class: "contract-no" };
const _hoisted_14 = { class: "review-time" };
const _hoisted_15 = { class: "detail-section" };
const _hoisted_16 = { class: "result-text" };
const _hoisted_17 = {
  key: 0,
  class: "detail-section"
};
const _hoisted_18 = { class: "section-title" };
const _hoisted_19 = { class: "risk-list" };
const _hoisted_20 = { class: "risk-header" };
const _hoisted_21 = { class: "risk-title" };
const _hoisted_22 = { class: "risk-desc" };
const _hoisted_23 = {
  key: 0,
  class: "risk-suggestion"
};
const _hoisted_24 = {
  key: 1,
  class: "detail-section"
};
const _hoisted_25 = { class: "section-title" };
const _hoisted_26 = { class: "suggestion-list" };
const _hoisted_27 = { class: "dialog-footer" };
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
            title: record.contractType || "合同审核",
            contractType: record.contractType || "-",
            focusPoints: record.focusPoints || "-",
            riskLevel: record.riskLevel || "low",
            reviewTime: record.createdAt ? formatDate(record.createdAt) : "-",
            reviewer: record.reviewerName || "AI审核",
            summary: suggestions || "",
            risks: issues,
            suggestions: Array.isArray(suggestions) ? suggestions : [suggestions],
            fileUrl: record.fileUrl || ""
          };
        });
      } catch (error) {
        console.error("获取审核历史失败:", error);
        ElMessage.error("获取数据失败");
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
      ElMessage.success(`正在下载 ${row.contractNo} 的审核报告...`);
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
      const texts = { high: "高风险", medium: "中风险", low: "低风险" };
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
        _cache[17] || (_cache[17] = createStaticVNode('<div class="page-header" data-v-43ff3c90><div class="header-info" data-v-43ff3c90><div class="header-icon" data-v-43ff3c90><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-43ff3c90><circle cx="12" cy="12" r="10" data-v-43ff3c90></circle><polyline points="12,6 12,12 16,14" data-v-43ff3c90></polyline></svg></div><div data-v-43ff3c90><h1 class="page-title" data-v-43ff3c90>审核历史</h1><p class="page-desc" data-v-43ff3c90>查看历史AI审核记录</p></div></div></div>', 1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_el_date_picker, {
              modelValue: filterDateRange.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filterDateRange.value = $event),
              type: "daterange",
              "range-separator": "至",
              "start-placeholder": "开始日期",
              "end-placeholder": "结束日期",
              format: "YYYY-MM-DD",
              "value-format": "YYYY-MM-DD",
              clearable: "",
              style: { "width": "280px" }
            }, null, 8, ["modelValue"])
          ]),
          createBaseVNode("div", _hoisted_4, [
            createVNode(_component_el_input, {
              modelValue: searchKeyword.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => searchKeyword.value = $event),
              placeholder: "合同编号/合同名称",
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
            }, 8, ["modelValue"])
          ]),
          createBaseVNode("div", _hoisted_5, [
            createVNode(_component_el_select, {
              modelValue: filterReviewer.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filterReviewer.value = $event),
              placeholder: "审核人",
              clearable: "",
              style: { "width": "150px" }
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部",
                  value: ""
                }),
                createVNode(_component_el_option, {
                  label: "AI审核",
                  value: "AI审核"
                }),
                createVNode(_component_el_option, {
                  label: "张三",
                  value: "张三"
                }),
                createVNode(_component_el_option, {
                  label: "李四",
                  value: "李四"
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createBaseVNode("div", _hoisted_6, [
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
                _cache[8] || (_cache[8] = createTextVNode(" 搜索 ", -1))
              ]),
              _: 1
            }),
            createVNode(_component_el_button, { onClick: handleReset }, {
              default: withCtx(() => [..._cache[9] || (_cache[9] = [
                createTextVNode("重置", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        createBaseVNode("div", _hoisted_7, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: tableData.value,
            stripe: "",
            border: "",
            style: { "width": "100%" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "contractNo",
                label: "合同编号",
                width: "180"
              }),
              createVNode(_component_el_table_column, {
                prop: "contractType",
                label: "合同类型",
                width: "120"
              }),
              createVNode(_component_el_table_column, {
                prop: "focusPoints",
                label: "关注点",
                "min-width": "200",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "riskLevel",
                label: "风险等级",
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
              }),
              createVNode(_component_el_table_column, {
                prop: "reviewTime",
                label: "审核时间",
                width: "180"
              }),
              createVNode(_component_el_table_column, {
                prop: "reviewer",
                label: "审核人",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "200",
                fixed: "right",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_8, [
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
                        _cache[10] || (_cache[10] = createTextVNode(" 详情 ", -1))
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
                        _cache[11] || (_cache[11] = createTextVNode(" 下载报告 ", -1))
                      ]),
                      _: 1
                    }, 8, ["onClick"])) : createCommentVNode("", true)
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createBaseVNode("div", _hoisted_9, [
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
          title: "审核详情",
          width: "800px",
          "destroy-on-close": "",
          "close-on-click-modal": false
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_27, [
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
                  _cache[15] || (_cache[15] = createTextVNode(" 下载Word报告 ", -1))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(_component_el_button, {
                onClick: _cache[6] || (_cache[6] = ($event) => detailVisible.value = false)
              }, {
                default: withCtx(() => [..._cache[16] || (_cache[16] = [
                  createTextVNode("关闭", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            currentItem.value ? (openBlock(), createElementBlock("div", _hoisted_10, [
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("span", _hoisted_13, toDisplayString(currentItem.value.contractNo), 1),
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
                createBaseVNode("span", _hoisted_14, toDisplayString(currentItem.value.reviewTime), 1)
              ]),
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                class: "detail-descriptions"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "合同名称" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.title), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "合同类型" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.contractType), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "审核人" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.reviewer), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "审核时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(currentItem.value.reviewTime), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_15, [
                _cache[12] || (_cache[12] = createBaseVNode("h4", { class: "section-title" }, "审核结果", -1)),
                createBaseVNode("p", _hoisted_16, toDisplayString(currentItem.value.summary), 1)
              ]),
              currentItem.value.risks && currentItem.value.risks.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_17, [
                createBaseVNode("h4", _hoisted_18, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(warning_default))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" 发现的风险点 (" + toDisplayString(currentItem.value.risks.length) + ") ", 1)
                ]),
                createBaseVNode("div", _hoisted_19, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.risks, (risk, idx) => {
                    return openBlock(), createElementBlock("div", {
                      key: idx,
                      class: normalizeClass(["risk-item", risk.level])
                    }, [
                      createBaseVNode("div", _hoisted_20, [
                        createVNode(_component_el_tag, {
                          type: getRiskTagType(risk.level),
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(risk.level === "high" ? "高风险" : risk.level === "medium" ? "中风险" : "低风险"), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"]),
                        createBaseVNode("span", _hoisted_21, toDisplayString(risk.title), 1)
                      ]),
                      createBaseVNode("p", _hoisted_22, toDisplayString(risk.description), 1),
                      risk.suggestion ? (openBlock(), createElementBlock("div", _hoisted_23, [
                        _cache[13] || (_cache[13] = createBaseVNode("strong", null, "修改建议：", -1)),
                        createTextVNode(toDisplayString(risk.suggestion), 1)
                      ])) : createCommentVNode("", true)
                    ], 2);
                  }), 128))
                ])
              ])) : createCommentVNode("", true),
              currentItem.value.suggestions && currentItem.value.suggestions.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createBaseVNode("h4", _hoisted_25, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(edit_default))
                    ]),
                    _: 1
                  }),
                  _cache[14] || (_cache[14] = createTextVNode(" 修改建议 ", -1))
                ]),
                createBaseVNode("ul", _hoisted_26, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentItem.value.suggestions, (suggestion, idx) => {
                    return openBlock(), createElementBlock("li", { key: idx }, toDisplayString(suggestion), 1);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const history = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-43ff3c90"]]);
export {
  history as default
};
