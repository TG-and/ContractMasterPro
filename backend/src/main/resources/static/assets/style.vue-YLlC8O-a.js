import { M as Me } from "./index-DIe86H0c.js";
import { r } from "./form-designer-DBMO7FfG.js";
import { X } from "./attributeItem.vue-DJnPKy9z.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, F as Fragment, ab as renderList, M as createVNode, c as computed } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const F = /* @__PURE__ */ defineComponent({
  __name: "style",
  setup(b) {
    const i = r(), c = Me.component.getComponentConfigs(), t = computed(() => i.state.selectedNode), a = [
      {
        field: "props.style.width",
        label: "宽度",
        type: "EInputSize"
      },
      {
        field: "props.style.height",
        label: "高度",
        type: "EInputSize"
      },
      {
        field: "props.style.padding",
        label: "内边距",
        type: "EInputSize"
      },
      {
        field: "props.style.margin",
        label: "外边距",
        type: "EInputSize"
      },
      {
        field: "props.style.backgroundColor",
        label: "背景色",
        props: {
          style: {
            // width: '60px'
          },
          type: "color"
        },
        type: "color-picker"
      },
      {
        field: "props.style.color",
        label: "字体颜色",
        props: {
          style: {},
          type: "color"
        },
        type: "color-picker"
      }
    ], m = computed(() => {
      var o, e;
      if (!t.value || !t.value.type)
        return [];
      const r2 = ((e = (o = c[t.value.type]) == null ? void 0 : o.config) == null ? void 0 : e.style) ?? [];
      return [...a, ...r2];
    });
    return (r2, o) => {
      var e;
      return openBlock(), createElementBlock("div", {
        key: (e = t.value) == null ? void 0 : e.id,
        class: "epic-style-view"
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(m.value, (n) => (openBlock(), createElementBlock("div", {
          key: n.field
        }, [
          createVNode(X, { schema: n }, null, 8, ["schema"])
        ]))), 128))
      ]);
    };
  }
});
export {
  F as default
};
