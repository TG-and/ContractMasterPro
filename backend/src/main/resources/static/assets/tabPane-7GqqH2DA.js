import { aS as ElTabPane } from "./element-plus-Umc74ZnZ.js";
import { B as defineComponent, H as openBlock, I as createBlock, O as withCtx, G as renderSlot, L as createElementBlock, F as Fragment, ab as renderList, aj as normalizeProps, ak as guardReactiveProps, u as unref, c as computed } from "./vue-vendor-BdjcYOWI.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tabPane",
  props: {
    componentSchema: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const children = computed(() => {
      var _a;
      return ((_a = props.componentSchema) == null ? void 0 : _a.children) || [];
    });
    const componentProps = computed(() => {
      var _a, _b;
      const schema = { ...props.componentSchema };
      delete schema.children;
      return {
        ...schema,
        ...(_a = props.componentSchema) == null ? void 0 : _a.props,
        name: (_b = props.componentSchema) == null ? void 0 : _b.label
      };
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(
        unref(ElTabPane),
        normalizeProps(guardReactiveProps(componentProps.value)),
        {
          default: withCtx(() => [
            renderSlot(_ctx.$slots, "edit-node", {}, () => [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(children.value, (child) => {
                  return renderSlot(_ctx.$slots, "node", {
                    key: child.id,
                    componentSchema: child
                  });
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ]),
          _: 3
          /* FORWARDED */
        },
        16
        /* FULL_PROPS */
      );
    };
  }
});
export {
  _sfc_main as default
};
