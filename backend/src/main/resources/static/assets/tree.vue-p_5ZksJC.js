import { v as inject, B as defineComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, u as unref, R as normalizeClass, M as createVNode, X as createCommentVNode, I as createBlock, c as computed, D as h, F as Fragment, ab as renderList, O as withCtx, S as mergeProps, U as useSlots, V as withDirectives, _ as vShow, r as ref, z as provide } from "./vue-vendor-BdjcYOWI.js";
import { aa as m, M as Me, ac as $ } from "./index-DIe86H0c.js";
import { r as r$1 } from "./form-designer-DBMO7FfG.js";
const e = Symbol("treeContext");
function r() {
  return inject(e);
}
const H = /* @__PURE__ */ defineComponent({
  name: "ETreeNodeItem",
  __name: "treeNodeItem",
  props: {
    schema: {}
  },
  setup(k) {
    const e2 = k, s = r(), { pageSchema: o } = r$1(), m$1 = computed(() => s.expandedKeys.value.includes(e2.schema.id ?? "")), C = defineComponent({
      setup() {
        return () => {
          var a, t;
          return h(
            "span",
            {
              class: {
                checked: s.selectedKeys.value.includes(e2.schema.id),
                hover: s.treeProps.hoverKey === e2.schema.id,
                text: true
              },
              onClick: () => s.handleSelect(e2.schema.id, e2.schema)
            },
            ((t = (a = s.slots)["tree-node"]) == null ? void 0 : t.call(a, e2)) ?? h(
              "span",
              { class: "epic-text-padding flex" },
              {
                default: () => {
                  var n;
                  return [
                    h(
                      "span",
                      { class: "max-w-full truncate" },
                      e2.schema.label ?? ((n = Me.component.getConfigByType(e2.schema.type)) == null ? void 0 : n.defaultSchema.label)
                    ),
                    h(
                      "span",
                      { class: "epic-node-type-text flex-1 w-0 truncate" },
                      e2.schema.id
                    )
                  ];
                }
              }
            )
          );
        };
      }
    });
    function K() {
      const a = e2.schema.id;
      if (!a)
        return false;
      s.expandedKeys.value.includes(a) ? s.expandedKeys.value = s.expandedKeys.value.filter(
        (t) => t !== a
      ) : s.expandedKeys.value.push(a);
    }
    function _() {
      var t;
      const a = e2.schema.id;
      if (!a || !((t = e2.schema.children) != null && t.length))
        return false;
      s.expandedKeys.value.push(a);
    }
    return _(), (a, t) => {
      var n, i, p, h2, u;
      return openBlock(), createElementBlock("li", {
        class: normalizeClass(["epic-tree-node", {
          expanded: (n = e2.schema.children) == null ? void 0 : n.length,
          "is-locked": unref(Me).component.getLocked(e2.schema.type),
          "level-1": e2.schema.id === ((i = unref(o).schemas[0]) == null ? void 0 : i.id)
        }])
      }, [
        createBaseVNode("a", null, [
          (p = e2.schema.children) != null && p.length && e2.schema.id !== ((h2 = unref(o).schemas[0]) == null ? void 0 : h2.id) ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: normalizeClass(["icon-expanded", { expanded: m$1.value }]),
            onClick: K
          }, [
            createVNode(unref(m), { name: "icon--epic--caret-right-outlined" })
          ], 2)) : createCommentVNode("", true),
          createVNode(unref(C))
        ]),
        (u = e2.schema.children) != null && u.length ? (openBlock(), createBlock(Q, {
          key: 0,
          schemas: e2.schema.children,
          "onUpdate:schemas": t[0] || (t[0] = (N) => e2.schema.children = N),
          class: normalizeClass(["epic-tree-sublist", { expanded: m$1.value }]),
          "parent-schema": e2.schema
        }, null, 8, ["schemas", "class", "parent-schema"])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const w = { key: 1 }, Q = /* @__PURE__ */ defineComponent({
  name: "ETreeNodes",
  __name: "treeNodes",
  props: {
    parentSchema: {},
    schemas: {}
  },
  emits: ["update:schemas"],
  setup(b, { emit: C }) {
    const d = b, y = C, m2 = r$1(), l = m2.pageSchema, v = r().treeProps, a = computed({
      get() {
        return d.schemas;
      },
      set(e2) {
        y("update:schemas", e2);
      }
    });
    function k(e2) {
      m2.setDisabledHover(true), m2.setSelectedNode(a.value[e2]);
    }
    function x(e2) {
      var t, r2, n;
      return e2.id === ((t = l.schemas[0]) == null ? void 0 : t.id) || (n = (r2 = Me.component.getConfigByType(e2.type)) == null ? void 0 : r2.editConstraints) != null && n.immovable ? "node-drag-disabled" : "node-drag-enabled";
    }
    const S = computed(() => {
      var e2, t;
      return !v.draggable || ((e2 = a.value[0]) == null ? void 0 : e2.id) === ((t = l.schemas[0]) == null ? void 0 : t.id);
    });
    return (e2, t) => {
      var r2, n, p;
      return (p = (n = unref(Me).component.getConfigByType(((r2 = d.parentSchema) == null ? void 0 : r2.type) || "")) == null ? void 0 : n.editConstraints) != null && p.childImmovable ? (openBlock(), createElementBlock("ul", w, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(a.value, (o) => (openBlock(), createBlock(H, {
          key: o.id,
          schema: o
        }, null, 8, ["schema"]))), 128))
      ])) : (openBlock(), createBlock(unref($), mergeProps({
        key: 0,
        modelValue: a.value,
        "onUpdate:modelValue": t[0] || (t[0] = (o) => a.value = o),
        "item-key": "id",
        "component-data": {},
        class: "epic-draggable-range"
      }, {
        animation: 200,
        tag: "ul",
        group: "tree-draggable",
        ghostClass: "moveing",
        draggable: ".node-drag-enabled",
        disabled: S.value
      }, {
        onStart: t[1] || (t[1] = (o) => k(o.oldIndex))
      }), {
        item: withCtx(({ element: o }) => [
          (openBlock(), createBlock(H, {
            key: o.id,
            class: normalizeClass(x(o)),
            schema: o
          }, null, 8, ["class", "schema"]))
        ]),
        _: 1
      }, 16, ["modelValue"]));
    };
  }
});
const L = { class: "epic-tree flex h-full flex-col" }, M = { class: "epic-search-box px-10px py-6px" }, O = { class: "epic-tree-main h-0 flex-1 overflow-auto" }, P = { class: "pt-42px text-center text-gray-400" }, Z = /* @__PURE__ */ defineComponent({
  name: "ETree",
  __name: "tree",
  props: {
    draggable: { type: Boolean, default: false },
    hoverKey: { default: "" },
    options: { default: () => [] },
    selectedKeys: { default: () => [] }
  },
  emits: ["update:selectedKeys", "nodeClick"],
  setup(_, { emit: y }) {
    const n = _, i = y, g = useSlots(), K = Me.component.get("input"), l = ref(""), E = ref([]), p = computed({
      get() {
        return n.selectedKeys;
      },
      set(o) {
        i("update:selectedKeys", o);
      }
    }), r2 = computed({
      get() {
        return d(n.options, l.value);
      },
      set() {
      }
    });
    function d(o, e2) {
      const t = [];
      return o.forEach((s) => {
        var u;
        if ((u = s.label) != null && u.includes(e2))
          t.push(s);
        else if (s.children) {
          const m2 = d(s.children, e2);
          if (m2.length > 0) {
            const f = { ...s };
            f.children = m2, t.push(f);
          }
        }
      }), t;
    }
    function C(o, e2) {
      p.value = [o], i("nodeClick", { componentSchema: e2, id: o });
    }
    return provide(e, {
      expandedKeys: E,
      handleSelect: C,
      selectedKeys: p,
      slots: g,
      treeProps: n
    }), (o, e2) => (openBlock(), createElementBlock("div", L, [
      createBaseVNode("div", M, [
        createVNode(unref(K), {
          modelValue: l.value,
          "onUpdate:modelValue": e2[0] || (e2[0] = (t) => l.value = t),
          value: l.value,
          "onUpdate:value": e2[1] || (e2[1] = (t) => l.value = t),
          placeholder: "搜索节点",
          clearable: "",
          "allow-clear": ""
        }, {
          prefix: withCtx(() => [
            createVNode(unref(m), { name: "icon--epic--search-rounded" })
          ]),
          _: 1
        }, 8, ["modelValue", "value"])
      ]),
      createBaseVNode("div", O, [
        createVNode(Q, {
          schemas: r2.value,
          "onUpdate:schemas": e2[2] || (e2[2] = (t) => r2.value = t)
        }, null, 8, ["schemas"]),
        withDirectives(createBaseVNode("div", P, " 没有查询到的数据 ", 512), [
          [vShow, r2.value.length === 0]
        ])
      ])
    ]));
  }
});
export {
  Z
};
