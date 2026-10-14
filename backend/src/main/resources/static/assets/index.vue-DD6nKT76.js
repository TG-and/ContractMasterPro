import { O as Oe, e as useVModel } from "./form-designer-BX6arY2S.js";
import { ak as m, M as Me, W, D as m$1 } from "./index-J3nciGAx.js";
import { t } from "./useForm-BfB4sGy6.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, F as Fragment, ab as renderList, P as createBaseVNode, Z as toDisplayString, M as createVNode, u as unref, X as createCommentVNode, c as computed, r as ref, d as watch, I as createBlock, O as withCtx, Y as createTextVNode } from "./vue-vendor-BdjcYOWI.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./element-plus-Umc74ZnZ.js";
const e = [
  { label: "string", value: "string" },
  { label: "number", value: "number" },
  { label: "boolean", value: "boolean" },
  { label: "method", value: "method" },
  { label: "regexp", value: "regexp" },
  { label: "integer", value: "integer" },
  { label: "float", value: "float" },
  { label: "array", value: "array" },
  { label: "object", value: "object" },
  // { label: 'enum', value: 'enum' },
  { label: "date", value: "date" },
  { label: "url", value: "url" },
  { label: "hex", value: "hex" },
  { label: "email", value: "email" },
  { label: "any", value: "any" }
], l = [
  { label: "change", value: "change" },
  { label: "blur", value: "blur" }
], a = ["string", "number", "url", "array", "email"];
const j$1 = { class: "rule-item-main m-t-2 hover:border-primary relative rounded border border-solid p-2 transition-all" }, D = {
  key: 0,
  class: "m-t-2 flex first:m-0"
}, F = {
  class: "epic-attr-label",
  title: "校验时机"
}, M = { class: "epic-attr-input" }, X = /* @__PURE__ */ defineComponent({
  __name: "ERuleItem",
  props: {
    rule: {}
  },
  emits: ["change", "delete", "update:rule"],
  setup(c, { emit: h }) {
    const y = c, a$1 = h, t$1 = computed({
      get() {
        return y.rule;
      },
      set(e2) {
        a$1("update:rule", e2);
      }
    }), f = t(), v = computed(() => Object.entries(f.funcs.value).filter(([e2, p]) => typeof p == "function").map(([e2]) => ({ label: e2, value: e2 }))), b = [
      {
        label: "校验时机",
        model: "trigger",
        props: {
          mode: "multiple",
          multiple: true,
          options: l,
          placeholder: "校验时机"
        },
        type: "select"
      },
      {
        label: "自定义规则",
        model: "isValidator",
        type: "switch"
      },
      {
        label: "校验函数",
        model: "validator",
        props: { options: v.value, placeholder: "校验函数" },
        show() {
          return !!t$1.value.isValidator;
        },
        type: "select"
      },
      {
        label: "类型",
        model: "type",
        props: { options: e, placeholder: "类型" },
        show() {
          return !t$1.value.isValidator;
        },
        type: "select"
      },
      {
        label: "正则校验",
        model: "pattern",
        props: { placeholder: "正则校验" },
        show() {
          return !t$1.value.isValidator;
        },
        type: "input"
      },
      {
        label: "字段长度",
        model: "len",
        props: { min: 0, placeholder: "字段长度" },
        show() {
          return a.includes(t$1.value.type ?? "");
        },
        type: "number"
      },
      {
        label: "最小长度",
        model: "min",
        props: { min: 0, placeholder: "最小长度" },
        show() {
          return a.includes(t$1.value.type ?? "");
        },
        type: "number"
      },
      {
        label: "最大长度",
        model: "max",
        props: { min: 0, placeholder: "最大长度" },
        show() {
          return a.includes(t$1.value.type ?? "");
        },
        type: "number"
      },
      {
        label: "校验信息",
        model: "message",
        props: { placeholder: "校验信息" },
        type: "input"
      }
    ];
    function _() {
      const e2 = t$1.value;
      e2.isValidator ? (delete e2.type, delete e2.pattern, delete e2.len, delete e2.min, delete e2.max) : delete e2.validator, a$1("change", e2);
    }
    function g() {
      a$1("delete");
    }
    return (e2, p) => (openBlock(), createElementBlock("div", j$1, [
      (openBlock(), createElementBlock(Fragment, null, renderList(b, (l2, V) => (openBlock(), createElementBlock(Fragment, { key: V }, [
        !l2.show || l2.show() ? (openBlock(), createElementBlock("div", D, [
          createBaseVNode("div", F, toDisplayString(l2.label), 1),
          createBaseVNode("div", M, [
            createVNode(unref(Oe), {
              "is-property": "",
              modelValue: t$1.value[l2.model],
              "onUpdate:modelValue": (w) => t$1.value[l2.model] = w,
              "component-schema": { ...l2, noFormItem: true },
              onChange: _
            }, null, 8, ["modelValue", "onUpdate:modelValue", "component-schema"])
          ])
        ])) : createCommentVNode("", true)
      ], 64))), 64)),
      createBaseVNode("div", {
        class: "rule-btn-delete text-md w-24px h-24px rounded-bl-2 color-white absolute right-0 top-0 flex cursor-pointer items-center justify-center transition-all",
        onClick: g
      }, [
        createVNode(unref(m), { name: "icon--epic--delete-outline-rounded" })
      ])
    ]));
  }
});
const L = { class: "rule-item-main m-t-2 relative rounded border border-solid p-2 transition-all" }, j = {
  key: 0,
  class: "m-t-2 flex first:m-0"
}, z = { class: "epic-attr-label" }, G = { class: "flex-1" }, oe = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    modelValue: {
      default: void 0,
      type: Array
    },
    ruleType: {
      default: "string",
      type: String
    }
  },
  emits: ["update:modelValue"],
  setup(_, { emit: V }) {
    const p = _, q = V, b = Me.component.get("button"), n = useVModel(p, "modelValue", q), l$1 = ref({
      message: "必填项",
      required: false,
      trigger: ["change"],
      type: p.ruleType
    }), k = [
      {
        label: "必填项",
        model: "required",
        type: "switch"
      },
      {
        label: "校验时机",
        model: "trigger",
        props: {
          mode: "multiple",
          multiple: true,
          options: l,
          placeholder: "校验时机"
        },
        show() {
          return !!l$1.value.required;
        },
        type: "select"
      },
      {
        label: "类型",
        model: "type",
        props: { options: e, placeholder: "类型" },
        show() {
          return !!l$1.value.required;
        },
        type: "select"
      },
      {
        label: "校验信息",
        model: "message",
        props: { placeholder: "校验信息" },
        show() {
          return !!l$1.value.required;
        },
        type: "input"
      }
    ], t2 = ref([]);
    watch(
      () => n.value,
      (r, s) => {
        r && (W(r, s ?? []) || (t2.value = [], r.forEach((e2) => {
          e2.required === void 0 ? t2.value.push(e2) : l$1.value = e2;
        })));
      },
      {
        immediate: true
      }
    );
    function B() {
      t2.value.push({
        message: "",
        trigger: ["change"],
        type: p.ruleType
      }), i();
    }
    function i() {
      if (l$1.value.required) {
        n.value = m$1([...t2.value, l$1.value]);
        return;
      }
      if (t2.value.length > 0) {
        n.value = m$1(t2.value);
        return;
      }
      n.value = void 0;
    }
    function C(r) {
      t2.value.splice(r, 1), i();
    }
    return (r, s) => (openBlock(), createElementBlock("div", null, [
      createBaseVNode("div", L, [
        (openBlock(), createElementBlock(Fragment, null, renderList(k, (e2, o) => (openBlock(), createElementBlock(Fragment, { key: o }, [
          !e2.show || e2.show() ? (openBlock(), createElementBlock("div", j, [
            createBaseVNode("div", z, toDisplayString(e2.label), 1),
            createBaseVNode("div", G, [
              createVNode(unref(Oe), {
                "is-property": "",
                modelValue: l$1.value[e2.model],
                "onUpdate:modelValue": (d) => l$1.value[e2.model] = d,
                "component-schema": { ...e2, noFormItem: true },
                onChange: i
              }, null, 8, ["modelValue", "onUpdate:modelValue", "component-schema"])
            ])
          ])) : createCommentVNode("", true)
        ], 64))), 64))
      ]),
      (openBlock(true), createElementBlock(Fragment, null, renderList(t2.value, (e2, o) => (openBlock(), createBlock(X, {
        key: o,
        rule: t2.value[o],
        "onUpdate:rule": (d) => t2.value[o] = d,
        onDelete: (d) => C(o),
        onChange: i
      }, null, 8, ["rule", "onUpdate:rule", "onDelete"]))), 128)),
      createVNode(unref(b), {
        class: "m-t-2",
        onClick: B
      }, {
        default: withCtx(() => [...s[0] || (s[0] = [
          createTextVNode(" 添加规则 ", -1)
        ])]),
        _: 1
      })
    ]));
  }
});
export {
  oe as default
};
