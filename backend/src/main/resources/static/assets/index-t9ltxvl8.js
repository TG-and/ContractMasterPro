import { aU as useRouter, aV as useI18n, r as ref, H as openBlock, L as createElementBlock, P as createBaseVNode, aW as createStaticVNode, a9 as withModifiers, V as withDirectives, ap as vModelText, X as createCommentVNode, al as vModelCheckbox, Z as toDisplayString, R as normalizeClass, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { u as useAuthStore, g as getCaptcha } from "./index-Ekw3mdIN.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "login-page" };
const _hoisted_2 = { class: "login-container" };
const _hoisted_3 = { class: "login-section" };
const _hoisted_4 = { class: "login-card" };
const _hoisted_5 = { class: "form-group" };
const _hoisted_6 = { class: "input-wrapper" };
const _hoisted_7 = { class: "form-group" };
const _hoisted_8 = { class: "input-wrapper" };
const _hoisted_9 = {
  key: 0,
  class: "form-group"
};
const _hoisted_10 = { class: "captcha-wrapper" };
const _hoisted_11 = ["src"];
const _hoisted_12 = {
  key: 1,
  class: "captcha-loading"
};
const _hoisted_13 = { class: "form-options" };
const _hoisted_14 = { class: "checkbox-wrapper" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = { key: 0 };
const _hoisted_17 = {
  key: 1,
  class: "loading-text"
};
const _hoisted_18 = ["disabled"];
const _hoisted_19 = { class: "login-footer" };
const _hoisted_20 = { class: "lang-switch" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const router = useRouter();
    const { locale } = useI18n();
    const authStore = useAuthStore();
    const loading = ref(false);
    const demoLoading = ref(false);
    const rememberMe = ref(false);
    const currentLocale = ref(locale.value);
    const showCaptcha = ref(false);
    const captchaImage = ref("");
    const captchaId = ref("");
    const form = reactive({
      username: "",
      password: "",
      captcha: "",
      captchaId: ""
    });
    async function loadCaptcha() {
      try {
        const res = await getCaptcha();
        if (res.data) {
          showCaptcha.value = true;
          captchaImage.value = res.data.image;
          captchaId.value = res.data.id;
          form.captchaId = res.data.id;
        }
      } catch (error) {
        console.log("获取验证码失败，使用无验证码模式");
        showCaptcha.value = false;
      }
    }
    async function refreshCaptcha() {
      await loadCaptcha();
    }
    let loginFailedCount = 0;
    async function handleLogin() {
      if (!form.username || !form.password) {
        ElMessage.warning("请输入用户名和密码");
        return;
      }
      if (showCaptcha.value && !form.captcha) {
        ElMessage.warning("请输入验证码");
        return;
      }
      loading.value = true;
      try {
        await authStore.login(form.username, form.password);
        ElMessage.success("登录成功");
        router.push("/");
      } catch (error) {
        ElMessage.error(error.message || "登录失败");
        loginFailedCount++;
        if (loginFailedCount >= 3) {
          await loadCaptcha();
        }
      } finally {
        loading.value = false;
      }
    }
    async function handleDemoLogin() {
      if (demoLoading.value) return;
      demoLoading.value = true;
      try {
        await authStore.login("demo", "demo123");
        ElMessage.success("已进入演示模式");
        router.push("/");
      } catch (error) {
        ElMessage.error(error.message || "演示账号登录失败，请稍后重试");
      } finally {
        demoLoading.value = false;
      }
    }
    function switchLang(lang) {
      currentLocale.value = lang;
      locale.value = lang;
      localStorage.setItem("locale", lang);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[15] || (_cache[15] = createBaseVNode("div", { class: "bg-layer" }, [
          createBaseVNode("div", { class: "bg-gradient" }),
          createBaseVNode("div", { class: "bg-pattern" })
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          _cache[14] || (_cache[14] = createStaticVNode('<div class="brand-section" data-v-f0c380fd><div class="brand-content" data-v-f0c380fd><div class="logo-wrapper" data-v-f0c380fd><div class="logo-icon" data-v-f0c380fd><svg viewBox="0 0 56 56" fill="none" data-v-f0c380fd><defs data-v-f0c380fd><linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%" data-v-f0c380fd><stop offset="0%" stop-color="#135bec" data-v-f0c380fd></stop><stop offset="100%" stop-color="#1d4ed8" data-v-f0c380fd></stop></linearGradient></defs><rect x="4" y="12" width="48" height="32" rx="8" fill="url(#logoGrad)" data-v-f0c380fd></rect><path d="M16 24h24M16 32h16M16 40h20" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.9" data-v-f0c380fd></path><circle cx="44" cy="20" r="8" fill="white" opacity="0.2" data-v-f0c380fd></circle><path d="M41 20l2 2 4-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-f0c380fd></path></svg></div><div class="logo-text-wrapper" data-v-f0c380fd><span class="logo-text" data-v-f0c380fd>企业合同管理系统</span><span class="logo-tagline" data-v-f0c380fd>Enterprise Contract Management</span></div></div><h1 class="brand-title" data-v-f0c380fd>智能合同管理平台</h1><p class="brand-desc" data-v-f0c380fd>AI-Powered Contract Lifecycle Management</p><div class="feature-list" data-v-f0c380fd><div class="feature-item" data-v-f0c380fd><div class="feature-check" data-v-f0c380fd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" data-v-f0c380fd><polyline points="20,6 9,17 4,12" data-v-f0c380fd></polyline></svg></div><span data-v-f0c380fd>全生命周期合同管理</span></div><div class="feature-item" data-v-f0c380fd><div class="feature-check" data-v-f0c380fd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" data-v-f0c380fd><polyline points="20,6 9,17 4,12" data-v-f0c380fd></polyline></svg></div><span data-v-f0c380fd>灵活自定义审批流程</span></div><div class="feature-item" data-v-f0c380fd><div class="feature-check" data-v-f0c380fd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" data-v-f0c380fd><polyline points="20,6 9,17 4,12" data-v-f0c380fd></polyline></svg></div><span data-v-f0c380fd>AI智能风险分析</span></div><div class="feature-item" data-v-f0c380fd><div class="feature-check" data-v-f0c380fd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" data-v-f0c380fd><polyline points="20,6 9,17 4,12" data-v-f0c380fd></polyline></svg></div><span data-v-f0c380fd>企业级数据安全保障</span></div></div></div></div>', 1)),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              _cache[13] || (_cache[13] = createBaseVNode("div", { class: "login-header" }, [
                createBaseVNode("h2", null, "欢迎回来"),
                createBaseVNode("p", null, "请登录您的账号继续")
              ], -1)),
              createBaseVNode("form", {
                onSubmit: withModifiers(handleLogin, ["prevent"]),
                class: "login-form"
              }, [
                createBaseVNode("div", _hoisted_5, [
                  _cache[6] || (_cache[6] = createBaseVNode("label", null, "用户名", -1)),
                  createBaseVNode("div", _hoisted_6, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.username = $event),
                      type: "text",
                      placeholder: "请输入用户名",
                      class: "form-input",
                      autocomplete: "username"
                    }, null, 512), [
                      [vModelText, form.username]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_7, [
                  _cache[7] || (_cache[7] = createBaseVNode("label", null, "密码", -1)),
                  createBaseVNode("div", _hoisted_8, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.password = $event),
                      type: "password",
                      placeholder: "请输入密码",
                      class: "form-input",
                      autocomplete: "current-password"
                    }, null, 512), [
                      [vModelText, form.password]
                    ])
                  ])
                ]),
                showCaptcha.value ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  _cache[8] || (_cache[8] = createBaseVNode("label", null, "验证码", -1)),
                  createBaseVNode("div", _hoisted_10, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.captcha = $event),
                      type: "text",
                      placeholder: "请输入验证码",
                      class: "form-input captcha-input",
                      maxlength: "4"
                    }, null, 512), [
                      [vModelText, form.captcha]
                    ]),
                    createBaseVNode("div", {
                      class: "captcha-image",
                      onClick: refreshCaptcha,
                      title: "点击刷新验证码"
                    }, [
                      captchaImage.value ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: captchaImage.value,
                        alt: "验证码"
                      }, null, 8, _hoisted_11)) : (openBlock(), createElementBlock("span", _hoisted_12, "加载中..."))
                    ])
                  ])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_13, [
                  createBaseVNode("label", _hoisted_14, [
                    withDirectives(createBaseVNode("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => rememberMe.value = $event)
                    }, null, 512), [
                      [vModelCheckbox, rememberMe.value]
                    ]),
                    _cache[9] || (_cache[9] = createBaseVNode("span", { class: "checkbox-box" }, null, -1)),
                    _cache[10] || (_cache[10] = createBaseVNode("span", { class: "checkbox-label" }, "记住我", -1))
                  ]),
                  _cache[11] || (_cache[11] = createBaseVNode("a", {
                    href: "#",
                    class: "forgot-link"
                  }, "忘记密码？", -1))
                ]),
                createBaseVNode("button", {
                  type: "submit",
                  class: "login-btn",
                  disabled: loading.value
                }, [
                  !loading.value ? (openBlock(), createElementBlock("span", _hoisted_16, "登 录")) : (openBlock(), createElementBlock("span", _hoisted_17, "登录中..."))
                ], 8, _hoisted_15),
                createBaseVNode("button", {
                  type: "button",
                  class: "demo-btn",
                  disabled: demoLoading.value,
                  onClick: handleDemoLogin
                }, toDisplayString(demoLoading.value ? "演示登录中..." : "快速预览体验"), 9, _hoisted_18)
              ], 32),
              createBaseVNode("div", _hoisted_19, [
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("button", {
                    class: normalizeClass(["lang-btn", { active: currentLocale.value === "zh-CN" }]),
                    onClick: _cache[4] || (_cache[4] = ($event) => switchLang("zh-CN"))
                  }, "中文", 2),
                  _cache[12] || (_cache[12] = createBaseVNode("span", { class: "lang-divider" }, "·", -1)),
                  createBaseVNode("button", {
                    class: normalizeClass(["lang-btn", { active: currentLocale.value === "en-US" }]),
                    onClick: _cache[5] || (_cache[5] = ($event) => switchLang("en-US"))
                  }, "English", 2)
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f0c380fd"]]);
export {
  index as default
};
