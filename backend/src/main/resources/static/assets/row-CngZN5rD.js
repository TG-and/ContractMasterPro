import { aP as ElRow } from "./element-plus-Umc74ZnZ.js";
import { B as defineComponent, D as h, G as renderSlot } from "./vue-vendor-BdjcYOWI.js";
const row = defineComponent({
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
      return h(ElRow, componentSchema, {
        default: () => [
          renderSlot(
            slots,
            "edit-node",
            {},
            () => children.map(
              (subcomponentSchema) => renderSlot(slots, "node", {
                componentSchema: subcomponentSchema
              })
            )
          )
        ]
      });
    };
  }
});
export {
  row as default
};
