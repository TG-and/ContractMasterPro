import { M as Me, aa as m, ac as $, a9 as f } from "./index-DIe86H0c.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, u as unref, X as createCommentVNode, F as Fragment, c as computed } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
const I = { class: "epic-propedit-item p-2" }, N = {
  key: 0,
  class: "epic-option-del-btn flex items-center"
}, H = /* @__PURE__ */ defineComponent({
  inheritAttrs: false,
  __name: "index",
  props: {
    modelValue: {
      default: () => [],
      type: Array
    }
  },
  emits: ["update:modelValue"],
  setup(c, { emit: s }) {
    const g = c, v = s, f$1 = Me.component.get("input"), e = computed({
      get() {
        return g.modelValue;
      },
      set(t) {
        v("update:modelValue", t);
      }
    });
    function h() {
      const t = e.value.length + 1, l = {
        id: f(),
        label: `标签${t}`,
        type: "tab-pane",
        children: []
      };
      e.value.push(l);
    }
    function V(t) {
      e.value.splice(t, 1);
    }
    return (t, l) => (openBlock(), createElementBlock(Fragment, null, [
      createBaseVNode("div", I, [
        createVNode(unref($), {
          modelValue: e.value,
          "onUpdate:modelValue": l[0] || (l[0] = (o) => e.value = o),
          "item-key": "id",
          "component-data": {
            type: "transition-group"
          },
          group: "option-list",
          handle: ".handle",
          animation: 200
        }, {
          item: withCtx(({ element: o, index: d }) => [
            (openBlock(), createElementBlock("div", {
              key: d,
              class: "epic-tab-pane-editor-item my-2 grid grid-cols-[auto_auto_16px] items-center gap-2"
            }, [
              createVNode(unref(m), {
                class: "handle cursor-move text-lg",
                name: "icon--epic--drag"
              }),
              createVNode(unref(f$1), {
                value: o.label,
                "onUpdate:value": (a) => o.label = a,
                modelValue: o.label,
                "onUpdate:modelValue": (a) => o.label = a
              }, null, 8, ["value", "onUpdate:value", "modelValue", "onUpdate:modelValue"]),
              e.value.length > 1 ? (openBlock(), createElementBlock("div", N, [
                createVNode(unref(m), {
                  class: "hover:text-red cursor-pointer text-lg",
                  name: "icon--epic--delete-outline-rounded",
                  onClick: (a) => V(d)
                }, null, 8, ["onClick"])
              ])) : createCommentVNode("", true)
            ]))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createBaseVNode("div", {
        class: "ep-button ghost primary",
        onClick: h
      }, "添加")
    ], 64));
  }
});
export {
  H as default
};
