import { aM as ElRadioButton, aN as ElRadio, aO as ElRadioGroup } from "./element-plus-GodikQFf.js";
/* empty css                   */
import { B as defineComponent, D as h } from "./vue-vendor-QebvTgFF.js";
const radio = defineComponent({
  emits: ["update:modelValue"],
  setup(_, { attrs, emit }) {
    function handleUpdate(e = null) {
      emit("update:modelValue", e);
    }
    return () => {
      const props = {
        ...attrs,
        "onUpdate:modelValue": handleUpdate
      };
      return h(ElRadioGroup, props, {
        default: () => {
          var _a, _b;
          return [
            (props == null ? void 0 : props.radioButton) ? (_a = props.options) == null ? void 0 : _a.map(
              (option) => h(
                ElRadioButton,
                { value: option.value },
                { default: () => option.label }
              )
            ) : (_b = props.options) == null ? void 0 : _b.map(
              (option) => h(
                ElRadio,
                { value: option.value },
                { default: () => option.label }
              )
            )
          ];
        }
      });
    };
  }
});
export {
  radio as default
};
