import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, V as withDirectives, I as createBlock, F as Fragment, ab as renderList, r as ref, c as computed, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { R as getApprovalMatrixRules, S as updateApprovalMatrixStatus, V as deleteApprovalMatrixRule, X as updateApprovalMatrixRule, Y as createApprovalMatrixRule } from "./index-DIe86H0c.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "approval-matrix" };
const _hoisted_2 = { class: "approval-matrix__header" };
const _hoisted_3 = { class: "approval-matrix__title" };
const _hoisted_4 = { class: "approval-matrix__desc" };
const _hoisted_5 = { class: "approval-matrix__actions" };
const _hoisted_6 = { class: "approval-matrix__conditions" };
const _hoisted_7 = { class: "approval-matrix__tip" };
const _hoisted_8 = {
  class: "approval-matrix__nodes",
  "data-testid": "approval-matrix-nodes"
};
const _hoisted_9 = { class: "approval-matrix__seq" };
const _sfc_main = {
  __name: "ApprovalMatrixManager",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const list = ref([]);
    const loading = ref(false);
    const saving = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const formRef = ref(null);
    const emptyNode = () => ({ approverType: "ROLE", approverValue: "", displayName: "" });
    const form = reactive({
      name: "",
      bizType: "",
      deptId: null,
      amountMin: null,
      amountMax: null,
      jurisdiction: "",
      priority: 100,
      status: 1,
      description: "",
      nodes: [emptyNode()]
    });
    const rules = computed(() => ({
      name: [{ required: true, message: t("approvalMatrix.nameRequired"), trigger: "blur" }],
      amountMax: [
        {
          validator: (rule, value, callback) => {
            if (form.amountMin != null && value != null && Number(form.amountMin) > Number(value)) {
              callback(new Error(t("approvalMatrix.amountRangeInvalid")));
            } else {
              callback();
            }
          },
          trigger: "change"
        }
      ]
    }));
    async function load() {
      loading.value = true;
      try {
        const data = await getApprovalMatrixRules();
        list.value = Array.isArray(data) ? data : data && data.content || [];
      } catch (e) {
        ElMessage.error(t("approvalMatrix.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    function resetForm() {
      form.name = "";
      form.bizType = "";
      form.deptId = null;
      form.amountMin = null;
      form.amountMax = null;
      form.jurisdiction = "";
      form.priority = 100;
      form.status = 1;
      form.description = "";
      form.nodes = [emptyNode()];
    }
    function openCreate() {
      isEdit.value = false;
      editingId.value = null;
      resetForm();
      dialogVisible.value = true;
    }
    function openEdit(row) {
      isEdit.value = true;
      editingId.value = row.id;
      form.name = row.name || "";
      form.bizType = row.bizType || "";
      form.deptId = row.deptId != null ? Number(row.deptId) : null;
      form.amountMin = row.amountMin != null ? Number(row.amountMin) : null;
      form.amountMax = row.amountMax != null ? Number(row.amountMax) : null;
      form.jurisdiction = row.jurisdiction || "";
      form.priority = row.priority != null ? Number(row.priority) : 100;
      form.status = row.status != null ? Number(row.status) : 1;
      form.description = row.description || "";
      form.nodes = (row.nodes || []).map((node) => ({
        approverType: node.approverType || "ROLE",
        approverValue: node.approverValue || "",
        displayName: node.displayName || ""
      }));
      if (form.nodes.length === 0) {
        form.nodes = [emptyNode()];
      }
      dialogVisible.value = true;
    }
    function addNode() {
      form.nodes.push(emptyNode());
    }
    function removeNode(index) {
      if (form.nodes.length <= 1) {
        ElMessage.warning(t("approvalMatrix.atLeastOneNode"));
        return;
      }
      form.nodes.splice(index, 1);
    }
    function moveNode(index, delta) {
      const target = index + delta;
      if (target < 0 || target >= form.nodes.length) return;
      const [node] = form.nodes.splice(index, 1);
      form.nodes.splice(target, 0, node);
    }
    function validateNodes() {
      if (!form.nodes.length) {
        ElMessage.warning(t("approvalMatrix.atLeastOneNode"));
        return false;
      }
      for (const node of form.nodes) {
        if (node.approverType !== "DEPT_LEADER" && (!node.approverValue || !node.approverValue.trim())) {
          ElMessage.warning(t("approvalMatrix.approverValueRequired"));
          return false;
        }
      }
      return true;
    }
    function buildPayload() {
      return {
        name: form.name.trim(),
        bizType: form.bizType ? form.bizType.trim() : null,
        deptId: form.deptId || null,
        amountMin: form.amountMin,
        amountMax: form.amountMax,
        jurisdiction: form.jurisdiction ? form.jurisdiction.trim() : null,
        priority: form.priority == null ? 100 : form.priority,
        status: form.status,
        description: form.description ? form.description.trim() : null,
        nodes: form.nodes.map((node, index) => ({
          seq: index + 1,
          approverType: node.approverType,
          approverValue: node.approverValue ? node.approverValue.trim() : null,
          displayName: node.displayName ? node.displayName.trim() : null
        }))
      };
    }
    async function submit() {
      if (saving.value || !formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      if (!validateNodes()) return;
      saving.value = true;
      try {
        const payload = buildPayload();
        if (isEdit.value) {
          await updateApprovalMatrixRule(editingId.value, payload);
          ElMessage.success(t("approvalMatrix.updateSuccess"));
        } else {
          await createApprovalMatrixRule(payload);
          ElMessage.success(t("approvalMatrix.createSuccess"));
        }
        dialogVisible.value = false;
        await load();
      } catch (e) {
      } finally {
        saving.value = false;
      }
    }
    async function toggleStatus(row, enabled) {
      try {
        await updateApprovalMatrixStatus(row.id, enabled ? 1 : 0);
        row.status = enabled ? 1 : 0;
        ElMessage.success(t("approvalMatrix.statusUpdateSuccess"));
      } catch (e) {
        await load();
      }
    }
    async function remove(row) {
      try {
        await ElMessageBox.confirm(
          t("approvalMatrix.deleteConfirm", { name: row.name }),
          t("common.warning"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteApprovalMatrixRule(row.id);
        ElMessage.success(t("approvalMatrix.deleteSuccess"));
        await load();
      } catch (e) {
      }
    }
    function amountText(row) {
      if (row.amountMin == null && row.amountMax == null) {
        return t("approvalMatrix.anyAmount");
      }
      const min = row.amountMin == null ? t("approvalMatrix.unlimited") : row.amountMin;
      const max = row.amountMax == null ? t("approvalMatrix.unlimited") : row.amountMax;
      return `${min} ~ ${max}`;
    }
    onMounted(load);
    __expose({ load });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_col = resolveComponent("el-col");
      const _component_el_row = resolveComponent("el-row");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", null, [
            createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("approvalMatrix.title")), 1),
            createBaseVNode("p", _hoisted_4, toDisplayString(unref(t)("approvalMatrix.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createVNode(_component_el_button, {
              icon: unref(refresh_default),
              onClick: load
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.refresh")), 1)
              ]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(plus_default),
              "data-testid": "approval-matrix-add",
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("approvalMatrix.add")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: list.value,
          border: "",
          stripe: "",
          "data-testid": "approval-matrix-table"
        }, {
          empty: withCtx(() => [
            createTextVNode(toDisplayString(unref(t)("common.noData")), 1)
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "name",
              label: unref(t)("approvalMatrix.name"),
              "min-width": "160",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("approvalMatrix.condition"),
              "min-width": "280"
            }, {
              default: withCtx(({ row }) => [
                createBaseVNode("div", _hoisted_6, [
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.bizType || unref(t)("approvalMatrix.anyBizType")), 1)
                    ]),
                    _: 2
                  }, 1024),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(amountText(row)), 1)
                    ]),
                    _: 2
                  }, 1024),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.deptId != null ? unref(t)("approvalMatrix.deptSummary", { id: row.deptId }) : unref(t)("approvalMatrix.anyDept")), 1)
                    ]),
                    _: 2
                  }, 1024),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.jurisdiction || unref(t)("approvalMatrix.anyJurisdiction")), 1)
                    ]),
                    _: 2
                  }, 1024)
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "priority",
              label: unref(t)("approvalMatrix.priority"),
              width: "110",
              align: "center"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("approvalMatrix.nodeCount"),
              width: "100",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString((row.nodes || []).length), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.status"),
              width: "120",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_switch, {
                  "model-value": row.status === 1,
                  "data-testid": `approval-matrix-status-${row.id}`,
                  onChange: ($event) => toggleStatus(row, $event)
                }, null, 8, ["model-value", "data-testid", "onChange"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.actions"),
              width: "160",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: ($event) => openEdit(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("common.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "danger",
                  onClick: ($event) => remove(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("common.delete")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.value]
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? unref(t)("approvalMatrix.edit") : unref(t)("approvalMatrix.add"),
          width: "860px",
          "data-testid": "approval-matrix-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[9] || (_cache[9] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
              "data-testid": "approval-matrix-submit",
              onClick: submit
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "formRef",
              ref: formRef,
              model: form,
              rules: rules.value,
              "label-width": "120px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.name"),
                          prop: "name"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.name,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.name = $event),
                              placeholder: unref(t)("approvalMatrix.namePlaceholder"),
                              maxlength: "200"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.bizType"),
                          prop: "bizType"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.bizType,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.bizType = $event),
                              placeholder: unref(t)("approvalMatrix.bizTypePlaceholder"),
                              maxlength: "100"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.deptId"),
                          prop: "deptId"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: form.deptId,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.deptId = $event),
                              min: 1,
                              controls: false,
                              placeholder: unref(t)("approvalMatrix.deptPlaceholder"),
                              style: { "width": "100%" }
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.jurisdiction"),
                          prop: "jurisdiction"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.jurisdiction,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.jurisdiction = $event),
                              placeholder: unref(t)("approvalMatrix.jurisdictionPlaceholder"),
                              maxlength: "100"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.amountMin"),
                          prop: "amountMin"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: form.amountMin,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.amountMin = $event),
                              min: 0,
                              precision: 2,
                              controls: false,
                              style: { "width": "100%" }
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.amountMax"),
                          prop: "amountMax"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: form.amountMax,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.amountMax = $event),
                              min: 0,
                              precision: 2,
                              controls: false,
                              style: { "width": "100%" }
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("approvalMatrix.priority"),
                          prop: "priority"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: form.priority,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.priority = $event),
                              min: 0,
                              max: 9999,
                              controls: false,
                              style: { "width": "100%" }
                            }, null, 8, ["modelValue"]),
                            createBaseVNode("span", _hoisted_7, toDisplayString(unref(t)("approvalMatrix.priorityTip")), 1)
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("common.status"),
                          prop: "status"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_switch, {
                              modelValue: form.status,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.status = $event),
                              "active-value": 1,
                              "inactive-value": 0
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: unref(t)("common.description"),
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 2,
                      maxlength: "500"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_divider, { "content-position": "left" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("approvalMatrix.nodes")), 1)
                  ]),
                  _: 1
                }),
                createBaseVNode("div", _hoisted_8, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(form.nodes, (node, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: "approval-matrix__node-row"
                    }, [
                      createBaseVNode("span", _hoisted_9, toDisplayString(index + 1), 1),
                      createVNode(_component_el_select, {
                        modelValue: node.approverType,
                        "onUpdate:modelValue": ($event) => node.approverType = $event,
                        style: { "width": "150px" }
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: unref(t)("approvalMatrix.typeRole"),
                            value: "ROLE"
                          }, null, 8, ["label"]),
                          createVNode(_component_el_option, {
                            label: unref(t)("approvalMatrix.typeUser"),
                            value: "USER"
                          }, null, 8, ["label"]),
                          createVNode(_component_el_option, {
                            label: unref(t)("approvalMatrix.typeDeptLeader"),
                            value: "DEPT_LEADER"
                          }, null, 8, ["label"])
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_el_input, {
                        modelValue: node.approverValue,
                        "onUpdate:modelValue": ($event) => node.approverValue = $event,
                        class: "approval-matrix__node-value",
                        placeholder: node.approverType === "DEPT_LEADER" ? unref(t)("approvalMatrix.deptPlaceholder") : unref(t)("approvalMatrix.approverValuePlaceholder"),
                        maxlength: "100"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode(_component_el_input, {
                        modelValue: node.displayName,
                        "onUpdate:modelValue": ($event) => node.displayName = $event,
                        style: { "width": "160px" },
                        placeholder: unref(t)("approvalMatrix.displayNamePlaceholder"),
                        maxlength: "200"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode(_component_el_button, {
                        link: "",
                        disabled: index === 0,
                        onClick: ($event) => moveNode(index, -1)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("approvalMatrix.moveUp")), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "onClick"]),
                      createVNode(_component_el_button, {
                        link: "",
                        disabled: index === form.nodes.length - 1,
                        onClick: ($event) => moveNode(index, 1)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("approvalMatrix.moveDown")), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "onClick"]),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "danger",
                        onClick: ($event) => removeNode(index)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("common.delete")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ]);
                  }), 128)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    icon: unref(plus_default),
                    "data-testid": "approval-matrix-add-node",
                    onClick: addNode
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("approvalMatrix.addNode")), 1)
                    ]),
                    _: 1
                  }, 8, ["icon"])
                ])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const ApprovalMatrixManager = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-42afff81"]]);
export {
  ApprovalMatrixManager as default
};
