import { aV as useI18n, r as ref, m as onMounted, ag as resolveComponent, H as openBlock, I as createBlock, O as withCtx, M as createVNode, u as unref, L as createElementBlock, F as Fragment, ab as renderList, P as createBaseVNode, Z as toDisplayString, c as computed, aU as useRouter, j as reactive, ah as resolveDirective, Y as createTextVNode, X as createCommentVNode, R as normalizeClass, V as withDirectives } from "./vue-vendor-BdjcYOWI.js";
import { a as useLocaleStore, C as COMMON_TIMEZONES, F as FALLBACK_CURRENCIES, u as useAuthStore, c as getLoginLogs, d as changePassword } from "./index-CrujInxH.js";
import { E as ElMessage, D as edit_default, aa as refresh_default, ao as sunny_default, $ as reading_default, G as bell_default, j as message_default } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1$1 = { class: "locale-preferences__header" };
const _hoisted_2$1 = { class: "locale-preferences__title" };
const _hoisted_3$1 = { class: "locale-preferences__desc" };
const _hoisted_4$1 = { class: "locale-preferences__tip" };
const _hoisted_5$1 = { class: "locale-preferences__tip" };
const _sfc_main$1 = {
  __name: "LocalePreferences",
  setup(__props) {
    const { t } = useI18n();
    const localeStore = useLocaleStore();
    const locale = computed({
      get: () => localeStore.locale,
      set: () => {
      }
    });
    const timezone = ref(localeStore.timezone);
    const defaultCurrency = ref(localeStore.defaultCurrency);
    const timezones = ref(COMMON_TIMEZONES);
    const currencies = ref(FALLBACK_CURRENCIES);
    function onLocaleChange(value) {
      localeStore.setLocale(value);
      ElMessage.success(t("preferences.saved"));
    }
    function onTimezoneChange(value) {
      localeStore.setTimezone(value);
      ElMessage.success(t("preferences.saved"));
    }
    function onCurrencyChange(value) {
      localeStore.setDefaultCurrency(value);
      ElMessage.success(t("preferences.saved"));
    }
    onMounted(async () => {
      const list = await localeStore.loadCurrencies();
      if (list && list.length) {
        currencies.value = list;
      }
      timezone.value = localeStore.timezone;
      defaultCurrency.value = localeStore.defaultCurrency;
    });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_card = resolveComponent("el-card");
      return openBlock(), createBlock(_component_el_card, {
        class: "locale-preferences",
        shadow: "never"
      }, {
        header: withCtx(() => [
          createBaseVNode("div", _hoisted_1$1, [
            createBaseVNode("span", _hoisted_2$1, toDisplayString(unref(t)("preferences.title")), 1),
            createBaseVNode("span", _hoisted_3$1, toDisplayString(unref(t)("preferences.desc")), 1)
          ])
        ]),
        default: withCtx(() => [
          createVNode(_component_el_form, {
            "label-position": "top",
            class: "locale-preferences__form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: unref(t)("preferences.language")
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: locale.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => locale.value = $event),
                    onChange: onLocaleChange,
                    style: { "width": "100%" }
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(localeStore).availableLocales, (item) => {
                        return openBlock(), createBlock(_component_el_option, {
                          key: item.value,
                          label: item.label,
                          value: item.value
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: unref(t)("preferences.timezone")
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: timezone.value,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => timezone.value = $event),
                    filterable: "",
                    "allow-create": "",
                    "default-first-option": "",
                    style: { "width": "100%" },
                    onChange: onTimezoneChange
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(timezones.value, (tz) => {
                        return openBlock(), createBlock(_component_el_option, {
                          key: tz,
                          label: tz,
                          value: tz
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createBaseVNode("div", _hoisted_4$1, toDisplayString(unref(t)("preferences.timezoneTip")), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_form_item, {
                label: unref(t)("preferences.defaultCurrency")
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: defaultCurrency.value,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => defaultCurrency.value = $event),
                    style: { "width": "100%" },
                    onChange: onCurrencyChange
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(currencies.value, (c) => {
                        return openBlock(), createBlock(_component_el_option, {
                          key: c.code,
                          label: `${c.code} · ${c.name} (${c.symbol})`,
                          value: c.code
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createBaseVNode("div", _hoisted_5$1, toDisplayString(unref(t)("preferences.currencyTip")), 1)
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
};
const LocalePreferences = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-d29a6ca3"]]);
const _hoisted_1 = { class: "profile-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "page-title" };
const _hoisted_4 = { class: "page-desc" };
const _hoisted_5 = { class: "content-wrapper" };
const _hoisted_6 = { class: "profile-main" };
const _hoisted_7 = { class: "section-card" };
const _hoisted_8 = { class: "card-header" };
const _hoisted_9 = { class: "card-title" };
const _hoisted_10 = {
  key: 0,
  class: "header-actions"
};
const _hoisted_11 = { class: "profile-info" };
const _hoisted_12 = { class: "avatar-section" };
const _hoisted_13 = {
  key: 0,
  class: "avatar-large"
};
const _hoisted_14 = ["src", "alt"];
const _hoisted_15 = {
  key: 1,
  class: "avatar-large"
};
const _hoisted_16 = ["src", "alt"];
const _hoisted_17 = {
  key: 2,
  class: "avatar-large"
};
const _hoisted_18 = { class: "avatar-picker" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = ["src", "alt"];
const _hoisted_21 = {
  key: 1,
  class: "info-grid"
};
const _hoisted_22 = { class: "info-item" };
const _hoisted_23 = { class: "label" };
const _hoisted_24 = { class: "value" };
const _hoisted_25 = { class: "info-item" };
const _hoisted_26 = { class: "label" };
const _hoisted_27 = { class: "value" };
const _hoisted_28 = { class: "info-item" };
const _hoisted_29 = { class: "label" };
const _hoisted_30 = { class: "value" };
const _hoisted_31 = { class: "info-item" };
const _hoisted_32 = { class: "label" };
const _hoisted_33 = { class: "value" };
const _hoisted_34 = { class: "info-item" };
const _hoisted_35 = { class: "label" };
const _hoisted_36 = { class: "info-item" };
const _hoisted_37 = { class: "label" };
const _hoisted_38 = { class: "value" };
const _hoisted_39 = { class: "section-card" };
const _hoisted_40 = { class: "card-header" };
const _hoisted_41 = { class: "card-title" };
const _hoisted_42 = { class: "password-form" };
const _hoisted_43 = { class: "section-card" };
const _hoisted_44 = { class: "card-header" };
const _hoisted_45 = { class: "card-title" };
const _hoisted_46 = { class: "logs-table" };
const _hoisted_47 = {
  key: 0,
  class: "pagination-wrapper"
};
const _hoisted_48 = { class: "profile-side" };
const _hoisted_49 = { class: "section-card" };
const _hoisted_50 = { class: "card-header" };
const _hoisted_51 = { class: "card-title" };
const _hoisted_52 = { class: "settings-list" };
const _hoisted_53 = { class: "setting-item" };
const _hoisted_54 = { class: "setting-info" };
const _hoisted_55 = { class: "setting-label" };
const _hoisted_56 = { class: "setting-desc" };
const _hoisted_57 = { class: "setting-item" };
const _hoisted_58 = { class: "setting-info" };
const _hoisted_59 = { class: "setting-label" };
const _hoisted_60 = { class: "setting-desc" };
const _hoisted_61 = { class: "setting-item" };
const _hoisted_62 = { class: "setting-info" };
const _hoisted_63 = { class: "setting-label" };
const _hoisted_64 = { class: "setting-desc" };
const _hoisted_65 = { class: "setting-item" };
const _hoisted_66 = { class: "setting-info" };
const _hoisted_67 = { class: "setting-label" };
const _hoisted_68 = { class: "setting-desc" };
const _hoisted_69 = { class: "section-card" };
const _hoisted_70 = { class: "card-header" };
const _hoisted_71 = { class: "card-title" };
const _hoisted_72 = { class: "stats-grid" };
const _hoisted_73 = { class: "stat-item" };
const _hoisted_74 = { class: "stat-value" };
const _hoisted_75 = { class: "stat-label" };
const _hoisted_76 = { class: "stat-item" };
const _hoisted_77 = { class: "stat-value" };
const _hoisted_78 = { class: "stat-label" };
const _hoisted_79 = { class: "stat-item" };
const _hoisted_80 = { class: "stat-value" };
const _hoisted_81 = { class: "stat-label" };
const _hoisted_82 = { class: "section-card" };
const _hoisted_83 = { class: "card-header" };
const _hoisted_84 = { class: "card-title" };
const _hoisted_85 = { class: "activity-list" };
const _hoisted_86 = { class: "activity-content" };
const _hoisted_87 = { class: "activity-text" };
const _hoisted_88 = { class: "activity-time" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { t, locale } = useI18n();
    const router = useRouter();
    const authStore = useAuthStore();
    const userInfo = computed(() => authStore.userInfo);
    const activeTab = ref("info");
    const isEditing = ref(false);
    const userAvatarUrl = computed(() => userInfo.value.avatar || "");
    const userAvatarText = computed(() => {
      const name = userInfo.value.realName || userInfo.value.username || "U";
      return name.charAt(0).toUpperCase();
    });
    const hasAvatar = computed(() => !!userAvatarUrl.value);
    const formData = ref({
      username: "",
      realName: "",
      email: "",
      phone: "",
      avatar: ""
    });
    const avatarOptions = ref([
      "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=legal",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=lisi",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=avatar1",
      "https://api.dicebear.com/7.x/avataaars/svg?seed=avatar2"
    ]);
    const showAvatarPicker = ref(false);
    const passwordFormRef = ref(null);
    const passwordLoading = ref(false);
    const passwordForm = reactive({
      oldPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    const validateConfirmPassword = (rule, value, callback) => {
      if (value !== passwordForm.newPassword) {
        callback(new Error(t("profile.passwordMismatch")));
      } else {
        callback();
      }
    };
    const passwordRules = {
      oldPassword: [
        { required: true, message: t("profile.oldPasswordRequired"), trigger: "blur" }
      ],
      newPassword: [
        { required: true, message: t("profile.newPasswordRequired"), trigger: "blur" },
        { min: 6, max: 20, message: t("profile.passwordLength"), trigger: "blur" }
      ],
      confirmPassword: [
        { required: true, message: t("profile.confirmPasswordRequired"), trigger: "blur" },
        { validator: validateConfirmPassword, trigger: "blur" }
      ]
    };
    const logsLoading = ref(false);
    const loginLogs = ref([]);
    const logsPage = ref(1);
    const logsPageSize = ref(10);
    const logsTotal = ref(0);
    const settings = reactive({
      theme: localStorage.getItem("theme") || "light",
      language: localStorage.getItem("language") || "zh-CN",
      notifyEnabled: localStorage.getItem("notifyEnabled") !== "false",
      emailNotify: localStorage.getItem("emailNotify") === "true"
    });
    const stats = reactive({
      pendingApproval: 0,
      approved: 0,
      myContracts: 0
    });
    const recentActivities = ref([]);
    function getRoleText(role) {
      const roles = {
        admin: t("profile.roleAdmin"),
        legal: t("profile.roleLegal"),
        business: t("profile.roleBusiness"),
        operator: t("profile.roleOperator"),
        user: t("profile.roleUser")
      };
      return roles[role] || t("profile.roleDefault");
    }
    function getRoleType(role) {
      const types = {
        admin: "danger",
        legal: "warning",
        business: "success",
        operator: "info",
        user: ""
      };
      return types[role] || "";
    }
    function handleSave() {
      const updatedInfo = {
        ...userInfo.value,
        ...formData.value
      };
      authStore.setUserInfo(updatedInfo);
      isEditing.value = false;
      ElMessage.success(t("profile.saveSuccess"));
    }
    function handleCancel() {
      formData.value = {
        username: userInfo.value.username || "",
        realName: userInfo.value.realName || "",
        email: userInfo.value.email || "",
        phone: userInfo.value.phone || "",
        avatar: userInfo.value.avatar || ""
      };
      isEditing.value = false;
    }
    function selectAvatar(url) {
      formData.value.avatar = url;
    }
    function confirmAvatar() {
      showAvatarPicker.value = false;
    }
    async function handleChangePassword() {
      try {
        await passwordFormRef.value.validate();
        passwordLoading.value = true;
        await changePassword({
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword
        });
        ElMessage.success(t("profile.passwordChanged"));
        resetPasswordForm();
        setTimeout(async () => {
          await authStore.logout();
          router.push("/login");
        }, 1500);
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(error.message || t("profile.passwordChangeFailed"));
        }
      } finally {
        passwordLoading.value = false;
      }
    }
    function resetPasswordForm() {
      var _a;
      passwordForm.oldPassword = "";
      passwordForm.newPassword = "";
      passwordForm.confirmPassword = "";
      (_a = passwordFormRef.value) == null ? void 0 : _a.clearValidate();
    }
    async function loadLoginLogs() {
      logsLoading.value = true;
      try {
        const res = await getLoginLogs({
          page: logsPage.value,
          pageSize: logsPageSize.value
        });
        loginLogs.value = res.data || res.records || [];
        logsTotal.value = res.total || loginLogs.length;
      } catch (error) {
        loginLogs.value = getMockLoginLogs();
        logsTotal.value = loginLogs.value.length;
      } finally {
        logsLoading.value = false;
      }
    }
    function getMockLoginLogs() {
      return [
        {
          loginTime: /* @__PURE__ */ new Date(),
          ipAddress: "192.168.1.100",
          location: t("profile.locationShanghai"),
          device: "Windows",
          browser: "Chrome 120",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 864e5),
          ipAddress: "192.168.1.100",
          location: t("profile.locationShanghai"),
          device: "Windows",
          browser: "Chrome 120",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 1728e5),
          ipAddress: "192.168.1.101",
          location: t("profile.locationBeijing"),
          device: "MacOS",
          browser: "Safari 17",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 2592e5),
          ipAddress: "10.0.0.50",
          location: t("profile.locationShenzhen"),
          device: "iPhone",
          browser: t("profile.browserWechat"),
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 3456e5),
          ipAddress: "192.168.1.100",
          location: t("profile.locationShanghai"),
          device: "Windows",
          browser: "Firefox 121",
          status: "failed"
        }
      ];
    }
    function formatDateTime(date) {
      if (!date) return "-";
      const d = new Date(date);
      return d.toLocaleString(locale.value, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    function handleThemeChange(value) {
      localStorage.setItem("theme", value);
      if (value === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      ElMessage.success(t("profile.themeUpdated"));
    }
    function handleLanguageChange(value) {
      locale.value = value;
      localStorage.setItem("language", value);
      ElMessage.success(t("profile.languageChanged"));
    }
    function handleNotifyChange(value) {
      localStorage.setItem("notifyEnabled", value);
    }
    function handleEmailNotifyChange(value) {
      localStorage.setItem("emailNotify", value);
    }
    function loadStats() {
      stats.pendingApproval = 12;
      stats.approved = 45;
      stats.myContracts = 28;
    }
    function loadRecentActivities() {
      recentActivities.value = [
        { text: t("profile.activityCreated"), time: t("profile.timeTwoHoursAgo") },
        { text: t("profile.activityApproved"), time: t("profile.timeYesterday") },
        { text: t("profile.activityUploaded"), time: t("profile.timeThreeDaysAgo") }
      ];
    }
    onMounted(() => {
      formData.value = {
        username: userInfo.value.username || "",
        realName: userInfo.value.realName || "",
        email: userInfo.value.email || "",
        phone: userInfo.value.phone || "",
        avatar: userInfo.value.avatar || ""
      };
      loadLoginLogs();
      loadStats();
      loadRecentActivities();
      settings.language = localStorage.getItem("language") || "zh-CN";
      locale.value = settings.language;
      settings.theme = localStorage.getItem("theme") || "light";
    });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_empty = resolveComponent("el-empty");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("h1", _hoisted_3, toDisplayString(_ctx.$t("profile.title")), 1),
          createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t("profile.desc")), 1)
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => activeTab.value = $event),
              class: "profile-tabs"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("profile.tabInfo"),
                  name: "info"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_7, [
                      createBaseVNode("div", _hoisted_8, [
                        createBaseVNode("h2", _hoisted_9, toDisplayString(_ctx.$t("profile.personalInfo")), 1),
                        isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_10, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: handleCancel
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            onClick: handleSave
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("common.save")), 1)
                            ]),
                            _: 1
                          })
                        ])) : (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          size: "small",
                          onClick: _cache[0] || (_cache[0] = ($event) => isEditing.value = true)
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(edit_default))
                              ]),
                              _: 1
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("profile.editProfile")), 1)
                          ]),
                          _: 1
                        }))
                      ]),
                      createBaseVNode("div", _hoisted_11, [
                        createBaseVNode("div", _hoisted_12, [
                          hasAvatar.value && !isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_13, [
                            createBaseVNode("img", {
                              src: userAvatarUrl.value,
                              alt: _ctx.$t("profile.avatarAlt")
                            }, null, 8, _hoisted_14)
                          ])) : formData.value.avatar && isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_15, [
                            createBaseVNode("img", {
                              src: formData.value.avatar,
                              alt: _ctx.$t("profile.avatarAlt")
                            }, null, 8, _hoisted_16)
                          ])) : (openBlock(), createElementBlock("div", _hoisted_17, toDisplayString(userAvatarText.value), 1)),
                          isEditing.value ? (openBlock(), createBlock(_component_el_button, {
                            key: 3,
                            size: "small",
                            text: "",
                            type: "primary",
                            onClick: _cache[1] || (_cache[1] = ($event) => showAvatarPicker.value = true)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("profile.changeAvatar")), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        createVNode(_component_el_dialog, {
                          modelValue: showAvatarPicker.value,
                          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => showAvatarPicker.value = $event),
                          title: _ctx.$t("profile.chooseAvatar"),
                          width: "500px"
                        }, {
                          footer: withCtx(() => [
                            createVNode(_component_el_button, {
                              onClick: _cache[2] || (_cache[2] = ($event) => showAvatarPicker.value = false)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_button, {
                              type: "primary",
                              onClick: confirmAvatar
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.confirm")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          default: withCtx(() => [
                            createBaseVNode("div", _hoisted_18, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(avatarOptions.value, (url) => {
                                return openBlock(), createElementBlock("div", {
                                  key: url,
                                  class: normalizeClass(["avatar-option", { selected: formData.value.avatar === url }]),
                                  onClick: ($event) => selectAvatar(url)
                                }, [
                                  createBaseVNode("img", {
                                    src: url,
                                    alt: _ctx.$t("profile.avatarOptionAlt")
                                  }, null, 8, _hoisted_20)
                                ], 10, _hoisted_19);
                              }), 128))
                            ])
                          ]),
                          _: 1
                        }, 8, ["modelValue", "title"]),
                        isEditing.value ? (openBlock(), createBlock(_component_el_form, {
                          key: 0,
                          model: formData.value,
                          "label-width": "80px",
                          class: "info-form"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.username")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.username,
                                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => formData.value.username = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.realName")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.realName,
                                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.value.realName = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.email")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.email,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.value.email = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.mobile")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.phone,
                                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => formData.value.phone = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["model"])) : (openBlock(), createElementBlock("div", _hoisted_21, [
                          createBaseVNode("div", _hoisted_22, [
                            createBaseVNode("span", _hoisted_23, toDisplayString(_ctx.$t("profile.username")), 1),
                            createBaseVNode("span", _hoisted_24, toDisplayString(userInfo.value.username), 1)
                          ]),
                          createBaseVNode("div", _hoisted_25, [
                            createBaseVNode("span", _hoisted_26, toDisplayString(_ctx.$t("profile.realName")), 1),
                            createBaseVNode("span", _hoisted_27, toDisplayString(userInfo.value.realName || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_28, [
                            createBaseVNode("span", _hoisted_29, toDisplayString(_ctx.$t("profile.email")), 1),
                            createBaseVNode("span", _hoisted_30, toDisplayString(userInfo.value.email || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_31, [
                            createBaseVNode("span", _hoisted_32, toDisplayString(_ctx.$t("profile.phone")), 1),
                            createBaseVNode("span", _hoisted_33, toDisplayString(userInfo.value.phone || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_34, [
                            createBaseVNode("span", _hoisted_35, toDisplayString(_ctx.$t("profile.role")), 1),
                            createVNode(_component_el_tag, {
                              type: getRoleType(userInfo.value.role)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(getRoleText(userInfo.value.role)), 1)
                              ]),
                              _: 1
                            }, 8, ["type"])
                          ]),
                          createBaseVNode("div", _hoisted_36, [
                            createBaseVNode("span", _hoisted_37, toDisplayString(_ctx.$t("profile.department")), 1),
                            createBaseVNode("span", _hoisted_38, toDisplayString(userInfo.value.department || "-"), 1)
                          ])
                        ]))
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("preferences.title"),
                  name: "preferences"
                }, {
                  default: withCtx(() => [
                    createVNode(LocalePreferences)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("profile.tabPassword"),
                  name: "password"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_39, [
                      createBaseVNode("div", _hoisted_40, [
                        createBaseVNode("h2", _hoisted_41, toDisplayString(_ctx.$t("profile.changePasswordTitle")), 1)
                      ]),
                      createBaseVNode("div", _hoisted_42, [
                        createVNode(_component_el_form, {
                          model: passwordForm,
                          rules: passwordRules,
                          ref_key: "passwordFormRef",
                          ref: passwordFormRef,
                          "label-width": "120px"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.currentPassword"),
                              prop: "oldPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.oldPassword,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => passwordForm.oldPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: _ctx.$t("profile.placeholderCurrentPassword")
                                }, null, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.newPassword"),
                              prop: "newPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.newPassword,
                                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => passwordForm.newPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: _ctx.$t("profile.placeholderNewPassword")
                                }, null, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, {
                              label: _ctx.$t("profile.confirmPassword"),
                              prop: "confirmPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.confirmPassword,
                                  "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => passwordForm.confirmPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: _ctx.$t("profile.placeholderConfirmPassword")
                                }, null, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_form_item, null, {
                              default: withCtx(() => [
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  onClick: handleChangePassword,
                                  loading: passwordLoading.value
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(_ctx.$t("profile.confirmChange")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["loading"]),
                                createVNode(_component_el_button, { onClick: resetPasswordForm }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(_ctx.$t("common.reset")), 1)
                                  ]),
                                  _: 1
                                })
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
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("profile.tabLogs"),
                  name: "logs"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_43, [
                      createBaseVNode("div", _hoisted_44, [
                        createBaseVNode("h2", _hoisted_45, toDisplayString(_ctx.$t("profile.tabLogs")), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: loadLoginLogs,
                          loading: logsLoading.value
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(refresh_default))
                              ]),
                              _: 1
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("common.refresh")), 1)
                          ]),
                          _: 1
                        }, 8, ["loading"])
                      ]),
                      createBaseVNode("div", _hoisted_46, [
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: loginLogs.value,
                          stripe: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "loginTime",
                              label: _ctx.$t("profile.loginTime"),
                              width: "180"
                            }, {
                              default: withCtx(({ row }) => [
                                createTextVNode(toDisplayString(formatDateTime(row.loginTime)), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "ipAddress",
                              label: _ctx.$t("profile.ipAddress"),
                              width: "150"
                            }, null, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "location",
                              label: _ctx.$t("profile.loginLocation")
                            }, null, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "device",
                              label: _ctx.$t("profile.device"),
                              width: "120"
                            }, null, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "browser",
                              label: _ctx.$t("profile.browser"),
                              width: "150"
                            }, null, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "status",
                              label: _ctx.$t("common.status"),
                              width: "80"
                            }, {
                              default: withCtx(({ row }) => [
                                createVNode(_component_el_tag, {
                                  type: row.status === "success" ? "success" : "danger",
                                  size: "small"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(row.status === "success" ? _ctx.$t("profile.success") : _ctx.$t("profile.failed")), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["type"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, logsLoading.value]
                        ])
                      ]),
                      logsTotal.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_47, [
                        createVNode(_component_el_pagination, {
                          "current-page": logsPage.value,
                          "onUpdate:currentPage": _cache[11] || (_cache[11] = ($event) => logsPage.value = $event),
                          "page-size": logsPageSize.value,
                          "onUpdate:pageSize": _cache[12] || (_cache[12] = ($event) => logsPageSize.value = $event),
                          total: logsTotal.value,
                          "page-sizes": [10, 20, 50],
                          layout: "total, sizes, prev, pager, next, jumper",
                          onSizeChange: loadLoginLogs,
                          onCurrentChange: loadLoginLogs
                        }, null, 8, ["current-page", "page-size", "total"])
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createBaseVNode("div", _hoisted_48, [
            createBaseVNode("div", _hoisted_49, [
              createBaseVNode("div", _hoisted_50, [
                createBaseVNode("h2", _hoisted_51, toDisplayString(_ctx.$t("profile.personalSettings")), 1)
              ]),
              createBaseVNode("div", _hoisted_52, [
                createBaseVNode("div", _hoisted_53, [
                  createBaseVNode("div", _hoisted_54, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(sunny_default))
                      ]),
                      _: 1
                    }),
                    createBaseVNode("div", null, [
                      createBaseVNode("span", _hoisted_55, toDisplayString(_ctx.$t("profile.uiTheme")), 1),
                      createBaseVNode("span", _hoisted_56, toDisplayString(_ctx.$t("profile.uiThemeDesc")), 1)
                    ])
                  ]),
                  createVNode(_component_el_select, {
                    modelValue: settings.theme,
                    "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => settings.theme = $event),
                    onChange: handleThemeChange,
                    style: { "width": "120px" }
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        value: "light",
                        label: _ctx.$t("profile.lightMode")
                      }, null, 8, ["label"]),
                      createVNode(_component_el_option, {
                        value: "dark",
                        label: _ctx.$t("profile.darkMode")
                      }, null, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_57, [
                  createBaseVNode("div", _hoisted_58, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(reading_default))
                      ]),
                      _: 1
                    }),
                    createBaseVNode("div", null, [
                      createBaseVNode("span", _hoisted_59, toDisplayString(_ctx.$t("profile.uiLanguage")), 1),
                      createBaseVNode("span", _hoisted_60, toDisplayString(_ctx.$t("profile.uiLanguageDesc")), 1)
                    ])
                  ]),
                  createVNode(_component_el_select, {
                    modelValue: settings.language,
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => settings.language = $event),
                    onChange: handleLanguageChange,
                    style: { "width": "140px" }
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        value: "zh-CN",
                        label: _ctx.$t("profile.langZhCN")
                      }, null, 8, ["label"]),
                      createVNode(_component_el_option, {
                        value: "zh-TW",
                        label: _ctx.$t("profile.langZhTW")
                      }, null, 8, ["label"]),
                      createVNode(_component_el_option, {
                        value: "en-US",
                        label: "English"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_61, [
                  createBaseVNode("div", _hoisted_62, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(bell_default))
                      ]),
                      _: 1
                    }),
                    createBaseVNode("div", null, [
                      createBaseVNode("span", _hoisted_63, toDisplayString(_ctx.$t("profile.messageNotify")), 1),
                      createBaseVNode("span", _hoisted_64, toDisplayString(_ctx.$t("profile.messageNotifyDesc")), 1)
                    ])
                  ]),
                  createVNode(_component_el_switch, {
                    modelValue: settings.notifyEnabled,
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => settings.notifyEnabled = $event),
                    onChange: handleNotifyChange
                  }, null, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_65, [
                  createBaseVNode("div", _hoisted_66, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(message_default))
                      ]),
                      _: 1
                    }),
                    createBaseVNode("div", null, [
                      createBaseVNode("span", _hoisted_67, toDisplayString(_ctx.$t("profile.emailNotify")), 1),
                      createBaseVNode("span", _hoisted_68, toDisplayString(_ctx.$t("profile.emailNotifyDesc")), 1)
                    ])
                  ]),
                  createVNode(_component_el_switch, {
                    modelValue: settings.emailNotify,
                    "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => settings.emailNotify = $event),
                    onChange: handleEmailNotifyChange
                  }, null, 8, ["modelValue"])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_69, [
              createBaseVNode("div", _hoisted_70, [
                createBaseVNode("h2", _hoisted_71, toDisplayString(_ctx.$t("profile.workStats")), 1)
              ]),
              createBaseVNode("div", _hoisted_72, [
                createBaseVNode("div", _hoisted_73, [
                  createBaseVNode("span", _hoisted_74, toDisplayString(stats.pendingApproval), 1),
                  createBaseVNode("span", _hoisted_75, toDisplayString(_ctx.$t("profile.pendingApproval")), 1)
                ]),
                createBaseVNode("div", _hoisted_76, [
                  createBaseVNode("span", _hoisted_77, toDisplayString(stats.approved), 1),
                  createBaseVNode("span", _hoisted_78, toDisplayString(_ctx.$t("profile.approved")), 1)
                ]),
                createBaseVNode("div", _hoisted_79, [
                  createBaseVNode("span", _hoisted_80, toDisplayString(stats.myContracts), 1),
                  createBaseVNode("span", _hoisted_81, toDisplayString(_ctx.$t("profile.myCreated")), 1)
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_82, [
              createBaseVNode("div", _hoisted_83, [
                createBaseVNode("h2", _hoisted_84, toDisplayString(_ctx.$t("profile.recentOperations")), 1)
              ]),
              createBaseVNode("div", _hoisted_85, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(recentActivities.value, (activity, index2) => {
                  return openBlock(), createElementBlock("div", {
                    key: index2,
                    class: "activity-item"
                  }, [
                    _cache[18] || (_cache[18] = createBaseVNode("div", { class: "activity-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_86, [
                      createBaseVNode("span", _hoisted_87, toDisplayString(activity.text), 1),
                      createBaseVNode("span", _hoisted_88, toDisplayString(activity.time), 1)
                    ])
                  ]);
                }), 128)),
                recentActivities.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                  key: 0,
                  description: _ctx.$t("profile.noOperations"),
                  "image-size": 60
                }, null, 8, ["description"])) : createCommentVNode("", true)
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e51d0f1c"]]);
export {
  index as default
};
