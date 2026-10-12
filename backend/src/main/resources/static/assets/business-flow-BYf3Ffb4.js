import { T as setting_default, B as plus_default, aq as ElMessageBox, f as ElMessage } from "./element-plus-GodikQFf.js";
import { b as getBusinessFlowList, t as toggleBusinessFlowStatus, f as deleteBusinessFlow, l as getProcessDefinitions, s as saveBusinessFlow } from "./index-xh9WE2Yo.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, u as unref, Y as createTextVNode, V as withDirectives, I as createBlock, Z as toDisplayString, F as Fragment, ab as renderList, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "business-flow-config" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-actions" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 1 };
const _hoisted_6 = { style: { "color": "#999", "font-size": "12px", "margin-left": "10px" } };
const _sfc_main = {
  __name: "business-flow",
  setup(__props) {
    const businessList = ref([]);
    const loading = ref(false);
    const initializing = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const submitting = ref(false);
    const processList = ref([]);
    const formRef = ref(null);
    const defaultBusinessTypes = [
      { businessKey: "contract_approval", businessName: "合同审批", description: "合同签订前的审批流程" },
      { businessKey: "contract_template_approval", businessName: "合同模板审批", description: "合同模板的审批流程" },
      { businessKey: "purchase_approval", businessName: "采购审批", description: "采购申请的审批流程" },
      { businessKey: "payment_approval", businessName: "付款审批", description: "付款申请的审批流程" },
      { businessKey: "expense_approval", businessName: "费用报销审批", description: "费用报销的审批流程" },
      { businessKey: "leave_approval", businessName: "请假审批", description: "员工请假申请的审批流程" },
      { businessKey: "overtime_approval", businessName: "加班审批", description: "员工加班申请的审批流程" },
      { businessKey: "contract_renewal_approval", businessName: "合同续签审批", description: "合同到期续签的审批流程" },
      { businessKey: "contract_termination_approval", businessName: "合同终止审批", description: "合同提前终止的审批流程" }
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
        { required: true, message: "请输入业务标识", trigger: "blur" },
        { pattern: /^[a-z_][a-z0-9_]*$/, message: "只能包含小写字母、数字、下划线", trigger: "blur" }
      ],
      businessName: [
        { required: true, message: "请输入业务名称", trigger: "blur" }
      ],
      processDefinitionId: [
        { required: true, message: "请选择关联流程", trigger: "change" }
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
          "将自动创建系统中常用的业务类型配置（已存在的不影响）。是否继续？",
          "初始化确认",
          { confirmButtonText: "确定", cancelButtonText: "取消", type: "info" }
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
        ElMessage.success(`已添加 ${addedCount} 个业务类型配置`);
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
        ElMessage.success(isEdit.value ? "保存成功" : "添加成功");
        dialogVisible.value = false;
        loadBusinessList();
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error("保存失败");
      } finally {
        submitting.value = false;
      }
    };
    const handleToggleStatus = async (row) => {
      const action = row.status === 1 ? "禁用" : "启用";
      try {
        await ElMessageBox.confirm(`确定要${action}该业务配置吗？`, "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await toggleBusinessFlowStatus(row.id, row.status === 1 ? 0 : 1);
        ElMessage.success(`${action}成功`);
        loadBusinessList();
      } catch (error) {
        if (error !== "cancel") {
          console.error("操作失败:", error);
        }
      }
    };
    const handleDelete = async (row) => {
      try {
        await ElMessageBox.confirm("确定要删除该业务配置吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await deleteBusinessFlow(row.id);
        ElMessage.success("删除成功");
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
          _cache[9] || (_cache[9] = createBaseVNode("h2", null, "业务流程配置", -1)),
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
                _cache[7] || (_cache[7] = createTextVNode(" 初始化常用业务 ", -1))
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
                _cache[8] || (_cache[8] = createTextVNode(" 新增业务 ", -1))
              ]),
              _: 1
            })
          ])
        ]),
        createVNode(_component_el_alert, {
          title: "业务流程配置说明",
          type: "info",
          closable: false,
          "show-icon": "",
          style: { "margin-bottom": "16px" }
        }, {
          default: withCtx(() => [..._cache[10] || (_cache[10] = [
            createTextVNode(" 在此配置系统中各业务类型对应的审批流程。当业务触发审批时，系统将根据此配置自动选择对应的流程模板。 ", -1)
          ])]),
          _: 1
        }),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: businessList.value,
          stripe: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "businessKey",
              label: "业务标识",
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
            }),
            createVNode(_component_el_table_column, {
              prop: "businessName",
              label: "业务名称",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "description",
              label: "描述",
              "min-width": "200",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "关联流程",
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
                  default: withCtx(() => [..._cache[11] || (_cache[11] = [
                    createTextVNode("未配置", -1)
                  ])]),
                  _: 1
                }))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "流程版本",
              width: "100"
            }, {
              default: withCtx(({ row }) => [
                row.processDefinitionVersion ? (openBlock(), createElementBlock("span", _hoisted_4, "V" + toDisplayString(row.processDefinitionVersion), 1)) : (openBlock(), createElementBlock("span", _hoisted_5, "-"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "状态",
              width: "80"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.status === 1 ? "success" : "info",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? "启用" : "禁用"), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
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
                  link: "",
                  onClick: ($event) => handleEdit(row)
                }, {
                  default: withCtx(() => [..._cache[12] || (_cache[12] = [
                    createTextVNode("编辑", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  type: row.status === 1 ? "warning" : "success",
                  link: "",
                  onClick: ($event) => handleToggleStatus(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? "禁用" : "启用"), 1)
                  ]),
                  _: 2
                }, 1032, ["type", "onClick"]),
                createVNode(_component_el_button, {
                  type: "danger",
                  link: "",
                  onClick: ($event) => handleDelete(row)
                }, {
                  default: withCtx(() => [..._cache[13] || (_cache[13] = [
                    createTextVNode("删除", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])), [
          [_directive_loading, loading.value]
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? "编辑业务配置" : "新增业务配置",
          width: "600px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[5] || (_cache[5] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[17] || (_cache[17] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSubmit,
              loading: submitting.value
            }, {
              default: withCtx(() => [..._cache[18] || (_cache[18] = [
                createTextVNode("确定", -1)
              ])]),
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
                  label: "业务标识",
                  prop: "businessKey"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.businessKey,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.businessKey = $event),
                      placeholder: "如: contract_approval",
                      disabled: isEdit.value
                    }, null, 8, ["modelValue", "disabled"]),
                    _cache[14] || (_cache[14] = createBaseVNode("div", { class: "form-tip" }, "唯一标识，用于代码中调用", -1))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "业务名称",
                  prop: "businessName"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.businessName,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.businessName = $event),
                      placeholder: "如: 合同审批"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "描述",
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 2,
                      placeholder: "业务描述"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "关联流程",
                  prop: "processDefinitionId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.processDefinitionId,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.processDefinitionId = $event),
                      placeholder: "请选择流程",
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
                              createBaseVNode("span", _hoisted_6, "V" + toDisplayString(proc.version), 1)
                            ]),
                            _: 2
                          }, 1032, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    _cache[15] || (_cache[15] = createBaseVNode("div", { class: "form-tip" }, "选择该业务对应的审批流程", -1))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "流程变量",
                  prop: "processVariables"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.processVariables,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.processVariables = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: '{"key": "value"} (可选)'
                    }, null, 8, ["modelValue"]),
                    _cache[16] || (_cache[16] = createBaseVNode("div", { class: "form-tip" }, "流程启动时的默认变量，JSON格式", -1))
                  ]),
                  _: 1
                })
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
const businessFlow = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3ebef99f"]]);
export {
  businessFlow as default
};
