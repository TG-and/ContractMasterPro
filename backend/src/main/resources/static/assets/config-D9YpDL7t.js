import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, V as withDirectives, I as createBlock, r as ref, c as computed, j as reactive, aU as useRouter, aW as createStaticVNode, F as Fragment, ab as renderList, Q as normalizeStyle, R as normalizeClass, X as createCommentVNode } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { a as useLocaleStore, k as getCurrencies, l as deleteCurrency, m as updateCurrency, n as createCurrency, C as COMMON_TIMEZONES } from "./index-B2dJdZDe.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1$1 = { class: "currency-manager" };
const _hoisted_2$1 = { class: "currency-manager__header" };
const _hoisted_3$1 = { class: "currency-manager__title" };
const _hoisted_4$1 = { class: "currency-manager__desc" };
const _hoisted_5$1 = { class: "currency-manager__actions" };
const _hoisted_6$1 = { class: "currency-manager__tip" };
const _sfc_main$1 = {
  __name: "CurrencyManager",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const localeStore = useLocaleStore();
    const list = ref([]);
    const loading = ref(false);
    const saving = ref(false);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const formRef = ref(null);
    const form = reactive({
      code: "",
      name: "",
      symbol: "",
      decimals: 2,
      enabled: true,
      sortOrder: 0
    });
    const rules = computed(() => ({
      code: [
        { required: true, message: t("currency.codeRequired"), trigger: "blur" },
        { pattern: /^[A-Za-z]{3}$/, message: t("currency.codeFormat"), trigger: "blur" }
      ],
      name: [{ required: true, message: t("currency.nameRequired"), trigger: "blur" }],
      decimals: [{ required: true, message: t("currency.decimalsRequired"), trigger: "change" }]
    }));
    async function load() {
      loading.value = true;
      try {
        const data = await getCurrencies();
        list.value = Array.isArray(data) ? data : data && data.content || [];
        localeStore.currencies = list.value.filter((c) => c.enabled);
      } catch (e) {
        ElMessage.error(t("currency.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    function resetForm() {
      form.code = "";
      form.name = "";
      form.symbol = "";
      form.decimals = 2;
      form.enabled = true;
      form.sortOrder = list.value.length;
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
      form.code = row.code;
      form.name = row.name;
      form.symbol = row.symbol;
      form.decimals = row.decimals;
      form.enabled = row.enabled;
      form.sortOrder = row.sortOrder;
      dialogVisible.value = true;
    }
    async function submit() {
      if (!formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      saving.value = true;
      try {
        const payload = { ...form, code: (form.code || "").toUpperCase() };
        if (isEdit.value) {
          await updateCurrency(editingId.value, payload);
          ElMessage.success(t("currency.updateSuccess"));
        } else {
          await createCurrency(payload);
          ElMessage.success(t("currency.createSuccess"));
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
          t("currency.deleteConfirm", { code: row.code }),
          t("common.warning"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteCurrency(row.id);
        ElMessage.success(t("currency.deleteSuccess"));
        await load();
      } catch (e) {
      }
    }
    onMounted(load);
    __expose({ load });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("div", null, [
            createBaseVNode("h3", _hoisted_3$1, toDisplayString(unref(t)("currency.title")), 1),
            createBaseVNode("p", _hoisted_4$1, toDisplayString(unref(t)("currency.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_5$1, [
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
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("currency.add")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        withDirectives((openBlock(), createBlock(_component_el_table, {
          data: list.value,
          border: "",
          stripe: ""
        }, {
          empty: withCtx(() => [
            createTextVNode(toDisplayString(unref(t)("common.noData")), 1)
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "code",
              label: unref(t)("currency.code"),
              width: "120"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "name",
              label: unref(t)("currency.name"),
              "min-width": "160"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "symbol",
              label: unref(t)("currency.symbol"),
              width: "110"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "decimals",
              label: unref(t)("currency.decimals"),
              width: "120",
              align: "center"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: unref(t)("common.status"),
              width: "120",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.enabled ? "success" : "info"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.enabled ? unref(t)("currency.enabled") : unref(t)("currency.disabled")), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "sortOrder",
              label: unref(t)("currency.sortOrder"),
              width: "100",
              align: "center"
            }, null, 8, ["label"]),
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
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? unref(t)("currency.edit") : unref(t)("currency.add"),
          width: "480px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[6] || (_cache[6] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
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
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.code"),
                  prop: "code"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.code,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.code = $event),
                      disabled: isEdit.value,
                      placeholder: unref(t)("currency.codePlaceholder"),
                      maxlength: "3",
                      style: { "text-transform": "uppercase" }
                    }, null, 8, ["modelValue", "disabled", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.name"),
                  prop: "name"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.name,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.name = $event),
                      placeholder: unref(t)("currency.namePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.symbol"),
                  prop: "symbol"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.symbol,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.symbol = $event),
                      placeholder: unref(t)("currency.symbolPlaceholder"),
                      maxlength: "10"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.decimals"),
                  prop: "decimals"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.decimals,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.decimals = $event),
                      min: 0,
                      max: 4
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.enabled"),
                  prop: "enabled"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: form.enabled,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.enabled = $event)
                    }, null, 8, ["modelValue"]),
                    createBaseVNode("span", _hoisted_6$1, toDisplayString(unref(t)("currency.enabledTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("currency.sortOrder"),
                  prop: "sortOrder"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.sortOrder,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.sortOrder = $event),
                      min: 0,
                      max: 9999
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
const CurrencyManager = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8ae04ce3"]]);
const _hoisted_1 = { class: "config-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "config-content" };
const _hoisted_7 = { class: "config-section" };
const _hoisted_8 = { class: "section-title" };
const _hoisted_9 = { class: "config-cards" };
const _hoisted_10 = { class: "config-card" };
const _hoisted_11 = { class: "card-header" };
const _hoisted_12 = { class: "card-title" };
const _hoisted_13 = { class: "card-body" };
const _hoisted_14 = { class: "color-options" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "white",
  "stroke-width": "3"
};
const _hoisted_17 = { class: "config-card" };
const _hoisted_18 = { class: "card-header" };
const _hoisted_19 = { class: "card-title" };
const _hoisted_20 = { class: "card-body" };
const _hoisted_21 = { class: "config-section" };
const _hoisted_22 = { class: "section-title" };
const _hoisted_23 = { class: "config-section" };
const _hoisted_24 = { class: "section-title" };
const _hoisted_25 = { class: "config-cards" };
const _hoisted_26 = { class: "config-card" };
const _hoisted_27 = { class: "card-header" };
const _hoisted_28 = { class: "card-title" };
const _hoisted_29 = { class: "card-body" };
const _hoisted_30 = { class: "form-unit" };
const _hoisted_31 = { class: "form-unit" };
const _hoisted_32 = {
  key: 0,
  class: "form-hint"
};
const _hoisted_33 = {
  key: 0,
  class: "form-hint"
};
const _hoisted_34 = { class: "config-card" };
const _hoisted_35 = { class: "card-header" };
const _hoisted_36 = { class: "card-title" };
const _hoisted_37 = { class: "card-body" };
const _hoisted_38 = { class: "permission-entry" };
const _hoisted_39 = { class: "entry-title" };
const _hoisted_40 = { class: "entry-grid" };
const _hoisted_41 = { class: "config-section" };
const _hoisted_42 = { class: "section-title" };
const _hoisted_43 = { class: "config-cards" };
const _hoisted_44 = { class: "config-card" };
const _hoisted_45 = { class: "card-header" };
const _hoisted_46 = { class: "card-title" };
const _hoisted_47 = { class: "card-body" };
const _hoisted_48 = { class: "config-card" };
const _hoisted_49 = { class: "card-header" };
const _hoisted_50 = { class: "card-title" };
const _hoisted_51 = { class: "card-body" };
const _hoisted_52 = { class: "config-section" };
const _hoisted_53 = { class: "section-title" };
const _hoisted_54 = { class: "config-cards" };
const _hoisted_55 = { class: "config-card" };
const _hoisted_56 = { class: "card-header" };
const _hoisted_57 = { class: "card-title" };
const _hoisted_58 = { class: "card-body" };
const _hoisted_59 = { class: "form-unit" };
const _hoisted_60 = { class: "config-card" };
const _hoisted_61 = { class: "card-header" };
const _hoisted_62 = { class: "card-title" };
const _hoisted_63 = { class: "card-body" };
const _hoisted_64 = { class: "system-info" };
const _hoisted_65 = { class: "info-row" };
const _hoisted_66 = { class: "info-label" };
const _hoisted_67 = { class: "info-row" };
const _hoisted_68 = { class: "info-label" };
const _hoisted_69 = { class: "info-row" };
const _hoisted_70 = { class: "info-label" };
const _hoisted_71 = { class: "info-row" };
const _hoisted_72 = { class: "info-label" };
const _hoisted_73 = { class: "info-row" };
const _hoisted_74 = { class: "info-label" };
const _hoisted_75 = { class: "info-value status-ok" };
const _hoisted_76 = { class: "info-row" };
const _hoisted_77 = { class: "info-label" };
const _hoisted_78 = { class: "action-bar" };
const _sfc_main = {
  __name: "config",
  setup(__props) {
    const { t, locale } = useI18n();
    const router = useRouter();
    const localeStore = useLocaleStore();
    const timezones = ref(COMMON_TIMEZONES);
    function goToPage(path) {
      router.push(path);
    }
    const themeColors = computed(() => [
      { label: t("system.config.theme.colorBlue"), value: "#135bec" },
      { label: t("system.config.theme.colorCyan"), value: "#06b6d4" },
      { label: t("system.config.theme.colorGreen"), value: "#22c55e" },
      { label: t("system.config.theme.colorOrange"), value: "#f59e0b" },
      { label: t("system.config.theme.colorRed"), value: "#ef4444" },
      { label: t("system.config.theme.colorPurple"), value: "#8b5cf6" }
    ]);
    const config2 = reactive({
      // 基础设置
      theme: "light",
      primaryColor: "#135bec",
      sidebarCollapsed: false,
      language: "zh-CN",
      locale: localeStore.locale,
      timezone: localeStore.timezone,
      dateFormat: "YYYY-MM-DD",
      // 安全设置
      sessionTimeout: 30,
      passwordMinLength: 8,
      passwordComplexity: true,
      loginLockEnabled: true,
      forcePasswordReset: false,
      defaultRole: "user",
      ipWhitelistEnabled: false,
      twoFactorAuth: false,
      auditLogEnabled: true,
      // 通知设置
      notifyInApp: true,
      notifyEmail: true,
      notifySms: false,
      approvalReminder: true,
      contractExpiryReminder: true,
      // 邮件配置
      smtpHost: "",
      smtpPort: 465,
      smtpFrom: "",
      smtpUsername: "",
      smtpPassword: "",
      // 系统维护
      systemName: "合同管理系统",
      maxUploadSize: 50,
      dataRetentionDays: 365,
      debugMode: false
    });
    const originalConfig = JSON.parse(JSON.stringify(config2));
    function saveConfig() {
      localStorage.setItem("systemConfig", JSON.stringify(config2));
      if (config2.locale !== locale.value) {
        localeStore.setLocale(config2.locale);
      }
      localeStore.setTimezone(config2.timezone);
      ElMessage.success(t("system.config.saveSuccess"));
    }
    function resetConfig() {
      Object.assign(config2, originalConfig);
      ElMessage.info(t("system.config.resetSuccess"));
    }
    function testEmailConfig() {
      if (!config2.smtpHost || !config2.smtpFrom) {
        ElMessage.warning(t("system.config.mail.incomplete"));
        return;
      }
      ElMessage.success(t("system.config.mail.testSent"));
    }
    function handleLanguageChange(lang) {
      config2.locale = lang;
      localeStore.setLocale(lang);
      ElMessage.success(lang === "zh-CN" ? t("system.config.locale.switchedZh") : t("system.config.locale.switchedEn"));
    }
    return (_ctx, _cache) => {
      const _component_el_radio = resolveComponent("el-radio");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_button = resolveComponent("el-button");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("system.config.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("system.config.pageDesc")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("h3", _hoisted_8, toDisplayString(_ctx.$t("system.config.general")), 1),
            createBaseVNode("div", _hoisted_9, [
              createBaseVNode("div", _hoisted_10, [
                createBaseVNode("div", _hoisted_11, [
                  _cache[34] || (_cache[34] = createStaticVNode('<div class="card-icon theme" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><circle cx="12" cy="12" r="5" data-v-c5285101></circle><line x1="12" y1="1" x2="12" y2="3" data-v-c5285101></line><line x1="12" y1="21" x2="12" y2="23" data-v-c5285101></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-v-c5285101></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-v-c5285101></line><line x1="1" y1="12" x2="3" y2="12" data-v-c5285101></line><line x1="21" y1="12" x2="23" y2="12" data-v-c5285101></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-v-c5285101></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-v-c5285101></line></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_12, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.theme.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.theme.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_13, [
                  createVNode(_component_el_form, { "label-width": "100px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.theme.interfaceTheme")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_radio_group, {
                            modelValue: config2.theme,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => config2.theme = $event)
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_radio, { value: "light" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("system.config.theme.light")), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_radio, { value: "dark" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("system.config.theme.dark")), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_radio, { value: "auto" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("system.config.theme.auto")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.theme.primaryColor")
                      }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_14, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(themeColors.value, (color) => {
                              return openBlock(), createElementBlock("div", {
                                key: color.value,
                                class: normalizeClass(["color-item", { active: config2.primaryColor === color.value }]),
                                style: normalizeStyle({ background: color.value }),
                                onClick: ($event) => config2.primaryColor = color.value
                              }, [
                                config2.primaryColor === color.value ? (openBlock(), createElementBlock("svg", _hoisted_16, [..._cache[35] || (_cache[35] = [
                                  createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                                ])])) : createCommentVNode("", true)
                              ], 14, _hoisted_15);
                            }), 128))
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.theme.sidebar")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.sidebarCollapsed,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => config2.sidebarCollapsed = $event),
                            "active-text": _ctx.$t("system.config.theme.collapse"),
                            "inactive-text": _ctx.$t("system.config.theme.expand")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_17, [
                createBaseVNode("div", _hoisted_18, [
                  _cache[36] || (_cache[36] = createStaticVNode('<div class="card-icon language" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><circle cx="12" cy="12" r="10" data-v-c5285101></circle><line x1="2" y1="12" x2="22" y2="12" data-v-c5285101></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" data-v-c5285101></path></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.locale.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.locale.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createVNode(_component_el_form, { "label-width": "100px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.locale.interfaceLanguage")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.locale,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => config2.locale = $event),
                            style: { "width": "200px" },
                            onChange: handleLanguageChange
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(localeStore).availableLocales, (item) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: item.value,
                                  value: item.value,
                                  label: item.label
                                }, null, 8, ["value", "label"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.locale.timezone")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.timezone,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => config2.timezone = $event),
                            filterable: "",
                            "allow-create": "",
                            style: { "width": "200px" }
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(timezones.value, (tz) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: tz,
                                  value: tz,
                                  label: tz
                                }, null, 8, ["value", "label"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.locale.dateFormat")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.dateFormat,
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => config2.dateFormat = $event),
                            style: { "width": "200px" }
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                value: "YYYY-MM-DD",
                                label: "2024-01-15"
                              }),
                              createVNode(_component_el_option, {
                                value: "DD/MM/YYYY",
                                label: "15/01/2024"
                              }),
                              createVNode(_component_el_option, {
                                value: "MM/DD/YYYY",
                                label: "01/15/2024"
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
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_21, [
            createBaseVNode("h3", _hoisted_22, toDisplayString(_ctx.$t("currency.title")), 1),
            createVNode(CurrencyManager)
          ]),
          createBaseVNode("div", _hoisted_23, [
            createBaseVNode("h3", _hoisted_24, toDisplayString(_ctx.$t("system.config.security")), 1),
            createBaseVNode("div", _hoisted_25, [
              createBaseVNode("div", _hoisted_26, [
                createBaseVNode("div", _hoisted_27, [
                  _cache[37] || (_cache[37] = createBaseVNode("div", { class: "card-icon security" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })
                    ])
                  ], -1)),
                  createBaseVNode("div", _hoisted_28, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.loginSecurity.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.loginSecurity.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_29, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.loginSecurity.sessionTimeout")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.sessionTimeout,
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => config2.sessionTimeout = $event),
                            min: 5,
                            max: 1440
                          }, null, 8, ["modelValue"]),
                          createBaseVNode("span", _hoisted_30, toDisplayString(_ctx.$t("system.config.unitMinutes")), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.loginSecurity.passwordMinLength")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.passwordMinLength,
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => config2.passwordMinLength = $event),
                            min: 6,
                            max: 20
                          }, null, 8, ["modelValue"]),
                          createBaseVNode("span", _hoisted_31, toDisplayString(_ctx.$t("system.config.unitChars")), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.loginSecurity.passwordComplexity")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.passwordComplexity,
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => config2.passwordComplexity = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.loginSecurity.loginLock")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.loginLockEnabled,
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => config2.loginLockEnabled = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"]),
                          config2.loginLockEnabled ? (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(_ctx.$t("system.config.loginSecurity.loginLockHint")), 1)) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.loginSecurity.forcePasswordReset")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.forcePasswordReset,
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => config2.forcePasswordReset = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"]),
                          config2.forcePasswordReset ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(_ctx.$t("system.config.loginSecurity.forcePasswordResetHint")), 1)) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_34, [
                createBaseVNode("div", _hoisted_35, [
                  _cache[38] || (_cache[38] = createBaseVNode("div", { class: "card-icon permission" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("rect", {
                        x: "3",
                        y: "11",
                        width: "18",
                        height: "11",
                        rx: "2",
                        ry: "2"
                      }),
                      createBaseVNode("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                    ])
                  ], -1)),
                  createBaseVNode("div", _hoisted_36, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.permissionControl.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.permissionControl.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_37, [
                  createBaseVNode("div", _hoisted_38, [
                    createBaseVNode("div", _hoisted_39, toDisplayString(_ctx.$t("system.permissions.title")), 1),
                    createBaseVNode("div", _hoisted_40, [
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[10] || (_cache[10] = ($event) => goToPage("/system/users"))
                      }, [
                        _cache[39] || (_cache[39] = createStaticVNode('<div class="entry-icon users" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-c5285101></path><circle cx="9" cy="7" r="4" data-v-c5285101></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-c5285101></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-c5285101></path></svg></div>', 1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.users.title")), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[11] || (_cache[11] = ($event) => goToPage("/system/roles"))
                      }, [
                        _cache[40] || (_cache[40] = createBaseVNode("div", { class: "entry-icon roles" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })
                          ])
                        ], -1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.roles.title")), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[12] || (_cache[12] = ($event) => goToPage("/system/menus"))
                      }, [
                        _cache[41] || (_cache[41] = createStaticVNode('<div class="entry-icon menus" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><line x1="3" y1="12" x2="21" y2="12" data-v-c5285101></line><line x1="3" y1="6" x2="21" y2="6" data-v-c5285101></line><line x1="3" y1="18" x2="21" y2="18" data-v-c5285101></line></svg></div>', 1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.menus.title")), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[13] || (_cache[13] = ($event) => goToPage("/system/departments"))
                      }, [
                        _cache[42] || (_cache[42] = createBaseVNode("div", { class: "entry-icon depts" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
                            createBaseVNode("polyline", { points: "9 22 9 12 15 12 15 22" })
                          ])
                        ], -1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.departments.title")), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[14] || (_cache[14] = ($event) => goToPage("/system/permissions"))
                      }, [
                        _cache[43] || (_cache[43] = createBaseVNode("div", { class: "entry-icon perms" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
                            createBaseVNode("path", { d: "M9 12l2 2 4-4" })
                          ])
                        ], -1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.permissions.title")), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[15] || (_cache[15] = ($event) => goToPage("/system/logs"))
                      }, [
                        _cache[44] || (_cache[44] = createStaticVNode('<div class="entry-icon logs" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-c5285101></path><polyline points="14 2 14 8 20 8" data-v-c5285101></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-c5285101></line><line x1="16" y1="17" x2="8" y2="17" data-v-c5285101></line><polyline points="10 9 9 9 8 9" data-v-c5285101></polyline></svg></div>', 1)),
                        createBaseVNode("span", null, toDisplayString(_ctx.$t("system.logs.title")), 1)
                      ])
                    ])
                  ]),
                  createVNode(_component_el_divider),
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.permissionControl.defaultRole")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.defaultRole,
                            "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => config2.defaultRole = $event),
                            style: { "width": "200px" }
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                value: "user",
                                label: _ctx.$t("system.config.permissionControl.roleUser")
                              }, null, 8, ["label"]),
                              createVNode(_component_el_option, {
                                value: "operator",
                                label: _ctx.$t("system.config.permissionControl.roleOperator")
                              }, null, 8, ["label"]),
                              createVNode(_component_el_option, {
                                value: "admin",
                                label: _ctx.$t("system.config.permissionControl.roleAdmin")
                              }, null, 8, ["label"])
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.permissionControl.ipWhitelist")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.ipWhitelistEnabled,
                            "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => config2.ipWhitelistEnabled = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.permissionControl.twoFactor")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.twoFactorAuth,
                            "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => config2.twoFactorAuth = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.permissionControl.auditLog")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.auditLogEnabled,
                            "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => config2.auditLogEnabled = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_41, [
            createBaseVNode("h3", _hoisted_42, toDisplayString(_ctx.$t("system.config.notification")), 1),
            createBaseVNode("div", _hoisted_43, [
              createBaseVNode("div", _hoisted_44, [
                createBaseVNode("div", _hoisted_45, [
                  _cache[45] || (_cache[45] = createBaseVNode("div", { class: "card-icon notification" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                      createBaseVNode("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
                    ])
                  ], -1)),
                  createBaseVNode("div", _hoisted_46, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.notificationSettings.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.notificationSettings.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_47, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.notificationSettings.inApp")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifyInApp,
                            "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => config2.notifyInApp = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.notificationSettings.email")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifyEmail,
                            "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => config2.notifyEmail = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.notificationSettings.sms")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifySms,
                            "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => config2.notifySms = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.notificationSettings.approvalReminder")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.approvalReminder,
                            "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => config2.approvalReminder = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.notificationSettings.contractExpiry")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.contractExpiryReminder,
                            "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => config2.contractExpiryReminder = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_48, [
                createBaseVNode("div", _hoisted_49, [
                  _cache[46] || (_cache[46] = createBaseVNode("div", { class: "card-icon email" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
                      createBaseVNode("polyline", { points: "22,6 12,13 2,6" })
                    ])
                  ], -1)),
                  createBaseVNode("div", _hoisted_50, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.mail.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.mail.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_51, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.mail.smtpHost")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpHost,
                            "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => config2.smtpHost = $event),
                            placeholder: "smtp.example.com"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.mail.smtpPort")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.smtpPort,
                            "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => config2.smtpPort = $event),
                            min: 1,
                            max: 65535
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.mail.smtpFrom")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpFrom,
                            "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => config2.smtpFrom = $event),
                            placeholder: "noreply@example.com"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.mail.username")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpUsername,
                            "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => config2.smtpUsername = $event),
                            placeholder: _ctx.$t("system.config.mail.usernamePlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.mail.password")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpPassword,
                            "onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => config2.smtpPassword = $event),
                            type: "password",
                            "show-password": "",
                            placeholder: _ctx.$t("system.config.mail.passwordPlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, null, {
                        default: withCtx(() => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            onClick: testEmailConfig
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("system.config.mail.testEmail")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_52, [
            createBaseVNode("h3", _hoisted_53, toDisplayString(_ctx.$t("system.config.maintenance")), 1),
            createBaseVNode("div", _hoisted_54, [
              createBaseVNode("div", _hoisted_55, [
                createBaseVNode("div", _hoisted_56, [
                  _cache[47] || (_cache[47] = createBaseVNode("div", { class: "card-icon system" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                      }),
                      createBaseVNode("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
                    ])
                  ], -1)),
                  createBaseVNode("div", _hoisted_57, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.systemParams.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.systemParams.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_58, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.systemParams.systemName")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.systemName,
                            "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => config2.systemName = $event),
                            placeholder: _ctx.$t("system.config.systemParams.systemNamePlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.systemParams.maxUploadSize")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.maxUploadSize,
                            "onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => config2.maxUploadSize = $event),
                            min: 1,
                            max: 100
                          }, null, 8, ["modelValue"]),
                          _cache[48] || (_cache[48] = createBaseVNode("span", { class: "form-unit" }, "MB", -1))
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.systemParams.dataRetentionDays")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.dataRetentionDays,
                            "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => config2.dataRetentionDays = $event),
                            min: 30,
                            max: 3650
                          }, null, 8, ["modelValue"]),
                          createBaseVNode("span", _hoisted_59, toDisplayString(_ctx.$t("system.config.unitDays")), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_form_item, {
                        label: _ctx.$t("system.config.systemParams.debugMode")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.debugMode,
                            "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => config2.debugMode = $event),
                            "active-text": _ctx.$t("system.config.on"),
                            "inactive-text": _ctx.$t("system.config.off")
                          }, null, 8, ["modelValue", "active-text", "inactive-text"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_60, [
                createBaseVNode("div", _hoisted_61, [
                  _cache[49] || (_cache[49] = createStaticVNode('<div class="card-icon info" data-v-c5285101><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-c5285101><circle cx="12" cy="12" r="10" data-v-c5285101></circle><line x1="12" y1="16" x2="12" y2="12" data-v-c5285101></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-c5285101></line></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_62, [
                    createBaseVNode("span", null, toDisplayString(_ctx.$t("system.config.systemInfo.title")), 1),
                    createBaseVNode("p", null, toDisplayString(_ctx.$t("system.config.systemInfo.desc")), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_63, [
                  createBaseVNode("div", _hoisted_64, [
                    createBaseVNode("div", _hoisted_65, [
                      createBaseVNode("span", _hoisted_66, toDisplayString(_ctx.$t("system.config.systemInfo.version")), 1),
                      _cache[50] || (_cache[50] = createBaseVNode("span", { class: "info-value" }, "v1.0.0", -1))
                    ]),
                    createBaseVNode("div", _hoisted_67, [
                      createBaseVNode("span", _hoisted_68, toDisplayString(_ctx.$t("system.config.systemInfo.buildTime")), 1),
                      _cache[51] || (_cache[51] = createBaseVNode("span", { class: "info-value" }, "2026-02-27", -1))
                    ]),
                    createBaseVNode("div", _hoisted_69, [
                      createBaseVNode("span", _hoisted_70, toDisplayString(_ctx.$t("system.config.systemInfo.frontend")), 1),
                      _cache[52] || (_cache[52] = createBaseVNode("span", { class: "info-value" }, "Vue 3 + Element Plus", -1))
                    ]),
                    createBaseVNode("div", _hoisted_71, [
                      createBaseVNode("span", _hoisted_72, toDisplayString(_ctx.$t("system.config.systemInfo.nodeVersion")), 1),
                      _cache[53] || (_cache[53] = createBaseVNode("span", { class: "info-value" }, "v18.19.0", -1))
                    ]),
                    createBaseVNode("div", _hoisted_73, [
                      createBaseVNode("span", _hoisted_74, toDisplayString(_ctx.$t("system.config.systemInfo.serverStatus")), 1),
                      createBaseVNode("span", _hoisted_75, toDisplayString(_ctx.$t("system.config.systemInfo.running")), 1)
                    ]),
                    createBaseVNode("div", _hoisted_76, [
                      createBaseVNode("span", _hoisted_77, toDisplayString(_ctx.$t("system.config.systemInfo.lastUpdated")), 1),
                      _cache[54] || (_cache[54] = createBaseVNode("span", { class: "info-value" }, "2026-03-02 10:30:00", -1))
                    ])
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_78, [
            createVNode(_component_el_button, { onClick: resetConfig }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.reset")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: saveConfig
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("system.config.saveConfig")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const config = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c5285101"]]);
export {
  config as default
};
