import { aQ as ElOption, aR as ElSelect } from "./element-plus-GodikQFf.js";
/* empty css                   */
import { B as defineComponent, D as h } from "./vue-vendor-QebvTgFF.js";
const select = defineComponent({
  emits: ["update:modelValue"],
  setup(_, { attrs, emit }) {
    function handleUpdate(e = null) {
      emit("update:modelValue", e);
    }
    return () => {
      const props = {
        ...attrs,
        key: String(attrs.multiple),
        "onUpdate:modelValue": handleUpdate
      };
      return h(ElSelect, props, {
        default: () => {
          var _a;
          return [
            (_a = props.options) == null ? void 0 : _a.map(
              (option) => h(ElOption, { label: option.label, value: option.value })
            )
          ];
        }
      });
    };
  }
});
export {
  select as default
};
