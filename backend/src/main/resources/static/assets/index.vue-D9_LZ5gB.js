import { M as Me } from "./index-B2dJdZDe.js";
import { B as defineComponent, a_ as useModel, H as openBlock, I as createBlock, u as unref } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
const U = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {},
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(t) {
    const m = Me.component.get("input"), e = useModel(t, "modelValue");
    return (d, o) => (openBlock(), createBlock(unref(m), {
      modelValue: e.value,
      "onUpdate:modelValue": o[0] || (o[0] = (l) => e.value = l),
      value: e.value,
      "onUpdate:value": o[1] || (o[1] = (l) => e.value = l)
    }, null, 8, ["modelValue", "value"]));
  }
});
export {
  U as default
};
