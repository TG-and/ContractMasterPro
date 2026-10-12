import { aJ as ElCol } from "./element-plus-Umc74ZnZ.js";
import { B as defineComponent, D as h, G as renderSlot } from "./vue-vendor-BdjcYOWI.js";
const col = defineComponent({
  props: {
    componentSchema: {
      default: () => ({}),
      required: true,
      type: Object
    }
  },
  setup(props, { slots }) {
    return () => {
      var _a, _b;
      const componentSchema = {
        ...props.componentSchema,
        title: (_a = props.componentSchema) == null ? void 0 : _a.label
      };
      const children = (_b = componentSchema.children) != null ? _b : [];
      delete componentSchema.children;
      return h(ElCol, componentSchema, {
        default: () => renderSlot(
          slots,
          "edit-node",
          {},
          () => children.map(
            (node) => renderSlot(slots, "node", { componentSchema: node })
          )
        )
      });
    };
  }
});
export {
  col as default
};
