import { M as Me, W, G as g } from "./index-Cvd6M3M0.js";
import { r } from "./form-designer-9qITaWuE.js";
import { B as defineComponent, d as watch, H as openBlock, L as createElementBlock, M as createVNode, u as unref, r as ref, ae as toRaw } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const v = { class: "epic-sound-code" }, A = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(x) {
    const i = Me.component.get("monacoEditor"), s = ref(null), e = r(), a = e.props;
    let r$1 = {};
    watch(
      () => e.state.selectedNode,
      (o) => {
        var t;
        W(r$1, toRaw(o)) || (t = s.value) == null || t.setValue(JSON.stringify(o, null, 2));
      },
      {
        deep: true
      }
    );
    const l = JSON.stringify(e.state.selectedNode, null, 2);
    function d(o) {
      try {
        if (!e.state.selectedNode)
          return false;
        r$1 = JSON.parse(o), g(e.state.selectedNode, r$1);
      } catch (t) {
        console.warn("[Epic：源码]异常：", t);
      }
    }
    return (o, t) => (openBlock(), createElementBlock("div", v, [
      createVNode(unref(i), {
        ref_key: "monacoEditorRef",
        ref: s,
        "auto-toggle-theme": "",
        class: "epic-editor",
        "read-only": unref(a).sourceCodeReadOnly,
        "model-value": unref(l),
        "line-numbers": "off",
        "onUpdate:modelValue": d
      }, null, 8, ["read-only", "model-value"])
    ]));
  }
});
export {
  A as default
};
