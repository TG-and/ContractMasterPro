import { B as defineComponent, r as ref, d as watch, z as provide, H as openBlock, L as createElementBlock, G as renderSlot, R as normalizeClass, v as inject, m as onMounted, a2 as onUnmounted, P as createBaseVNode, Z as toDisplayString, M as createVNode, u as unref, O as withCtx, V as withDirectives, _ as vShow, $ as Transition, c as computed, F as Fragment, ab as renderList, I as createBlock, f as isRef } from "./vue-vendor-BdjcYOWI.js";
import { e as eo } from "./vue-draggable-plus-DMtP6UxZ.js";
import { ak as m$1, M as Me, N as M, U } from "./index-J3nciGAx.js";
import { s } from "./_plugin-vue_export-helper-B3DzS7qc.js";
import { r as r$1, c as useStorage } from "./form-designer-BX6arY2S.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const o = Symbol("collapseContext");
const C = /* @__PURE__ */ defineComponent({
  __name: "collapse",
  props: {
    accordion: { type: Boolean, default: false },
    bordered: { type: Boolean, default: true },
    customClass: { default: "" },
    defaultExpandAll: { type: Boolean, default: false },
    modelValue: { default: () => [] }
  },
  emits: ["change", "update:modelValue"],
  setup(d, { emit: s2 }) {
    const l = d, u = s2, a = ref(
      Array.isArray(l.modelValue) ? l.modelValue : l.modelValue ? [l.modelValue] : []
    );
    watch(
      () => l.modelValue,
      (e) => {
        a.value = Array.isArray(e) ? e : e ? [e] : [];
      },
      { deep: true }
    );
    const n = (e) => {
      if (l.accordion)
        a.value = a.value[0] === e ? [] : [e];
      else {
        const c = a.value.indexOf(e);
        c === -1 ? a.value.push(e) : a.value.splice(c, 1);
      }
      const o2 = l.accordion ? a.value[0] || "" : [...a.value];
      u("update:modelValue", o2), u("change", o2);
    }, i = (e) => a.value.includes(e), t = ref([]), p = (e) => {
      t.value.includes(e) || t.value.push(e);
    }, f = (e) => {
      const o2 = t.value.indexOf(e);
      o2 !== -1 && t.value.splice(o2, 1);
    };
    return provide(o, {
      accordion: l.accordion,
      activeKeys: a,
      bordered: l.bordered,
      defaultExpandAll: l.defaultExpandAll,
      isPanelActive: i,
      registerPanel: p,
      togglePanel: n,
      unregisterPanel: f
    }), (e, o2) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["ep-collapse", `ep-collapse--${d.accordion ? "accordion" : "default"}`])
    }, [
      renderSlot(e.$slots, "default", {}, void 0, true)
    ], 2));
  }
});
const m = /* @__PURE__ */ s(C, [["__scopeId", "data-v-0abb0d7b"]]);
const T = { class: "ep-collapse-panel__header-content" }, L = {
  key: 1,
  class: "ep-collapse-panel__title"
}, H$1 = { class: "ep-collapse-panel__content-wrapper" }, R = /* @__PURE__ */ defineComponent({
  __name: "collapsePanel",
  props: {
    bordered: { type: Boolean, default: true },
    customClass: { default: "" },
    defaultExpanded: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    name: { default: "" },
    title: { default: "" }
  },
  setup(n) {
    const s2 = n, t = inject(o), a = ref(s2.name || Symbol("collapse-panel")), r2 = ref(), l = computed(() => t ? t.isPanelActive(a.value) : false), v = () => {
      s2.disabled || !t || t.togglePanel(a.value);
    }, h = (e) => {
      e.style.height = "0", e.style.overflow = "hidden", setTimeout(() => {
        r2.value && (e.style.height = `${r2.value.offsetHeight}px`);
      }, 0);
    }, _ = (e) => {
      e.style.height = "auto", e.style.overflow = "visible";
    }, m2 = (e) => {
      e.style.height = `${e.offsetHeight}px`, e.style.overflow = "hidden", setTimeout(() => {
        e.style.height = "0";
      }, 0);
    };
    return onMounted(() => {
      t && (t.registerPanel(a.value), (t.defaultExpandAll || s2.defaultExpanded && !l.value) && t.togglePanel(a.value));
    }), onUnmounted(() => {
      t && t.unregisterPanel(a.value);
    }), (e, N) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["ep-collapse-panel", {
        "ep-collapse-panel--active": l.value,
        "ep-collapse-panel--bordered": n.bordered
      }])
    }, [
      createBaseVNode("div", {
        class: normalizeClass(["ep-collapse-panel__header", { "ep-collapse-panel__header--active": l.value }]),
        onClick: v
      }, [
        createBaseVNode("div", T, [
          e.$slots.header ? renderSlot(e.$slots, "header", {
            key: 0,
            active: l.value
          }, void 0, true) : (openBlock(), createElementBlock("span", L, toDisplayString(n.title), 1))
        ]),
        createBaseVNode("div", {
          class: normalizeClass(["ep-collapse-panel__arrow", { "ep-collapse-panel__arrow--active": l.value }])
        }, [
          renderSlot(e.$slots, "arrow", {}, () => [
            createVNode(unref(m$1), { name: "icon--epic--arrow-forward-ios-rounded" })
          ], true)
        ], 2)
      ], 2),
      createVNode(Transition, {
        name: "ep-collapse-transition",
        onEnter: h,
        onAfterEnter: _,
        onLeave: m2
      }, {
        default: withCtx(() => [
          withDirectives(createBaseVNode("div", H$1, [
            createBaseVNode("div", {
              ref_key: "contentRef",
              ref: r2,
              class: "ep-collapse-panel__content"
            }, [
              renderSlot(e.$slots, "default", {}, void 0, true)
            ], 512)
          ], 512), [
            [vShow, l.value]
          ])
        ]),
        _: 3
      })
    ], 2));
  }
});
const r = /* @__PURE__ */ s(R, [["__scopeId", "data-v-a30eea14"]]);
const q = { class: "epic-component-view flex flex-col" }, z = { class: "epic-search-box px-10px py-2" }, A = { class: "flex flex-1 overflow-auto" }, H = { class: "box-border h-full flex-1 overflow-auto" }, J = ["onClick"], O = { class: "epic-componet-label w-0 flex-1 truncate" }, Q = { class: "pt-42px text-center text-gray-400" }, de = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(W) {
    const C2 = Me.component.get("input"), c = r$1(), S = c.revoke, b = c.pageSchema, B = Me.component.getComponentSchemaGroups(), a = ref(""), p = useStorage("epic-component-view-keys", []), h = computed(() => B.value.map((n) => ({
      ...n,
      list: n.list.filter((t) => {
        var e;
        return (e = t.label) == null ? void 0 : e.includes(a.value);
      })
    })).filter((n) => n.list.length > 0));
    function N(n) {
      var g, x, _;
      const t = U(
        b.schemas,
        ((g = c.state.selectedNode) == null ? void 0 : g.id) ?? "root"
      );
      if (!t)
        return false;
      let { index: e, schema: l, list: f } = t;
      l.children && !((_ = (x = Me.component.getConfigByType(l.type)) == null ? void 0 : x.editConstraints) != null && _.childImmovable) && (f = l.children, e = l.children.length - 1);
      const v = M(n);
      f.splice(e + 1, 0, v), c.setSelectedNode(v), S.push("插入组件", true);
    }
    return (n, t) => (openBlock(), createElementBlock("div", q, [
      createBaseVNode("div", z, [
        createVNode(unref(C2), {
          modelValue: a.value,
          "onUpdate:modelValue": t[0] || (t[0] = (e) => a.value = e),
          value: a.value,
          "onUpdate:value": t[1] || (t[1] = (e) => a.value = e),
          placeholder: "搜索组件",
          clearable: "",
          "allow-clear": ""
        }, {
          prefix: withCtx(() => [
            createVNode(unref(m$1), {
              class: "text-$ep-text-helper",
              name: "icon--epic--search-rounded"
            })
          ]),
          _: 1
        }, 8, ["modelValue", "value"])
      ]),
      createBaseVNode("div", A, [
        createBaseVNode("div", H, [
          createVNode(unref(m), {
            "default-expand-all": !unref(p).length,
            modelValue: unref(p),
            "onUpdate:modelValue": t[2] || (t[2] = (e) => isRef(p) ? p.value = e : null)
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(h.value, (e) => (openBlock(), createBlock(unref(r), {
                name: e.title,
                title: e.title,
                key: e.title
              }, {
                default: withCtx(() => [
                  createVNode(unref(eo), {
                    modelValue: e.list,
                    "onUpdate:modelValue": (l) => e.list = l,
                    group: { name: "edit-draggable", pull: "clone", put: false },
                    sort: false,
                    animation: 180,
                    "ghost-class": "moving",
                    clone: unref(M),
                    "item-key": "id",
                    class: "grid grid-cols-[auto_auto] gap-2 px-2 pb-2 pt-1"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(e.list, (l) => (openBlock(), createElementBlock("div", {
                        key: l.type,
                        class: "epic-componet-item flex items-center truncate",
                        onClick: (f) => N(l)
                      }, [
                        createVNode(unref(m$1), {
                          name: unref(Me).component.getConfigByType(l.type).icon ?? ""
                        }, null, 8, ["name"]),
                        createBaseVNode("div", O, toDisplayString(l.label), 1)
                      ], 8, J))), 128))
                    ]),
                    _: 2
                  }, 1032, ["modelValue", "onUpdate:modelValue", "clone"])
                ]),
                _: 2
              }, 1032, ["name", "title"]))), 128))
            ]),
            _: 1
          }, 8, ["default-expand-all", "modelValue"]),
          withDirectives(createBaseVNode("div", Q, " 没有查询到的组件 ", 512), [
            [vShow, h.value.length === 0]
          ])
        ])
      ])
    ]));
  }
});
export {
  de as default
};
