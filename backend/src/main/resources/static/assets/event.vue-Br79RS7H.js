import { M as Me, T, E as q } from "./index-B2dJdZDe.js";
import { r } from "./form-designer-ZabO34rf.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, I as createBlock, u as unref, X as createCommentVNode, c as computed } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const V = { class: "epic-event-view" }, U = { key: 0 }, b = /* @__PURE__ */ defineComponent({
  __name: "event",
  setup(L) {
    const n = r(), a = n.revoke, v = Me.component.get("EActionEditor"), f = Me.component.getComponentConfigs(), o = computed(() => n.state.selectedNode), y = [
      {
        description: "挂载完成（全部组件）",
        type: "epicReady"
      },
      {
        description: "挂载完成（本组件）",
        type: "vnodeMounted"
      },
      {
        description: "更新完成",
        type: "vnodeUpdated"
      },
      {
        description: "卸载完成",
        type: "vnodeUnmounted"
      },
      {
        description: "挂载前",
        type: "vnodeBeforeMount"
      },
      {
        description: "更新前",
        type: "vnodeBeforeUpdate"
      },
      {
        description: "卸载前",
        type: "vnodeBeforeUnmount"
      },
      {
        description: "错误捕获",
        type: "vnodeErrorCaptured"
      }
    ], _ = computed(() => {
      var p, s, d;
      const t = [
        {
          events: y,
          title: "生命周期"
        }
      ], e = (p = n.state.selectedNode) == null ? void 0 : p.type, i = ((d = (s = f[e ?? ""]) == null ? void 0 : s.config) == null ? void 0 : d.event) ?? [];
      return t.unshift({
        events: i,
        title: "组件事件"
      }), t;
    });
    function g(t, e) {
      q(o.value, e, t), a.push("属性编辑");
    }
    return (t, e) => (openBlock(), createElementBlock("div", V, [
      o.value ? (openBlock(), createElementBlock("div", U, [
        (openBlock(), createBlock(unref(v), {
          key: o.value.id,
          "event-list": _.value,
          "model-value": unref(T)(o.value, "on"),
          "onUpdate:modelValue": e[0] || (e[0] = (i) => g(i, "on"))
        }, null, 8, ["event-list", "model-value"]))
      ])) : createCommentVNode("", true)
    ]));
  }
});
export {
  b as default
};
