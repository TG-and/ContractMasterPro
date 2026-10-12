import { B as defineComponent, H as openBlock, L as createElementBlock, G as renderSlot, F as Fragment, ab as renderList, c as computed } from "./vue-vendor-QebvTgFF.js";
const i = { class: "box-border" }, _ = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    componentSchema: {}
  },
  setup(r) {
    const c = r, s = computed(() => c.componentSchema.children ?? []);
    return (e, u) => (openBlock(), createElementBlock("div", i, [
      renderSlot(e.$slots, "edit-node", {}, () => [
        (openBlock(true), createElementBlock(Fragment, null, renderList(s.value, (d) => renderSlot(e.$slots, "node", { componentSchema: d })), 256))
      ])
    ]));
  }
});
export {
  _ as default
};
