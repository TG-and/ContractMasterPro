import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, V as withDirectives, I as createBlock, F as Fragment, ab as renderList, r as ref, c as computed, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { Z as getProcessDefinitionBpmnXml, $ as activateProcessDefinition, a0 as suspendProcessDefinition, a1 as setProcessMappingDefault, a2 as updateProcessMappingStatus, a3 as deleteProcessMapping, a4 as updateProcessMapping, a5 as createProcessMapping, a6 as getProcessDefinitions, a7 as getProcessMappings } from "./index-DIe86H0c.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "process-mapping" };
const _hoisted_2 = { class: "process-mapping__header" };
const _hoisted_3 = { class: "process-mapping__title" };
const _hoisted_4 = { class: "process-mapping__desc" };
const _hoisted_5 = { class: "process-mapping__actions" };
const _hoisted_6 = { class: "process-mapping__card-title" };
const _hoisted_7 = { class: "process-mapping__card-header" };
const _hoisted_8 = { class: "process-mapping__card-title" };
const _hoisted_9 = { class: "process-mapping__key" };
const _hoisted_10 = { class: "process-mapping__tip" };
const _hoisted_11 = {
  key: 0,
  class: "process-mapping__xml",
  "data-testid": "process-mapping-xml"
};
const _sfc_main = {
  __name: "ProcessMappingManager",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const definitions = ref([]);
    const defLoading = ref(false);
    const mappings = ref([]);
    const loading = ref(false);
    const saving = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const formRef = ref(null);
    const xmlVisible = ref(false);
    const xmlLoading = ref(false);
    const xmlContent = ref("");
    const form = reactive({
      bizType: "",
      name: "",
      processDefinitionKey: "",
      description: "",
      priority: 100,
      defaultFlag: false,
      status: 1
    });
    const definitionOptions = computed(() => {
      const seen = /* @__PURE__ */ new Set();
      const options = [];
      for (const def of definitions.value) {
        if (!def || !def.key || seen.has(def.key)) continue;
        seen.add(def.key);
        options.push({ key: def.key, label: `${def.key} (v${def.version})` });
      }
      return options;
    });
    function findDefaultConflict() {
      if (!form.defaultFlag) return null;
      const biz = (form.bizType || "").trim().toLowerCase();
      if (!biz) return null;
      return mappings.value.find(
        (item) => item.defaultFlag && (item.bizType || "").trim().toLowerCase() === biz && item.id !== editingId.value
      ) || null;
    }
    const rules = computed(() => ({
      bizType: [{ required: true, message: t("processMapping.bizTypeRequired"), trigger: "blur" }],
      name: [{ required: true, message: t("processMapping.nameRequired"), trigger: "blur" }],
      processDefinitionKey: [
        { required: true, message: t("processMapping.processDefinitionRequired"), trigger: "change" }
      ],
      defaultFlag: [
        {
          validator: (rule, value, callback) => {
            if (findDefaultConflict()) {
              callback(new Error(t("processMapping.defaultConflict")));
            } else {
              callback();
            }
          },
          trigger: "change"
        }
      ]
    }));
    async function loadDefinitions() {
      defLoading.value = true;
      try {
        const data = await getProcessDefinitions();
        definitions.value = Array.isArray(data) ? data : data && data.content || [];
      } catch (e) {
        ElMessage.error(t("processMapping.definitionLoadFailed"));
      } finally {
        defLoading.value = false;
      }
    }
    async function loadMappings() {
      loading.value = true;
      try {
        const data = await getProcessMappings();
        mappings.value = Array.isArray(data) ? data : data && data.content || [];
      } catch (e) {
        ElMessage.error(t("processMapping.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    async function loadAll() {
      await Promise.all([loadDefinitions(), loadMappings()]);
    }
    function resetForm() {
      form.bizType = "";
      form.name = "";
      form.processDefinitionKey = "";
      form.description = "";
      form.priority = 100;
      form.defaultFlag = false;
      form.status = 1;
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
      form.bizType = row.bizType || "";
      form.name = row.name || "";
      form.processDefinitionKey = row.processDefinitionKey || "";
      form.description = row.description || "";
      form.priority = row.priority != null ? Number(row.priority) : 100;
      form.defaultFlag = !!row.defaultFlag;
      form.status = row.status != null ? Number(row.status) : 1;
      dialogVisible.value = true;
    }
    async function submit() {
      if (saving.value || !formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      const conflict = findDefaultConflict();
      if (conflict) {
        ElMessage.error(t("processMapping.defaultConflict"));
        return;
      }
      saving.value = true;
      try {
        const payload = {
          bizType: form.bizType.trim(),
          name: form.name.trim(),
          processDefinitionKey: form.processDefinitionKey,
          description: form.description ? form.description.trim() : null,
          priority: form.priority == null ? 100 : form.priority,
          defaultFlag: form.defaultFlag,
          status: form.status
        };
        if (isEdit.value) {
          await updateProcessMapping(editingId.value, payload);
          ElMessage.success(t("processMapping.updateSuccess"));
        } else {
          await createProcessMapping(payload);
          ElMessage.success(t("processMapping.createSuccess"));
        }
        dialogVisible.value = false;
        await loadMappings();
      } catch (e) {
      } finally {
        saving.value = false;
      }
    }
    async function toggleStatus(row, enabled) {
      try {
        await updateProcessMappingStatus(row.id, enabled ? 1 : 0);
        row.status = enabled ? 1 : 0;
        ElMessage.success(t("processMapping.statusUpdateSuccess"));
      } catch (e) {
        await loadMappings();
      }
    }
    async function setDefault(row) {
      try {
        await setProcessMappingDefault(row.id);
        ElMessage.success(t("processMapping.setDefaultSuccess"));
        await loadMappings();
      } catch (e) {
      }
    }
    async function remove(row) {
      try {
        await ElMessageBox.confirm(
          t("processMapping.deleteConfirm", { name: row.name }),
          t("common.warning"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteProcessMapping(row.id);
        ElMessage.success(t("processMapping.deleteSuccess"));
        await loadMappings();
      } catch (e) {
      }
    }
    async function previewXml(row) {
      xmlVisible.value = true;
      xmlLoading.value = true;
      xmlContent.value = "";
      try {
        const data = await getProcessDefinitionBpmnXml(row.id);
        xmlContent.value = data && data.bpmnXml || "";
      } catch (e) {
        xmlVisible.value = false;
      } finally {
        xmlLoading.value = false;
      }
    }
    async function toggleDefinition(row) {
      try {
        if (row.suspended) {
          await activateProcessDefinition(row.id);
          ElMessage.success(t("processMapping.activateSuccess"));
        } else {
          await suspendProcessDefinition(row.id);
          ElMessage.success(t("processMapping.suspendSuccess"));
        }
        await loadDefinitions();
      } catch (e) {
      }
    }
    onMounted(loadAll);
    __expose({ loadAll });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_card = resolveComponent("el-card");
      const _component_el_col = resolveComponent("el-col");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_row = resolveComponent("el-row");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_empty = resolveComponent("el-empty");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", null, [
            createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("processMapping.title")), 1),
            createBaseVNode("p", _hoisted_4, toDisplayString(unref(t)("processMapping.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createVNode(_component_el_button, {
              icon: unref(refresh_default),
              onClick: loadAll
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.refresh")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        createVNode(_component_el_row, { gutter: 16 }, {
          default: withCtx(() => [
            createVNode(_component_el_col, {
              xs: 24,
              lg: 10
            }, {
              default: withCtx(() => [
                createVNode(_component_el_card, {
                  shadow: "never",
                  class: "process-mapping__card"
                }, {
                  header: withCtx(() => [
                    createBaseVNode("span", _hoisted_6, toDisplayString(unref(t)("processMapping.definitions")), 1)
                  ]),
                  default: withCtx(() => [
                    withDirectives((openBlock(), createBlock(_component_el_table, {
                      data: definitions.value,
                      border: "",
                      stripe: "",
                      "data-testid": "process-definitions-table"
                    }, {
                      empty: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("processMapping.emptyDefinitions")), 1)
                      ]),
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "key",
                          label: unref(t)("processMapping.definitionKey"),
                          "min-width": "150",
                          "show-overflow-tooltip": ""
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "name",
                          label: unref(t)("processMapping.definitionName"),
                          "min-width": "140",
                          "show-overflow-tooltip": ""
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "version",
                          label: unref(t)("processMapping.version"),
                          width: "80",
                          align: "center"
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("processMapping.deployedStatus"),
                          width: "110",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_tag, {
                              type: row.suspended ? "warning" : "success",
                              size: "small"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.suspended ? unref(t)("processMapping.suspended") : unref(t)("processMapping.active")), 1)
                              ]),
                              _: 2
                            }, 1032, ["type"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("common.actions"),
                          width: "170",
                          fixed: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              link: "",
                              type: "primary",
                              onClick: ($event) => previewXml(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("processMapping.viewXml")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              link: "",
                              type: row.suspended ? "success" : "warning",
                              onClick: ($event) => toggleDefinition(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.suspended ? unref(t)("processMapping.activate") : unref(t)("processMapping.suspend")), 1)
                              ]),
                              _: 2
                            }, 1032, ["type", "onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])), [
                      [_directive_loading, defLoading.value]
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createVNode(_component_el_col, {
              xs: 24,
              lg: 14
            }, {
              default: withCtx(() => [
                createVNode(_component_el_card, {
                  shadow: "never",
                  class: "process-mapping__card"
                }, {
                  header: withCtx(() => [
                    createBaseVNode("div", _hoisted_7, [
                      createBaseVNode("span", _hoisted_8, toDisplayString(unref(t)("processMapping.mappings")), 1),
                      createVNode(_component_el_button, {
                        type: "primary",
                        icon: unref(plus_default),
                        "data-testid": "process-mapping-add",
                        onClick: openCreate
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("processMapping.add")), 1)
                        ]),
                        _: 1
                      }, 8, ["icon"])
                    ])
                  ]),
                  default: withCtx(() => [
                    withDirectives((openBlock(), createBlock(_component_el_table, {
                      data: mappings.value,
                      border: "",
                      stripe: "",
                      "data-testid": "process-mapping-table"
                    }, {
                      empty: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("processMapping.emptyMappings")), 1)
                      ]),
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "bizType",
                          label: unref(t)("processMapping.bizType"),
                          "min-width": "110"
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "name",
                          label: unref(t)("processMapping.name"),
                          "min-width": "140",
                          "show-overflow-tooltip": ""
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("processMapping.processDefinition"),
                          "min-width": "170"
                        }, {
                          default: withCtx(({ row }) => [
                            createBaseVNode("div", _hoisted_9, toDisplayString(row.processDefinitionKey), 1),
                            row.processDefinitionDeployed ? (openBlock(), createBlock(_component_el_tag, {
                              key: 0,
                              size: "small",
                              type: "info"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("processMapping.version")) + " " + toDisplayString(row.processDefinitionVersion), 1)
                              ]),
                              _: 2
                            }, 1024)) : (openBlock(), createBlock(_component_el_tag, {
                              key: 1,
                              size: "small",
                              type: "danger"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("processMapping.notDeployed")), 1)
                              ]),
                              _: 1
                            }))
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("processMapping.defaultFlag"),
                          width: "110",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            row.defaultFlag ? (openBlock(), createBlock(_component_el_tag, {
                              key: 0,
                              type: "success",
                              size: "small"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("processMapping.isDefault")), 1)
                              ]),
                              _: 1
                            })) : (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              "data-testid": `process-mapping-setdefault-${row.id}`,
                              onClick: ($event) => setDefault(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("processMapping.setDefault")), 1)
                              ]),
                              _: 1
                            }, 8, ["data-testid", "onClick"]))
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("common.status"),
                          width: "100",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_switch, {
                              "model-value": row.status === 1,
                              "data-testid": `process-mapping-status-${row.id}`,
                              onChange: ($event) => toggleStatus(row, $event)
                            }, null, 8, ["model-value", "data-testid", "onChange"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: unref(t)("common.actions"),
                          width: "130",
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
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? unref(t)("processMapping.edit") : unref(t)("processMapping.add"),
          width: "640px",
          "data-testid": "process-mapping-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[7] || (_cache[7] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
              "data-testid": "process-mapping-submit",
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
              "label-width": "130px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: unref(t)("processMapping.bizType"),
                  prop: "bizType"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.bizType,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.bizType = $event),
                      placeholder: unref(t)("processMapping.bizTypePlaceholder"),
                      maxlength: "100",
                      "data-testid": "process-mapping-biztype"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("processMapping.name"),
                  prop: "name"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.name,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.name = $event),
                      placeholder: unref(t)("processMapping.namePlaceholder"),
                      maxlength: "200",
                      "data-testid": "process-mapping-name"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("processMapping.processDefinition"),
                  prop: "processDefinitionKey"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.processDefinitionKey,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.processDefinitionKey = $event),
                      placeholder: unref(t)("processMapping.selectProcessDefinition"),
                      style: { "width": "100%" },
                      "data-testid": "process-mapping-definition"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(definitionOptions.value, (option) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: option.key,
                            label: option.label,
                            value: option.key
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("processMapping.priority"),
                          prop: "priority"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: form.priority,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.priority = $event),
                              min: 0,
                              max: 9999,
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
                          label: unref(t)("processMapping.defaultFlag"),
                          prop: "defaultFlag"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_switch, {
                              modelValue: form.defaultFlag,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.defaultFlag = $event),
                              "data-testid": "process-mapping-default"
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
                          label: unref(t)("common.status"),
                          prop: "status"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_switch, {
                              modelValue: form.status,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.status = $event),
                              "active-value": 1,
                              "inactive-value": 0
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createBaseVNode("span", _hoisted_10, toDisplayString(unref(t)("processMapping.priorityTip")), 1)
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
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 2,
                      maxlength: "500"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: xmlVisible.value,
          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => xmlVisible.value = $event),
          title: unref(t)("processMapping.xmlTitle"),
          width: "760px",
          "data-testid": "process-mapping-xml-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[9] || (_cache[9] = ($event) => xmlVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.close")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            withDirectives((openBlock(), createElementBlock("div", null, [
              xmlContent.value ? (openBlock(), createElementBlock("pre", _hoisted_11, toDisplayString(xmlContent.value), 1)) : (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: unref(t)("processMapping.xmlEmpty")
              }, null, 8, ["description"]))
            ])), [
              [_directive_loading, xmlLoading.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const ProcessMappingManager = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-765a6f60"]]);
export {
  ProcessMappingManager as default
};
