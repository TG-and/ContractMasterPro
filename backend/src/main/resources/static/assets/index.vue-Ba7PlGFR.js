import { B as defineComponent, v as inject, ag as resolveComponent, H as openBlock, I as createBlock, O as withCtx, P as createBaseVNode, R as normalizeClass, u as unref, M as createVNode, X as createCommentVNode, L as createElementBlock, f as isRef, z as provide, V as withDirectives, _ as vShow, Y as createTextVNode, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { M as Me, aa as m$1, ac as $ } from "./index-DIe86H0c.js";
import { e as useVModel } from "./form-designer-DBMO7FfG.js";
import { s } from "./_plugin-vue_export-helper-B3DzS7qc.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const o = Symbol("optionsEditorTree");
const T = {
  key: 0,
  class: "pl-4"
}, G = /* @__PURE__ */ defineComponent({
  name: "EOptionItem",
  __name: "optionItem",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(V, { emit: _ }) {
    const h = V, f = _, i = Me.component.get("input"), c = inject(o, false), n = useVModel(h, "modelValue", f);
    function x(t) {
      const o2 = {
        label: "",
        value: ""
      };
      t.children ? t.children.push(o2) : t.children = [o2];
    }
    function g(t) {
      n.value = n.value.filter((o2, r) => r !== t);
    }
    return (t, o2) => {
      const r = resolveComponent("EOptionItem");
      return openBlock(), createBlock(unref($), {
        modelValue: unref(n),
        "onUpdate:modelValue": o2[0] || (o2[0] = (e) => isRef(n) ? n.value = e : null),
        "item-key": "id",
        "component-data": {
          type: "transition-group"
        },
        group: "option-list",
        handle: ".handle",
        animation: 200
      }, {
        item: withCtx(({ element: e, index: U }) => [
          createBaseVNode("div", null, [
            createBaseVNode("div", {
              class: normalizeClass([
                unref(c) ? "grid-cols-[16px_auto_auto_16px_16px]" : "grid-cols-[16px_auto_auto_16px]",
                "option-item text-16px text-$ep-text-secondary mb-2 grid items-center gap-2"
              ])
            }, [
              createVNode(unref(m$1), {
                class: "handle mr-2 cursor-move",
                name: "icon--epic--drag"
              }),
              createVNode(unref(i), {
                modelValue: e.label,
                "onUpdate:modelValue": (l) => e.label = l,
                value: e.label,
                "onUpdate:value": (l) => e.label = l,
                placeholder: "label"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "value", "onUpdate:value"]),
              createVNode(unref(i), {
                modelValue: e.value,
                "onUpdate:modelValue": (l) => e.value = l,
                value: e.value,
                "onUpdate:value": (l) => e.value = l,
                placeholder: "value"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "value", "onUpdate:value"]),
              unref(c) ? (openBlock(), createBlock(unref(m$1), {
                key: 0,
                class: "text-lg! cursor-pointer",
                name: "icon--epic--add-rounded",
                onClick: (l) => x(e)
              }, null, 8, ["onClick"])) : createCommentVNode("", true),
              createVNode(unref(m$1), {
                class: "hover:text-red cursor-pointer",
                name: "icon--epic--delete-outline-rounded",
                onClick: (l) => g(U)
              }, null, 8, ["onClick"])
            ], 2),
            e.children ? (openBlock(), createElementBlock("div", T, [
              createVNode(r, {
                modelValue: e.children,
                "onUpdate:modelValue": (l) => e.children = l
              }, null, 8, ["modelValue", "onUpdate:modelValue"])
            ])) : createCommentVNode("", true)
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const C = { class: "ep-options-editor rounded" }, O = { class: "my-2 py-4 text-center text-gray-400" }, j = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {},
    tree: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(m2, { emit: p }) {
    const n = m2, a = p, d = Me.component.get("button"), e = useVModel(n, "modelValue", a);
    provide(o, n.tree);
    function u() {
      const r = reactive({
        label: "",
        value: ""
      });
      e.value = [...e.value, r];
    }
    return (r, t) => {
      var i;
      return openBlock(), createElementBlock("div", C, [
        withDirectives(createBaseVNode("div", O, " 暂无选项 ", 512), [
          [vShow, !((i = unref(e)) != null && i.length)]
        ]),
        createVNode(G, {
          modelValue: unref(e),
          "onUpdate:modelValue": t[0] || (t[0] = (s2) => isRef(e) ? e.value = s2 : null)
        }, null, 8, ["modelValue"]),
        createVNode(unref(d), { onClick: u }, {
          default: withCtx(() => [...t[1] || (t[1] = [
            createTextVNode(" 添加选项 ", -1)
          ])]),
          _: 1
        })
      ]);
    };
  }
});
const m = /* @__PURE__ */ s(j, [["__scopeId", "data-v-fa2df0bf"]]);
export {
  m as default
};
