import { v as inject, z as provide, r as ref } from "./vue-vendor-BdjcYOWI.js";
const r = Symbol("pageManager");
function g(e) {
  provide(r, e);
}
function t() {
  const e = inject(r);
  if (!e)
    throw new Error("未获取到 pageManager 实例");
  return e;
}
const s = Symbol("FormContext"), c = Symbol("FormInstances");
function F(t$1) {
  const o = t().setFormData({}, t$1), a = inject(
    c,
    ref({})
  );
  return provide(s, o), provide("formData", o), { formData: o, formInstances: a };
}
export {
  F,
  c,
  g,
  s,
  t
};
