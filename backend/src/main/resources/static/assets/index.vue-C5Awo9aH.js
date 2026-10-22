import { ax as m, az as $, O as J$1, M as Me } from "./index-Bypkg7xv.js";
import { r } from "./form-designer-CT_-vQVg.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, ab as renderList, P as createBaseVNode, Z as toDisplayString, M as createVNode, u as unref, O as withCtx, X as createCommentVNode, Y as createTextVNode, F as Fragment, c as computed, d as watch, I as createBlock, r as ref, ae as toRaw } from "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
import "./useForm-BfB4sGy6.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const I = { class: "epic-event-info" }, O = ["title"], S$1 = { class: "epic-event-btn text-$ep-text-secondary flex items-center text-lg" }, j = { class: "epic-action-editor-main" }, L = { class: "epic-editor-item rounded" }, U = { class: "w-36px flex items-center text-lg" }, F = { class: "flex-1" }, T = { key: 0 }, q = { key: 1 }, z = { key: 2 }, G = { class: "epic-action-box text-$ep-text-helper text-lg" }, H = ["onClick"], J = ["onClick"], ie = /* @__PURE__ */ defineComponent({
  __name: "EActionEditorItem",
  props: {
    allEvents: {
      default: () => [],
      type: Array
    },
    events: {
      default: () => ({}),
      type: Object
    },
    itemEvents: {
      default: () => [],
      type: Array
    },
    modelValue: {
      default: () => ({}),
      type: Object
    }
  },
  emits: ["add", "edit", "update:modelValue"],
  setup(_, { emit: f }) {
    const s = _, p = f, { pageSchema: h } = r();
    function y(o) {
      p("add", o);
    }
    function x(o) {
      const t = J$1(h.schemas, o);
      return t == null ? void 0 : t.label;
    }
    function g(o, t) {
      var n;
      const e = k(t);
      e[t] = s.events[t].filter(
        (m2, u) => o !== u
      ), (n = e[t]) != null && n.length || delete e[t], p("update:modelValue", e);
    }
    function b(o, t, e) {
      p("edit", o, t, e);
    }
    function k(o) {
      const t = {};
      return s.allEvents.forEach((e) => {
        if (s.events[e.type].length === 0 || e.type === o)
          return false;
        t[e.type] = s.events[e.type];
      }), t;
    }
    return (o, t) => (openBlock(true), createElementBlock(Fragment, null, renderList(_.itemEvents, (e) => (openBlock(), createElementBlock("div", {
      key: e.type,
      class: "epic-event-item"
    }, [
      createBaseVNode("div", I, [
        createBaseVNode("div", {
          class: "epic-event-label",
          title: e.describe ?? e.description
        }, toDisplayString(e.describe ?? e.description), 9, O),
        createBaseVNode("div", S$1, [
          createVNode(unref(m), {
            name: "icon--epic--add-rounded",
            onClick: (n) => y(e.type)
          }, null, 8, ["onClick"])
        ])
      ]),
      createBaseVNode("div", j, [
        createVNode(unref($), {
          modelValue: s.events[e.type],
          "onUpdate:modelValue": (n) => s.events[e.type] = n,
          "item-key": "id",
          "component-data": {
            type: "transition-group"
          },
          group: "option-list",
          handle: ".handle",
          animation: 200
        }, {
          item: withCtx(({ element: n, index: m$1 }) => [
            createBaseVNode("div", L, [
              createBaseVNode("div", U, [
                createVNode(unref(m), {
                  class: "handle text-$ep-text-helper mr-2 cursor-move text-lg",
                  name: "icon--epic--drag"
                })
              ]),
              createBaseVNode("div", F, [
                n.type === "component" ? (openBlock(), createElementBlock("div", T, toDisplayString(x(n.componentId)), 1)) : n.type === "custom" ? (openBlock(), createElementBlock("div", q, "自定义函数")) : n.type === "public" ? (openBlock(), createElementBlock("div", z, "公共函数")) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(n.methodName), 1)
              ]),
              createBaseVNode("div", G, [
                createBaseVNode("div", {
                  class: "epic-edit-btn",
                  onClick: (u) => b(m$1, e.type, n)
                }, [
                  createVNode(unref(m), { name: "icon--epic--page-info-outline-rounded" })
                ], 8, H),
                createBaseVNode("div", {
                  class: "epic-del-btn",
                  onClick: (u) => g(m$1, e.type)
                }, [
                  createVNode(unref(m), { name: "icon--epic--delete-outline-rounded" })
                ], 8, J)
              ])
            ])
          ]),
          _: 2
        }, 1032, ["modelValue", "onUpdate:modelValue"])
      ])
    ]))), 128));
  }
});
const S = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    eventList: {
      default: () => [],
      type: Array
    },
    modelValue: {
      default: () => ({}),
      type: Object
    }
  },
  emits: ["update:modelValue"],
  setup(A, { emit: k }) {
    const p = A, C = k, M = Me.component.get("epActionModal"), L2 = Me.component.get("Collapse"), O2 = Me.component.get("CollapseItem"), i = ref(null);
    let y = 0;
    const n = computed({
      get() {
        return p.modelValue;
      },
      set(t) {
        C("update:modelValue", t);
      }
    }), a = ref([]), g = computed(() => p.eventList.filter(
      (t) => t.events.length
    )), V = computed(() => p.eventList.flatMap((t) => t.events)), u = ref({});
    V.value.forEach((t) => {
      u.value[t.type] = computed({
        get() {
          var e;
          return ((e = n.value) == null ? void 0 : e[t.type]) ?? [];
        },
        set(e) {
          e && e.length > 0 ? n.value[t.type] = e.map((l) => toRaw(l)) : delete n.value[t.type];
        }
      });
    }), watch(
      () => g.value,
      (t) => {
        t.length > 0 && (a.value = t.filter((e) => {
          for (let l = 0; l < e.events.length; l++) {
            const d = e.events[l].type;
            if (u.value[d].length > 0)
              return true;
          }
          return false;
        }).map((e) => e.title));
      },
      {
        // 配置选项
        immediate: true
        // 立即执行一次回调函数
      }
    );
    let o = "";
    function U2(t) {
      var e;
      (e = i.value) == null || e.handleOpen(), o = t;
    }
    function w(t, e, l) {
      var d;
      (d = i.value) == null || d.handleOpenEdit(l), y = t, o = e;
    }
    function B(t) {
      u.value[o][y] = t, n.value[o] = [
        ...u.value[o] ?? []
      ];
    }
    function I2(t) {
      n.value = {
        ...n.value,
        [o]: [...u.value[o] || [], t]
      };
    }
    return (t, e) => (openBlock(), createElementBlock(Fragment, null, [
      createVNode(unref(L2), {
        modelValue: a.value,
        "onUpdate:modelValue": e[1] || (e[1] = (l) => a.value = l),
        "active-key": a.value,
        "onUpdate:activeKey": e[2] || (e[2] = (l) => a.value = l),
        "expanded-names": a.value,
        "onUpdate:expandedNames": e[3] || (e[3] = (l) => a.value = l)
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(g.value, (l) => (openBlock(), createBlock(unref(O2), {
            key: l.title,
            title: l.title,
            header: l.title,
            name: l.title
          }, {
            default: withCtx(() => [
              createVNode(ie, {
                modelValue: n.value,
                "onUpdate:modelValue": e[0] || (e[0] = (d) => n.value = d),
                "item-events": l.events,
                "all-events": V.value,
                events: u.value,
                onAdd: U2,
                onEdit: w
              }, null, 8, ["modelValue", "item-events", "all-events", "events"])
            ]),
            _: 2
          }, 1032, ["title", "header", "name"]))), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "active-key", "expanded-names"]),
      createVNode(unref(M), {
        ref_key: "epActionModalRef",
        ref: i,
        onAdd: I2,
        onEdit: B
      }, null, 512)
    ], 64));
  }
});
export {
  S as default
};
