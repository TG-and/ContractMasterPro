import { M as Me, ax as m } from "./index-Bypkg7xv.js";
import { r, u as useClipboard } from "./form-designer-CT_-vQVg.js";
import { T as T$1, X } from "./attributeItem.vue-BkI53sdz.js";
import { B as defineComponent, k as watchEffect, H as openBlock, L as createElementBlock, P as createBaseVNode, u as unref, M as createVNode, Y as createTextVNode, Z as toDisplayString, X as createCommentVNode, F as Fragment, ab as renderList, c as computed } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const B = { class: "epic-attr-item mb-2 mt-2 flex h-8 cursor-pointer items-center px-4" }, R = {
  key: 0,
  class: "epic-attr-item mb-2 flex h-8 cursor-pointer items-center px-4"
}, T = { class: "bg-$ep-secondary rounded-1 h-full flex-1 px-2 leading-8" }, Z = /* @__PURE__ */ defineComponent({
  __name: "attribute",
  setup(F) {
    const o = r(), m$1 = o.pageSchema, { copied: _, copy: x } = useClipboard();
    watchEffect(() => {
      _.value && Me.global.$message.success("节点ID复制成功");
    });
    const y = Me.component.getComponentConfigs(), s = computed(() => o.state.selectedNode), u = T$1(Me), N = computed(() => {
      var i, n, a;
      if (!s.value || !s.value.type)
        return [];
      const t = [...((n = (i = y[s.value.type]) == null ? void 0 : i.config) == null ? void 0 : n.attribute) ?? []];
      return s.value.id === ((a = m$1.schemas[0]) == null ? void 0 : a.id) && t.push(
        {
          editData: m$1,
          field: "canvas.width",
          label: "画布宽度",
          type: "EInputSize"
        },
        {
          editData: m$1,
          field: "canvas.height",
          label: "画布高度",
          type: "EInputSize"
        }
      ), t;
    });
    return (k, t) => {
      var i, n, a, f;
      return openBlock(), createElementBlock("div", {
        key: (i = s.value) == null ? void 0 : i.id,
        class: "epic-attribute-view"
      }, [
        createBaseVNode("div", B, [
          createBaseVNode("div", {
            class: "bg-$ep-secondary rounded-1 h-full flex-1 px-2 leading-8",
            onClick: t[0] || (t[0] = (d) => {
              var b;
              return unref(x)(((b = unref(o).state.selectedNode) == null ? void 0 : b.id) ?? "");
            })
          }, [
            createVNode(unref(m), {
              class: "epic-component-icon translate-y-2px mr-1",
              name: unref(Me).component.getIcon(unref(o).state.selectedNode.type)
            }, null, 8, ["name"]),
            createTextVNode(" " + toDisplayString((n = unref(o).state.selectedNode) == null ? void 0 : n.id), 1)
          ])
        ]),
        (a = unref(u)) != null && a.tableRemark && ((f = unref(o).state.selectedNode) != null && f.input) ? (openBlock(), createElementBlock("div", R, [
          t[1] || (t[1] = createBaseVNode("div", { class: "epic-attr-label" }, "数据表", -1)),
          createBaseVNode("div", T, toDisplayString(unref(u).tableRemark), 1)
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(N.value, (d) => (openBlock(), createElementBlock("div", {
          key: d.field
        }, [
          createVNode(X, { schema: d }, null, 8, ["schema"])
        ]))), 128))
      ]);
    };
  }
});
export {
  Z as default
};
