import { B as defineComponent, m as onMounted, a2 as onUnmounted, d as watch, n as nextTick, H as openBlock, L as createElementBlock, P as createBaseVNode, G as renderSlot, I as createBlock, M as createVNode, O as withCtx, Q as normalizeStyle, R as normalizeClass, X as createCommentVNode, Y as createTextVNode, Z as toDisplayString, $ as Transition, T as Teleport, r as ref, c as computed } from "./vue-vendor-QebvTgFF.js";
import { s } from "./_plugin-vue_export-helper-B3DzS7qc.js";
const oe = ["tabindex"], le = { class: "ep-tooltip-content" }, ne = {
  key: 0,
  class: "ep-tooltip-arrow"
}, ae = /* @__PURE__ */ defineComponent({
  __name: "tooltip",
  props: {
    arrow: { type: Boolean, default: true },
    color: { default: "default" },
    content: { default: "" },
    mouseEnterDelay: { default: 600 },
    mouseLeaveDelay: { default: 100 },
    open: { type: Boolean, default: void 0 },
    overlayClassName: { default: "" },
    overlayStyle: { default: () => ({}) },
    placement: { default: "top" },
    trigger: { default: "hover" }
  },
  emits: ["openChange", "update:open", "visibleChange"],
  setup(s2, { emit: H }) {
    const e = s2, t = H, o = ref(false), c = ref(null), u = ref(null), V = ref(null), b = ref(false);
    let h = null, g = null, m2 = null;
    const d = () => {
      h && (clearTimeout(h), h = null), g && (clearTimeout(g), g = null), m2 && (clearTimeout(m2), m2 = null);
    }, R = () => {
      o.value || b.value || (d(), e.mouseEnterDelay > 0 ? h = window.setTimeout(() => {
        o.value = true, t("update:open", true), t("openChange", true), t("visibleChange", true), f();
      }, e.mouseEnterDelay) : (o.value = true, t("update:open", true), t("openChange", true), t("visibleChange", true), f()));
    }, x = () => {
      o.value && (d(), e.mouseLeaveDelay > 0 ? g = window.setTimeout(() => {
        o.value = false, t("update:open", false), t("openChange", false), t("visibleChange", false);
      }, e.mouseLeaveDelay) : (o.value = false, t("update:open", false), t("openChange", false), t("visibleChange", false)));
    }, E = () => {
      e.trigger === "hover" && (d(), m2 = window.setTimeout(() => {
        x();
      }, 100));
    }, W = () => {
      o.value ? E() : R();
    }, X = () => {
      e.trigger === "hover" && (b.value = false, R());
    }, Y = () => {
      e.trigger === "hover" && E();
    }, A = () => {
      e.trigger === "click" && W(), b.value = true, d(), x();
    };
    function f() {
      if (!c.value || !u.value) return;
      const p = Array.from(c.value.childNodes).find((P) => P.nodeType === Node.ELEMENT_NODE), n = p ? p.getBoundingClientRect() : { bottom: 0, height: 0, left: 0, right: 0, top: 0, width: 0 }, i = u.value.getBoundingClientRect(), w = window.pageXOffset || document.documentElement.scrollLeft, y = window.pageYOffset || document.documentElement.scrollTop;
      let a = 0, r = 0;
      const C = 8;
      switch (e.placement) {
        case "bottom": {
          a = n.bottom + y + C, r = n.left + w + (n.width - i.width) / 2;
          break;
        }
        case "left": {
          a = n.top + y + (n.height - i.height) / 2, r = n.left + w - i.width - C;
          break;
        }
        case "right": {
          a = n.top + y + (n.height - i.height) / 2, r = n.right + w + C;
          break;
        }
        case "top": {
          a = n.top + y - i.height - C, r = n.left + w + (n.width - i.width) / 2;
          break;
        }
      }
      const L = window.innerWidth, B = window.innerHeight;
      r < 8 && (r = 8), r + i.width > L - 8 && (r = L - i.width - 8), a < 8 && (a = 8), a + i.height > B - 8 && (a = B - i.height - 8), u.value.style.top = `${a}px`, u.value.style.left = `${r}px`;
    }
    const D = (l) => {
      e.trigger === "click" && o.value && c.value && !c.value.contains(l.target) && u.value && !u.value.contains(l.target) && E();
    }, I = computed(() => ({
      position: "fixed",
      zIndex: 9999,
      ...e.overlayStyle
    }));
    return onMounted(() => {
      document.addEventListener("click", D), e.open !== void 0 && (o.value = e.open, e.open && f());
    }), onUnmounted(() => {
      document.removeEventListener("click", D), d();
    }), watch(o, (l) => {
      l && nextTick(f);
    }), watch(
      () => e.open,
      (l) => {
        l !== void 0 && (o.value = l, l && f());
      }
    ), (l, p) => (openBlock(), createElementBlock("span", {
      ref_key: "wrapperRef",
      ref: V,
      class: "ep-tooltip-wrapper"
    }, [
      createBaseVNode("span", {
        ref_key: "triggerRef",
        ref: c,
        class: "ep-tooltip-trigger",
        onMouseenter: X,
        onMouseleave: Y,
        onClick: A,
        tabindex: s2.trigger === "focus" ? 0 : void 0
      }, [
        renderSlot(l.$slots, "default", {}, void 0, true)
      ], 40, oe),
      (openBlock(), createBlock(Teleport, { to: "body" }, [
        createVNode(Transition, { name: "ep-tooltip-fade" }, {
          default: withCtx(() => [
            o.value ? (openBlock(), createElementBlock("div", {
              key: 0,
              ref_key: "tooltipRef",
              ref: u,
              class: normalizeClass(["ep-tooltip", [`ep-tooltip-placement-${s2.placement}`, `ep-tooltip-${s2.color}`]]),
              style: normalizeStyle(I.value),
              role: "tooltip"
            }, [
              createBaseVNode("div", le, [
                s2.arrow ? (openBlock(), createElementBlock("div", ne, [...p[0] || (p[0] = [
                  createBaseVNode("span", { class: "ep-tooltip-arrow-content" }, null, -1)
                ])])) : createCommentVNode("", true),
                createBaseVNode("div", {
                  class: normalizeClass(["ep-tooltip-inner", s2.overlayClassName]),
                  style: normalizeStyle(s2.overlayStyle)
                }, [
                  renderSlot(l.$slots, "content", {}, () => [
                    createTextVNode(toDisplayString(s2.content), 1)
                  ], true)
                ], 6)
              ])
            ], 6)) : createCommentVNode("", true)
          ]),
          _: 3
        })
      ]))
    ], 512));
  }
});
const m = /* @__PURE__ */ s(ae, [["__scopeId", "data-v-f2e86f4f"]]);
export {
  m
};
