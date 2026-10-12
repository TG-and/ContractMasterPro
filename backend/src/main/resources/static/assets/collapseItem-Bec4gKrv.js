import { d as ElCollapseItem } from "./element-plus-GodikQFf.js";
import { B as defineComponent, D as h, G as renderSlot } from "./vue-vendor-QebvTgFF.js";
const collapseItem = defineComponent({
  props: {
    componentSchema: {
      default: () => ({}),
      require: true,
      type: Object
    }
  },
  setup(props, { slots }) {
    return () => {
      var _a, _b;
      const componentSchema = {
        ...props.componentSchema,
        title: (_b = (_a = props.componentSchema) == null ? void 0 : _a.label) != null ? _b : ""
      };
      const children = componentSchema.children;
      delete componentSchema.children;
      return h(ElCollapseItem, componentSchema, {
        default: () => renderSlot(
          slots,
          "edit-node",
          {},
          () => children.map(
            (subcomponentSchema) => renderSlot(slots, "node", {
              componentSchema: subcomponentSchema
            })
          )
        )
      });
    };
  }
});
export {
  collapseItem as default
};
