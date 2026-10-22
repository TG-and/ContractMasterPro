import { e as eo } from "./vue-draggable-plus-DMtP6UxZ.js";
import { M as Me, ax as m, aw as f } from "./index-Bypkg7xv.js";
import { e as useVModel } from "./form-designer-CT_-vQVg.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, F as Fragment, ab as renderList, u as unref, I as createBlock, X as createCommentVNode, f as isRef, Y as createTextVNode } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const J = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {
      default: () => [],
      type: Array
    }
  },
  emits: ["update:modelValue"],
  setup(s, { emit: c }) {
    const f$1 = s, g = c, V = Me.component.get("button"), v = Me.component.get("number"), e = useVModel(f$1, "modelValue", g);
    function x() {
      const l = {
        id: f(),
        props: {
          span: 12
        },
        type: "col",
        children: []
      };
      e.value = [...e.value, l];
    }
    function k(l) {
      e.value = e.value.filter(
        (n, t) => t !== l
      );
    }
    return (l, n) => (openBlock(), createElementBlock("div", null, [
      createVNode(unref(eo), {
        modelValue: unref(e),
        "onUpdate:modelValue": n[0] || (n[0] = (t) => isRef(e) ? e.value = t : null),
        "item-key": "id",
        "component-data": {
          type: "transition-group"
        },
        class: "edit-col-range",
        animation: 200,
        gorup: { name: "edit-col-range" },
        handle: ".handle"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(e), (t, y) => (openBlock(), createElementBlock("div", {
            key: t.id,
            class: "EColEditor-item text-16px text-$ep-text-secondary mb-2 grid grid-cols-[16px_auto_auto_16px] items-center gap-2"
          }, [
            createVNode(unref(m), {
              class: "handle mr-2 cursor-move",
              name: "icon--epic--drag"
            }),
            createVNode(unref(v), {
              value: t.props.span,
              "onUpdate:value": (a) => t.props.span = a,
              modelValue: t.props.span,
              "onUpdate:modelValue": (a) => t.props.span = a,
              style: { width: "100%" },
              min: 1,
              max: 24
            }, null, 8, ["value", "onUpdate:value", "modelValue", "onUpdate:modelValue"]),
            unref(e).length > 1 ? (openBlock(), createBlock(unref(m), {
              key: 0,
              class: "hover:text-$ep-destructive cursor-pointer",
              name: "icon--epic--delete-outline-rounded",
              onClick: (a) => k(y)
            }, null, 8, ["onClick"])) : createCommentVNode("", true)
          ]))), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(unref(V), { onClick: x }, {
        default: withCtx(() => [...n[1] || (n[1] = [
          createTextVNode(" 添加列 ", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  J as default
};
