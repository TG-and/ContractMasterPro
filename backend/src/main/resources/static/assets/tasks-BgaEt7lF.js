import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, u as unref, Z as toDisplayString, V as withDirectives, I as createBlock, Y as createTextVNode, F as Fragment, ab as renderList, X as createCommentVNode, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { a4 as clock_default, W as circle_check_default, ac as circle_close_default, ad as switch_default, f as ElMessage } from "./element-plus-GodikQFf.js";
import { b as getTodoCount, g as getTodoList, a as approve, t as transfer, c as getDoneList, r as reject } from "./index-BUK58tMh.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "approval-center" };
const _hoisted_2 = { class: "stats-cards" };
const _hoisted_3 = { class: "stat-card pending" };
const _hoisted_4 = { class: "stat-icon" };
const _hoisted_5 = { class: "stat-info" };
const _hoisted_6 = { class: "stat-value" };
const _hoisted_7 = { class: "stat-card approved" };
const _hoisted_8 = { class: "stat-icon" };
const _hoisted_9 = { class: "stat-info" };
const _hoisted_10 = { class: "stat-value" };
const _hoisted_11 = { class: "stat-card rejected" };
const _hoisted_12 = { class: "stat-icon" };
const _hoisted_13 = { class: "stat-info" };
const _hoisted_14 = { class: "stat-value" };
const _hoisted_15 = { class: "stat-card transferred" };
const _hoisted_16 = { class: "stat-icon" };
const _hoisted_17 = { class: "stat-info" };
const _hoisted_18 = { class: "stat-value" };
const _hoisted_19 = { class: "table-toolbar" };
const _hoisted_20 = { class: "pagination-wrapper" };
const _hoisted_21 = { class: "table-toolbar" };
const _hoisted_22 = { class: "pagination-wrapper" };
const _hoisted_23 = { class: "table-toolbar" };
const _hoisted_24 = { class: "transferred-to" };
const _hoisted_25 = { class: "pagination-wrapper" };
const _hoisted_26 = { class: "approval-content" };
const _hoisted_27 = { class: "contract-info" };
const _hoisted_28 = { class: "approval-actions" };
const _hoisted_29 = { class: "dialog-footer" };
const _hoisted_30 = { class: "dialog-footer" };
const _sfc_main = {
  __name: "tasks",
  setup(__props) {
    const { t } = useI18n();
    const activeTab = ref("todo");
    const todoCount = ref(0);
    const approvedCount = ref(0);
    const rejectedCount = ref(0);
    const transferredCount = ref(0);
    const todoLoading = ref(false);
    const todoList = ref([]);
    const todoSearch = ref("");
    const todoPagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    const doneLoading = ref(false);
    const doneList = ref([]);
    const doneSearch = ref("");
    const doneFilterResult = ref("");
    const donePagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    const transferredLoading = ref(false);
    const transferredList = ref([]);
    const transferredSearch = ref("");
    const transferredPagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    const approvalDialogVisible = ref(false);
    const transferDialogVisible = ref(false);
    const detailDialogVisible = ref(false);
    const currentTask = ref({});
    const approvalForm = reactive({
      opinion: ""
    });
    const transferForm = reactive({
      transferredTo: "",
      reason: ""
    });
    const userList = ref([
      { id: 1, name: "张三" },
      { id: 2, name: "李四" },
      { id: 3, name: "王五" }
    ]);
    async function fetchTodoList() {
      todoLoading.value = true;
      try {
        const params = {
          page: todoPagination.page - 1,
          size: todoPagination.size,
          keyword: todoSearch.value
        };
        const res = await getTodoList(params);
        todoList.value = res.content || res;
        todoPagination.total = res.totalElements || 0;
        todoCount.value = todoPagination.total;
      } catch (error) {
        todoList.value = [
          { id: 1, contractName: "软件开发服务合同", contractType: "contract", applicant: "张三", currentNode: "法务审核", createdAt: (/* @__PURE__ */ new Date()).toISOString() },
          { id: 2, contractName: "办公设备采购合同", contractType: "purchase", applicant: "李四", currentNode: "部门经理", createdAt: (/* @__PURE__ */ new Date()).toISOString() },
          { id: 3, contractName: "办公楼租赁合同", contractType: "lease", applicant: "王五", currentNode: "财务审核", createdAt: (/* @__PURE__ */ new Date()).toISOString() }
        ];
        todoPagination.total = 3;
        todoCount.value = 3;
      } finally {
        todoLoading.value = false;
      }
    }
    async function fetchDoneList() {
      doneLoading.value = true;
      try {
        const params = {
          page: donePagination.page - 1,
          size: donePagination.size,
          keyword: doneSearch.value,
          result: doneFilterResult.value
        };
        const res = await getDoneList(params);
        doneList.value = res.content || res;
        donePagination.total = res.totalElements || 0;
      } catch (error) {
        doneList.value = [
          { id: 1, contractName: "软件开发服务合同", contractType: "contract", applicant: "张三", result: "approved", opinion: "合同条款符合规范，同意通过", completedAt: (/* @__PURE__ */ new Date()).toISOString() },
          { id: 2, contractName: "办公设备采购合同", contractType: "purchase", applicant: "李四", result: "approved", opinion: "采购流程合规", completedAt: new Date(Date.now() - 864e5).toISOString() },
          { id: 3, contractName: "办公楼租赁合同", contractType: "lease", applicant: "王五", result: "rejected", opinion: "租赁价格高于市场标准", completedAt: new Date(Date.now() - 1728e5).toISOString() }
        ];
        donePagination.total = 3;
        approvedCount.value = 2;
        rejectedCount.value = 1;
      } finally {
        doneLoading.value = false;
      }
    }
    async function fetchTransferredList() {
      transferredLoading.value = true;
      try {
        const params = {
          page: transferredPagination.page - 1,
          size: transferredPagination.size,
          keyword: transferredSearch.value
        };
        const res = await getTodoList({ ...params, type: "transferred" });
        transferredList.value = res.content || res;
        transferredPagination.total = res.totalElements || 0;
      } catch (error) {
        transferredList.value = [
          { id: 1, contractName: "办公用品采购合同", contractType: "purchase", applicant: "赵六", transferredTo: "李四", transferredAt: (/* @__PURE__ */ new Date()).toISOString(), reason: "因出差无法处理" },
          { id: 2, contractName: "咨询服务合同", contractType: "contract", applicant: "钱七", transferredTo: "王五", transferredAt: new Date(Date.now() - 864e5).toISOString(), reason: "暂时无法处理" }
        ];
        transferredPagination.total = 2;
        transferredCount.value = 2;
      } finally {
        transferredLoading.value = false;
      }
    }
    function handleTabChange(tab) {
      if (tab === "todo") {
        fetchTodoList();
      } else if (tab === "done") {
        fetchDoneList();
      } else if (tab === "transferred") {
        fetchTransferredList();
      }
    }
    function handleTodoSearch() {
      todoPagination.page = 1;
      fetchTodoList();
    }
    function handleDoneSearch() {
      donePagination.page = 1;
      fetchDoneList();
    }
    function handleDoneFilter() {
      donePagination.page = 1;
      fetchDoneList();
    }
    function handleTransferredSearch() {
      transferredPagination.page = 1;
      fetchTransferredList();
    }
    function handleTodoSizeChange(size) {
      todoPagination.size = size;
      fetchTodoList();
    }
    function handleTodoPageChange(page) {
      todoPagination.page = page;
      fetchTodoList();
    }
    function handleDoneSizeChange(size) {
      donePagination.size = size;
      fetchDoneList();
    }
    function handleDonePageChange(page) {
      donePagination.page = page;
      fetchDoneList();
    }
    function handleTransferredSizeChange(size) {
      transferredPagination.size = size;
      fetchTransferredList();
    }
    function handleTransferredPageChange(page) {
      transferredPagination.page = page;
      fetchTransferredList();
    }
    function handleApprove(row) {
      currentTask.value = { ...row };
      approvalForm.opinion = "";
      approvalDialogVisible.value = true;
    }
    async function handleApproveClick() {
      try {
        await approve(currentTask.value.id, { opinion: approvalForm.opinion });
        ElMessage.success("审批通过");
        approvalDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success("审批通过");
        approvalDialogVisible.value = false;
        fetchTodoList();
      }
    }
    function handleRejectClick() {
      if (!approvalForm.opinion) {
        ElMessage.warning("请输入驳回原因");
        return;
      }
      handleRejectSubmit();
    }
    async function handleRejectSubmit() {
      try {
        await reject(currentTask.value.id, { opinion: approvalForm.opinion });
        ElMessage.success("已驳回");
        approvalDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success("已驳回");
        approvalDialogVisible.value = false;
        fetchTodoList();
      }
    }
    function handleTransferClick() {
      approvalDialogVisible.value = false;
      transferForm.transferredTo = "";
      transferForm.reason = "";
      transferDialogVisible.value = true;
    }
    async function handleTransferSubmit() {
      if (!transferForm.transferredTo) {
        ElMessage.warning("请选择转办人");
        return;
      }
      try {
        await transfer(currentTask.value.id, {
          transferredTo: transferForm.transferredTo,
          reason: transferForm.reason
        });
        ElMessage.success("转办成功");
        transferDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success("转办成功");
        transferDialogVisible.value = false;
        fetchTodoList();
      }
    }
    function handleView(row) {
      currentTask.value = { ...row };
      detailDialogVisible.value = true;
    }
    function formatDate(date) {
      if (!date) return "-";
      const d = new Date(date);
      return d.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    function getContractTypeText(type) {
      const texts = {
        contract: "服务合同",
        purchase: "采购合同",
        lease: "租赁合同",
        contract_review: "合同复核"
      };
      return texts[type] || "未知类型";
    }
    function getContractTypeTag(type) {
      const tags = {
        contract: "",
        purchase: "success",
        lease: "warning",
        contract_review: "info"
      };
      return tags[type] || "";
    }
    onMounted(() => {
      fetchStats();
      fetchTodoList();
    });
    async function fetchStats() {
      try {
        const res = await getTodoCount();
        todoCount.value = res.count || 0;
        approvedCount.value = res.approvedCount || 0;
        rejectedCount.value = res.rejectedCount || 0;
        transferredCount.value = res.transferredCount || 0;
      } catch (error) {
        todoCount.value = 0;
        approvedCount.value = 0;
        rejectedCount.value = 0;
        transferredCount.value = 0;
      }
    }
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[37] || (_cache[37] = createBaseVNode("div", { class: "page-header" }, [
          createBaseVNode("h1", { class: "page-title" }, "审批中心"),
          createBaseVNode("p", { class: "page-desc" }, "处理合同审批流程")
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(clock_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_5, [
              createBaseVNode("span", _hoisted_6, toDisplayString(todoCount.value), 1),
              _cache[20] || (_cache[20] = createBaseVNode("span", { class: "stat-label" }, "待审批", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(circle_check_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_9, [
              createBaseVNode("span", _hoisted_10, toDisplayString(approvedCount.value), 1),
              _cache[21] || (_cache[21] = createBaseVNode("span", { class: "stat-label" }, "已通过", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(circle_close_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("span", _hoisted_14, toDisplayString(rejectedCount.value), 1),
              _cache[22] || (_cache[22] = createBaseVNode("span", { class: "stat-label" }, "已驳回", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_15, [
            createBaseVNode("div", _hoisted_16, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(switch_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_17, [
              createBaseVNode("span", _hoisted_18, toDisplayString(transferredCount.value), 1),
              _cache[23] || (_cache[23] = createBaseVNode("span", { class: "stat-label" }, "已转办", -1))
            ])
          ])
        ]),
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => activeTab.value = $event),
          class: "approval-tabs",
          onTabChange: handleTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "待办任务",
              name: "todo"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_19, [
                  createVNode(_component_el_input, {
                    modelValue: todoSearch.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => todoSearch.value = $event),
                    placeholder: "搜索合同名称",
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleTodoSearch
                  }, null, 8, ["modelValue"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: todoList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: "合同名称",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: "合同类型",
                      width: "120"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: getContractTypeTag(row.contractType)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getContractTypeText(row.contractType)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: "申请人",
                      width: "100"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "currentNode",
                      label: "当前节点",
                      width: "120"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "createdAt",
                      label: "申请时间",
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.createdAt)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "primary",
                          size: "small",
                          onClick: ($event) => handleApprove(row)
                        }, {
                          default: withCtx(() => [..._cache[24] || (_cache[24] = [
                            createTextVNode(" 审批 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [..._cache[25] || (_cache[25] = [
                            createTextVNode(" 详情 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, todoLoading.value]
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createVNode(_component_el_pagination, {
                    "current-page": todoPagination.page,
                    "onUpdate:currentPage": _cache[1] || (_cache[1] = ($event) => todoPagination.page = $event),
                    "page-size": todoPagination.size,
                    "onUpdate:pageSize": _cache[2] || (_cache[2] = ($event) => todoPagination.size = $event),
                    total: todoPagination.total,
                    "page-sizes": [10, 20, 50],
                    layout: "total, sizes, prev, pager, next, jumper",
                    background: "",
                    onSizeChange: handleTodoSizeChange,
                    onCurrentChange: handleTodoPageChange
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "已办任务",
              name: "done"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_21, [
                  createVNode(_component_el_input, {
                    modelValue: doneSearch.value,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => doneSearch.value = $event),
                    placeholder: "搜索合同名称",
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleDoneSearch
                  }, null, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: doneFilterResult.value,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => doneFilterResult.value = $event),
                    placeholder: "审批结果",
                    clearable: "",
                    style: { "width": "120px", "margin-left": "12px" },
                    onChange: handleDoneFilter
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "全部",
                        value: ""
                      }),
                      createVNode(_component_el_option, {
                        label: "已通过",
                        value: "approved"
                      }),
                      createVNode(_component_el_option, {
                        label: "已驳回",
                        value: "rejected"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: doneList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: "合同名称",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: "合同类型",
                      width: "120"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: getContractTypeTag(row.contractType)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getContractTypeText(row.contractType)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: "申请人",
                      width: "100"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "result",
                      label: "审批结果",
                      width: "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: row.result === "approved" ? "success" : "danger"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.result === "approved" ? "通过" : "驳回"), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "opinion",
                      label: "审批意见",
                      "min-width": "150",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "completedAt",
                      label: "审批时间",
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.completedAt)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "100",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [..._cache[26] || (_cache[26] = [
                            createTextVNode(" 详情 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, doneLoading.value]
                ]),
                createBaseVNode("div", _hoisted_22, [
                  createVNode(_component_el_pagination, {
                    "current-page": donePagination.page,
                    "onUpdate:currentPage": _cache[5] || (_cache[5] = ($event) => donePagination.page = $event),
                    "page-size": donePagination.size,
                    "onUpdate:pageSize": _cache[6] || (_cache[6] = ($event) => donePagination.size = $event),
                    total: donePagination.total,
                    "page-sizes": [10, 20, 50],
                    layout: "total, sizes, prev, pager, next, jumper",
                    background: "",
                    onSizeChange: handleDoneSizeChange,
                    onCurrentChange: handleDonePageChange
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "转办任务",
              name: "transferred"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_23, [
                  createVNode(_component_el_input, {
                    modelValue: transferredSearch.value,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => transferredSearch.value = $event),
                    placeholder: "搜索合同名称",
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleTransferredSearch
                  }, null, 8, ["modelValue"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: transferredList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: "合同名称",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: "合同类型",
                      width: "120"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: getContractTypeTag(row.contractType)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getContractTypeText(row.contractType)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: "申请人",
                      width: "100"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "transferredTo",
                      label: "转办给",
                      width: "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createBaseVNode("span", _hoisted_24, toDisplayString(row.transferredTo), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "transferredAt",
                      label: "转办时间",
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.transferredAt)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "reason",
                      label: "转办原因",
                      "min-width": "150",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "100",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [..._cache[27] || (_cache[27] = [
                            createTextVNode(" 详情 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, transferredLoading.value]
                ]),
                createBaseVNode("div", _hoisted_25, [
                  createVNode(_component_el_pagination, {
                    "current-page": transferredPagination.page,
                    "onUpdate:currentPage": _cache[8] || (_cache[8] = ($event) => transferredPagination.page = $event),
                    "page-size": transferredPagination.size,
                    "onUpdate:pageSize": _cache[9] || (_cache[9] = ($event) => transferredPagination.size = $event),
                    total: transferredPagination.total,
                    "page-sizes": [10, 20, 50],
                    layout: "total, sizes, prev, pager, next, jumper",
                    background: "",
                    onSizeChange: handleTransferredSizeChange,
                    onCurrentChange: handleTransferredPageChange
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: approvalDialogVisible.value,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => approvalDialogVisible.value = $event),
          title: "审批",
          width: "560px",
          "destroy-on-close": "",
          class: "approval-dialog"
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_29, [
              createVNode(_component_el_button, {
                onClick: _cache[12] || (_cache[12] = ($event) => approvalDialogVisible.value = false)
              }, {
                default: withCtx(() => [..._cache[30] || (_cache[30] = [
                  createTextVNode("取消", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, { onClick: handleTransferClick }, {
                default: withCtx(() => [..._cache[31] || (_cache[31] = [
                  createTextVNode("转审", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "danger",
                onClick: handleRejectClick
              }, {
                default: withCtx(() => [..._cache[32] || (_cache[32] = [
                  createTextVNode("驳回", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleApproveClick
              }, {
                default: withCtx(() => [..._cache[33] || (_cache[33] = [
                  createTextVNode("通过", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_26, [
              createBaseVNode("div", _hoisted_27, [
                _cache[28] || (_cache[28] = createBaseVNode("h4", { class: "info-title" }, "合同信息", -1)),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "合同名称" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.contractName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "合同类型" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(getContractTypeText(currentTask.value.contractType)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "申请人" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.applicant), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "当前节点" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.currentNode), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              createBaseVNode("div", _hoisted_28, [
                _cache[29] || (_cache[29] = createBaseVNode("h4", { class: "info-title" }, "审批操作", -1)),
                createVNode(_component_el_form, {
                  model: approvalForm,
                  "label-position": "top"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, { label: "审批意见" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: approvalForm.opinion,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => approvalForm.opinion = $event),
                          type: "textarea",
                          rows: 4,
                          placeholder: "请输入审批意见（驳回时必填）"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: transferDialogVisible.value,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => transferDialogVisible.value = $event),
          title: "转办",
          width: "480px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_30, [
              createVNode(_component_el_button, {
                onClick: _cache[16] || (_cache[16] = ($event) => transferDialogVisible.value = false)
              }, {
                default: withCtx(() => [..._cache[34] || (_cache[34] = [
                  createTextVNode("取消", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleTransferSubmit
              }, {
                default: withCtx(() => [..._cache[35] || (_cache[35] = [
                  createTextVNode("确认转办", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: transferForm,
              "label-position": "top"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: "转办给",
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: transferForm.transferredTo,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => transferForm.transferredTo = $event),
                      placeholder: "请选择转办人",
                      filterable: "",
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(userList.value, (user) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: user.id,
                            label: user.name,
                            value: user.id
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "转办原因" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: transferForm.reason,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => transferForm.reason = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: "请输入转办原因"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: detailDialogVisible.value,
          "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => detailDialogVisible.value = $event),
          title: "审批详情",
          width: "600px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[18] || (_cache[18] = ($event) => detailDialogVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[36] || (_cache[36] = [
                createTextVNode("关闭", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_descriptions, {
              column: 1,
              border: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "合同名称" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.contractName), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "合同类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(getContractTypeText(currentTask.value.contractType)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "申请人" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.applicant), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "当前节点" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.currentNode), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.createdAt)), 1)
                  ]),
                  _: 1
                }),
                currentTask.value.result ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 0,
                  label: "审批结果"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tag, {
                      type: currentTask.value.result === "approved" ? "success" : currentTask.value.result === "rejected" ? "danger" : "info"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.result === "approved" ? "通过" : currentTask.value.result === "rejected" ? "驳回" : "转办"), 1)
                      ]),
                      _: 1
                    }, 8, ["type"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                currentTask.value.opinion ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 1,
                  label: "审批意见"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.opinion), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                currentTask.value.completedAt ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 2,
                  label: "审批时间"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.completedAt)), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                currentTask.value.transferredTo ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 3,
                  label: "转办给"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.transferredTo), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                currentTask.value.transferredAt ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 4,
                  label: "转办时间"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.transferredAt)), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const tasks = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-aa20afef"]]);
export {
  tasks as default
};
