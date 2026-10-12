import { b as ElFormItem } from "./element-plus-Umc74ZnZ.js";
import { B as defineComponent, a8 as useAttrs, H as openBlock, I as createBlock, O as withCtx, G as renderSlot, S as mergeProps, u as unref, r as ref } from "./vue-vendor-BdjcYOWI.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "formItem",
  setup(__props) {
    const attrs = useAttrs();
    const form = ref(null);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(ElFormItem), mergeProps({
        ref_key: "form",
        ref: form
      }, unref(attrs), {
        prop: unref(attrs).field
      }), {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
        /* FORWARDED */
      }, 16, ["prop"]);
    };
  }
});
export {
  _sfc_main as default
};
