import { ax as m, M as Me } from "./index-B2dJdZDe.js";
import { m as m$1 } from "./tooltip.vue-D4u_BoZS.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, F as Fragment, ab as renderList, I as createBlock, O as withCtx, R as normalizeClass, M as createVNode, u as unref, W as resolveDynamicComponent, c as computed, r as ref, s as shallowRef } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./_plugin-vue_export-helper-B3DzS7qc.js";
const w = { class: "relative flex" }, N = { class: "epic-action-bar" }, V = { class: "epic-actions-container flex-center flex-col gap-1" }, $ = ["onClick"], z = { class: "epic-sidebar-container" }, K = /* @__PURE__ */ defineComponent({
  name: "EActivityBar",
  __name: "index",
  setup(A) {
    const c = computed(() => Me.panel.activityBars.value.filter((e) => e.visible).sort((e, n) => e.sort - n.sort)), t = ref(0), a = shallowRef(null);
    a.value = c.value[0].component;
    function v(e, n) {
      if (t.value === n)
        return t.value = null, false;
      a.value = e.component, t.value = n;
    }
    return (e, n) => (openBlock(), createElementBlock("div", w, [
      createBaseVNode("div", N, [
        createBaseVNode("ul", V, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(c.value, (l, r) => (openBlock(), createBlock(unref(m$1), {
            placement: "right",
            content: l.title,
            key: r
          }, {
            default: withCtx(() => [
              createBaseVNode("li", {
                class: normalizeClass(["epic-action-item flex-center h-8 w-8 text-[16px]", { checked: t.value === r }]),
                onClick: (D) => v(l, r)
              }, [
                createVNode(unref(m), {
                  name: l.icon
                }, null, 8, ["name"])
              ], 10, $)
            ]),
            _: 2
          }, 1032, ["content"]))), 128))
        ])
      ]),
      createBaseVNode("div", {
        class: normalizeClass(["epic-left-sidebar", { hide: t.value === null }])
      }, [
        createBaseVNode("div", z, [
          (openBlock(), createBlock(resolveDynamicComponent(a.value)))
        ])
      ], 2)
    ]));
  }
});
export {
  K as default
};
