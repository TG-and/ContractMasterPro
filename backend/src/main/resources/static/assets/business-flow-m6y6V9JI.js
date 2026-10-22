import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, u as unref, Y as createTextVNode, V as withDirectives, I as createBlock, F as Fragment, ab as renderList, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { T as setting_default, B as plus_default, aq as ElMessageBox, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { b as getBusinessFlowList, t as toggleBusinessFlowStatus, f as deleteBusinessFlow, l as getProcessDefinitions, s as saveBusinessFlow } from "./index-C2V3B-Kf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Bypkg7xv.js";
const _hoisted_1 = { class: "business-flow-config" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-actions" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 1 };
const _hoisted_6 = { class: "form-tip" };
const _hoisted_7 = { style: { "color": "#999", "font-size": "12px", "margin-left": "10px" } };
const _hoisted_8 = { class: "form-tip" };
const _hoisted_9 = { class: "form-tip" };
const _sfc_main = {
  __name: "business-flow",
  setup(__props) {
    const { t } = useI18n();
    const businessList = ref([]);
    const loading = ref(false);
    const initializing = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const submitting = ref(false);
    const processList = ref([]);
    const formRef = ref(null);
    const defaultBusinessTypes = [
      { businessKey: "contract_approval", businessName: t("workflow.businessFlow.defaultTypes.contractApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractApproval.description") },
      { businessKey: "contract_template_approval", businessName: t("workflow.businessFlow.defaultTypes.contractTemplateApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractTemplateApproval.description") },
      { businessKey: "purchase_approval", businessName: t("workflow.businessFlow.defaultTypes.purchaseApproval.name"), description: t("workflow.businessFlow.defaultTypes.purchaseApproval.description") },
      { businessKey: "payment_approval", businessName: t("workflow.businessFlow.defaultTypes.paymentApproval.name"), description: t("workflow.businessFlow.defaultTypes.paymentApproval.description") },
      { businessKey: "expense_approval", businessName: t("workflow.businessFlow.defaultTypes.expenseApproval.name"), description: t("workflow.businessFlow.defaultTypes.expenseApproval.description") },
      { businessKey: "leave_approval", businessName: t("workflow.businessFlow.defaultTypes.leaveApproval.name"), description: t("workflow.businessFlow.defaultTypes.leaveApproval.description") },
      { businessKey: "overtime_approval", businessName: t("workflow.businessFlow.defaultTypes.overtimeApproval.name"), description: t("workflow.businessFlow.defaultTypes.overtimeApproval.description") },
      { businessKey: "contract_renewal_approval", businessName: t("workflow.businessFlow.defaultTypes.contractRenewalApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractRenewalApproval.description") },
      { businessKey: "contract_termination_approval", businessName: t("workflow.businessFlow.defaultTypes.contractTerminationApproval.name"), description: t("workflow.businessFlow.defaultTypes.contractTerminationApproval.description") }
    ];
    const form = reactive({
      id: null,
      businessKey: "",
      businessName: "",
      description: "",
      processDefinitionId: "",
      processVariables: "",
      status: 1
    });
    const rules = {
      businessKey: [
        { required: true, message: t("workflow.businessFlow.businessKeyRequired"), trigger: "blur" },
        { pattern: /^[a-z_][a-z0-9_]*$/, message: t("workflow.businessFlow.businessKeyPattern"), trigger: "blur" }
      ],
      businessName: [
        { required: true, message: t("workflow.businessFlow.businessNameRequired"), trigger: "blur" }
      ],
      processDefinitionId: [
        { required: true, message: t("workflow.businessFlow.processRequired"), trigger: "change" }
      ]
    };
    const loadBusinessList = async () => {
      loading.value = true;
      try {
        const res = await getBusinessFlowList();
        businessList.value = res.data || res || [];
      } catch (error) {
        console.error("加载业务列表失败:", error);
        businessList.value = [];
      } finally {
        loading.value = false;
      }
    };
    const loadProcessDefinitions = async () => {
      if (processList.value.length > 0) return;
      try {
        const res = await getProcessDefinitions();
        processList.value = res.data || res || [];
      } catch (error) {
        console.error("加载流程定义失败:", error);
        processList.value = [];
      }
    };
    const handleInitDefault = async () => {
      try {
        await ElMessageBox.confirm(
          t("workflow.businessFlow.initConfirm"),
          t("workflow.businessFlow.initConfirmTitle"),
          { confirmButtonText: t("workflow.messages.confirm"), cancelButtonText: t("workflow.messages.cancel"), type: "info" }
        );
        initializing.value = true;
        let addedCount = 0;
        for (const biz of defaultBusinessTypes) {
          const exists = businessList.value.some((b) => b.businessKey === biz.businessKey);
          if (!exists) {
            try {
              await saveBusinessFlow(null, {
                ...biz,
                processDefinitionId: "",
                processVariables: "",
                status: 0
              });
              addedCount++;
            } catch (e) {
              console.error(`创建业务类型失败: ${biz.businessKey}`, e);
            }
          }
        }
        await loadBusinessList();
        ElMessage.success(t("workflow.businessFlow.initSuccess", { count: addedCount }));
      } catch (error) {
        if (error !== "cancel") {
          console.error("初始化失败:", error);
        }
      } finally {
        initializing.value = false;
      }
    };
    const handleAdd = () => {
      isEdit.value = false;
      Object.assign(form, {
        id: null,
        businessKey: "",
        businessName: "",
        description: "",
        processDefinitionId: "",
        processVariables: "",
        status: 1
      });
      dialogVisible.value = true;
    };
    const handleEdit = (row) => {
      isEdit.value = true;
      Object.assign(form, {
        id: row.id,
        businessKey: row.businessKey,
        businessName: row.businessName,
        description: row.description || "",
        processDefinitionId: row.processDefinitionId,
        processVariables: row.processVariables || "",
        status: row.status
      });
      dialogVisible.value = true;
    };
    const handleSubmit = async () => {
      var _a;
      const valid = await ((_a = formRef.value) == null ? void 0 : _a.validate());
      if (!valid) return;
      submitting.value = true;
      try {
        const data = {
          businessKey: form.businessKey,
          businessName: form.businessName,
          description: form.description,
          processDefinitionId: form.processDefinitionId,
          processVariables: form.processVariables,
          status: form.status
        };
        await saveBusinessFlow(form.id, data);
        ElMessage.success(isEdit.value ? t("workflow.messages.saveSuccess") : t("workflow.messages.addSuccess"));
        dialogVisible.value = false;
        loadBusinessList();
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error(t("workflow.messages.saveFailed"));
      } finally {
        submitting.value = false;
      }
    };
    const handleToggleStatus = async (row) => {
      const disabling = row.status === 1;
      try {
        await ElMessageBox.confirm(
          disabling ? t("workflow.businessFlow.disableConfirm") : t("workflow.businessFlow.enableConfirm"),
          t("workflow.messages.prompt"),
          {
            confirmButtonText: t("workflow.messages.confirm"),
            cancelButtonText: t("workflow.messages.cancel"),
            type: "warning"
          }
        );
        await toggleBusinessFlowStatus(row.id, disabling ? 0 : 1);
        ElMessage.success(disabling ? t("workflow.businessFlow.disableSuccess") : t("workflow.businessFlow.enableSuccess"));
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("操作失败:", error);
        }
      }
    };
    const handleDelete = async (row) => {
      try {
        await ElMessageBox.confirm(t("workflow.businessFlow.deleteConfirm"), t("workflow.messages.prompt"), {
          confirmButtonText: t("workflow.messages.confirm"),
          cancelButtonText: t("workflow.messages.cancel"),
          type: "warning"
        });
        await deleteBusinessFlow(row.id);
        ElMessage.success(t("workflow.messages.deleteSuccess"));
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("删除失败:", error);
        }
      }
    };
    onMounted(() => {
      loadBusinessList();
    });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_alert = resolveComponent("el-alert");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("h2", null, toDisplayString(_ctx.$t("workflow.businessFlow.title")), 1),
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_el_button, {
              onClick: handleInitDefault,
              loading: initializing.value
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(setting_default))
                  ]),
                  _: 1
                }),
                createTextVNode(" " + toDisplayString(_ctx.$t("workflow.businessFlow.initDefault")), 1)
              ]),
              _: 1
            }, 8, ["loading"]),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleAdd
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(plus_default))
                  ]),
                  _: 1
                }),
                createTextVNode(" " + toDisplayString(_ctx.$t("workflow.businessFlow.addBusiness")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        createVNode(_component_el_alert, {
          title: _ctx.$t("workflow.businessFlow.alertTitle"),
          type: "info",
          closable: false,
          "show-icon": "",
          style: { "margin-bottom": "16px" }
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(_ctx.$t("workflow.businessFlow.alertDesc")), 1)
          ]),
          _: 1
        }, 8, ["title"]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: businessList.value,
          stripe: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "businessKey",
              label: _ctx.$t("workflow.businessFlow.businessKey"),
              "min-width": "150"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, { type: "info" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.businessKey), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "businessName",
              label: _ctx.$t("workflow.businessFlow.businessName"),
              "min-width": "150"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "description",
              label: _ctx.$t("workflow.messages.description"),
              "min-width": "200",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: _ctx.$t("workflow.businessFlow.relatedProcess"),
              "min-width": "200"
            }, {
              default: withCtx(({ row }) => [
                row.processDefinitionName ? (openBlock(), createBlock(_component_el_tag, {
                  key: 0,
                  type: "success"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.processDefinitionName), 1)
                  ]),
                  _: 2
                }, 1024)) : (openBlock(), createBlock(_component_el_tag, {
                  key: 1,
                  type: "danger"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("workflow.messages.notConfigured")), 1)
                  ]),
                  _: 1
                }))
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: _ctx.$t("workflow.businessFlow.processVersion"),
              width: "100"
            }, {
              default: withCtx(({ row }) => [
                row.processDefinitionVersion ? (openBlock(), createElementBlock("span", _hoisted_4, "V" + toDisplayString(row.processDefinitionVersion), 1)) : (openBlock(), createElementBlock("span", _hoisted_5, "-"))
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: _ctx.$t("workflow.messages.status"),
              width: "80"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.status === 1 ? "success" : "info",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? _ctx.$t("workflow.messages.enabled") : _ctx.$t("workflow.messages.disabled")), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: _ctx.$t("workflow.messages.actions"),
              width: "180",
              fixed: "right"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  type: "primary",
                  link: "",
                  onClick: ($event) => handleEdit(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("workflow.messages.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  type: row.status === 1 ? "warning" : "success",
                  link: "",
                  onClick: ($event) => handleToggleStatus(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? _ctx.$t("workflow.businessFlow.disable") : _ctx.$t("workflow.businessFlow.enable")), 1)
                  ]),
                  _: 2
                }, 1032, ["type", "onClick"]),
                createVNode(_component_el_button, {
                  type: "danger",
                  link: "",
                  onClick: ($event) => handleDelete(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("workflow.messages.delete")), 1)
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
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? _ctx.$t("workflow.businessFlow.editTitle") : _ctx.$t("workflow.businessFlow.addTitle"),
          width: "600px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[5] || (_cache[5] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSubmit,
              loading: submitting.value
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("workflow.messages.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "formRef",
              ref: formRef,
              model: form,
              rules,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.businessKey"),
                  prop: "businessKey"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.businessKey,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.businessKey = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.businessKeyPlaceholder"),
                      disabled: isEdit.value
                    }, null, 8, ["modelValue", "placeholder", "disabled"]),
                    createBaseVNode("div", _hoisted_6, toDisplayString(_ctx.$t("workflow.businessFlow.businessKeyTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.businessName"),
                  prop: "businessName"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.businessName,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.businessName = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.businessNamePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.messages.description"),
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 2,
                      placeholder: _ctx.$t("workflow.businessFlow.descriptionPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.relatedProcess"),
                  prop: "processDefinitionId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.processDefinitionId,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.processDefinitionId = $event),
                      placeholder: _ctx.$t("workflow.businessFlow.selectProcess"),
                      filterable: "",
                      style: { "width": "100%" },
                      onFocus: loadProcessDefinitions
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(processList.value, (proc) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: proc.id,
                            label: proc.name,
                            value: proc.id
                          }, {
                            default: withCtx(() => [
                              createBaseVNode("span", null, toDisplayString(proc.name), 1),
                              createBaseVNode("span", _hoisted_7, "V" + toDisplayString(proc.version), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"]),
                    createBaseVNode("div", _hoisted_8, toDisplayString(_ctx.$t("workflow.businessFlow.selectProcessTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("workflow.businessFlow.processVariables"),
                  prop: "processVariables"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.processVariables,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.processVariables = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: _ctx.$t("workflow.businessFlow.processVariablesPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"]),
                    createBaseVNode("div", _hoisted_9, toDisplayString(_ctx.$t("workflow.businessFlow.processVariablesTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const businessFlow = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f2a1bc3b"]]);
export {
  businessFlow as default
};
