import { aV as useI18n, aU as useRouter, j as reactive, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, Y as createTextVNode, I as createBlock, u as unref, Z as toDisplayString, X as createCommentVNode, F as Fragment, ab as renderList, R as normalizeClass, V as withDirectives, c as computed, r as ref } from "./vue-vendor-QebvTgFF.js";
import { u as useAuthStore, b as getLoginLogs, c as changePassword } from "./index-Cf__Nic5.js";
import { D as edit_default, aa as refresh_default, ao as sunny_default, $ as reading_default, G as bell_default, j as message_default, f as ElMessage } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "profile-page" };
const _hoisted_2 = { class: "content-wrapper" };
const _hoisted_3 = { class: "profile-main" };
const _hoisted_4 = { class: "section-card" };
const _hoisted_5 = { class: "card-header" };
const _hoisted_6 = {
  key: 0,
  class: "header-actions"
};
const _hoisted_7 = { class: "profile-info" };
const _hoisted_8 = { class: "avatar-section" };
const _hoisted_9 = {
  key: 0,
  class: "avatar-large"
};
const _hoisted_10 = ["src"];
const _hoisted_11 = {
  key: 1,
  class: "avatar-large"
};
const _hoisted_12 = ["src"];
const _hoisted_13 = {
  key: 2,
  class: "avatar-large"
};
const _hoisted_14 = { class: "avatar-picker" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = ["src"];
const _hoisted_17 = {
  key: 1,
  class: "info-grid"
};
const _hoisted_18 = { class: "info-item" };
const _hoisted_19 = { class: "value" };
const _hoisted_20 = { class: "info-item" };
const _hoisted_21 = { class: "value" };
const _hoisted_22 = { class: "info-item" };
const _hoisted_23 = { class: "value" };
const _hoisted_24 = { class: "info-item" };
const _hoisted_25 = { class: "value" };
const _hoisted_26 = { class: "info-item" };
const _hoisted_27 = { class: "info-item" };
const _hoisted_28 = { class: "value" };
const _hoisted_29 = { class: "section-card" };
const _hoisted_30 = { class: "password-form" };
const _hoisted_31 = { class: "section-card" };
const _hoisted_32 = { class: "card-header" };
const _hoisted_33 = { class: "logs-table" };
const _hoisted_34 = {
  key: 0,
  class: "pagination-wrapper"
};
const _hoisted_35 = { class: "profile-side" };
const _hoisted_36 = { class: "section-card" };
const _hoisted_37 = { class: "settings-list" };
const _hoisted_38 = { class: "setting-item" };
const _hoisted_39 = { class: "setting-info" };
const _hoisted_40 = { class: "setting-item" };
const _hoisted_41 = { class: "setting-info" };
const _hoisted_42 = { class: "setting-item" };
const _hoisted_43 = { class: "setting-info" };
const _hoisted_44 = { class: "setting-item" };
const _hoisted_45 = { class: "setting-info" };
const _hoisted_46 = { class: "section-card" };
const _hoisted_47 = { class: "stats-grid" };
const _hoisted_48 = { class: "stat-item" };
const _hoisted_49 = { class: "stat-value" };
const _hoisted_50 = { class: "stat-item" };
const _hoisted_51 = { class: "stat-value" };
const _hoisted_52 = { class: "stat-item" };
const _hoisted_53 = { class: "stat-value" };
const _hoisted_54 = { class: "section-card" };
const _hoisted_55 = { class: "activity-list" };
const _hoisted_56 = { class: "activity-content" };
const _hoisted_57 = { class: "activity-text" };
const _hoisted_58 = { class: "activity-time" };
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
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    const passwordRules = {
      oldPassword: [
        { required: true, message: "请输入当前密码", trigger: "blur" }
      ],
      newPassword: [
        { required: true, message: "请输入新密码", trigger: "blur" },
        { min: 6, max: 20, message: "密码长度为6-20个字符", trigger: "blur" }
      ],
      confirmPassword: [
        { required: true, message: "请再次输入新密码", trigger: "blur" },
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
        admin: "管理员",
        legal: "法务",
        business: "业务",
        operator: "操作员",
        user: "普通用户"
      };
      return roles[role] || "用户";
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
      ElMessage.success("保存成功");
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
        ElMessage.success("密码修改成功，请重新登录");
        resetPasswordForm();
        setTimeout(async () => {
          await authStore.logout();
          router.push("/login");
        }, 1500);
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(error.message || "密码修改失败");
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
          location: "中国 · 上海",
          device: "Windows",
          browser: "Chrome 120",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 864e5),
          ipAddress: "192.168.1.100",
          location: "中国 · 上海",
          device: "Windows",
          browser: "Chrome 120",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 1728e5),
          ipAddress: "192.168.1.101",
          location: "中国 · 北京",
          device: "MacOS",
          browser: "Safari 17",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 2592e5),
          ipAddress: "10.0.0.50",
          location: "中国 · 深圳",
          device: "iPhone",
          browser: "微信浏览器",
          status: "success"
        },
        {
          loginTime: new Date(Date.now() - 3456e5),
          ipAddress: "192.168.1.100",
          location: "中国 · 上海",
          device: "Windows",
          browser: "Firefox 121",
          status: "failed"
        }
      ];
    }
    function formatDateTime(date) {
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
    function handleThemeChange(value) {
      localStorage.setItem("theme", value);
      if (value === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      ElMessage.success("主题设置已更新");
    }
    function handleLanguageChange(value) {
      locale.value = value;
      localStorage.setItem("language", value);
      ElMessage.success("语言已切换");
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
        { text: "创建合同 软件开发服务合同", time: "2小时前" },
        { text: "审批通过 采购合同", time: "昨天" },
        { text: "上传合同附件", time: "3天前" }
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
        _cache[47] || (_cache[47] = createBaseVNode("div", { class: "page-header" }, [
          createBaseVNode("h1", { class: "page-title" }, "个人中心"),
          createBaseVNode("p", { class: "page-desc" }, "管理您的个人信息和账户设置")
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => activeTab.value = $event),
              class: "profile-tabs"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "基本信息",
                  name: "info"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_4, [
                      createBaseVNode("div", _hoisted_5, [
                        _cache[21] || (_cache[21] = createBaseVNode("h2", { class: "card-title" }, "个人信息", -1)),
                        isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_6, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: handleCancel
                          }, {
                            default: withCtx(() => [..._cache[18] || (_cache[18] = [
                              createTextVNode("取消", -1)
                            ])]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            onClick: handleSave
                          }, {
                            default: withCtx(() => [..._cache[19] || (_cache[19] = [
                              createTextVNode("保存", -1)
                            ])]),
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
                            _cache[20] || (_cache[20] = createTextVNode(" 编辑资料 ", -1))
                          ]),
                          _: 1
                        }))
                      ]),
                      createBaseVNode("div", _hoisted_7, [
                        createBaseVNode("div", _hoisted_8, [
                          hasAvatar.value && !isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_9, [
                            createBaseVNode("img", {
                              src: userAvatarUrl.value,
                              alt: "头像"
                            }, null, 8, _hoisted_10)
                          ])) : formData.value.avatar && isEditing.value ? (openBlock(), createElementBlock("div", _hoisted_11, [
                            createBaseVNode("img", {
                              src: formData.value.avatar,
                              alt: "头像"
                            }, null, 8, _hoisted_12)
                          ])) : (openBlock(), createElementBlock("div", _hoisted_13, toDisplayString(userAvatarText.value), 1)),
                          isEditing.value ? (openBlock(), createBlock(_component_el_button, {
                            key: 3,
                            size: "small",
                            text: "",
                            type: "primary",
                            onClick: _cache[1] || (_cache[1] = ($event) => showAvatarPicker.value = true)
                          }, {
                            default: withCtx(() => [..._cache[22] || (_cache[22] = [
                              createTextVNode(" 更换头像 ", -1)
                            ])]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        createVNode(_component_el_dialog, {
                          modelValue: showAvatarPicker.value,
                          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => showAvatarPicker.value = $event),
                          title: "选择头像",
                          width: "500px"
                        }, {
                          footer: withCtx(() => [
                            createVNode(_component_el_button, {
                              onClick: _cache[2] || (_cache[2] = ($event) => showAvatarPicker.value = false)
                            }, {
                              default: withCtx(() => [..._cache[23] || (_cache[23] = [
                                createTextVNode("取消", -1)
                              ])]),
                              _: 1
                            }),
                            createVNode(_component_el_button, {
                              type: "primary",
                              onClick: confirmAvatar
                            }, {
                              default: withCtx(() => [..._cache[24] || (_cache[24] = [
                                createTextVNode("确认", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          default: withCtx(() => [
                            createBaseVNode("div", _hoisted_14, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(avatarOptions.value, (url) => {
                                return openBlock(), createElementBlock("div", {
                                  key: url,
                                  class: normalizeClass(["avatar-option", { selected: formData.value.avatar === url }]),
                                  onClick: ($event) => selectAvatar(url)
                                }, [
                                  createBaseVNode("img", {
                                    src: url,
                                    alt: "头像选项"
                                  }, null, 8, _hoisted_16)
                                ], 10, _hoisted_15);
                              }), 128))
                            ])
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        isEditing.value ? (openBlock(), createBlock(_component_el_form, {
                          key: 0,
                          model: formData.value,
                          "label-width": "80px",
                          class: "info-form"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, { label: "用户名" }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.username,
                                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => formData.value.username = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, { label: "姓名" }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.realName,
                                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.value.realName = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, { label: "邮箱" }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.email,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.value.email = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, { label: "手机" }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: formData.value.phone,
                                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => formData.value.phone = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["model"])) : (openBlock(), createElementBlock("div", _hoisted_17, [
                          createBaseVNode("div", _hoisted_18, [
                            _cache[25] || (_cache[25] = createBaseVNode("span", { class: "label" }, "用户名", -1)),
                            createBaseVNode("span", _hoisted_19, toDisplayString(userInfo.value.username), 1)
                          ]),
                          createBaseVNode("div", _hoisted_20, [
                            _cache[26] || (_cache[26] = createBaseVNode("span", { class: "label" }, "姓名", -1)),
                            createBaseVNode("span", _hoisted_21, toDisplayString(userInfo.value.realName || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_22, [
                            _cache[27] || (_cache[27] = createBaseVNode("span", { class: "label" }, "邮箱", -1)),
                            createBaseVNode("span", _hoisted_23, toDisplayString(userInfo.value.email || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_24, [
                            _cache[28] || (_cache[28] = createBaseVNode("span", { class: "label" }, "手机号", -1)),
                            createBaseVNode("span", _hoisted_25, toDisplayString(userInfo.value.phone || "-"), 1)
                          ]),
                          createBaseVNode("div", _hoisted_26, [
                            _cache[29] || (_cache[29] = createBaseVNode("span", { class: "label" }, "角色", -1)),
                            createVNode(_component_el_tag, {
                              type: getRoleType(userInfo.value.role)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(getRoleText(userInfo.value.role)), 1)
                              ]),
                              _: 1
                            }, 8, ["type"])
                          ]),
                          createBaseVNode("div", _hoisted_27, [
                            _cache[30] || (_cache[30] = createBaseVNode("span", { class: "label" }, "部门", -1)),
                            createBaseVNode("span", _hoisted_28, toDisplayString(userInfo.value.department || "-"), 1)
                          ])
                        ]))
                      ])
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "修改密码",
                  name: "password"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_29, [
                      _cache[33] || (_cache[33] = createBaseVNode("div", { class: "card-header" }, [
                        createBaseVNode("h2", { class: "card-title" }, "修改密码")
                      ], -1)),
                      createBaseVNode("div", _hoisted_30, [
                        createVNode(_component_el_form, {
                          model: passwordForm,
                          rules: passwordRules,
                          ref_key: "passwordFormRef",
                          ref: passwordFormRef,
                          "label-width": "120px"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "当前密码",
                              prop: "oldPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.oldPassword,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => passwordForm.oldPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: "请输入当前密码"
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, {
                              label: "新密码",
                              prop: "newPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.newPassword,
                                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => passwordForm.newPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: "请输入新密码"
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, {
                              label: "确认密码",
                              prop: "confirmPassword"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: passwordForm.confirmPassword,
                                  "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => passwordForm.confirmPassword = $event),
                                  type: "password",
                                  "show-password": "",
                                  placeholder: "请再次输入新密码"
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, null, {
                              default: withCtx(() => [
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  onClick: handleChangePassword,
                                  loading: passwordLoading.value
                                }, {
                                  default: withCtx(() => [..._cache[31] || (_cache[31] = [
                                    createTextVNode(" 确认修改 ", -1)
                                  ])]),
                                  _: 1
                                }, 8, ["loading"]),
                                createVNode(_component_el_button, { onClick: resetPasswordForm }, {
                                  default: withCtx(() => [..._cache[32] || (_cache[32] = [
                                    createTextVNode("重置", -1)
                                  ])]),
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
                }),
                createVNode(_component_el_tab_pane, {
                  label: "登录日志",
                  name: "logs"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_31, [
                      createBaseVNode("div", _hoisted_32, [
                        _cache[35] || (_cache[35] = createBaseVNode("h2", { class: "card-title" }, "登录日志", -1)),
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
                            _cache[34] || (_cache[34] = createTextVNode(" 刷新 ", -1))
                          ]),
                          _: 1
                        }, 8, ["loading"])
                      ]),
                      createBaseVNode("div", _hoisted_33, [
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: loginLogs.value,
                          stripe: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "loginTime",
                              label: "登录时间",
                              width: "180"
                            }, {
                              default: withCtx(({ row }) => [
                                createTextVNode(toDisplayString(formatDateTime(row.loginTime)), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "ipAddress",
                              label: "IP地址",
                              width: "150"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "location",
                              label: "登录地点"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "device",
                              label: "设备",
                              width: "120"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "browser",
                              label: "浏览器",
                              width: "150"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "status",
                              label: "状态",
                              width: "80"
                            }, {
                              default: withCtx(({ row }) => [
                                createVNode(_component_el_tag, {
                                  type: row.status === "success" ? "success" : "danger",
                                  size: "small"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(row.status === "success" ? "成功" : "失败"), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["type"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, logsLoading.value]
                        ])
                      ]),
                      logsTotal.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_34, [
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
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createBaseVNode("div", _hoisted_35, [
            createBaseVNode("div", _hoisted_36, [
              _cache[40] || (_cache[40] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "个人设置")
              ], -1)),
              createBaseVNode("div", _hoisted_37, [
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("div", _hoisted_39, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(sunny_default))
                      ]),
                      _: 1
                    }),
                    _cache[36] || (_cache[36] = createBaseVNode("div", null, [
                      createBaseVNode("span", { class: "setting-label" }, "界面主题"),
                      createBaseVNode("span", { class: "setting-desc" }, "选择您喜欢的外观风格")
                    ], -1))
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
                        label: "浅色模式"
                      }),
                      createVNode(_component_el_option, {
                        value: "dark",
                        label: "深色模式"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_40, [
                  createBaseVNode("div", _hoisted_41, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(reading_default))
                      ]),
                      _: 1
                    }),
                    _cache[37] || (_cache[37] = createBaseVNode("div", null, [
                      createBaseVNode("span", { class: "setting-label" }, "界面语言"),
                      createBaseVNode("span", { class: "setting-desc" }, "选择系统显示语言")
                    ], -1))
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
                        label: "中文 (简体)"
                      }),
                      createVNode(_component_el_option, {
                        value: "zh-TW",
                        label: "中文 (繁體)"
                      }),
                      createVNode(_component_el_option, {
                        value: "en-US",
                        label: "English"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_42, [
                  createBaseVNode("div", _hoisted_43, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(bell_default))
                      ]),
                      _: 1
                    }),
                    _cache[38] || (_cache[38] = createBaseVNode("div", null, [
                      createBaseVNode("span", { class: "setting-label" }, "消息通知"),
                      createBaseVNode("span", { class: "setting-desc" }, "接收系统消息推送")
                    ], -1))
                  ]),
                  createVNode(_component_el_switch, {
                    modelValue: settings.notifyEnabled,
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => settings.notifyEnabled = $event),
                    onChange: handleNotifyChange
                  }, null, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_44, [
                  createBaseVNode("div", _hoisted_45, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(message_default))
                      ]),
                      _: 1
                    }),
                    _cache[39] || (_cache[39] = createBaseVNode("div", null, [
                      createBaseVNode("span", { class: "setting-label" }, "邮件通知"),
                      createBaseVNode("span", { class: "setting-desc" }, "通过邮件接收通知")
                    ], -1))
                  ]),
                  createVNode(_component_el_switch, {
                    modelValue: settings.emailNotify,
                    "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => settings.emailNotify = $event),
                    onChange: handleEmailNotifyChange
                  }, null, 8, ["modelValue"])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_46, [
              _cache[44] || (_cache[44] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "工作统计")
              ], -1)),
              createBaseVNode("div", _hoisted_47, [
                createBaseVNode("div", _hoisted_48, [
                  createBaseVNode("span", _hoisted_49, toDisplayString(stats.pendingApproval), 1),
                  _cache[41] || (_cache[41] = createBaseVNode("span", { class: "stat-label" }, "待审批", -1))
                ]),
                createBaseVNode("div", _hoisted_50, [
                  createBaseVNode("span", _hoisted_51, toDisplayString(stats.approved), 1),
                  _cache[42] || (_cache[42] = createBaseVNode("span", { class: "stat-label" }, "已审批", -1))
                ]),
                createBaseVNode("div", _hoisted_52, [
                  createBaseVNode("span", _hoisted_53, toDisplayString(stats.myContracts), 1),
                  _cache[43] || (_cache[43] = createBaseVNode("span", { class: "stat-label" }, "我创建的", -1))
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_54, [
              _cache[46] || (_cache[46] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "最近操作")
              ], -1)),
              createBaseVNode("div", _hoisted_55, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(recentActivities.value, (activity, index2) => {
                  return openBlock(), createElementBlock("div", {
                    key: index2,
                    class: "activity-item"
                  }, [
                    _cache[45] || (_cache[45] = createBaseVNode("div", { class: "activity-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_56, [
                      createBaseVNode("span", _hoisted_57, toDisplayString(activity.text), 1),
                      createBaseVNode("span", _hoisted_58, toDisplayString(activity.time), 1)
                    ])
                  ]);
                }), 128)),
                recentActivities.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                  key: 0,
                  description: "暂无操作记录",
                  "image-size": 60
                })) : createCommentVNode("", true)
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fbb50587"]]);
export {
  index as default
};
