import { M as Me } from "./index-J3nciGAx.js";
import { B as defineComponent, d as watch, H as openBlock, I as createBlock, O as withCtx, M as createVNode, u as unref, r as ref, n as nextTick } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
const $ = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(i, { emit: v }) {
    const d = i, s = v, f = Me.component.get("input"), x = Me.component.get("select"), e = ref(null), u = ref("px"), b = [
      { label: "px", value: "px" },
      { label: "%", value: "%" },
      { label: "vw", value: "vw" },
      { label: "vh", value: "vh" },
      { label: "rem", value: "rem" },
      { label: "em", value: "em" },
      { label: "pt", value: "pt" }
    ];
    watch(
      () => d.modelValue,
      (a) => {
        if (!a) return;
        if (typeof a == "number") {
          e.value = String(a), u.value = "px";
          return;
        }
        const l = Number.parseFloat(a);
        if (Number.isNaN(l))
          return e.value = null, false;
        const t = /^(\d+(\.\d+)?)(px|%|vw|vh|rem|em|pt)$/, o = a.trim().match(t);
        e.value = (o == null ? void 0 : o[1]) ?? null, u.value = (o == null ? void 0 : o[3]) ?? "";
      },
      {
        immediate: true
      }
    ), watch(
      () => u.value + e.value,
      () => {
        V();
      }
    );
    function V() {
      nextTick(
        () => s("update:modelValue", e.value ? e.value + u.value : void 0)
      );
    }
    return (a, l) => (openBlock(), createBlock(unref(f), {
      modelValue: e.value,
      "onUpdate:modelValue": l[2] || (l[2] = (t) => e.value = t),
      value: e.value,
      "onUpdate:value": l[3] || (l[3] = (t) => e.value = t),
      class: "ep-input-size",
      type: "number",
      min: "0",
      placeholder: "请输入"
    }, {
      suffix: withCtx(() => [
        createVNode(unref(x), {
          value: u.value,
          "onUpdate:value": l[0] || (l[0] = (t) => u.value = t),
          modelValue: u.value,
          "onUpdate:modelValue": l[1] || (l[1] = (t) => u.value = t),
          style: { width: "60px" },
          options: b
        }, null, 8, ["value", "modelValue"])
      ]),
      _: 1
    }, 8, ["modelValue", "value"]));
  }
});
export {
  $ as default
};
