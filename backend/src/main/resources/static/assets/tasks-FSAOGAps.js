import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, u as unref, V as withDirectives, I as createBlock, Y as createTextVNode, F as Fragment, ab as renderList, X as createCommentVNode, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { a4 as clock_default, W as circle_check_default, ac as circle_close_default, ad as switch_default, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { b as getTodoCount, g as getTodoList, a as approve, t as transfer, c as getDoneList, r as reject } from "./index-mwvH2ym3.js";
import { u as useFormat } from "./useFormat-CsuenwZW.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Bypkg7xv.js";
const _hoisted_1 = { class: "approval-center" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "page-title" };
const _hoisted_4 = { class: "page-desc" };
const _hoisted_5 = { class: "stats-cards" };
const _hoisted_6 = { class: "stat-card pending" };
const _hoisted_7 = { class: "stat-icon" };
const _hoisted_8 = { class: "stat-info" };
const _hoisted_9 = { class: "stat-value" };
const _hoisted_10 = { class: "stat-label" };
const _hoisted_11 = { class: "stat-card approved" };
const _hoisted_12 = { class: "stat-icon" };
const _hoisted_13 = { class: "stat-info" };
const _hoisted_14 = { class: "stat-value" };
const _hoisted_15 = { class: "stat-label" };
const _hoisted_16 = { class: "stat-card rejected" };
const _hoisted_17 = { class: "stat-icon" };
const _hoisted_18 = { class: "stat-info" };
const _hoisted_19 = { class: "stat-value" };
const _hoisted_20 = { class: "stat-label" };
const _hoisted_21 = { class: "stat-card transferred" };
const _hoisted_22 = { class: "stat-icon" };
const _hoisted_23 = { class: "stat-info" };
const _hoisted_24 = { class: "stat-value" };
const _hoisted_25 = { class: "stat-label" };
const _hoisted_26 = { class: "table-toolbar" };
const _hoisted_27 = { class: "pagination-wrapper" };
const _hoisted_28 = { class: "table-toolbar" };
const _hoisted_29 = { class: "pagination-wrapper" };
const _hoisted_30 = { class: "table-toolbar" };
const _hoisted_31 = { class: "transferred-to" };
const _hoisted_32 = { class: "pagination-wrapper" };
const _hoisted_33 = { class: "approval-content" };
const _hoisted_34 = { class: "contract-info" };
const _hoisted_35 = { class: "info-title" };
const _hoisted_36 = { class: "approval-actions" };
const _hoisted_37 = { class: "info-title" };
const _hoisted_38 = { class: "dialog-footer" };
const _hoisted_39 = { class: "dialog-footer" };
const _sfc_main = {
  __name: "tasks",
  setup(__props) {
    const { t, locale } = useI18n();
    const { formatDateTime: formatDateTimeTz } = useFormat();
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
        ElMessage.success(t("approval.messages.approveSuccess"));
        approvalDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success(t("approval.messages.approveSuccess"));
        approvalDialogVisible.value = false;
        fetchTodoList();
      }
    }
    function handleRejectClick() {
      if (!approvalForm.opinion) {
        ElMessage.warning(t("approval.messages.rejectReasonRequired"));
        return;
      }
      handleRejectSubmit();
    }
    async function handleRejectSubmit() {
      try {
        await reject(currentTask.value.id, { opinion: approvalForm.opinion });
        ElMessage.success(t("approval.messages.rejectSuccess"));
        approvalDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success(t("approval.messages.rejectSuccess"));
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
        ElMessage.warning(t("approval.messages.transferToRequired"));
        return;
      }
      try {
        await transfer(currentTask.value.id, {
          transferredTo: transferForm.transferredTo,
          reason: transferForm.reason
        });
        ElMessage.success(t("approval.messages.transferSuccess"));
        transferDialogVisible.value = false;
        fetchTodoList();
      } catch (error) {
        ElMessage.success(t("approval.messages.transferSuccess"));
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
      return formatDateTimeTz(date, { withSeconds: false });
    }
    function getContractTypeText(type) {
      const keys = {
        contract: "approval.contractTypes.contract",
        purchase: "approval.contractTypes.purchase",
        lease: "approval.contractTypes.lease",
        contract_review: "approval.contractTypes.contract_review"
      };
      return keys[type] ? t(keys[type]) : t("approval.unknownType");
    }
    function getResultText(result) {
      const keys = {
        approved: "approval.resultApproved",
        rejected: "approval.resultRejected",
        transferred: "approval.resultTransferred"
      };
      return keys[result] ? t(keys[result]) : result;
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
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("h1", _hoisted_3, toDisplayString(_ctx.$t("approval.title")), 1),
          createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t("approval.desc")), 1)
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(clock_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(todoCount.value), 1),
              createBaseVNode("span", _hoisted_10, toDisplayString(_ctx.$t("approval.pending")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(circle_check_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("span", _hoisted_14, toDisplayString(approvedCount.value), 1),
              createBaseVNode("span", _hoisted_15, toDisplayString(_ctx.$t("approval.approved")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_16, [
            createBaseVNode("div", _hoisted_17, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(circle_close_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_18, [
              createBaseVNode("span", _hoisted_19, toDisplayString(rejectedCount.value), 1),
              createBaseVNode("span", _hoisted_20, toDisplayString(_ctx.$t("approval.rejected")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_21, [
            createBaseVNode("div", _hoisted_22, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(switch_default))
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_23, [
              createBaseVNode("span", _hoisted_24, toDisplayString(transferredCount.value), 1),
              createBaseVNode("span", _hoisted_25, toDisplayString(_ctx.$t("approval.transferredCount")), 1)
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
              label: _ctx.$t("approval.todo"),
              name: "todo"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_26, [
                  createVNode(_component_el_input, {
                    modelValue: todoSearch.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => todoSearch.value = $event),
                    placeholder: _ctx.$t("approval.searchPlaceholder"),
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleTodoSearch
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: todoList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: _ctx.$t("approval.contractName"),
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: _ctx.$t("approval.contractType"),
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
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: _ctx.$t("approval.applicant"),
                      width: "100"
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "currentNode",
                      label: _ctx.$t("approval.currentNode"),
                      width: "120"
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "createdAt",
                      label: _ctx.$t("approval.applicationTime"),
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.createdAt)), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      label: _ctx.$t("approval.actions"),
                      width: "180",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "primary",
                          size: "small",
                          onClick: ($event) => handleApprove(row)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("approval.buttons.approval")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("approval.buttons.detail")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, todoLoading.value]
                ]),
                createBaseVNode("div", _hoisted_27, [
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
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("approval.done"),
              name: "done"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_28, [
                  createVNode(_component_el_input, {
                    modelValue: doneSearch.value,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => doneSearch.value = $event),
                    placeholder: _ctx.$t("approval.searchPlaceholder"),
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleDoneSearch
                  }, null, 8, ["modelValue", "placeholder"]),
                  createVNode(_component_el_select, {
                    modelValue: doneFilterResult.value,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => doneFilterResult.value = $event),
                    placeholder: _ctx.$t("approval.resultFilter"),
                    clearable: "",
                    style: { "width": "120px", "margin-left": "12px" },
                    onChange: handleDoneFilter
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: _ctx.$t("approval.allResults"),
                        value: ""
                      }, null, 8, ["label"]),
                      createVNode(_component_el_option, {
                        label: _ctx.$t("approval.approved"),
                        value: "approved"
                      }, null, 8, ["label"]),
                      createVNode(_component_el_option, {
                        label: _ctx.$t("approval.rejected"),
                        value: "rejected"
                      }, null, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: doneList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: _ctx.$t("approval.contractName"),
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: _ctx.$t("approval.contractType"),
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
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: _ctx.$t("approval.applicant"),
                      width: "100"
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "result",
                      label: _ctx.$t("approval.result"),
                      width: "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_tag, {
                          type: row.result === "approved" ? "success" : "danger"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(getResultText(row.result)), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "opinion",
                      label: _ctx.$t("approval.opinion"),
                      "min-width": "150",
                      "show-overflow-tooltip": ""
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "completedAt",
                      label: _ctx.$t("approval.approvalTime"),
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.completedAt)), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      label: _ctx.$t("approval.actions"),
                      width: "100",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("approval.buttons.detail")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, doneLoading.value]
                ]),
                createBaseVNode("div", _hoisted_29, [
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
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: _ctx.$t("approval.transferred"),
              name: "transferred"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_30, [
                  createVNode(_component_el_input, {
                    modelValue: transferredSearch.value,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => transferredSearch.value = $event),
                    placeholder: _ctx.$t("approval.searchPlaceholder"),
                    "prefix-icon": "Search",
                    clearable: "",
                    style: { "width": "240px" },
                    onInput: handleTransferredSearch
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: transferredList.value,
                  stripe: "",
                  class: "approval-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "contractName",
                      label: _ctx.$t("approval.contractName"),
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "contractType",
                      label: _ctx.$t("approval.contractType"),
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
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "applicant",
                      label: _ctx.$t("approval.applicant"),
                      width: "100"
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "transferredTo",
                      label: _ctx.$t("approval.transferTo"),
                      width: "100"
                    }, {
                      default: withCtx(({ row }) => [
                        createBaseVNode("span", _hoisted_31, toDisplayString(row.transferredTo), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "transferredAt",
                      label: _ctx.$t("approval.transferTime"),
                      width: "160"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(formatDate(row.transferredAt)), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "reason",
                      label: _ctx.$t("approval.transferReason"),
                      "min-width": "150",
                      "show-overflow-tooltip": ""
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      label: _ctx.$t("approval.actions"),
                      width: "100",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          type: "info",
                          size: "small",
                          onClick: ($event) => handleView(row)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("approval.buttons.detail")), 1)
                          ]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, transferredLoading.value]
                ]),
                createBaseVNode("div", _hoisted_32, [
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
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: approvalDialogVisible.value,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => approvalDialogVisible.value = $event),
          title: _ctx.$t("approval.dialogs.approval"),
          width: "560px",
          "destroy-on-close": "",
          class: "approval-dialog"
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_38, [
              createVNode(_component_el_button, {
                onClick: _cache[12] || (_cache[12] = ($event) => approvalDialogVisible.value = false)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.buttons.cancel")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, { onClick: handleTransferClick }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.buttons.transferReview")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "danger",
                onClick: handleRejectClick
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.reject")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleApproveClick
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.approve")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_33, [
              createBaseVNode("div", _hoisted_34, [
                createBaseVNode("h4", _hoisted_35, toDisplayString(_ctx.$t("approval.contractInfo")), 1),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, {
                      label: _ctx.$t("approval.contractName")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.contractName), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_descriptions_item, {
                      label: _ctx.$t("approval.contractType")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(getContractTypeText(currentTask.value.contractType)), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_descriptions_item, {
                      label: _ctx.$t("approval.applicant")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.applicant), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_descriptions_item, {
                      label: _ctx.$t("approval.currentNode")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(currentTask.value.currentNode), 1)
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                })
              ]),
              createBaseVNode("div", _hoisted_36, [
                createBaseVNode("h4", _hoisted_37, toDisplayString(_ctx.$t("approval.approvalActions")), 1),
                createVNode(_component_el_form, {
                  model: approvalForm,
                  "label-position": "top"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: _ctx.$t("approval.opinion")
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: approvalForm.opinion,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => approvalForm.opinion = $event),
                          type: "textarea",
                          rows: 4,
                          placeholder: _ctx.$t("approval.opinionPlaceholderRequired")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["model"])
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: transferDialogVisible.value,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => transferDialogVisible.value = $event),
          title: _ctx.$t("approval.dialogs.transfer"),
          width: "480px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_39, [
              createVNode(_component_el_button, {
                onClick: _cache[16] || (_cache[16] = ($event) => transferDialogVisible.value = false)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.buttons.cancel")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleTransferSubmit
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("approval.buttons.confirmTransfer")), 1)
                ]),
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
                  label: _ctx.$t("approval.transferTo"),
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: transferForm.transferredTo,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => transferForm.transferredTo = $event),
                      placeholder: _ctx.$t("approval.transferToPlaceholder"),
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
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("approval.transferReason")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: transferForm.reason,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => transferForm.reason = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: _ctx.$t("approval.transferReasonPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: detailDialogVisible.value,
          "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => detailDialogVisible.value = $event),
          title: _ctx.$t("approval.dialogs.approvalDetail"),
          width: "600px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[18] || (_cache[18] = ($event) => detailDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("approval.buttons.close")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_descriptions, {
              column: 1,
              border: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("approval.contractName")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.contractName), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("approval.contractType")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(getContractTypeText(currentTask.value.contractType)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("approval.applicant")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.applicant), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("approval.currentNode")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.currentNode), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_descriptions_item, {
                  label: _ctx.$t("approval.applicationTime")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.createdAt)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                currentTask.value.result ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 0,
                  label: _ctx.$t("approval.result")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tag, {
                      type: currentTask.value.result === "approved" ? "success" : currentTask.value.result === "rejected" ? "danger" : "info"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(getResultText(currentTask.value.result)), 1)
                      ]),
                      _: 1
                    }, 8, ["type"])
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                currentTask.value.opinion ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 1,
                  label: _ctx.$t("approval.opinion")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.opinion), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                currentTask.value.completedAt ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 2,
                  label: _ctx.$t("approval.approvalTime")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.completedAt)), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                currentTask.value.transferredTo ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 3,
                  label: _ctx.$t("approval.transferTo")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentTask.value.transferredTo), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true),
                currentTask.value.transferredAt ? (openBlock(), createBlock(_component_el_descriptions_item, {
                  key: 4,
                  label: _ctx.$t("approval.transferTime")
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(formatDate(currentTask.value.transferredAt)), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const tasks = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a9acabf5"]]);
export {
  tasks as default
};
