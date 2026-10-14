import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, F as Fragment, ab as renderList, I as createBlock, u as unref, Y as createTextVNode, Z as toDisplayString, V as withDirectives, r as ref, c as computed, j as reactive, X as createCommentVNode, G as renderSlot } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { o as deleteSettingConfig, p as updateSettingConfig, q as createSettingConfig, t as getSettingConfigs, v as getSettingConfigGroups, w as getNotificationTemplates, x as deleteNotificationTemplate, y as renderNotificationTemplate, z as updateNotificationTemplate, A as createNotificationTemplate } from "./index-B2dJdZDe.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import DictManager from "./dict-manager-BpLTF0qw.js";
const _hoisted_1$3 = { class: "system-config" };
const _hoisted_2$2 = { class: "system-config__toolbar" };
const _hoisted_3$2 = { class: "system-config__filters" };
const _hoisted_4$2 = { class: "system-config__actions" };
const _hoisted_5$2 = { class: "system-config__value" };
const _hoisted_6$2 = { key: 1 };
const _sfc_main$3 = {
  __name: "SystemConfigManager",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const list = ref([]);
    const groups = ref([]);
    const groupFilter = ref("");
    const loading = ref(false);
    const saving = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const originalBuiltin = ref(false);
    const formRef = ref(null);
    const emptyForm = () => ({
      configKey: "",
      configName: "",
      configGroup: "general",
      configType: "string",
      configValue: "",
      description: "",
      builtin: false
    });
    const form = reactive(emptyForm());
    const rules = computed(() => ({
      configKey: [{ validator: validateKey, trigger: "blur" }],
      configName: [{ required: true, message: t("platform.settings.config.nameRequired"), trigger: "blur" }],
      configValue: [{ validator: validateValue, trigger: ["blur", "change"] }]
    }));
    function validateKey(rule, value, callback) {
      const key = (value || "").trim();
      if (!key) {
        callback(new Error(t("platform.settings.config.keyRequired")));
        return;
      }
      if (!/^[A-Za-z0-9_.-]+$/.test(key)) {
        callback(new Error(t("platform.settings.config.keyInvalid")));
        return;
      }
      const duplicated = list.value.some((item) => item.configKey === key && item.id !== editingId.value);
      if (duplicated) {
        callback(new Error(t("platform.settings.config.keyExists")));
        return;
      }
      callback();
    }
    function validateValue(rule, value, callback) {
      const raw = value === void 0 || value === null ? "" : String(value).trim();
      if (!raw) {
        callback(new Error(t("platform.settings.config.valueRequired")));
        return;
      }
      if (form.configType === "number" && Number.isNaN(Number(raw))) {
        callback(new Error(t("platform.settings.config.numberInvalid")));
        return;
      }
      if (form.configType === "boolean" && raw !== "true" && raw !== "false") {
        callback(new Error(t("platform.settings.config.booleanInvalid")));
        return;
      }
      if (form.configType === "json") {
        try {
          JSON.parse(raw);
        } catch (e) {
          callback(new Error(t("platform.settings.config.jsonInvalid")));
          return;
        }
      }
      callback();
    }
    function typeLabel(type) {
      switch ((type || "").toLowerCase()) {
        case "number":
          return t("platform.settings.config.typeNumber");
        case "boolean":
          return t("platform.settings.config.typeBoolean");
        case "json":
          return t("platform.settings.config.typeJson");
        default:
          return t("platform.settings.config.typeString");
      }
    }
    function displayValue(row) {
      if (row.configValue === null || row.configValue === void 0 || row.configValue === "") {
        return "-";
      }
      return row.configValue;
    }
    async function loadGroups() {
      try {
        const data = await getSettingConfigGroups();
        groups.value = Array.isArray(data) ? data : [];
      } catch (e) {
        groups.value = [];
      }
    }
    async function load() {
      loading.value = true;
      try {
        const params = groupFilter.value ? { group: groupFilter.value } : {};
        const data = await getSettingConfigs(params);
        list.value = Array.isArray(data) ? data : data && data.content || [];
      } catch (e) {
        ElMessage.error(t("platform.settings.config.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    async function reload() {
      await Promise.all([load(), loadGroups()]);
    }
    function resetForm() {
      Object.assign(form, emptyForm());
    }
    function openCreate() {
      isEdit.value = false;
      editingId.value = null;
      originalBuiltin.value = false;
      resetForm();
      dialogVisible.value = true;
    }
    function openEdit(row) {
      isEdit.value = true;
      editingId.value = row.id;
      originalBuiltin.value = !!row.builtin;
      form.configKey = row.configKey || "";
      form.configName = row.configName || "";
      form.configGroup = row.configGroup || "general";
      form.configType = (row.configType || "string").toLowerCase();
      form.configValue = row.configValue === null || row.configValue === void 0 ? "" : String(row.configValue);
      form.description = row.description || "";
      form.builtin = !!row.builtin;
      dialogVisible.value = true;
    }
    function handleTypeChange(type) {
      if (type === "boolean") {
        form.configValue = form.configValue === "true" ? "true" : "false";
      } else if (type === "json") {
        form.configValue = "";
      } else {
        form.configValue = "";
      }
    }
    async function submit() {
      if (saving.value || !formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      saving.value = true;
      try {
        const payload = {
          configKey: form.configKey.trim(),
          configName: form.configName.trim(),
          configGroup: form.configGroup ? form.configGroup.trim() : "general",
          configType: form.configType,
          configValue: form.configValue,
          description: form.description ? form.description.trim() : null,
          builtin: form.builtin,
          status: 1
        };
        if (isEdit.value) {
          await updateSettingConfig(editingId.value, payload);
          ElMessage.success(t("platform.settings.config.updateSuccess"));
        } else {
          await createSettingConfig(payload);
          ElMessage.success(t("platform.settings.config.createSuccess"));
        }
        dialogVisible.value = false;
        await reload();
      } catch (e) {
      } finally {
        saving.value = false;
      }
    }
    async function remove(row) {
      if (row.builtin) {
        ElMessage.warning(t("platform.settings.config.builtinCannotDelete"));
        return;
      }
      try {
        await ElMessageBox.confirm(
          t("platform.settings.config.deleteConfirm", { key: row.configKey }),
          t("common.warning"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteSettingConfig(row.id);
        ElMessage.success(t("platform.settings.config.deleteSuccess"));
        await reload();
      } catch (e) {
      }
    }
    onMounted(reload);
    __expose({ reload });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_col = resolveComponent("el-col");
      const _component_el_row = resolveComponent("el-row");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$2, [
            createVNode(_component_el_select, {
              modelValue: groupFilter.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => groupFilter.value = $event),
              class: "system-config__group-filter",
              clearable: "",
              placeholder: unref(t)("platform.settings.config.allGroups"),
              "data-testid": "settings-config-group-filter",
              onChange: load
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
                  return openBlock(), createBlock(_component_el_option, {
                    key: group,
                    label: group,
                    value: group
                  }, null, 8, ["label", "value"]);
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ]),
          createBaseVNode("div", _hoisted_4$2, [
            createVNode(_component_el_button, {
              icon: unref(refresh_default),
              onClick: reload
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.refresh")), 1)
              ]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(plus_default),
              "data-testid": "settings-config-add",
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("platform.settings.config.add")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: list.value,
          border: "",
          stripe: "",
          "data-testid": "settings-config-table"
        }, {
          empty: withCtx(() => [
            createTextVNode(toDisplayString(unref(t)("platform.settings.config.empty")), 1)
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "configGroup",
              label: unref(t)("platform.settings.config.group"),
              width: "130",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "configKey",
              label: unref(t)("platform.settings.config.key"),
              "min-width": "180",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "configName",
              label: unref(t)("platform.settings.config.name"),
              "min-width": "140",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("platform.settings.config.value"),
              "min-width": "180"
            }, {
              default: withCtx(({ row }) => [
                createBaseVNode("span", _hoisted_5$2, toDisplayString(displayValue(row)), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("platform.settings.config.valueType"),
              width: "110",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  type: "info"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(typeLabel(row.configType)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("platform.settings.config.builtin"),
              width: "90",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                row.builtin ? (openBlock(), createBlock(_component_el_tag, {
                  key: 0,
                  size: "small",
                  "data-testid": "settings-config-builtin-tag"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("platform.settings.config.builtin")), 1)
                  ]),
                  _: 1
                })) : (openBlock(), createElementBlock("span", _hoisted_6$2, "-"))
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.actions"),
              width: "150",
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
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? unref(t)("platform.settings.config.edit") : unref(t)("platform.settings.config.add"),
          width: "620px",
          "data-testid": "settings-config-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[10] || (_cache[10] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
              "data-testid": "settings-config-submit",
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
              "label-width": "110px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_row, { gutter: 16 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("platform.settings.config.key"),
                          prop: "configKey"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.configKey,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.configKey = $event),
                              disabled: isEdit.value,
                              maxlength: "100",
                              "data-testid": "settings-config-key"
                            }, null, 8, ["modelValue", "disabled"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("platform.settings.config.name"),
                          prop: "configName"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.configName,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.configName = $event),
                              maxlength: "200",
                              "data-testid": "settings-config-name"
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
                          label: unref(t)("platform.settings.config.group"),
                          prop: "configGroup"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: form.configGroup,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.configGroup = $event),
                              filterable: "",
                              "allow-create": "",
                              "default-first-option": "",
                              class: "system-config__full",
                              placeholder: unref(t)("platform.settings.config.groupPlaceholder"),
                              "data-testid": "settings-config-group"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
                                  return openBlock(), createBlock(_component_el_option, {
                                    key: group,
                                    label: group,
                                    value: group
                                  }, null, 8, ["label", "value"]);
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: unref(t)("platform.settings.config.valueType"),
                          prop: "configType"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: form.configType,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.configType = $event),
                              class: "system-config__full",
                              "data-testid": "settings-config-type",
                              onChange: handleTypeChange
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_option, {
                                  label: unref(t)("platform.settings.config.typeString"),
                                  value: "string"
                                }, null, 8, ["label"]),
                                createVNode(_component_el_option, {
                                  label: unref(t)("platform.settings.config.typeNumber"),
                                  value: "number"
                                }, null, 8, ["label"]),
                                createVNode(_component_el_option, {
                                  label: unref(t)("platform.settings.config.typeBoolean"),
                                  value: "boolean"
                                }, null, 8, ["label"]),
                                createVNode(_component_el_option, {
                                  label: unref(t)("platform.settings.config.typeJson"),
                                  value: "json"
                                }, null, 8, ["label"])
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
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
                  label: unref(t)("platform.settings.config.value"),
                  prop: "configValue"
                }, {
                  default: withCtx(() => [
                    form.configType === "boolean" ? (openBlock(), createBlock(_component_el_switch, {
                      key: 0,
                      modelValue: form.configValue,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.configValue = $event),
                      "active-value": "true",
                      "inactive-value": "false",
                      "data-testid": "settings-config-value"
                    }, null, 8, ["modelValue"])) : form.configType === "json" ? (openBlock(), createBlock(_component_el_input, {
                      key: 1,
                      modelValue: form.configValue,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.configValue = $event),
                      type: "textarea",
                      rows: 4,
                      placeholder: unref(t)("platform.settings.config.jsonPlaceholder"),
                      "data-testid": "settings-config-value"
                    }, null, 8, ["modelValue", "placeholder"])) : (openBlock(), createBlock(_component_el_input, {
                      key: 2,
                      modelValue: form.configValue,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.configValue = $event),
                      placeholder: unref(t)("platform.settings.config.valuePlaceholder"),
                      "data-testid": "settings-config-value"
                    }, null, 8, ["modelValue", "placeholder"]))
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("platform.settings.config.builtin"),
                  prop: "builtin"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: form.builtin,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.builtin = $event),
                      disabled: isEdit.value && originalBuiltin.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("common.description"),
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => form.description = $event),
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
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const SystemConfigManager = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-e2eec74e"]]);
const _hoisted_1$2 = { class: "notification-template" };
const _hoisted_2$1 = { class: "notification-template__toolbar" };
const _hoisted_3$1 = { class: "notification-template__actions" };
const _hoisted_4$1 = {
  key: 0,
  class: "notification-template__muted"
};
const _hoisted_5$1 = {
  class: "notification-template__placeholder-list",
  "data-testid": "settings-template-placeholders"
};
const _hoisted_6$1 = {
  key: 0,
  class: "notification-template__muted"
};
const _hoisted_7$1 = {
  class: "notification-template__preview",
  "data-testid": "settings-template-preview-result"
};
const _hoisted_8 = { class: "notification-template__preview-title" };
const _hoisted_9 = { class: "notification-template__preview-body" };
const _hoisted_10 = {
  key: 1,
  class: "notification-template__muted"
};
const _sfc_main$2 = {
  __name: "NotificationTemplateManager",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const DEFAULT_PREVIEW_VARIABLES = JSON.stringify(
      { businessKey: "示例业务", amount: "1000" },
      null,
      2
    );
    const list = ref([]);
    const localeFilter = ref("");
    const loading = ref(false);
    const saving = ref(false);
    const previewing = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const formRef = ref(null);
    const previewVariables = ref(DEFAULT_PREVIEW_VARIABLES);
    const previewResult = ref(null);
    const emptyForm = () => ({
      templateKey: "",
      locale: "zh-CN",
      titleTemplate: "",
      bodyTemplate: "",
      description: "",
      status: 1
    });
    const form = reactive(emptyForm());
    const rules = computed(() => ({
      templateKey: [{ required: true, message: t("platform.settings.template.keyRequired"), trigger: "blur" }],
      locale: [{ required: true, message: t("platform.settings.template.localeRequired"), trigger: "change" }],
      titleTemplate: [{ required: true, message: t("platform.settings.template.titleRequired"), trigger: "blur" }],
      bodyTemplate: [{ required: true, message: t("platform.settings.template.bodyRequired"), trigger: "blur" }]
    }));
    const usedPlaceholders = computed(() => {
      const keys = /* @__PURE__ */ new Set();
      const template = (content) => {
        if (!content) return;
        const regex = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g;
        let match;
        while ((match = regex.exec(content)) !== null) {
          keys.add(match[1]);
        }
      };
      template(form.titleTemplate);
      template(form.bodyTemplate);
      return Array.from(keys);
    });
    async function load() {
      loading.value = true;
      try {
        const params = localeFilter.value ? { locale: localeFilter.value } : {};
        const data = await getNotificationTemplates(params);
        list.value = Array.isArray(data) ? data : data && data.content || [];
      } catch (e) {
        ElMessage.error(t("platform.settings.template.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    function resetForm() {
      Object.assign(form, emptyForm());
      previewVariables.value = DEFAULT_PREVIEW_VARIABLES;
      previewResult.value = null;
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
      form.templateKey = row.templateKey || "";
      form.locale = row.locale || "zh-CN";
      form.titleTemplate = row.titleTemplate || "";
      form.bodyTemplate = row.bodyTemplate || "";
      form.description = row.description || "";
      form.status = row.status === 0 ? 0 : 1;
      previewVariables.value = DEFAULT_PREVIEW_VARIABLES;
      previewResult.value = null;
      dialogVisible.value = true;
    }
    async function preview() {
      let variables;
      try {
        variables = previewVariables.value ? JSON.parse(previewVariables.value) : {};
      } catch (e) {
        ElMessage.warning(t("platform.settings.template.variablesInvalid"));
        return;
      }
      previewing.value = true;
      try {
        const data = await renderNotificationTemplate({
          titleTemplate: form.titleTemplate,
          bodyTemplate: form.bodyTemplate,
          variables
        });
        previewResult.value = data || null;
      } catch (e) {
        ElMessage.error(t("platform.settings.template.previewFailed"));
      } finally {
        previewing.value = false;
      }
    }
    async function submit() {
      if (saving.value || !formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      saving.value = true;
      try {
        const payload = {
          templateKey: form.templateKey.trim(),
          locale: form.locale,
          titleTemplate: form.titleTemplate.trim(),
          bodyTemplate: form.bodyTemplate,
          description: form.description ? form.description.trim() : null,
          status: form.status
        };
        if (isEdit.value) {
          await updateNotificationTemplate(editingId.value, payload);
          ElMessage.success(t("platform.settings.template.updateSuccess"));
        } else {
          await createNotificationTemplate(payload);
          ElMessage.success(t("platform.settings.template.createSuccess"));
        }
        dialogVisible.value = false;
        await load();
      } catch (e) {
      } finally {
        saving.value = false;
      }
    }
    async function remove(row) {
      try {
        await ElMessageBox.confirm(
          t("platform.settings.template.deleteConfirm", { key: row.templateKey }),
          t("common.warning"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteNotificationTemplate(row.id);
        ElMessage.success(t("platform.settings.template.deleteSuccess"));
        await load();
      } catch (e) {
      }
    }
    onMounted(load);
    __expose({ load });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_col = resolveComponent("el-col");
      const _component_el_row = resolveComponent("el-row");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$1, [
          createVNode(_component_el_select, {
            modelValue: localeFilter.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => localeFilter.value = $event),
            class: "notification-template__locale-filter",
            clearable: "",
            placeholder: unref(t)("platform.settings.template.allLocales"),
            "data-testid": "settings-template-locale-filter",
            onChange: load
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "zh-CN",
                value: "zh-CN"
              }),
              createVNode(_component_el_option, {
                label: "en-US",
                value: "en-US"
              })
            ]),
            _: 1
          }, 8, ["modelValue", "placeholder"]),
          createBaseVNode("div", _hoisted_3$1, [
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
              "data-testid": "settings-template-add",
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("platform.settings.template.add")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: list.value,
          border: "",
          stripe: "",
          "data-testid": "settings-template-table"
        }, {
          empty: withCtx(() => [
            createTextVNode(toDisplayString(unref(t)("platform.settings.template.empty")), 1)
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "templateKey",
              label: unref(t)("platform.settings.template.key"),
              "min-width": "180",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("platform.settings.template.locale"),
              width: "100",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  type: "info"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.locale), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "titleTemplate",
              label: unref(t)("platform.settings.template.titleTemplate"),
              "min-width": "200",
              "show-overflow-tooltip": ""
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("platform.settings.template.placeholders"),
              "min-width": "180"
            }, {
              default: withCtx(({ row }) => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(row.placeholders || [], (placeholder) => {
                  return openBlock(), createBlock(_component_el_tag, {
                    key: placeholder,
                    size: "small",
                    class: "notification-template__placeholder"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(placeholder), 1)
                    ]),
                    _: 2
                  }, 1024);
                }), 128)),
                !row.placeholders || row.placeholders.length === 0 ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(unref(t)("platform.settings.template.noPlaceholders")), 1)) : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.status"),
              width: "90",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.status === 1 ? "success" : "info",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? unref(t)("common.enabled") : unref(t)("common.disabled")), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.actions"),
              width: "150",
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
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? unref(t)("platform.settings.template.edit") : unref(t)("platform.settings.template.add"),
          width: "720px",
          "data-testid": "settings-template-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[8] || (_cache[8] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
              "data-testid": "settings-template-submit",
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
                          label: unref(t)("platform.settings.template.key"),
                          prop: "templateKey"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: form.templateKey,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.templateKey = $event),
                              placeholder: unref(t)("platform.settings.template.keyPlaceholder"),
                              maxlength: "100",
                              "data-testid": "settings-template-key"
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
                          label: unref(t)("platform.settings.template.locale"),
                          prop: "locale"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: form.locale,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.locale = $event),
                              class: "notification-template__full",
                              "data-testid": "settings-template-locale"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_option, {
                                  label: "zh-CN",
                                  value: "zh-CN"
                                }),
                                createVNode(_component_el_option, {
                                  label: "en-US",
                                  value: "en-US"
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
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
                  label: unref(t)("platform.settings.template.titleTemplate"),
                  prop: "titleTemplate"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.titleTemplate,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.titleTemplate = $event),
                      placeholder: unref(t)("platform.settings.template.titlePlaceholder"),
                      maxlength: "500",
                      "data-testid": "settings-template-title"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("platform.settings.template.bodyTemplate"),
                  prop: "bodyTemplate"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.bodyTemplate,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.bodyTemplate = $event),
                      type: "textarea",
                      rows: 4,
                      placeholder: unref(t)("platform.settings.template.bodyPlaceholder"),
                      "data-testid": "settings-template-body"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("platform.settings.template.placeholders")
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_5$1, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(usedPlaceholders.value, (placeholder) => {
                        return openBlock(), createBlock(_component_el_tag, {
                          key: placeholder,
                          size: "small",
                          class: "notification-template__placeholder"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(placeholder), 1)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128)),
                      usedPlaceholders.value.length === 0 ? (openBlock(), createElementBlock("span", _hoisted_6$1, toDisplayString(unref(t)("platform.settings.template.noPlaceholders")), 1)) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_divider, { "content-position": "left" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("platform.settings.template.preview")), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: unref(t)("platform.settings.template.previewVariables")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: previewVariables.value,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => previewVariables.value = $event),
                      type: "textarea",
                      rows: 3,
                      "data-testid": "settings-template-preview-variables"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("platform.settings.template.previewResult")
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_7$1, [
                      previewResult.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createBaseVNode("div", _hoisted_8, toDisplayString(previewResult.value.title), 1),
                        createBaseVNode("div", _hoisted_9, toDisplayString(previewResult.value.body), 1)
                      ], 64)) : (openBlock(), createElementBlock("span", _hoisted_10, "-"))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, null, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      loading: previewing.value,
                      "data-testid": "settings-template-preview-btn",
                      onClick: preview
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("platform.settings.template.preview")), 1)
                      ]),
                      _: 1
                    }, 8, ["loading"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: unref(t)("common.status"),
                  prop: "status"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: form.status,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.status = $event),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("common.description"),
                  prop: "description"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.description = $event),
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
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const NotificationTemplateManager = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-850af3c0"]]);
const _hoisted_1$1 = { class: "settings-center" };
const _hoisted_2 = { class: "settings-center__header" };
const _hoisted_3 = { class: "settings-center__title" };
const _hoisted_4 = { class: "settings-center__desc" };
const _hoisted_5 = { "data-testid": "settings-tab-config" };
const _hoisted_6 = { "data-testid": "settings-tab-dict" };
const _hoisted_7 = { "data-testid": "settings-tab-template" };
const _sfc_main$1 = {
  __name: "SettingsCenter",
  setup(__props) {
    const { t } = useI18n();
    const activeTab = ref("config");
    return (_ctx, _cache) => {
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_tabs = resolveComponent("el-tabs");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("platform.settings.title")), 1),
          createBaseVNode("p", _hoisted_4, toDisplayString(unref(t)("platform.settings.desc")), 1)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
          type: "border-card",
          "data-testid": "settings-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, { name: "config" }, {
              label: withCtx(() => [
                createBaseVNode("span", _hoisted_5, toDisplayString(unref(t)("platform.settings.tabs.config")), 1)
              ]),
              default: withCtx(() => [
                createVNode(SystemConfigManager)
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, { name: "dict" }, {
              label: withCtx(() => [
                createBaseVNode("span", _hoisted_6, toDisplayString(unref(t)("platform.settings.tabs.dict")), 1)
              ]),
              default: withCtx(() => [
                renderSlot(_ctx.$slots, "dictionary", {}, () => [
                  createVNode(_component_el_empty, {
                    description: unref(t)("platform.settings.dictUnavailable")
                  }, null, 8, ["description"])
                ], true)
              ]),
              _: 3
            }),
            createVNode(_component_el_tab_pane, { name: "template" }, {
              label: withCtx(() => [
                createBaseVNode("span", _hoisted_7, toDisplayString(unref(t)("platform.settings.tabs.template")), 1)
              ]),
              default: withCtx(() => [
                createVNode(NotificationTemplateManager)
              ]),
              _: 1
            })
          ]),
          _: 3
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const SettingsCenter = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-c49a168a"]]);
const _hoisted_1 = { class: "page-container" };
const _sfc_main = {
  __name: "settings",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(SettingsCenter, null, {
          dictionary: withCtx(() => [
            createVNode(DictManager)
          ]),
          _: 1
        })
      ]);
    };
  }
};
const settings = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-94f94a06"]]);
export {
  settings as default
};
