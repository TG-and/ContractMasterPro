import { aV as useI18n, aU as useRouter, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, aW as createStaticVNode, M as createVNode, O as withCtx, Y as createTextVNode, F as Fragment, ab as renderList, Q as normalizeStyle, R as normalizeClass, X as createCommentVNode, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "config-page" };
const _hoisted_2 = { class: "config-content" };
const _hoisted_3 = { class: "config-section" };
const _hoisted_4 = { class: "config-cards" };
const _hoisted_5 = { class: "config-card" };
const _hoisted_6 = { class: "card-body" };
const _hoisted_7 = { class: "color-options" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "white",
  "stroke-width": "3"
};
const _hoisted_10 = { class: "config-card" };
const _hoisted_11 = { class: "card-body" };
const _hoisted_12 = { class: "config-section" };
const _hoisted_13 = { class: "config-cards" };
const _hoisted_14 = { class: "config-card" };
const _hoisted_15 = { class: "card-body" };
const _hoisted_16 = {
  key: 0,
  class: "form-hint"
};
const _hoisted_17 = {
  key: 0,
  class: "form-hint"
};
const _hoisted_18 = { class: "config-card" };
const _hoisted_19 = { class: "card-body" };
const _hoisted_20 = { class: "permission-entry" };
const _hoisted_21 = { class: "entry-grid" };
const _hoisted_22 = { class: "config-section" };
const _hoisted_23 = { class: "config-cards" };
const _hoisted_24 = { class: "config-card" };
const _hoisted_25 = { class: "card-body" };
const _hoisted_26 = { class: "config-card" };
const _hoisted_27 = { class: "card-body" };
const _hoisted_28 = { class: "config-section" };
const _hoisted_29 = { class: "config-cards" };
const _hoisted_30 = { class: "config-card" };
const _hoisted_31 = { class: "card-body" };
const _hoisted_32 = { class: "action-bar" };
const _sfc_main = {
  __name: "config",
  setup(__props) {
    const { locale } = useI18n();
    const router = useRouter();
    function goToPage(path) {
      router.push(path);
    }
    const themeColors = [
      { label: "蓝色", value: "#135bec" },
      { label: "青色", value: "#06b6d4" },
      { label: "绿色", value: "#22c55e" },
      { label: "橙色", value: "#f59e0b" },
      { label: "红色", value: "#ef4444" },
      { label: "紫色", value: "#8b5cf6" }
    ];
    const config2 = reactive({
      // 基础设置
      theme: "light",
      primaryColor: "#135bec",
      sidebarCollapsed: false,
      language: "zh-CN",
      locale: "zh-CN",
      timezone: "Asia/Shanghai",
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
        locale.value = config2.locale;
      }
      ElMessage.success("配置保存成功");
    }
    function resetConfig() {
      Object.assign(config2, originalConfig);
      ElMessage.info("配置已重置");
    }
    function testEmailConfig() {
      if (!config2.smtpHost || !config2.smtpFrom) {
        ElMessage.warning("请填写完整的邮件配置");
        return;
      }
      ElMessage.success("测试邮件已发送，请查收");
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
        _cache[64] || (_cache[64] = createBaseVNode("div", { class: "page-header" }, [
          createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "系统配置"),
            createBaseVNode("p", { class: "page-desc" }, "管理系统全局配置和参数设置")
          ])
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[40] || (_cache[40] = createBaseVNode("h3", { class: "section-title" }, "基础设置", -1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, [
                _cache[38] || (_cache[38] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon theme" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><circle cx="12" cy="12" r="5" data-v-b762d16a></circle><line x1="12" y1="1" x2="12" y2="3" data-v-b762d16a></line><line x1="12" y1="21" x2="12" y2="23" data-v-b762d16a></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-v-b762d16a></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-v-b762d16a></line><line x1="1" y1="12" x2="3" y2="12" data-v-b762d16a></line><line x1="21" y1="12" x2="23" y2="12" data-v-b762d16a></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-v-b762d16a></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-v-b762d16a></line></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>主题设置</span><p data-v-b762d16a>自定义系统外观和显示效果</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_6, [
                  createVNode(_component_el_form, { "label-width": "100px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "界面主题" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_radio_group, {
                            modelValue: config2.theme,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => config2.theme = $event)
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_radio, { value: "light" }, {
                                default: withCtx(() => [..._cache[34] || (_cache[34] = [
                                  createTextVNode("浅色模式", -1)
                                ])]),
                                _: 1
                              }),
                              createVNode(_component_el_radio, { value: "dark" }, {
                                default: withCtx(() => [..._cache[35] || (_cache[35] = [
                                  createTextVNode("深色模式", -1)
                                ])]),
                                _: 1
                              }),
                              createVNode(_component_el_radio, { value: "auto" }, {
                                default: withCtx(() => [..._cache[36] || (_cache[36] = [
                                  createTextVNode("跟随系统", -1)
                                ])]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "主题颜色" }, {
                        default: withCtx(() => [
                          createBaseVNode("div", _hoisted_7, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(themeColors, (color) => {
                              return createBaseVNode("div", {
                                key: color.value,
                                class: normalizeClass(["color-item", { active: config2.primaryColor === color.value }]),
                                style: normalizeStyle({ background: color.value }),
                                onClick: ($event) => config2.primaryColor = color.value
                              }, [
                                config2.primaryColor === color.value ? (openBlock(), createElementBlock("svg", _hoisted_9, [..._cache[37] || (_cache[37] = [
                                  createBaseVNode("polyline", { points: "20,6 9,17 4,12" }, null, -1)
                                ])])) : createCommentVNode("", true)
                              ], 14, _hoisted_8);
                            }), 64))
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "侧边栏" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.sidebarCollapsed,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => config2.sidebarCollapsed = $event),
                            "active-text": "收起",
                            "inactive-text": "展开"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_10, [
                _cache[39] || (_cache[39] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon language" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><circle cx="12" cy="12" r="10" data-v-b762d16a></circle><line x1="2" y1="12" x2="22" y2="12" data-v-b762d16a></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" data-v-b762d16a></path></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>语言与地区</span><p data-v-b762d16a>设置界面语言和本地化选项</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_11, [
                  createVNode(_component_el_form, { "label-width": "100px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "界面语言" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.locale,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => config2.locale = $event),
                            style: { "width": "200px" }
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
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "时区" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.timezone,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => config2.timezone = $event),
                            style: { "width": "200px" }
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                value: "Asia/Shanghai",
                                label: "中国标准时间 (UTC+8)"
                              }),
                              createVNode(_component_el_option, {
                                value: "Asia/Tokyo",
                                label: "日本标准时间 (UTC+9)"
                              }),
                              createVNode(_component_el_option, {
                                value: "America/New_York",
                                label: "美国东部时间 (UTC-5)"
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "日期格式" }, {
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
                      })
                    ]),
                    _: 1
                  })
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_12, [
            _cache[52] || (_cache[52] = createBaseVNode("h3", { class: "section-title" }, "安全设置", -1)),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("div", _hoisted_14, [
                _cache[43] || (_cache[43] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon security" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-b762d16a></path></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>登录安全</span><p data-v-b762d16a>控制用户登录和会话管理</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_15, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "登录超时" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.sessionTimeout,
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => config2.sessionTimeout = $event),
                            min: 5,
                            max: 1440
                          }, null, 8, ["modelValue"]),
                          _cache[41] || (_cache[41] = createBaseVNode("span", { class: "form-unit" }, "分钟", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "密码最小长度" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.passwordMinLength,
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => config2.passwordMinLength = $event),
                            min: 6,
                            max: 20
                          }, null, 8, ["modelValue"]),
                          _cache[42] || (_cache[42] = createBaseVNode("span", { class: "form-unit" }, "字符", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "密码复杂度" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.passwordComplexity,
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => config2.passwordComplexity = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "登录失败锁定" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.loginLockEnabled,
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => config2.loginLockEnabled = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"]),
                          config2.loginLockEnabled ? (openBlock(), createElementBlock("span", _hoisted_16, "连续失败5次后锁定账户")) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "强制重置密码" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.forcePasswordReset,
                            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => config2.forcePasswordReset = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"]),
                          config2.forcePasswordReset ? (openBlock(), createElementBlock("span", _hoisted_17, "90天后需重置密码")) : createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_18, [
                _cache[51] || (_cache[51] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon permission" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-v-b762d16a></rect><path d="M7 11V7a5 5 0 0 1 10 0v4" data-v-b762d16a></path></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>权限控制</span><p data-v-b762d16a>配置用户权限和访问控制策略</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_19, [
                  createBaseVNode("div", _hoisted_20, [
                    _cache[50] || (_cache[50] = createBaseVNode("div", { class: "entry-title" }, "权限管理", -1)),
                    createBaseVNode("div", _hoisted_21, [
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[10] || (_cache[10] = ($event) => goToPage("/system/users"))
                      }, [..._cache[44] || (_cache[44] = [
                        createStaticVNode('<div class="entry-icon users" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-b762d16a></path><circle cx="9" cy="7" r="4" data-v-b762d16a></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-b762d16a></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-b762d16a></path></svg></div><span data-v-b762d16a>用户管理</span>', 2)
                      ])]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[11] || (_cache[11] = ($event) => goToPage("/system/roles"))
                      }, [..._cache[45] || (_cache[45] = [
                        createBaseVNode("div", { class: "entry-icon roles" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })
                          ])
                        ], -1),
                        createBaseVNode("span", null, "角色管理", -1)
                      ])]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[12] || (_cache[12] = ($event) => goToPage("/system/menus"))
                      }, [..._cache[46] || (_cache[46] = [
                        createStaticVNode('<div class="entry-icon menus" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><line x1="3" y1="12" x2="21" y2="12" data-v-b762d16a></line><line x1="3" y1="6" x2="21" y2="6" data-v-b762d16a></line><line x1="3" y1="18" x2="21" y2="18" data-v-b762d16a></line></svg></div><span data-v-b762d16a>菜单管理</span>', 2)
                      ])]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[13] || (_cache[13] = ($event) => goToPage("/system/departments"))
                      }, [..._cache[47] || (_cache[47] = [
                        createBaseVNode("div", { class: "entry-icon depts" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
                            createBaseVNode("polyline", { points: "9 22 9 12 15 12 15 22" })
                          ])
                        ], -1),
                        createBaseVNode("span", null, "部门管理", -1)
                      ])]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[14] || (_cache[14] = ($event) => goToPage("/system/permissions"))
                      }, [..._cache[48] || (_cache[48] = [
                        createBaseVNode("div", { class: "entry-icon perms" }, [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
                            createBaseVNode("path", { d: "M9 12l2 2 4-4" })
                          ])
                        ], -1),
                        createBaseVNode("span", null, "权限管理", -1)
                      ])]),
                      createBaseVNode("div", {
                        class: "entry-item",
                        onClick: _cache[15] || (_cache[15] = ($event) => goToPage("/system/logs"))
                      }, [..._cache[49] || (_cache[49] = [
                        createStaticVNode('<div class="entry-icon logs" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-b762d16a></path><polyline points="14 2 14 8 20 8" data-v-b762d16a></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-b762d16a></line><line x1="16" y1="17" x2="8" y2="17" data-v-b762d16a></line><polyline points="10 9 9 9 8 9" data-v-b762d16a></polyline></svg></div><span data-v-b762d16a>操作日志</span>', 2)
                      ])])
                    ])
                  ]),
                  createVNode(_component_el_divider),
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "默认用户角色" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: config2.defaultRole,
                            "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => config2.defaultRole = $event),
                            style: { "width": "200px" }
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_option, {
                                value: "user",
                                label: "普通用户"
                              }),
                              createVNode(_component_el_option, {
                                value: "operator",
                                label: "操作员"
                              }),
                              createVNode(_component_el_option, {
                                value: "admin",
                                label: "管理员"
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "IP白名单" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.ipWhitelistEnabled,
                            "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => config2.ipWhitelistEnabled = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "二次验证" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.twoFactorAuth,
                            "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => config2.twoFactorAuth = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "操作日志" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.auditLogEnabled,
                            "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => config2.auditLogEnabled = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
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
          createBaseVNode("div", _hoisted_22, [
            _cache[56] || (_cache[56] = createBaseVNode("h3", { class: "section-title" }, "通知设置", -1)),
            createBaseVNode("div", _hoisted_23, [
              createBaseVNode("div", _hoisted_24, [
                _cache[53] || (_cache[53] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon notification" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" data-v-b762d16a></path><path d="M13.73 21a2 2 0 0 1-3.46 0" data-v-b762d16a></path></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>消息通知</span><p data-v-b762d16a>配置系统消息推送方式</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_25, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "站内消息" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifyInApp,
                            "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => config2.notifyInApp = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "邮件通知" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifyEmail,
                            "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => config2.notifyEmail = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "短信通知" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.notifySms,
                            "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => config2.notifySms = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "审批提醒" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.approvalReminder,
                            "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => config2.approvalReminder = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "合同到期提醒" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.contractExpiryReminder,
                            "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => config2.contractExpiryReminder = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              createBaseVNode("div", _hoisted_26, [
                _cache[55] || (_cache[55] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon email" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" data-v-b762d16a></path><polyline points="22,6 12,13 2,6" data-v-b762d16a></polyline></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>邮件配置</span><p data-v-b762d16a>设置邮件服务器和发送参数</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_27, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "SMTP服务器" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpHost,
                            "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => config2.smtpHost = $event),
                            placeholder: "smtp.example.com"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "SMTP端口" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.smtpPort,
                            "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => config2.smtpPort = $event),
                            min: 1,
                            max: 65535
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "发件人邮箱" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpFrom,
                            "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => config2.smtpFrom = $event),
                            placeholder: "noreply@example.com"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "用户名" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpUsername,
                            "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => config2.smtpUsername = $event),
                            placeholder: "smtp用户名"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "密码" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.smtpPassword,
                            "onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => config2.smtpPassword = $event),
                            type: "password",
                            "show-password": "",
                            placeholder: "smtp密码"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, null, {
                        default: withCtx(() => [
                          createVNode(_component_el_button, {
                            type: "primary",
                            onClick: testEmailConfig
                          }, {
                            default: withCtx(() => [..._cache[54] || (_cache[54] = [
                              createTextVNode("测试邮件", -1)
                            ])]),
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
          createBaseVNode("div", _hoisted_28, [
            _cache[61] || (_cache[61] = createBaseVNode("h3", { class: "section-title" }, "系统维护", -1)),
            createBaseVNode("div", _hoisted_29, [
              createBaseVNode("div", _hoisted_30, [
                _cache[59] || (_cache[59] = createStaticVNode('<div class="card-header" data-v-b762d16a><div class="card-icon system" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><circle cx="12" cy="12" r="3" data-v-b762d16a></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" data-v-b762d16a></path></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>系统参数</span><p data-v-b762d16a>配置系统运行参数</p></div></div>', 1)),
                createBaseVNode("div", _hoisted_31, [
                  createVNode(_component_el_form, { "label-width": "120px" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_form_item, { label: "系统名称" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: config2.systemName,
                            "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => config2.systemName = $event),
                            placeholder: "合同管理系统"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "文件上传大小" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.maxUploadSize,
                            "onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => config2.maxUploadSize = $event),
                            min: 1,
                            max: 100
                          }, null, 8, ["modelValue"]),
                          _cache[57] || (_cache[57] = createBaseVNode("span", { class: "form-unit" }, "MB", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "数据保留期限" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input_number, {
                            modelValue: config2.dataRetentionDays,
                            "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => config2.dataRetentionDays = $event),
                            min: 30,
                            max: 3650
                          }, null, 8, ["modelValue"]),
                          _cache[58] || (_cache[58] = createBaseVNode("span", { class: "form-unit" }, "天", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, { label: "开启调试模式" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_switch, {
                            modelValue: config2.debugMode,
                            "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => config2.debugMode = $event),
                            "active-text": "开启",
                            "inactive-text": "关闭"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              _cache[60] || (_cache[60] = createStaticVNode('<div class="config-card" data-v-b762d16a><div class="card-header" data-v-b762d16a><div class="card-icon info" data-v-b762d16a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-b762d16a><circle cx="12" cy="12" r="10" data-v-b762d16a></circle><line x1="12" y1="16" x2="12" y2="12" data-v-b762d16a></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-b762d16a></line></svg></div><div class="card-title" data-v-b762d16a><span data-v-b762d16a>系统信息</span><p data-v-b762d16a>查看系统版本和运行状态</p></div></div><div class="card-body" data-v-b762d16a><div class="system-info" data-v-b762d16a><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>系统版本</span><span class="info-value" data-v-b762d16a>v1.0.0</span></div><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>构建时间</span><span class="info-value" data-v-b762d16a>2026-02-27</span></div><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>前端框架</span><span class="info-value" data-v-b762d16a>Vue 3 + Element Plus</span></div><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>Node版本</span><span class="info-value" data-v-b762d16a>v18.19.0</span></div><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>服务器状态</span><span class="info-value status-ok" data-v-b762d16a>正常运行中</span></div><div class="info-row" data-v-b762d16a><span class="info-label" data-v-b762d16a>最后更新时间</span><span class="info-value" data-v-b762d16a>2026-03-02 10:30:00</span></div></div></div></div>', 1))
            ])
          ]),
          createBaseVNode("div", _hoisted_32, [
            createVNode(_component_el_button, { onClick: resetConfig }, {
              default: withCtx(() => [..._cache[62] || (_cache[62] = [
                createTextVNode("重置", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: saveConfig
            }, {
              default: withCtx(() => [..._cache[63] || (_cache[63] = [
                createTextVNode("保存配置", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const config = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b762d16a"]]);
export {
  config as default
};
