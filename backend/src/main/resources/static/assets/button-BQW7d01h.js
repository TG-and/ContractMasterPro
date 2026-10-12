import { aE as ElButton } from "./element-plus-GodikQFf.js";
import { B as defineComponent, D as h, G as renderSlot } from "./vue-vendor-QebvTgFF.js";
const button = defineComponent({
  props: {
    componentSchema: {
      default: () => ({}),
      type: Object
    }
  },
  setup(props, { slots }) {
    return () => {
      var _a;
      const componentProps = {
        ...(_a = props.componentSchema) == null ? void 0 : _a.props
      };
      return h(ElButton, componentProps, {
        default: () => renderSlot(slots, "default", {}, () => {
          var _a2;
          return [
            (_a2 = props.componentSchema) == null ? void 0 : _a2.label
          ];
        })
      });
    };
  }
});
export {
  button as default
};
