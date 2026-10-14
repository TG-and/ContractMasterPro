import { B as defineComponent, H as openBlock, L as createElementBlock, F as Fragment, ab as renderList, V as withDirectives, _ as vShow, P as createBaseVNode, Z as toDisplayString, M as createVNode, u as unref, R as normalizeClass, c as computed, r as ref, I as createBlock, O as withCtx, Y as createTextVNode, X as createCommentVNode, a9 as withModifiers, j as reactive, n as nextTick, ae as toRaw } from "./vue-vendor-BdjcYOWI.js";
import { M as Me, ak as m, O as J, aj as f, D as m$1 } from "./index-J3nciGAx.js";
import { O as Oe, r, u as useClipboard } from "./form-designer-BX6arY2S.js";
import { t } from "./useForm-BfB4sGy6.js";
import { Z } from "./tree.vue-A4YYMn-6.js";
import "./element-plus-Umc74ZnZ.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const C = { class: "epic-attribute-view" }, k = ["title"], A = { class: "epic-attr-input" }, R = /* @__PURE__ */ defineComponent({
  __name: "epArgsEditor",
  props: {
    actionArgsConfigs: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(i, { emit: p }) {
    const r2 = i, u = p, s = computed(() => r2.modelValue ? JSON.parse(r2.modelValue) : []);
    function c(o) {
      var t2;
      return typeof o.show == "boolean" ? o.show : typeof o.show == "function" ? (t2 = o.show) == null ? void 0 : t2.call(o, { values: s.value }) : true;
    }
    function d(o, t2) {
      const e = [...JSON.parse(r2.modelValue ?? "[]")];
      e[t2] = o, u("update:modelValue", JSON.stringify(e));
    }
    return (o, t2) => (openBlock(), createElementBlock("div", C, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(r2.actionArgsConfigs, (e) => (openBlock(), createElementBlock("div", {
        key: e.id
      }, [
        withDirectives(createBaseVNode("div", {
          class: normalizeClass(["epic-attr-item", e.layout])
        }, [
          createBaseVNode("div", {
            class: "epic-attr-label",
            title: e.label
          }, toDisplayString(e.label), 9, k),
          createBaseVNode("div", A, [
            createVNode(unref(Oe), {
              "is-property": "",
              "component-schema": {
                ...e,
                props: {
                  ...e.props,
                  input: false,
                  field: void 0,
                  hidden: false
                },
                show: true,
                noFormItem: true
              },
              "model-value": s.value[e.field],
              "onUpdate:modelValue": (m2) => d(m2, e.field)
            }, null, 8, ["component-schema", "model-value", "onUpdate:modelValue"])
          ])
        ], 2), [
          [vShow, c(e)]
        ])
      ]))), 128))
    ]));
  }
});
const g = { class: "flex h-full flex-col" }, S = /* @__PURE__ */ defineComponent({
  __name: "epScriptEdit",
  setup(E) {
    const r$1 = Me.component.get("monacoEditor"), n = {
      minimap: {
        enabled: false
      },
      selectOnLineNumbers: true,
      theme: "vs-light"
    }, i = ref(null), { pageSchema: t2 } = r();
    return (_, e) => (openBlock(), createElementBlock("div", g, [
      e[1] || (e[1] = createBaseVNode("div", { class: "pb-2" }, "自定义函数编辑", -1)),
      createVNode(unref(r$1), {
        ref_key: "monacoEditorRef",
        ref: i,
        modelValue: unref(t2).script,
        "onUpdate:modelValue": e[0] || (e[0] = (m2) => unref(t2).script = m2),
        "auto-toggle-theme": "",
        class: "epic-editor flex-1",
        config: n,
        language: "javascript"
      }, null, 8, ["modelValue"])
    ]));
  }
});
const ue = { class: "epic-modal-action-main rounded" }, fe = { class: "epic-modal-left-panel flex h-full flex-col" }, ve = { class: "flex h-0 flex-1 flex-col" }, ge = { class: "h-0 flex-1" }, he = { class: "max-w-full truncate" }, ye = { class: "epic-node-type-text w-0 flex-1 truncate" }, Ie = { class: "epic-action-select h-30/100 flex flex-col" }, xe = { class: "mb-2" }, _e = { class: "pr-8px flex-1 overflow-auto" }, be = ["onClick"], Ce = ["title"], ke = { class: "pt-42px text-center text-gray-400" }, Ne = { class: "epic-modal-right-panel" }, $e = {
  key: 1,
  class: "bg-$ep-muted mb-4 rounded-lg border p-4 transition-colors"
}, Se = { class: "flex flex-col gap-1" }, Be = { class: "flex items-center" }, Ve = { class: "text-$ep-text-helper text-sm font-medium" }, we = { class: "text-$ep-text-secondary" }, De = {
  key: 2,
  class: "pt-42px text-center text-gray-400"
}, Xe = /* @__PURE__ */ defineComponent({
  __name: "index",
  emits: ["add", "edit"],
  setup(Me$1, { expose: A2, emit: E }) {
    const K = E, j = Me.component.get("modal"), z = Me.component.get("button"), k2 = ref(true), { pageSchema: V } = r(), J$1 = t(), f$1 = ref(false), v = ref([]), l = ref(null), { copy: F } = useClipboard({}), L = computed(() => {
      var o;
      return ((o = l.value) == null ? void 0 : o.id) ?? "";
    }), t$1 = reactive({
      actionItem: {
        componentId: null,
        methodName: "test",
        type: "custom"
      },
      cacheData: {}
    }), P = computed(() => {
      var e;
      const o = {
        component: "组件",
        custom: "自定义函数",
        public: "公共函数"
      };
      return t$1.actionItem.type === "component" && l.value ? `${l.value.label || ((e = Me.component.getConfigByType(l.value.type)) == null ? void 0 : e.defaultSchema.label) || "未命名组件"}` : o[t$1.actionItem.type] || t$1.actionItem.type;
    }), s = computed(() => {
      var o;
      return t$1.actionItem.type === "component" ? l.value ? (o = Me.component.getConfigByType(
        l.value.type
      ).config.action) == null ? void 0 : o.map((a) => ({
        label: a.describe ?? a.description,
        value: a.type
      })) : [] : t$1.actionItem.type === "custom" ? Object.entries(J$1.funcs.value).filter(([e, a]) => typeof a == "function").map(([e]) => ({ label: e, value: e })) : t$1.actionItem.type === "public" ? Object.entries(Me.publicMethods.methodsMap).map(
        ([e, a]) => ({
          ...a,
          label: a.description,
          value: e
        })
      ) : [];
    }), w = computed(() => {
      if (t$1.actionItem.type === "component" && l.value) {
        const o = Me.component.getConfigByType(
          l.value.type
        ).config.action, e = o == null ? void 0 : o.find(
          (a) => a.type === t$1.actionItem.methodName
        );
        if (e != null && e.argsConfigs) {
          const a = e.argsConfigs.findIndex(
            (p) => p.label === "设置数据"
          );
          a !== -1 && (e.argsConfigs[a] = {
            ...l.value,
            field: "0",
            id: f(),
            label: "设置数据"
          });
        }
        return (e == null ? void 0 : e.argsConfigs) ?? [];
      }
      return [];
    });
    function R$1() {
      var o;
      f$1.value = true, k2.value = true, t$1.actionItem.type = "custom", t$1.actionItem.componentId = null, (o = s.value) != null && o.length && y(s.value[0].value);
    }
    function W(o) {
      if (f$1.value = true, k2.value = false, l.value = null, o.componentId) {
        const e = J(V.schemas, o.componentId);
        l.value = e, v.value = [o.componentId];
      }
      nextTick(() => {
        t$1.actionItem.componentId = o.componentId, t$1.actionItem.methodName = o.methodName, t$1.actionItem.type = o.type, t$1.actionItem.args = o.args;
      });
    }
    function q() {
      const { methodName: o, type: e } = t$1.actionItem;
      if (o) {
        if (e === "component" && o === "setAttr" && l.value) {
          const p = (Me.component.getConfigByType(
            l.value.type
          ).config.attribute || []).filter(
            ({ field: n }) => String(n).startsWith("props")
          ), r2 = JSON.parse(t$1.actionItem.args || "[]"), g2 = p.findIndex(
            ({ field: n }) => n === `props.${r2[0]}`
          );
          g2 !== -1 && (t$1.actionItem.args = JSON.stringify([
            r2[0],
            r2[g2 + 1]
          ]));
        }
      } else {
        alert("请先选择动作方法");
        return;
      }
      K(k2.value ? "add" : "edit", m$1(toRaw(t$1.actionItem))), D();
    }
    function D() {
      f$1.value = false, v.value = [], t$1.cacheData = {};
    }
    function M(o) {
      var e;
      t$1.actionItem.componentId = null, t$1.actionItem.type = o, l.value = null, t$1.actionItem.methodName = null, v.value = [], (e = s.value) != null && e.length && y(s.value[0].value);
    }
    function G(o) {
      var e;
      t$1.actionItem.args && (t$1.cacheData[t$1.actionItem.componentId + t$1.actionItem.methodName] = t$1.actionItem.args), t$1.actionItem.componentId = o.id, t$1.actionItem.type = "component", t$1.actionItem.methodName = null, l.value = o.componentSchema, (e = s.value) != null && e.length && y(s.value[0].value);
    }
    function y(o) {
      t$1.actionItem.methodName = o, t$1.actionItem.args = t$1.cacheData[t$1.actionItem.componentId + t$1.actionItem.methodName];
    }
    return A2({
      handleOpen: R$1,
      handleOpenEdit: W
    }), (o, e) => (openBlock(), createBlock(unref(j), {
      modelValue: f$1.value,
      "onUpdate:modelValue": e[4] || (e[4] = (a) => f$1.value = a),
      width: "1200px",
      title: "动作配置",
      onClose: D,
      onOk: q
    }, {
      default: withCtx(() => {
        var a, p, r2, g2;
        return [
          createBaseVNode("div", ue, [
            createBaseVNode("div", fe, [
              createBaseVNode("div", ve, [
                createBaseVNode("div", {
                  class: normalizeClass(["fun-btn", { checked: t$1.actionItem.type === "custom" }]),
                  onClick: e[0] || (e[0] = (n) => M("custom"))
                }, " 自定义函数 ", 2),
                createBaseVNode("div", {
                  class: normalizeClass(["fun-btn", { checked: t$1.actionItem.type === "public" }]),
                  onClick: e[1] || (e[1] = (n) => M("public"))
                }, " 公共函数 ", 2),
                e[6] || (e[6] = createTextVNode(" 组件 ", -1)),
                createBaseVNode("div", ge, [
                  createVNode(unref(Z), {
                    "selected-keys": v.value,
                    "onUpdate:selectedKeys": e[2] || (e[2] = (n) => v.value = n),
                    options: unref(V).schemas,
                    onNodeClick: G
                  }, {
                    "tree-node": withCtx(({ schema: n }) => {
                      var N, T, O;
                      return [
                        createBaseVNode("div", {
                          class: normalizeClass(["epic-text-padding hover:bg-$ep-muted flex items-center", { hidden: (N = n.props) == null ? void 0 : N.hidden }])
                        }, [
                          createBaseVNode("span", he, [
                            (T = n.props) != null && T.hidden ? (openBlock(), createBlock(unref(m), {
                              key: 0,
                              name: "icon--epic--visibility-off-outline-rounded",
                              class: "translate-y-2px"
                            })) : createCommentVNode("", true),
                            createTextVNode(" " + toDisplayString(n.label ?? ((O = unref(Me).component.getConfigByType(n.type)) == null ? void 0 : O.defaultSchema.label)), 1)
                          ]),
                          createBaseVNode("span", ye, toDisplayString(n.id), 1),
                          createVNode(unref(z), {
                            class: "epic-copy-id-btn",
                            size: "small",
                            onClick: withModifiers((Te) => unref(F)(n.id), ["stop"])
                          }, {
                            default: withCtx(() => [...e[5] || (e[5] = [
                              createTextVNode(" 复制ID ", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ], 2)
                      ];
                    }),
                    _: 1
                  }, 8, ["selected-keys", "options"])
                ])
              ]),
              createBaseVNode("div", Ie, [
                createBaseVNode("div", xe, "动作选择（" + toDisplayString(P.value) + "）", 1),
                createBaseVNode("div", _e, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(s.value, (n) => (openBlock(), createElementBlock("div", {
                    key: n.value,
                    class: normalizeClass([{ checked: n.value === t$1.actionItem.methodName }, "epic-action-item"]),
                    onClick: (N) => y(n.value)
                  }, [
                    createBaseVNode("span", {
                      title: n.value
                    }, toDisplayString(n.label), 9, Ce)
                  ], 10, be))), 128)),
                  withDirectives(createBaseVNode("div", ke, " 当前组件暂无动作 ", 512), [
                    [vShow, !((a = s.value) != null && a.length)]
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", Ne, [
              t$1.actionItem.type === "custom" ? (openBlock(), createBlock(S, { key: 0 })) : createCommentVNode("", true),
              t$1.actionItem.type !== "custom" && t$1.actionItem.methodName && ((p = s.value) != null && p.length) ? (openBlock(), createElementBlock("div", $e, [
                createBaseVNode("div", Se, [
                  createBaseVNode("div", Be, [
                    createVNode(unref(m), {
                      name: "icon--epic--info",
                      class: "mr-2"
                    }),
                    createBaseVNode("span", Ve, [
                      createTextVNode(toDisplayString((r2 = l.value) == null ? void 0 : r2.label) + " ", 1),
                      createBaseVNode("span", we, toDisplayString(((g2 = s.value.find(
                        (n) => n.value === t$1.actionItem.methodName
                      )) == null ? void 0 : g2.label) || "未知"), 1),
                      e[7] || (e[7] = createTextVNode(" 动作配置 ", -1))
                    ])
                  ])
                ])
              ])) : createCommentVNode("", true),
              w.value.length === 0 ? (openBlock(), createElementBlock("div", De, " 暂无配置 ")) : (openBlock(), createBlock(R, {
                key: L.value,
                modelValue: t$1.actionItem.args,
                "onUpdate:modelValue": e[3] || (e[3] = (n) => t$1.actionItem.args = n),
                "action-args-configs": w.value
              }, null, 8, ["modelValue", "action-args-configs"]))
            ])
          ])
        ];
      }),
      _: 1
    }, 8, ["modelValue"]));
  }
});
export {
  Xe as default
};
