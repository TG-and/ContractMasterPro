import { M as Me, ax as m, ay as _, L as K, G as g, U } from "./index-Bypkg7xv.js";
import { r, u as useClipboard, d, h, a as useElementSize, E, w as watchOnce, b as useResizeObserver, n, O as Oe, o, S } from "./form-designer-CT_-vQVg.js";
import { B as defineComponent, k as watchEffect, H as openBlock, I as createBlock, O as withCtx, P as createBaseVNode, M as createVNode, u as unref, r as ref, L as createElementBlock, F as Fragment, ab as renderList, X as createCommentVNode, R as normalizeClass, V as withDirectives, _ as vShow, c as computed, m as onMounted, d as watch, n as nextTick, Q as normalizeStyle, G as renderSlot, s as shallowRef, a9 as withModifiers, a8 as useAttrs, ag as resolveComponent, aa as createSlots, z as provide, Z as toDisplayString } from "./vue-vendor-BdjcYOWI.js";
import { m as m$1 } from "./tooltip.vue-D4u_BoZS.js";
import { e as eo } from "./vue-draggable-plus-DMtP6UxZ.js";
import { t } from "./useForm-BfB4sGy6.js";
import "./element-plus-Umc74ZnZ.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./_plugin-vue_export-helper-B3DzS7qc.js";
const V = { class: "min-w-750px h-full rounded" }, T = /* @__PURE__ */ defineComponent({
  __name: "previewJson",
  setup(J, { expose: m2 }) {
    const d2 = Me.component.get("modal"), p = Me.component.get("monacoEditor"), f = {
      minimap: {
        enabled: false
      },
      readOnly: true,
      selectOnLineNumbers: true,
      theme: "vs-light"
    }, o2 = ref(null), n2 = ref(false), { pageSchema: l } = r(), { copied: g2, copy: h2 } = useClipboard();
    watchEffect(() => {
      g2.value && Me.global.$message.success("复制成功");
    });
    function x() {
      const e = JSON.stringify(l, null, 2);
      h2(e);
    }
    function s() {
      n2.value = true, o2.value ? o2.value.setValue(JSON.stringify(l, null, 2)) : setTimeout(() => {
        s();
      }, 300);
    }
    function v(e = "epic-data.json") {
      const t2 = JSON.stringify(l, null, 2), a = `data:text/json;charset=utf-8,${encodeURIComponent(t2)}`, i = document.createElement("a");
      i.setAttribute("href", a), i.setAttribute("download", e), i.click();
    }
    return m2({
      handleOpen: s
    }), (e, t2) => (openBlock(), createBlock(unref(d2), {
      modelValue: n2.value,
      "onUpdate:modelValue": t2[0] || (t2[0] = (a) => n2.value = a),
      title: "查看数据",
      class: "w-900px",
      width: "900px",
      "ok-text": "导出数据",
      "cancel-text": "一键复制",
      onClose: x,
      onOk: v
    }, {
      default: withCtx(() => [
        createBaseVNode("div", V, [
          createVNode(unref(p), {
            ref_key: "monacoEditorRef",
            ref: o2,
            class: "editor h-full",
            "auto-toggle-theme": "",
            "read-only": "",
            config: f,
            language: "json"
          }, null, 512)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
const ee = { class: "epic-edit-toolbar flex items-center justify-between px-2" }, te = { class: "flex h-full flex-1 items-center" }, oe$1 = {
  key: 0,
  class: "epic-divider"
}, ne = ["onClick"], ie = { class: "flex h-full flex-1 items-center justify-end" }, le = {
  key: 0,
  class: "ml-12px flex items-center"
}, re = { class: "pr-8px w-82px cursor-pointer" }, ce = { class: "epic-device h-28px p-2px flex items-center gap-1 rounded-md border" }, se = ["title", "onClick"], Ce = /* @__PURE__ */ defineComponent({
  __name: "toolbar",
  setup(ae2) {
    const F = Me.component.get("select"), { canvasScale: x, disabledZoom: N } = d(), n2 = r(), d$1 = n2.pageSchema, p = n2.revoke, b2 = ref(null), O = [
      {
        icon: "icon--epic--computer-outline-rounded",
        key: "desktop",
        title: "pc"
      },
      {
        icon: "icon--epic--tablet-android-outline-rounded",
        key: "tablet",
        title: "平板"
      },
      {
        icon: "icon--epic--phone-iphone-outline-sharp",
        key: "mobile",
        title: "手机"
      }
    ], D = computed(() => [
      {
        icon: "icon--epic--code",
        on: R,
        title: "查看数据"
      },
      {
        icon: "icon--epic--exit-to-app-rounded",
        on: T$1,
        title: "导入数据"
      },
      {
        icon: "icon--epic--trash",
        on: n2.reset,
        title: "清空"
      },
      {
        disabled: p.recordList.value.length === 0,
        divider: true,
        icon: "icon--epic--undo",
        on: J,
        title: "撤销"
      },
      {
        disabled: p.undoList.value.length === 0,
        icon: "icon--epic--redo",
        on: L,
        title: "重做"
      },
      {
        divider: true,
        icon: "icon--epic--eye",
        on: n2.preview,
        show: () => n2.props.hiddenHeader,
        title: "预览"
      },
      {
        icon: "icon--epic--save-outline-rounded",
        on: n2.save,
        show: () => n2.props.hiddenHeader,
        title: "保存"
      }
    ]), u = {
      mobile: "mobile",
      pad: "tablet",
      pc: "desktop"
    }, V2 = {
      desktop: {},
      mobile: {
        mode: "mobile",
        width: "390px"
      },
      // 保留旧配置以兼容旧数据
      pad: {
        mode: "tablet",
        width: "780px"
      },
      pc: {
        mode: "desktop"
      },
      tablet: {
        mode: "tablet",
        width: "780px"
      }
    };
    function $(t2) {
      return t2 ? t2 in u ? u[t2] : ["desktop", "mobile", "tablet"].includes(t2) ? t2 : "desktop" : "desktop";
    }
    const k = computed({
      get() {
        var o2;
        const t2 = (o2 = d$1.canvas) == null ? void 0 : o2.mode;
        return $(t2);
      },
      set(t2) {
        n2.handleToggleDeviceMode(t2), d$1.canvas = V2[t2];
      }
    }), _$1 = ref(null), m$2 = computed({
      get() {
        return `${(x.value * 100).toFixed(0)}%`;
      },
      set(t2) {
        const o2 = Number.parseFloat(t2);
        x.value = o2 / 100;
      }
    }), E2 = [
      {
        label: "60%",
        value: "60%"
      },
      {
        label: "80%",
        value: "80%"
      },
      {
        label: "100%",
        value: "100%"
      },
      {
        label: "120%",
        value: "120%"
      },
      {
        label: "140%",
        value: "140%"
      }
    ];
    function g$1(t2) {
      return typeof t2 == "function" ? t2() : true;
    }
    function J() {
      p.undo();
    }
    function L() {
      p.redo();
    }
    function R() {
      b2.value.handleOpen();
    }
    function T$1() {
      var t2;
      (t2 = _$1.value) == null || t2.click();
    }
    function j(t2) {
      var i;
      const o2 = (i = t2.target.files) == null ? void 0 : i[0];
      if (!o2) return;
      t2.target.value = null;
      const e = new FileReader();
      e.readAsText(o2), e.addEventListener("load", (A) => {
        var y;
        z((y = A.target) == null ? void 0 : y.result);
      });
    }
    function z(t2) {
      var o2;
      try {
        let e = JSON.parse(t2 ?? "");
        if (e.schemas || (e = _(e)), (o2 = e.canvas) != null && o2.mode) {
          const i = e.canvas.mode;
          i in u && (e.canvas.mode = u[i]);
        }
        K(e), g(d$1, e), n2.handleImported(e), n2.setSelectedNode(d$1.schemas[0]);
      } catch (e) {
        console.error(e);
      }
    }
    function U2(t2) {
      n2.handleToggleDeviceMode(t2), k.value = t2;
    }
    return (t2, o2) => (openBlock(), createElementBlock(Fragment, null, [
      createBaseVNode("div", ee, [
        createBaseVNode("div", te, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(D.value, (e, i) => (openBlock(), createElementBlock(Fragment, { key: i }, [
            e.divider && g$1(e.show) ? (openBlock(), createElementBlock("div", oe$1)) : createCommentVNode("", true),
            createVNode(unref(m$1), {
              content: e.title
            }, {
              default: withCtx(() => [
                g$1(e.show) ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["epic-action-item h-90% px-10px flex cursor-pointer items-center text-base", { disabled: e.disabled }]),
                  onClick: e.on
                }, [
                  createVNode(unref(m), {
                    name: e.icon
                  }, null, 8, ["name"])
                ], 10, ne)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["content"])
          ], 64))), 128))
        ]),
        withDirectives(createBaseVNode("input", {
          ref_key: "fileRef",
          ref: _$1,
          type: "file",
          accept: ".json,.txt",
          onChange: j
        }, null, 544), [
          [vShow, false]
        ]),
        createBaseVNode("div", ie, [
          unref(N) ? createCommentVNode("", true) : (openBlock(), createElementBlock("div", le, [
            createBaseVNode("div", re, [
              createVNode(unref(F), {
                value: m$2.value,
                "onUpdate:value": o2[0] || (o2[0] = (e) => m$2.value = e),
                modelValue: m$2.value,
                "onUpdate:modelValue": o2[1] || (o2[1] = (e) => m$2.value = e),
                options: E2,
                size: "small"
              }, null, 8, ["value", "modelValue"])
            ])
          ])),
          createBaseVNode("div", ce, [
            (openBlock(), createElementBlock(Fragment, null, renderList(O, (e) => createBaseVNode("div", {
              key: e.key,
              title: e.title,
              class: normalizeClass(["epic-device-item rounded-$ep-radius flex h-full cursor-pointer items-center px-1 text-base transition-colors", { checked: e.key === k.value }]),
              onClick: (i) => U2(e.key)
            }, [
              createVNode(unref(m), {
                name: e.icon
              }, null, 8, ["name"])
            ], 10, se)), 64))
          ])
        ])
      ]),
      createVNode(T, {
        ref_key: "previewJson",
        ref: b2
      }, null, 512)
    ], 64));
  }
});
const ae = { class: "relative flex h-full flex-col" }, oe = ["draggable"], be = /* @__PURE__ */ defineComponent({
  __name: "editScreenContainer",
  setup(ie2) {
    const { pageSchema: w2, props: b2 } = r(), a = ref(null), d$1 = ref(null), h$1 = ref(null), { disabledZoom: k, pressSpace: M } = d(), { handleElementDrag: T2, handleElementDragEnd: y, handleElementDragStart: Z } = h(a), { height: C, width: m2 } = useElementSize(a), { canvasScale: E$1, handleZoom: R } = E(d$1), c = computed(() => M.value && b2.draggable);
    let v = 0, f = 0;
    const B = ref({}), z = ref({}), p = ref({}), l = shallowRef({ height: 0, width: 0 });
    watchEffect(N), onMounted(() => {
      watch(
        p,
        () => {
          nextTick(A);
        },
        { immediate: true }
      );
    });
    function A() {
      h$1.value && (l.value = {
        height: h$1.value.clientHeight,
        width: h$1.value.clientWidth
      });
    }
    function N() {
      var t2, e;
      p.value = {
        height: ((t2 = w2.canvas) == null ? void 0 : t2.height) ?? "0",
        width: ((e = w2.canvas) == null ? void 0 : e.width) ?? "0"
      };
    }
    watchOnce(m2, S2), watch(l, (t2, e) => {
      t2.width === e.width && t2.height === e.height || S2();
    });
    function S2() {
      const t2 = l.value.width || v, e = l.value.height || f;
      B.value = b2.draggable ? {
        height: `${C.value + e}px`,
        // 滚动容器高度
        width: `${m2.value + t2}px`
        // 滚动容器宽度
      } : {
        height: `${C.value}px`,
        // 滚动容器高度
        width: `${m2.value}px`
        // 滚动容器宽度
      }, z.value = {
        height: `${e}px`,
        // 画布高度
        width: `${t2}px`
        // 画布宽度
      }, O();
    }
    function O() {
      nextTick(() => {
        var g2;
        const t2 = l.value.width || v, n2 = (l.value.height || f) / 2, o2 = t2 / 2;
        (g2 = a.value) == null || g2.scrollTo(o2, n2);
      });
    }
    useResizeObserver(a, D), useResizeObserver(d$1, D);
    const j = n(S2, 10);
    function D() {
      var e;
      if (!a.value) return;
      const t2 = a.value.getBoundingClientRect();
      if (v = t2.width - 60, f = t2.height - 80, !k.value)
        if (l.value.width === 0)
          E$1.value = 1;
        else {
          const n2 = (v - 20) / l.value.width, o2 = f / (l.value.height || ((e = d$1.value) == null ? void 0 : e.clientHeight) || 1), g2 = Math.abs(n2 - 1) < Math.abs(o2 - 1);
          let i = 1;
          g2 ? i = n2 : i = o2, (n2 < 1 || o2 < 1) && (i = Math.min(n2, o2)), i < 1.4 && i > 0.5 && (E$1.value = i);
        }
      j();
    }
    return (t2, e) => (openBlock(), createElementBlock("div", ae, [
      createVNode(Ce),
      createBaseVNode("div", {
        ref_key: "editScreenContainerRef",
        ref: a,
        class: normalizeClass(["epic-edit-screen-container flex-1 overflow-auto overflow-y-hidden", { "cursor-grab": c.value }]),
        draggable: c.value,
        onWheelPassive: e[0] || (e[0] = //@ts-ignore
        (...n2) => unref(R) && unref(R)(...n2)),
        onDragstart: e[1] || (e[1] = (n2) => unref(Z)(n2, c.value)),
        onDrag: e[2] || (e[2] = (n2) => unref(T2)(n2, c.value)),
        onDragend: e[3] || (e[3] = //@ts-ignore
        (...n2) => unref(y) && unref(y)(...n2))
      }, [
        createBaseVNode("div", {
          id: "canvasContainer",
          class: "flex items-center justify-center",
          style: normalizeStyle(B.value)
        }, [
          createBaseVNode("div", {
            ref_key: "draggableElRef",
            ref: d$1,
            class: "transition-all"
          }, [
            createBaseVNode("div", {
              class: normalizeClass({ "pointer-events-none": c.value }),
              style: normalizeStyle(z.value)
            }, [
              renderSlot(t2.$slots, "default")
            ], 6)
          ], 512)
        ], 4)
      ], 42, oe),
      createBaseVNode("div", {
        ref_key: "sizeBoxRef",
        ref: h$1,
        class: "pointer-events-none absolute top-0",
        style: normalizeStyle(p.value)
      }, null, 4)
    ]));
  }
});
const X = /* @__PURE__ */ defineComponent({
  name: "EditNodeItem",
  __name: "nodes",
  props: {
    schemas: {}
  },
  emits: ["update:schemas"],
  setup(h2, { emit: v }) {
    const I = h2, k = v, a = r(), d2 = a.revoke, C = t(), i = computed({
      get: () => I.schemas,
      set: (e) => k("update:schemas", e)
    }), n2 = ref(false);
    function p(e) {
      var t2, m2, l;
      if (!(e != null && e.closest)) return null;
      if ((t2 = e.dataset) != null && t2.epicId)
        return r$1(e.dataset.epicId);
      if (!e.classList.contains("epic-draggable-range")) {
        const s = e.querySelector(":scope > [data-epic-id]");
        if ((m2 = s == null ? void 0 : s.dataset) != null && m2.epicId)
          return r$1(s.dataset.epicId);
      }
      const o2 = e.closest("[data-epic-id]");
      return (l = o2 == null ? void 0 : o2.dataset) != null && l.epicId ? r$1(o2.dataset.epicId) : null;
    }
    function r$1(e) {
      var t2;
      const o2 = C.findInstance(e);
      return ((t2 = o2 == null ? void 0 : o2.exposed) == null ? void 0 : t2.schema) || null;
    }
    function u(e) {
      const o2 = p(e.item ?? e.target);
      e.stopPropagation(), a.setSelectedNode(o2);
    }
    function D(e) {
      const o2 = p(e.target);
      e.stopPropagation(), a.setHoverNode(o2);
    }
    function N(e) {
      a.setSelectedNode(e.clonedData), d2.push("插入组件", true), n2.value = false;
    }
    function S2() {
      n2.value = true;
    }
    function _2() {
      n2.value && d2.push("拖拽组件", true), n2.value = false;
    }
    return (e, o2) => (openBlock(), createBlock(unref(eo), {
      modelValue: i.value,
      "onUpdate:modelValue": o2[0] || (o2[0] = (t2) => i.value = t2),
      "item-key": "id",
      "component-data": {
        type: "transition-group"
      },
      class: "epic-draggable-range",
      animation: 200,
      group: "edit-draggable",
      "ghost-class": "epic-moveing",
      onMouseover: withModifiers(D, ["stop"]),
      onChange: S2,
      onAdd: N,
      onEnd: _2,
      onClick: withModifiers(u, ["stop"]),
      onChoose: u
    }, {
      default: withCtx(() => [
        (openBlock(true), createElementBlock(Fragment, null, renderList(i.value, (t2) => (openBlock(), createBlock(G, {
          key: t2.id,
          schema: t2
        }, null, 8, ["schema"]))), 128))
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
});
const G = /* @__PURE__ */ defineComponent({
  name: "EpicNodeItem",
  __name: "nodeItem",
  props: {
    draggable: { type: Boolean, default: true },
    schema: {}
  },
  setup(h2) {
    const e = h2, g2 = useAttrs(), { pageSchema: f, props: u } = r();
    provide(o, g2);
    const _2 = computed(() => !e.schema.children);
    function y() {
      var t2, n2, o2;
      const r2 = e.schema;
      return !e.draggable || r2.id === ((t2 = f.schemas[0]) == null ? void 0 : t2.id) || (o2 = (n2 = Me.component.getConfigByType(r2.type)) == null ? void 0 : n2.editConstraints) != null && o2.immovable ? "node-drag-disabled" : "node-drag-enabled";
    }
    return (r2, t2) => {
      var o2, c, d2;
      const n2 = resolveComponent("EpicNodeItem");
      return openBlock(), createBlock(unref(Oe), {
        "component-schema": e.schema,
        "data-epic-id": e.schema.id,
        class: normalizeClass(["edit-draggable-widget", [y(), _2.value ? "epic-node-leaf" : ""]]),
        "show-hidden-items": (o2 = unref(u)) == null ? void 0 : o2.showHiddenItems
      }, createSlots({ _: 2 }, [
        (d2 = (c = unref(Me).component.getConfigByType(e.schema.type)) == null ? void 0 : c.editConstraints) != null && d2.childImmovable ? {
          name: "edit-node",
          fn: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(e.schema.children, (m2) => (openBlock(), createBlock(n2, {
              key: m2.id,
              schema: m2,
              draggable: false
            }, null, 8, ["schema"]))), 128))
          ]),
          key: "0"
        } : {
          name: "edit-node",
          fn: withCtx(() => [
            e.schema.children ? (openBlock(), createBlock(X, {
              schemas: e.schema.children,
              "onUpdate:schemas": t2[0] || (t2[0] = (m2) => e.schema.children = m2),
              key: e.schema.children.length
            }, null, 8, ["schemas"])) : createCommentVNode("", true)
          ]),
          key: "1"
        }
      ]), 1032, ["component-schema", "data-epic-id", "show-hidden-items", "class"]);
    };
  }
});
const xe = { class: "epic-widget-action-item whitespace-nowrap" }, Se = {
  key: 0,
  class: "flex items-center"
}, He = /* @__PURE__ */ defineComponent({
  __name: "previewWidgets",
  setup(Ce2, { expose: Z }) {
    const x = t(), l = r(), j = l.props, B = l.pageSchema, g2 = ref(null), h2 = ref(null), f = ref(null), R = ref(false), T2 = ref(true), S$1 = ref("top"), { canvasScale: _2, disabledZoom: L } = d();
    let o2 = null;
    const q = computed(() => {
      const e = l.state.selectedNode;
      return !(!(e != null && e.id) || j.lockDefaultSchemaEdit && x.defaultComponentIds.value.includes(e == null ? void 0 : e.id));
    }), M = (e) => {
      var u, i;
      const t2 = e.id;
      if ((u = e.props) != null && u.hidden)
        return null;
      const r2 = Me.component.getConfigByType(e.type) ?? null;
      if (!t2 || !x.findInstance(t2))
        return null;
      if (r2 != null && r2.defaultSchema.input && (e == null ? void 0 : e.noFormItem) !== true)
        return (i = x.findInstance(`${t2}_formItem`)) == null ? void 0 : i.vnode.el;
      const n2 = x.findInstance(t2), c = n2 == null ? void 0 : n2.vnode.el;
      return !c || !c.getBoundingClientRect ? null : c;
    }, C = computed(() => l.state.selectedNode ? M(l.state.selectedNode) : null), O = computed(() => !l.state.hoverNode || l.state.hoverNode.id === B.schemas[0].id ? null : M(l.state.hoverNode)), { mutationObserver: G2, observerConfig: J } = z(w2), { startTimedQuery: K2, stopTimedQuery: U$1 } = S(w2);
    watch(
      () => C.value,
      (e) => {
        if (e) {
          R.value = true, G2.observe(e, J);
          const t2 = e.parentNode;
          t2 && (t2.addEventListener("dragstart", () => {
            T2.value = false, K2();
          }), t2.addEventListener("dragend", () => {
            T2.value = true, U$1();
          })), w2();
        } else
          R.value = false;
      }
    );
    const {
      mutationObserver: ee2,
      observerConfig: te2
    } = z($);
    watch(
      () => O.value,
      (e) => {
        e && (ee2.observe(e, te2), $());
      }
    );
    let V2 = 0, E2 = 0;
    function w2() {
      var N;
      const e = C.value;
      if (!e || !o2) return;
      const { left: t2, top: r2 } = o2.getBoundingClientRect();
      let n2 = (N = e.getBoundingClientRect) == null ? void 0 : N.call(e);
      !n2 && e.nextElementSibling && (n2 = e.nextElementSibling.getBoundingClientRect());
      const { height: c, left: u, top: i, width: d2 } = n2, s = L.value ? 1 : _2.value, p = i - r2 + ((o2 == null ? void 0 : o2.scrollTop) ?? 0) * s, b2 = u - t2 + ((o2 == null ? void 0 : o2.scrollLeft) ?? 0) * s, v = c / s;
      g2.value && (g2.value.style.width = `${d2 / s}px`, g2.value.style.height = `${v}px`, g2.value.style.top = `${p / s}px`, g2.value.style.left = `${b2 / s}px`, oe2(p, b2)), f.value && (p < 45 && v < 800 ? (f.value.style.top = "", f.value.style.bottom = "-32px", f.value.style["border-radius"] = "4px", S$1.value = "bottom") : p < 45 ? (f.value.style.top = "0px", f.value.style["border-radius"] = "0px 0px 4px 0", S$1.value = "center") : (f.value.style.top = "-32px", f.value.style["border-radius"] = "4px", S$1.value = "top"));
    }
    function oe2(e, t2) {
      var P;
      if (B.schemas[0].id === ((P = l.state.selectedNode) == null ? void 0 : P.id)) return;
      const r2 = C.value;
      if (!o2 || !r2) return;
      const n2 = o2.getBoundingClientRect(), { height: c, width: u } = r2.getBoundingClientRect(), i = L.value ? 1 : _2.value, d2 = e / i - n2.top;
      let s = t2 / i - n2.left + u / i;
      s < n2.width && (s = 0);
      const p = e + c, b2 = t2 + u;
      if (Math.abs(d2 - V2) < 10 && Math.abs(s - E2) < 10)
        return;
      V2 = d2, E2 = s;
      const v = o2.scrollTop, N = o2.scrollTop + n2.height, se2 = o2.scrollLeft, re2 = o2.scrollLeft + n2.width, ie2 = e / i, ae2 = p / i, ce2 = t2 / i, ue = b2 / i;
      ae2 > v && // 组件底部在容器顶部之下
      ie2 < N && // 组件顶部在容器底部之上
      ue > se2 && // 组件右侧在容器左侧之右
      ce2 < re2 || (o2.scrollTop = d2, o2.scrollLeft = s);
    }
    function $() {
      var v;
      const e = O.value;
      if (!e || !o2) return;
      const { left: t2, top: r2 } = o2.getBoundingClientRect();
      let n2 = (v = e.getBoundingClientRect) == null ? void 0 : v.call(e);
      !n2 && e.nextElementSibling && (n2 = e.nextElementSibling.getBoundingClientRect());
      const { height: c, left: u, top: i, width: d2 } = n2, s = L.value ? 1 : _2.value, p = i - r2 + (o2.scrollTop ?? 0) * s, b2 = u - t2 + (o2.scrollLeft ?? 0) * s;
      h2.value && (h2.value.style.width = `${d2 / s}px`, h2.value.style.height = `${c / s}px`, h2.value.style.top = `${p / s}px`, h2.value.style.left = `${b2 / s}px`);
    }
    function z(e) {
      const t2 = window.MutationObserver, r2 = {
        attributes: true,
        childList: true,
        subtree: true
      };
      return {
        mutationObserver: new t2(e),
        observerConfig: r2
      };
    }
    function ne2() {
      var r2;
      const e = U(
        B.schemas,
        ((r2 = l.state.selectedNode) == null ? void 0 : r2.id) ?? "root"
      );
      if (!e)
        return false;
      const { parentSchema: t2 } = e;
      l.setSelectedNode(t2);
    }
    function le2(e) {
      o2 = e, o2 == null || o2.addEventListener("scroll", () => {
        w2();
      }), useResizeObserver(C, () => {
        setTimeout(w2, 150);
      }), useResizeObserver(O, $);
    }
    return Z({
      handleInit: le2
    }), (e, t2) => {
      var r2, n2, c, u, i;
      return openBlock(), createElementBlock(Fragment, null, [
        withDirectives(createBaseVNode("div", {
          ref_key: "selectorRef",
          ref: g2,
          class: normalizeClass(["epic-selected-widget z-999 pointer-events-none absolute", `${S$1.value} ${T2.value ? "transition-all" : ""}`])
        }, [
          createBaseVNode("div", {
            ref_key: "actionBoxRef",
            ref: f,
            class: "epic-widget-action-box"
          }, [
            createBaseVNode("div", xe, toDisplayString((n2 = unref(Me).component.getConfigByType(
              ((r2 = unref(l).state.selectedNode) == null ? void 0 : r2.type) ?? ""
            )) == null ? void 0 : n2.defaultSchema.label), 1),
            q.value ? (openBlock(), createElementBlock("div", Se, [
              createBaseVNode("div", {
                title: "选择父节点",
                class: "epic-widget-action-item pointer-events-auto",
                onClick: ne2
              }, [
                createVNode(unref(m), { name: "icon--epic--upward" })
              ]),
              createBaseVNode("div", {
                title: "复制",
                class: "epic-widget-action-item pointer-events-auto",
                onClick: t2[0] || (t2[0] = //@ts-ignore
                (...d2) => unref(l).handleDuplicate && unref(l).handleDuplicate(...d2))
              }, [
                createVNode(unref(m), { name: "icon--epic--copy-all-outline-rounded" })
              ]),
              createBaseVNode("div", {
                title: "删除",
                class: "epic-widget-action-item pointer-events-auto",
                onClick: t2[1] || (t2[1] = //@ts-ignore
                (...d2) => unref(l).handleDelete && unref(l).handleDelete(...d2))
              }, [
                createVNode(unref(m), { name: "icon--epic--delete-outline-rounded" })
              ])
            ])) : createCommentVNode("", true)
          ], 512)
        ], 2), [
          [vShow, R.value && ((c = unref(l).state.selectedNode) == null ? void 0 : c.id) !== "root"]
        ]),
        withDirectives(createBaseVNode("div", {
          ref_key: "hoverWidgetRef",
          ref: h2,
          class: "epic-hover-widget z-998 pointer-events-none absolute"
        }, null, 512), [
          [
            vShow,
            unref(l).state.hoverNode && ((u = unref(l).state.selectedNode) == null ? void 0 : u.id) !== ((i = unref(l).state.hoverNode) == null ? void 0 : i.id)
          ]
        ])
      ], 64);
    };
  }
});
const w = { class: "epic-edit-canvas" }, b = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(x) {
    const o2 = ref(null), r$1 = ref(null), { pageSchema: c } = r(), m2 = computed(() => c.schemas[0]), a = computed(() => ({
      height: "100%",
      width: "100%"
    }));
    return onMounted(() => {
      var e;
      (e = r$1.value) == null || e.handleInit(o2.value);
    }), (e, y) => (openBlock(), createElementBlock("section", w, [
      createVNode(be, null, {
        default: withCtx(() => [
          createBaseVNode("div", {
            ref_key: "epicEditRangeRef",
            ref: o2,
            class: "epic-edit-range relative overflow-auto rounded-md",
            style: normalizeStyle(a.value)
          }, [
            createVNode(G, { schema: m2.value }, null, 8, ["schema"]),
            createVNode(He, {
              ref_key: "epicPreviewWidgetsRef",
              ref: r$1
            }, null, 512)
          ], 4)
        ]),
        _: 1
      })
    ]));
  }
});
export {
  b as default
};
