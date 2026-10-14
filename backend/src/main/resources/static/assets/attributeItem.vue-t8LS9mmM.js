import { r, O as Oe } from "./form-designer-BX6arY2S.js";
import { M as Me, T as T$2, E as q } from "./index-J3nciGAx.js";
import { c as computed, B as defineComponent, k as watchEffect, H as openBlock, L as createElementBlock, Z as toDisplayString, X as createCommentVNode, P as createBaseVNode, M as createVNode, u as unref, R as normalizeClass, n as nextTick, r as ref } from "./vue-vendor-BdjcYOWI.js";
function T$1(l) {
  const { props: t, state: b } = r();
  return computed(() => {
    var a, r2, s;
    let n = (a = t.tableJson) == null ? void 0 : a.find(
      (e) => e.tableType === "parent"
    );
    const o = [...b.matched].slice(0, -1).reverse().find((e) => l.component.getConfigByType(e.type).isSubTable);
    return n = o ? (r2 = t.tableJson) == null ? void 0 : r2.find((e) => (e == null ? void 0 : e.tableName) === o.field) : (s = t.tableJson) == null ? void 0 : s.find((e) => e.tableType === "parent"), n;
  });
}
const T = ["title"], X = /* @__PURE__ */ defineComponent({
  __name: "attributeItem",
  props: {
    schema: {}
  },
  setup(g) {
    const e = g, c = r(), i = c.pageSchema, y = c.revoke, n = computed(() => c.state.selectedNode), r$1 = T$1(Me);
    function V(o) {
      var t;
      return typeof o.show == "boolean" ? o.show : typeof o.show == "function" ? (t = o.show) == null ? void 0 : t.call(o, {
        tableMeta: r$1.value,
        values: n.value
      }) : true;
    }
    const C = Me.component.getComponentConfigs(), k = computed(() => {
      var a, s, l;
      if (!n.value || !n.value.type)
        return [];
      const t = [...((s = (a = C[n.value.type]) == null ? void 0 : a.config) == null ? void 0 : s.attribute) ?? []];
      return n.value.id === ((l = i.schemas[0]) == null ? void 0 : l.id) && t.push(
        {
          editData: i,
          field: "canvas.width",
          label: "画布宽度",
          type: "EInputSize"
        },
        {
          editData: i,
          field: "canvas.height",
          label: "画布高度",
          type: "EInputSize"
        }
      ), t;
    });
    function w(o, t, a, s = n.value) {
      typeof a.onChange == "function" && a.onChange({
        componentAttributes: k,
        tableMeta: r$1 == null ? void 0 : r$1.value,
        value: o,
        values: s
      }), a.changeSync ? q(s, t, o) : nextTick(() => {
        q(s, t, o);
      }), y.push("属性编辑");
    }
    const p = ref();
    return watchEffect(() => {
      p.value = T$2(
        e.schema.editData ?? n.value,
        e.schema.field
      );
    }), (o, t) => {
      var a, s;
      return V(e.schema) ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: normalizeClass(["epic-attr-item", e.schema.layout])
      }, [
        e.schema.label ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "epic-attr-label",
          title: e.schema.label
        }, toDisplayString(e.schema.label), 9, T)) : createCommentVNode("", true),
        createBaseVNode("div", {
          class: normalizeClass(["epic-attr-input", { "block!": e.schema.layout === "vertical" }])
        }, [
          createVNode(unref(Oe), {
            "is-property": "",
            "component-schema": {
              ...e.schema,
              props: {
                ...e.schema.props,
                ...e.schema.field === "props.defaultValue" ? (a = n.value) == null ? void 0 : a.props : {},
                input: false,
                field: void 0,
                hidden: false,
                placeholder: ((s = e.schema.props) == null ? void 0 : s.placeholder) ?? "请输入"
              },
              show: true,
              noFormItem: true
            },
            modelValue: p.value,
            "onUpdate:modelValue": [
              t[0] || (t[0] = (l) => p.value = l),
              t[1] || (t[1] = (l) => w(
                l,
                e.schema.field,
                e.schema,
                e.schema.editData
              ))
            ]
          }, null, 8, ["component-schema", "modelValue"])
        ], 2)
      ], 2)) : createCommentVNode("", true);
    };
  }
});
export {
  T$1 as T,
  X
};
