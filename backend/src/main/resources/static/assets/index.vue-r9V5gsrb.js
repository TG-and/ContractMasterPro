import { ax as m, M as Me } from "./index-Bypkg7xv.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, F as Fragment, ab as renderList, u as unref, X as createCommentVNode, I as createBlock, P as createBaseVNode, Z as toDisplayString, a9 as withModifiers, M as createVNode, R as normalizeClass, W as resolveDynamicComponent, r as ref, c as computed, s as shallowRef } from "./vue-vendor-BdjcYOWI.js";
import { r } from "./form-designer-CT_-vQVg.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const C = { class: "epic-breadcrumb h-40px flex items-center truncate py-2 pl-4" }, M = {
  key: 0,
  class: "flex items-center"
}, N = { key: 0 }, B = ["onClick", "onMouseenter"], z$1 = /* @__PURE__ */ defineComponent({
  __name: "breadcrumb",
  setup(S) {
    const t = r();
    function d(c) {
      t.setSelectedNode(c);
    }
    return (c, i) => (openBlock(), createElementBlock("div", C, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(t).state.matched, (n, s) => {
        var m$1;
        return openBlock(), createElementBlock("span", { key: s }, [
          s > unref(t).state.matched.length - 4 ? (openBlock(), createElementBlock("span", M, [
            unref(t).state.matched.length > 3 && s === unref(t).state.matched.length - 3 ? (openBlock(), createElementBlock("span", N, "... ")) : createCommentVNode("", true),
            s !== 0 ? (openBlock(), createBlock(unref(m), {
              key: 1,
              class: "m-1",
              name: "icon--epic--arrow-forward-ios-rounded"
            })) : createCommentVNode("", true),
            createBaseVNode("span", {
              class: "node-item cursor-pointer",
              onClick: (p) => d(n),
              onMouseenter: withModifiers((p) => unref(t).setHoverNode(n), ["stop"]),
              onMouseleave: i[0] || (i[0] = withModifiers((p) => unref(t).setHoverNode(null), ["stop"]))
            }, toDisplayString(n.label ?? ((m$1 = unref(Me).component.getConfigByType(n.type)) == null ? void 0 : m$1.defaultSchema.label)), 41, B)
          ])) : createCommentVNode("", true)
        ]);
      }), 128))
    ]));
  }
});
const $ = {
  key: 0,
  class: "epic-right-sidebar-container relative"
}, z = { class: "epic-actions-container" }, D = ["title", "onClick"], E = { class: "epic-sidebar-content" }, T = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(M2) {
    var m$1;
    const i = ref(false), p = computed(() => Me.panel.rightSidebars.value.filter((e) => e.visible).sort((e, t) => e.sort - t.sort)), a = ref(0), r2 = shallowRef(null);
    r2.value = (m$1 = p.value[0]) == null ? void 0 : m$1.component;
    function f() {
      i.value = !i.value;
    }
    function h(e, t) {
      if (a.value === t)
        return false;
      r2.value = e.component, a.value = t;
    }
    return (e, t) => r2.value ? (openBlock(), createElementBlock("div", $, [
      createBaseVNode("div", {
        class: "epic-right-sidebar-hide-btn z-9 absolute flex cursor-pointer items-center justify-center",
        onClick: f
      }, [
        createVNode(unref(m), {
          class: normalizeClass(["transition-all", { "rotate-180": i.value }]),
          name: "icon--epic--arrow-forward-ios-rounded"
        }, null, 8, ["class"])
      ]),
      createBaseVNode("div", {
        class: normalizeClass(["epic-right-sidebar w-308px", { hide: i.value }])
      }, [
        createVNode(z$1),
        createBaseVNode("ul", z, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(p.value, (l, c) => (openBlock(), createElementBlock("li", {
            key: c,
            class: normalizeClass(["epic-action-item", { checked: a.value === c }]),
            title: l.title,
            onClick: (j) => h(l, c)
          }, toDisplayString(l.title), 11, D))), 128))
        ]),
        createBaseVNode("div", E, [
          (openBlock(), createBlock(resolveDynamicComponent(r2.value)))
        ])
      ], 2)
    ])) : createCommentVNode("", true);
  }
});
export {
  T as default
};
