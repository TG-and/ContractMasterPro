import { aU as useRouter, aV as useI18n, H as openBlock, L as createElementBlock, P as createBaseVNode, aW as createStaticVNode, Z as toDisplayString, u as unref, a9 as withModifiers, V as withDirectives, ap as vModelText, X as createCommentVNode, al as vModelCheckbox, R as normalizeClass, j as reactive, r as ref, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { u as useAuthStore, a as useLocaleStore, g as getCaptcha } from "./index-CrujInxH.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "login-page" };
const _hoisted_2 = { class: "login-container" };
const _hoisted_3 = { class: "brand-section" };
const _hoisted_4 = { class: "brand-content" };
const _hoisted_5 = { class: "logo-wrapper" };
const _hoisted_6 = { class: "logo-text-wrapper" };
const _hoisted_7 = { class: "logo-text" };
const _hoisted_8 = { class: "brand-title" };
const _hoisted_9 = { class: "feature-list" };
const _hoisted_10 = { class: "feature-item" };
const _hoisted_11 = { class: "feature-item" };
const _hoisted_12 = { class: "feature-item" };
const _hoisted_13 = { class: "feature-item" };
const _hoisted_14 = { class: "login-section" };
const _hoisted_15 = { class: "login-card" };
const _hoisted_16 = { class: "login-header" };
const _hoisted_17 = { class: "form-group" };
const _hoisted_18 = { class: "input-wrapper" };
const _hoisted_19 = ["placeholder"];
const _hoisted_20 = { class: "form-group" };
const _hoisted_21 = { class: "input-wrapper" };
const _hoisted_22 = ["placeholder"];
const _hoisted_23 = {
  key: 0,
  class: "form-group"
};
const _hoisted_24 = { class: "captcha-wrapper" };
const _hoisted_25 = ["placeholder"];
const _hoisted_26 = ["title"];
const _hoisted_27 = ["src", "alt"];
const _hoisted_28 = {
  key: 1,
  class: "captcha-loading"
};
const _hoisted_29 = { class: "form-options" };
const _hoisted_30 = { class: "checkbox-wrapper" };
const _hoisted_31 = { class: "checkbox-label" };
const _hoisted_32 = {
  href: "#",
  class: "forgot-link"
};
const _hoisted_33 = ["disabled"];
const _hoisted_34 = { key: 0 };
const _hoisted_35 = {
  key: 1,
  class: "loading-text"
};
const _hoisted_36 = ["disabled"];
const _hoisted_37 = { class: "login-footer" };
const _hoisted_38 = { class: "lang-switch" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const router = useRouter();
    const { t } = useI18n();
    const authStore = useAuthStore();
    const localeStore = useLocaleStore();
    const loading = ref(false);
    const demoLoading = ref(false);
    const rememberMe = ref(false);
    const currentLocale = computed(() => localeStore.locale);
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
        ElMessage.warning(t("auth.usernamePasswordRequired"));
        return;
      }
      if (showCaptcha.value && !form.captcha) {
        ElMessage.warning(t("auth.captchaRequired"));
        return;
      }
      loading.value = true;
      try {
        await authStore.login(form.username, form.password);
        ElMessage.success(t("auth.loginSuccess"));
        router.push("/");
      } catch (error) {
        ElMessage.error(error.message || t("auth.loginFailed"));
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
        ElMessage.success(t("auth.demoSuccess"));
        router.push("/");
      } catch (error) {
        ElMessage.error(error.message || t("auth.demoFailed"));
      } finally {
        demoLoading.value = false;
      }
    }
    function switchLang(lang) {
      localeStore.setLocale(lang);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[15] || (_cache[15] = createBaseVNode("div", { class: "bg-layer" }, [
          createBaseVNode("div", { class: "bg-gradient" }),
          createBaseVNode("div", { class: "bg-pattern" })
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, [
                _cache[7] || (_cache[7] = createStaticVNode('<div class="logo-icon" data-v-611cb341><svg viewBox="0 0 56 56" fill="none" data-v-611cb341><defs data-v-611cb341><linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%" data-v-611cb341><stop offset="0%" stop-color="#135bec" data-v-611cb341></stop><stop offset="100%" stop-color="#1d4ed8" data-v-611cb341></stop></linearGradient></defs><rect x="4" y="12" width="48" height="32" rx="8" fill="url(#logoGrad)" data-v-611cb341></rect><path d="M16 24h24M16 32h16M16 40h20" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.9" data-v-611cb341></path><circle cx="44" cy="20" r="8" fill="white" opacity="0.2" data-v-611cb341></circle><path d="M41 20l2 2 4-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-611cb341></path></svg></div>', 1)),
                createBaseVNode("div", _hoisted_6, [
                  createBaseVNode("span", _hoisted_7, toDisplayString(unref(t)("auth.brandName")), 1),
                  _cache[6] || (_cache[6] = createBaseVNode("span", { class: "logo-tagline" }, "Enterprise Contract Management", -1))
                ])
              ]),
              createBaseVNode("h1", _hoisted_8, toDisplayString(unref(t)("auth.brandTitle")), 1),
              _cache[12] || (_cache[12] = createBaseVNode("p", { class: "brand-desc" }, "AI-Powered Contract Lifecycle Management", -1)),
              createBaseVNode("div", _hoisted_9, [
                createBaseVNode("div", _hoisted_10, [
                  _cache[8] || (_cache[8] = createBaseVNode("div", { class: "feature-check" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "3"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(unref(t)("auth.featureLifecycle")), 1)
                ]),
                createBaseVNode("div", _hoisted_11, [
                  _cache[9] || (_cache[9] = createBaseVNode("div", { class: "feature-check" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "3"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(unref(t)("auth.featureApproval")), 1)
                ]),
                createBaseVNode("div", _hoisted_12, [
                  _cache[10] || (_cache[10] = createBaseVNode("div", { class: "feature-check" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "3"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(unref(t)("auth.featureAiRisk")), 1)
                ]),
                createBaseVNode("div", _hoisted_13, [
                  _cache[11] || (_cache[11] = createBaseVNode("div", { class: "feature-check" }, [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "3"
                    }, [
                      createBaseVNode("polyline", { points: "20,6 9,17 4,12" })
                    ])
                  ], -1)),
                  createBaseVNode("span", null, toDisplayString(unref(t)("auth.featureSecurity")), 1)
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_14, [
            createBaseVNode("div", _hoisted_15, [
              createBaseVNode("div", _hoisted_16, [
                createBaseVNode("h2", null, toDisplayString(unref(t)("auth.welcomeBack")), 1),
                createBaseVNode("p", null, toDisplayString(unref(t)("auth.loginSubtitle")), 1)
              ]),
              createBaseVNode("form", {
                onSubmit: withModifiers(handleLogin, ["prevent"]),
                class: "login-form"
              }, [
                createBaseVNode("div", _hoisted_17, [
                  createBaseVNode("label", null, toDisplayString(unref(t)("auth.username")), 1),
                  createBaseVNode("div", _hoisted_18, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.username = $event),
                      type: "text",
                      placeholder: unref(t)("auth.usernamePlaceholder"),
                      class: "form-input",
                      autocomplete: "username"
                    }, null, 8, _hoisted_19), [
                      [vModelText, form.username]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("label", null, toDisplayString(unref(t)("auth.password")), 1),
                  createBaseVNode("div", _hoisted_21, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.password = $event),
                      type: "password",
                      placeholder: unref(t)("auth.passwordPlaceholder"),
                      class: "form-input",
                      autocomplete: "current-password"
                    }, null, 8, _hoisted_22), [
                      [vModelText, form.password]
                    ])
                  ])
                ]),
                showCaptcha.value ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  createBaseVNode("label", null, toDisplayString(unref(t)("auth.captcha")), 1),
                  createBaseVNode("div", _hoisted_24, [
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.captcha = $event),
                      type: "text",
                      placeholder: unref(t)("auth.captchaPlaceholder"),
                      class: "form-input captcha-input",
                      maxlength: "4"
                    }, null, 8, _hoisted_25), [
                      [vModelText, form.captcha]
                    ]),
                    createBaseVNode("div", {
                      class: "captcha-image",
                      onClick: refreshCaptcha,
                      title: unref(t)("auth.captchaRefresh")
                    }, [
                      captchaImage.value ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: captchaImage.value,
                        alt: unref(t)("auth.captchaAlt")
                      }, null, 8, _hoisted_27)) : (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(unref(t)("common.loading")), 1))
                    ], 8, _hoisted_26)
                  ])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_29, [
                  createBaseVNode("label", _hoisted_30, [
                    withDirectives(createBaseVNode("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => rememberMe.value = $event)
                    }, null, 512), [
                      [vModelCheckbox, rememberMe.value]
                    ]),
                    _cache[13] || (_cache[13] = createBaseVNode("span", { class: "checkbox-box" }, null, -1)),
                    createBaseVNode("span", _hoisted_31, toDisplayString(unref(t)("auth.rememberMe")), 1)
                  ]),
                  createBaseVNode("a", _hoisted_32, toDisplayString(unref(t)("auth.forgotPassword")), 1)
                ]),
                createBaseVNode("button", {
                  type: "submit",
                  class: "login-btn",
                  disabled: loading.value
                }, [
                  !loading.value ? (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(unref(t)("auth.loginButton")), 1)) : (openBlock(), createElementBlock("span", _hoisted_35, toDisplayString(unref(t)("auth.loggingIn")), 1))
                ], 8, _hoisted_33),
                createBaseVNode("button", {
                  type: "button",
                  class: "demo-btn",
                  disabled: demoLoading.value,
                  onClick: handleDemoLogin
                }, toDisplayString(demoLoading.value ? unref(t)("auth.demoLoggingIn") : unref(t)("auth.demoLogin")), 9, _hoisted_36)
              ], 32),
              createBaseVNode("div", _hoisted_37, [
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("button", {
                    class: normalizeClass(["lang-btn", { active: currentLocale.value === "zh-CN" }]),
                    onClick: _cache[4] || (_cache[4] = ($event) => switchLang("zh-CN"))
                  }, "中文", 2),
                  _cache[14] || (_cache[14] = createBaseVNode("span", { class: "lang-divider" }, "·", -1)),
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
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-611cb341"]]);
export {
  index as default
};
