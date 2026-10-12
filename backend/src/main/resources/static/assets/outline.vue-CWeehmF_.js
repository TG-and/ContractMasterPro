import { B as defineComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, P as createBaseVNode, a9 as withModifiers, u as unref, R as normalizeClass, I as createBlock, X as createCommentVNode, Y as createTextVNode, Z as toDisplayString, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { a0 as m, M as Me } from "./index-Cvd6M3M0.js";
import { r } from "./form-designer-9qITaWuE.js";
import { Z } from "./tree.vue-B7U8ue9M.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const $ = { class: "epic-outline" }, D = ["onMouseenter"], E = { class: "max-w-full truncate" }, H = { class: "epic-node-type-text w-0 flex-1 truncate" }, Q = /* @__PURE__ */ defineComponent({
  __name: "outline",
  setup(T) {
    const t = r(), u = t.pageSchema, f = computed(() => {
      var i;
      const n = (i = t.state.selectedNode) == null ? void 0 : i.id;
      return n ? [n] : [];
    });
    function _(n) {
      t.setSelectedNode(n.componentSchema);
    }
    return (n, i) => {
      var r2;
      return openBlock(), createElementBlock("div", $, [
        createVNode(unref(Z), {
          options: unref(u).schemas,
          draggable: "",
          "selected-keys": f.value,
          "hover-key": ((r2 = unref(t).state.hoverNode) == null ? void 0 : r2.id) ?? "",
          onNodeClick: _
        }, {
          "tree-node": withCtx(({ schema: o }) => {
            var d, p, c;
            return [
              createBaseVNode("div", {
                class: normalizeClass(["epic-text-padding flex", { hidden: (d = o.props) == null ? void 0 : d.hidden }]),
                onMouseenter: withModifiers((y) => unref(t).setHoverNode(o), ["stop"]),
                onMouseleave: i[0] || (i[0] = withModifiers((y) => unref(t).setHoverNode(null), ["stop"]))
              }, [
                createBaseVNode("span", E, [
                  (p = o.props) != null && p.hidden ? (openBlock(), createBlock(unref(m), {
                    key: 0,
                    name: "icon--epic--visibility-off-outline-rounded",
                    class: "translate-y-2px"
                  })) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(o.label ?? ((c = unref(Me).component.getConfigByType(o.type)) == null ? void 0 : c.defaultSchema.label)), 1)
                ]),
                createBaseVNode("span", H, toDisplayString(o.id), 1)
              ], 42, D)
            ];
          }),
          _: 1
        }, 8, ["options", "selected-keys", "hover-key"])
      ]);
    };
  }
});
export {
  Q as default
};
