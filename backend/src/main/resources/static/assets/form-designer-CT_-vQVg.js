const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index.vue-Dg4VKSyX.js","assets/index-Bypkg7xv.js","assets/vue-vendor-BdjcYOWI.js","assets/element-plus-Umc74ZnZ.js","assets/index-DpFwYLxC.css","assets/index.vue-Db_MANtB.js","assets/_plugin-vue_export-helper-B3DzS7qc.js","assets/index-dVKvjfzA.css","assets/index.vue-CbhhBIAB.js","assets/index.vue-Cv_qtV9p.js","assets/index.vue-DEsQGgFI.js","assets/vue-draggable-plus-DMtP6UxZ.js","assets/useForm-BfB4sGy6.js","assets/_plugin-vue_export-helper-1tPrXgE0.js","assets/index.vue-C5Awo9aH.js","assets/index.vue-xW2CsOc2.js","assets/tree.vue-iV_691UX.js","assets/index.vue-BZP98p21.js","assets/index.vue-BkXpv9AE.js","assets/index.vue-C6OKh2vr.js","assets/index.vue-jSHtWFEw.js","assets/index.vue-py4pHuPo.js","assets/outline.vue-B7thSKU7.js","assets/attribute.vue-Bs0y0vX-.js","assets/attributeItem.vue-BkI53sdz.js","assets/style.vue-BNVhBFXj.js","assets/event.vue-dtTL8vJm.js","assets/index.vue-C7wheOyM.js","assets/index.vue-B2dkiyA_.js","assets/tooltip.vue-D4u_BoZS.js","assets/index.vue-DdsW3zTl.js","assets/index.vue-r9V5gsrb.js"])))=>i.map(i=>d[i]);
import { B as f$4, M as Me, D as m$1, E as q$1, T, W, G as g, H as c$3, _ as __vitePreload, I as c$4, J as u, K as i$4, L as K, U as U$1, N as M, O as J, P as z, Q as A$1 } from "./index-Bypkg7xv.js";
import { B as defineComponent, H as openBlock, L as createElementBlock, aW as createStaticVNode, M as createVNode, as as effectScope, e as getCurrentScope, o as onScopeDispose, u as unref, m as onMounted, n as nextTick, l as readonly, d as watch, r as ref, g as getCurrentInstance, f as isRef, s as shallowRef, c as computed, a2 as onUnmounted, I as createBlock, O as withCtx, G as renderSlot, S as mergeProps, v as inject, z as provide, j as reactive, a8 as useAttrs, k as watchEffect, t as onBeforeUnmount, ag as resolveComponent, W as resolveDynamicComponent, aj as normalizeProps, ak as guardReactiveProps, X as createCommentVNode, U as useSlots, P as createBaseVNode, F as Fragment, ab as renderList, aZ as Suspense, R as normalizeClass } from "./vue-vendor-BdjcYOWI.js";
import { t as t$2, s as s$2, g as g$1, c as c$5 } from "./useForm-BfB4sGy6.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const v$1 = { class: "ep-designer-skeleton relative" }, p$1 = /* @__PURE__ */ defineComponent({
  __name: "designerLoader",
  setup(a2) {
    return (n2, e2) => (openBlock(), createElementBlock("div", v$1, [
      e2[0] || (e2[0] = createStaticVNode('<div class="ep-skeleton-header"><div class="ep-skeleton-header-left"><div class="ep-skeleton-button"></div></div><div class="ep-skeleton-header-right"><div class="ep-skeleton-button"></div><div class="ep-skeleton-button"></div></div></div><div class="ep-skeleton-body"><div class="ep-skeleton-activity-bar"><div class="ep-skeleton-activity-item"></div><div class="ep-skeleton-activity-item"></div><div class="ep-skeleton-activity-item"></div></div><div class="ep-skeleton-sidebar"><div class="ep-skeleton-form-item"></div><div class="ep-skeleton-form-item"></div><div class="ep-skeleton-form-item"></div></div><div class="flex-1"></div><div class="ep-skeleton-sidebar"><div class="ep-skeleton-form-item"></div><div class="ep-skeleton-form-item"></div><div class="ep-skeleton-form-item"></div></div></div>', 2)),
      createVNode(f$4, { class: "top-50/100 left-50/100 absolute" })
    ]));
  }
});
function tryOnScopeDispose(fn) {
  if (getCurrentScope()) {
    onScopeDispose(fn);
    return true;
  }
  return false;
}
function createSharedComposable(composable) {
  let subscribers = 0;
  let state;
  let scope;
  const dispose = () => {
    subscribers -= 1;
    if (scope && subscribers <= 0) {
      scope.stop();
      state = void 0;
      scope = void 0;
    }
  };
  return (...args) => {
    subscribers += 1;
    if (!state) {
      scope = effectScope(true);
      state = scope.run(() => composable(...args));
    }
    tryOnScopeDispose(dispose);
    return state;
  };
}
function toValue(r2) {
  return typeof r2 === "function" ? r2() : unref(r2);
}
const isClient = typeof window !== "undefined" && typeof document !== "undefined";
typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
const isDef = (val) => typeof val !== "undefined";
const toString = Object.prototype.toString;
const isObject = (val) => toString.call(val) === "[object Object]";
const noop = () => {
};
function createFilterWrapper(filter, fn) {
  function wrapper(...args) {
    return new Promise((resolve, reject) => {
      Promise.resolve(filter(() => fn.apply(this, args), { fn, thisArg: this, args })).then(resolve).catch(reject);
    });
  }
  return wrapper;
}
const bypassFilter = (invoke2) => {
  return invoke2();
};
function pausableFilter(extendFilter = bypassFilter) {
  const isActive = ref(true);
  function pause() {
    isActive.value = false;
  }
  function resume() {
    isActive.value = true;
  }
  const eventFilter = (...args) => {
    if (isActive.value)
      extendFilter(...args);
  };
  return { isActive: readonly(isActive), pause, resume, eventFilter };
}
function createSingletonPromise(fn) {
  let _promise;
  function wrapper() {
    if (!_promise)
      _promise = fn();
    return _promise;
  }
  wrapper.reset = async () => {
    const _prev = _promise;
    _promise = void 0;
    if (_prev)
      await _prev;
  };
  return wrapper;
}
function getLifeCycleTarget(target) {
  return getCurrentInstance();
}
function watchWithFilter(source, cb, options = {}) {
  const {
    eventFilter = bypassFilter,
    ...watchOptions
  } = options;
  return watch(
    source,
    createFilterWrapper(
      eventFilter,
      cb
    ),
    watchOptions
  );
}
function watchPausable(source, cb, options = {}) {
  const {
    eventFilter: filter,
    ...watchOptions
  } = options;
  const { eventFilter, pause, resume, isActive } = pausableFilter(filter);
  const stop = watchWithFilter(
    source,
    cb,
    {
      ...watchOptions,
      eventFilter
    }
  );
  return { stop, pause, resume, isActive };
}
function tryOnMounted(fn, sync = true, target) {
  const instance = getLifeCycleTarget();
  if (instance)
    onMounted(fn, target);
  else if (sync)
    fn();
  else
    nextTick(fn);
}
function useTimeoutFn(cb, interval, options = {}) {
  const {
    immediate = true
  } = options;
  const isPending = ref(false);
  let timer = null;
  function clear() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }
  function stop() {
    isPending.value = false;
    clear();
  }
  function start(...args) {
    clear();
    isPending.value = true;
    timer = setTimeout(() => {
      isPending.value = false;
      timer = null;
      cb(...args);
    }, toValue(interval));
  }
  if (immediate) {
    isPending.value = true;
    if (isClient)
      start();
  }
  tryOnScopeDispose(stop);
  return {
    isPending: readonly(isPending),
    start,
    stop
  };
}
function useToggle(initialValue = false, options = {}) {
  const {
    truthyValue = true,
    falsyValue = false
  } = options;
  const valueIsRef = isRef(initialValue);
  const _value = ref(initialValue);
  function toggle(value) {
    if (arguments.length) {
      _value.value = value;
      return _value.value;
    } else {
      const truthy = toValue(truthyValue);
      _value.value = _value.value === truthy ? toValue(falsyValue) : truthy;
      return _value.value;
    }
  }
  if (valueIsRef)
    return toggle;
  else
    return [_value, toggle];
}
function watchOnce(source, cb, options) {
  const stop = watch(source, (...args) => {
    nextTick(() => stop());
    return cb(...args);
  }, options);
  return stop;
}
function unrefElement(elRef) {
  var _a;
  const plain = toValue(elRef);
  return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
}
const defaultWindow = isClient ? window : void 0;
const defaultNavigator = isClient ? window.navigator : void 0;
function useEventListener(...args) {
  let target;
  let events2;
  let listeners;
  let options;
  if (typeof args[0] === "string" || Array.isArray(args[0])) {
    [events2, listeners, options] = args;
    target = defaultWindow;
  } else {
    [target, events2, listeners, options] = args;
  }
  if (!target)
    return noop;
  if (!Array.isArray(events2))
    events2 = [events2];
  if (!Array.isArray(listeners))
    listeners = [listeners];
  const cleanups = [];
  const cleanup = () => {
    cleanups.forEach((fn) => fn());
    cleanups.length = 0;
  };
  const register = (el, event, listener, options2) => {
    el.addEventListener(event, listener, options2);
    return () => el.removeEventListener(event, listener, options2);
  };
  const stopWatch = watch(
    () => [unrefElement(target), toValue(options)],
    ([el, options2]) => {
      cleanup();
      if (!el)
        return;
      const optionsClone = isObject(options2) ? { ...options2 } : options2;
      cleanups.push(
        ...events2.flatMap((event) => {
          return listeners.map((listener) => register(el, event, listener, optionsClone));
        })
      );
    },
    { immediate: true, flush: "post" }
  );
  const stop = () => {
    stopWatch();
    cleanup();
  };
  tryOnScopeDispose(stop);
  return stop;
}
function createKeyPredicate(keyFilter) {
  if (typeof keyFilter === "function")
    return keyFilter;
  else if (typeof keyFilter === "string")
    return (event) => event.key === keyFilter;
  else if (Array.isArray(keyFilter))
    return (event) => keyFilter.includes(event.key);
  return () => true;
}
function onKeyStroke(...args) {
  let key;
  let handler;
  let options = {};
  if (args.length === 3) {
    key = args[0];
    handler = args[1];
    options = args[2];
  } else if (args.length === 2) {
    if (typeof args[1] === "object") {
      key = true;
      handler = args[0];
      options = args[1];
    } else {
      key = args[0];
      handler = args[1];
    }
  } else {
    key = true;
    handler = args[0];
  }
  const {
    target = defaultWindow,
    eventName = "keydown",
    passive = false,
    dedupe = false
  } = options;
  const predicate = createKeyPredicate(key);
  const listener = (e2) => {
    if (e2.repeat && toValue(dedupe))
      return;
    if (predicate(e2))
      handler(e2);
  };
  return useEventListener(target, eventName, listener, passive);
}
function onKeyDown(key, handler, options = {}) {
  return onKeyStroke(key, handler, { ...options, eventName: "keydown" });
}
function onKeyUp(key, handler, options = {}) {
  return onKeyStroke(key, handler, { ...options, eventName: "keyup" });
}
function useMounted() {
  const isMounted = ref(false);
  const instance = getCurrentInstance();
  if (instance) {
    onMounted(() => {
      isMounted.value = true;
    }, instance);
  }
  return isMounted;
}
function useSupported(callback) {
  const isMounted = useMounted();
  return computed(() => {
    isMounted.value;
    return Boolean(callback());
  });
}
function usePermission(permissionDesc, options = {}) {
  const {
    controls = false,
    navigator = defaultNavigator
  } = options;
  const isSupported = useSupported(() => navigator && "permissions" in navigator);
  let permissionStatus;
  const desc = typeof permissionDesc === "string" ? { name: permissionDesc } : permissionDesc;
  const state = ref();
  const onChange = () => {
    if (permissionStatus)
      state.value = permissionStatus.state;
  };
  const query = createSingletonPromise(async () => {
    if (!isSupported.value)
      return;
    if (!permissionStatus) {
      try {
        permissionStatus = await navigator.permissions.query(desc);
        useEventListener(permissionStatus, "change", onChange);
        onChange();
      } catch (e2) {
        state.value = "prompt";
      }
    }
    return permissionStatus;
  });
  query();
  if (controls) {
    return {
      state,
      isSupported,
      query
    };
  } else {
    return state;
  }
}
function useClipboard(options = {}) {
  const {
    navigator = defaultNavigator,
    read = false,
    source,
    copiedDuring = 1500,
    legacy = false
  } = options;
  const isClipboardApiSupported = useSupported(() => navigator && "clipboard" in navigator);
  const permissionRead = usePermission("clipboard-read");
  const permissionWrite = usePermission("clipboard-write");
  const isSupported = computed(() => isClipboardApiSupported.value || legacy);
  const text = ref("");
  const copied = ref(false);
  const timeout = useTimeoutFn(() => copied.value = false, copiedDuring);
  function updateText() {
    if (isClipboardApiSupported.value && isAllowed(permissionRead.value)) {
      navigator.clipboard.readText().then((value) => {
        text.value = value;
      });
    } else {
      text.value = legacyRead();
    }
  }
  if (isSupported.value && read)
    useEventListener(["copy", "cut"], updateText);
  async function copy(value = toValue(source)) {
    if (isSupported.value && value != null) {
      if (isClipboardApiSupported.value && isAllowed(permissionWrite.value))
        await navigator.clipboard.writeText(value);
      else
        legacyCopy(value);
      text.value = value;
      copied.value = true;
      timeout.start();
    }
  }
  function legacyCopy(value) {
    const ta = document.createElement("textarea");
    ta.value = value != null ? value : "";
    ta.style.position = "absolute";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  function legacyRead() {
    var _a, _b, _c;
    return (_c = (_b = (_a = document == null ? void 0 : document.getSelection) == null ? void 0 : _a.call(document)) == null ? void 0 : _b.toString()) != null ? _c : "";
  }
  function isAllowed(status) {
    return status === "granted" || status === "prompt";
  }
  return {
    isSupported,
    text,
    copied,
    copy
  };
}
function cloneFnJSON(source) {
  return JSON.parse(JSON.stringify(source));
}
const _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
const globalKey = "__vueuse_ssr_handlers__";
const handlers = /* @__PURE__ */ getHandlers();
function getHandlers() {
  if (!(globalKey in _global))
    _global[globalKey] = _global[globalKey] || {};
  return _global[globalKey];
}
function getSSRHandler(key, fallback) {
  return handlers[key] || fallback;
}
function guessSerializerType(rawInit) {
  return rawInit == null ? "any" : rawInit instanceof Set ? "set" : rawInit instanceof Map ? "map" : rawInit instanceof Date ? "date" : typeof rawInit === "boolean" ? "boolean" : typeof rawInit === "string" ? "string" : typeof rawInit === "object" ? "object" : !Number.isNaN(rawInit) ? "number" : "any";
}
const StorageSerializers = {
  boolean: {
    read: (v2) => v2 === "true",
    write: (v2) => String(v2)
  },
  object: {
    read: (v2) => JSON.parse(v2),
    write: (v2) => JSON.stringify(v2)
  },
  number: {
    read: (v2) => Number.parseFloat(v2),
    write: (v2) => String(v2)
  },
  any: {
    read: (v2) => v2,
    write: (v2) => String(v2)
  },
  string: {
    read: (v2) => v2,
    write: (v2) => String(v2)
  },
  map: {
    read: (v2) => new Map(JSON.parse(v2)),
    write: (v2) => JSON.stringify(Array.from(v2.entries()))
  },
  set: {
    read: (v2) => new Set(JSON.parse(v2)),
    write: (v2) => JSON.stringify(Array.from(v2))
  },
  date: {
    read: (v2) => new Date(v2),
    write: (v2) => v2.toISOString()
  }
};
const customStorageEventName = "vueuse-storage";
function useStorage(key, defaults2, storage, options = {}) {
  var _a;
  const {
    flush = "pre",
    deep = true,
    listenToStorageChanges = true,
    writeDefaults = true,
    mergeDefaults = false,
    shallow,
    window: window2 = defaultWindow,
    eventFilter,
    onError = (e2) => {
      console.error(e2);
    },
    initOnMounted
  } = options;
  const data = (shallow ? shallowRef : ref)(typeof defaults2 === "function" ? defaults2() : defaults2);
  if (!storage) {
    try {
      storage = getSSRHandler("getDefaultStorage", () => {
        var _a2;
        return (_a2 = defaultWindow) == null ? void 0 : _a2.localStorage;
      })();
    } catch (e2) {
      onError(e2);
    }
  }
  if (!storage)
    return data;
  const rawInit = toValue(defaults2);
  const type = guessSerializerType(rawInit);
  const serializer = (_a = options.serializer) != null ? _a : StorageSerializers[type];
  const { pause: pauseWatch, resume: resumeWatch } = watchPausable(
    data,
    () => write(data.value),
    { flush, deep, eventFilter }
  );
  if (window2 && listenToStorageChanges) {
    tryOnMounted(() => {
      useEventListener(window2, "storage", update);
      useEventListener(window2, customStorageEventName, updateFromCustomEvent);
      if (initOnMounted)
        update();
    });
  }
  if (!initOnMounted)
    update();
  function dispatchWriteEvent(oldValue, newValue) {
    if (window2) {
      window2.dispatchEvent(new CustomEvent(customStorageEventName, {
        detail: {
          key,
          oldValue,
          newValue,
          storageArea: storage
        }
      }));
    }
  }
  function write(v2) {
    try {
      const oldValue = storage.getItem(key);
      if (v2 == null) {
        dispatchWriteEvent(oldValue, null);
        storage.removeItem(key);
      } else {
        const serialized = serializer.write(v2);
        if (oldValue !== serialized) {
          storage.setItem(key, serialized);
          dispatchWriteEvent(oldValue, serialized);
        }
      }
    } catch (e2) {
      onError(e2);
    }
  }
  function read(event) {
    const rawValue = event ? event.newValue : storage.getItem(key);
    if (rawValue == null) {
      if (writeDefaults && rawInit != null)
        storage.setItem(key, serializer.write(rawInit));
      return rawInit;
    } else if (!event && mergeDefaults) {
      const value = serializer.read(rawValue);
      if (typeof mergeDefaults === "function")
        return mergeDefaults(value, rawInit);
      else if (type === "object" && !Array.isArray(value))
        return { ...rawInit, ...value };
      return value;
    } else if (typeof rawValue !== "string") {
      return rawValue;
    } else {
      return serializer.read(rawValue);
    }
  }
  function update(event) {
    if (event && event.storageArea !== storage)
      return;
    if (event && event.key == null) {
      data.value = rawInit;
      return;
    }
    if (event && event.key !== key)
      return;
    pauseWatch();
    try {
      if ((event == null ? void 0 : event.newValue) !== serializer.write(data.value))
        data.value = read(event);
    } catch (e2) {
      onError(e2);
    } finally {
      if (event)
        nextTick(resumeWatch);
      else
        resumeWatch();
    }
  }
  function updateFromCustomEvent(event) {
    update(event.detail);
  }
  return data;
}
function useResizeObserver(target, callback, options = {}) {
  const { window: window2 = defaultWindow, ...observerOptions } = options;
  let observer;
  const isSupported = useSupported(() => window2 && "ResizeObserver" in window2);
  const cleanup = () => {
    if (observer) {
      observer.disconnect();
      observer = void 0;
    }
  };
  const targets = computed(() => Array.isArray(target) ? target.map((el) => unrefElement(el)) : [unrefElement(target)]);
  const stopWatch = watch(
    targets,
    (els) => {
      cleanup();
      if (isSupported.value && window2) {
        observer = new ResizeObserver(callback);
        for (const _el of els)
          _el && observer.observe(_el, observerOptions);
      }
    },
    { immediate: true, flush: "post" }
  );
  const stop = () => {
    cleanup();
    stopWatch();
  };
  tryOnScopeDispose(stop);
  return {
    isSupported,
    stop
  };
}
function useElementSize(target, initialSize = { width: 0, height: 0 }, options = {}) {
  const { window: window2 = defaultWindow, box = "content-box" } = options;
  const isSVG = computed(() => {
    var _a, _b;
    return (_b = (_a = unrefElement(target)) == null ? void 0 : _a.namespaceURI) == null ? void 0 : _b.includes("svg");
  });
  const width = ref(initialSize.width);
  const height = ref(initialSize.height);
  const { stop: stop1 } = useResizeObserver(
    target,
    ([entry]) => {
      const boxSize = box === "border-box" ? entry.borderBoxSize : box === "content-box" ? entry.contentBoxSize : entry.devicePixelContentBoxSize;
      if (window2 && isSVG.value) {
        const $elem = unrefElement(target);
        if ($elem) {
          const rect = $elem.getBoundingClientRect();
          width.value = rect.width;
          height.value = rect.height;
        }
      } else {
        if (boxSize) {
          const formatBoxSize = Array.isArray(boxSize) ? boxSize : [boxSize];
          width.value = formatBoxSize.reduce((acc, { inlineSize }) => acc + inlineSize, 0);
          height.value = formatBoxSize.reduce((acc, { blockSize }) => acc + blockSize, 0);
        } else {
          width.value = entry.contentRect.width;
          height.value = entry.contentRect.height;
        }
      }
    },
    options
  );
  tryOnMounted(() => {
    const ele = unrefElement(target);
    if (ele) {
      width.value = "offsetWidth" in ele ? ele.offsetWidth : initialSize.width;
      height.value = "offsetHeight" in ele ? ele.offsetHeight : initialSize.height;
    }
  });
  const stop2 = watch(
    () => unrefElement(target),
    (ele) => {
      width.value = ele ? initialSize.width : 0;
      height.value = ele ? initialSize.height : 0;
    }
  );
  function stop() {
    stop1();
    stop2();
  }
  return {
    width,
    height,
    stop
  };
}
function useVModel(props, key, emit, options = {}) {
  var _a, _b, _c;
  const {
    clone = false,
    passive = false,
    eventName,
    deep = false,
    defaultValue,
    shouldEmit
  } = options;
  const vm = getCurrentInstance();
  const _emit = emit || (vm == null ? void 0 : vm.emit) || ((_a = vm == null ? void 0 : vm.$emit) == null ? void 0 : _a.bind(vm)) || ((_c = (_b = vm == null ? void 0 : vm.proxy) == null ? void 0 : _b.$emit) == null ? void 0 : _c.bind(vm == null ? void 0 : vm.proxy));
  let event = eventName;
  event = event || `update:${key.toString()}`;
  const cloneFn = (val) => !clone ? val : typeof clone === "function" ? clone(val) : cloneFnJSON(val);
  const getValue2 = () => isDef(props[key]) ? cloneFn(props[key]) : defaultValue;
  const triggerEmit = (value) => {
    if (shouldEmit) {
      if (shouldEmit(value))
        _emit(event, value);
    } else {
      _emit(event, value);
    }
  };
  if (passive) {
    const initialValue = getValue2();
    const proxy = ref(initialValue);
    let isUpdating = false;
    watch(
      () => props[key],
      (v2) => {
        if (!isUpdating) {
          isUpdating = true;
          proxy.value = cloneFn(v2);
          nextTick(() => isUpdating = false);
        }
      }
    );
    watch(
      proxy,
      (v2) => {
        if (!isUpdating && (v2 !== props[key] || deep))
          triggerEmit(v2);
      },
      { deep }
    );
    return proxy;
  } else {
    return computed({
      get() {
        return getValue2();
      },
      set(value) {
        triggerEmit(value);
      }
    });
  }
}
function w() {
  const t2 = ref(false), e2 = ref(false), a2 = ref(false);
  return onKeyDown(" ", () => {
    t2.value = true;
  }), onKeyUp(" ", () => {
    t2.value = false;
  }), onKeyDown("Shift", (l2) => {
    l2.preventDefault(), e2.value = true;
  }), onKeyUp("Shift", () => {
    e2.value = false;
  }), onKeyDown("Control", (l2) => {
    l2.preventDefault(), a2.value = true;
  }), onKeyUp("Control", () => {
    a2.value = false;
  }), { pressCtrl: a2, pressShift: e2, pressSpace: t2 };
}
function h$1(t2) {
  const { pressSpace: e2 } = d$2(), a2 = new Image(1, 1);
  a2.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
  let l2 = 0, r2 = 0;
  function u2(n2, s2 = false) {
    var o2;
    s2 && (l2 = n2.x, r2 = n2.y, typeof document < "u" && ((o2 = n2.dataTransfer) == null || o2.setDragImage(document.createElement("div"), 0, 0)));
  }
  function A2(n2, s2 = false) {
    if (n2.preventDefault(), !n2.x || !n2.y || !s2)
      return;
    const o2 = n2.x - l2, d2 = n2.y - r2;
    l2 = n2.x, r2 = n2.y, t2.value && (t2.value.scrollTop -= d2, t2.value.scrollLeft -= o2);
  }
  function p2() {
    e2.value = false;
  }
  return { handleElementDrag: A2, handleElementDragEnd: p2, handleElementDragStart: u2 };
}
function E(t2) {
  const { canvasScale: e2, disabledZoom: a2 } = d$2();
  function l2(r2) {
    if (!r2.ctrlKey || a2.value)
      return;
    let u2 = 0;
    u2 = r2.deltaY < 0 ? e2.value + 0.05 : e2.value - 0.05, !(u2 > 150 || u2 < 0.5) && (e2.value = u2);
  }
  return watch(
    () => e2.value,
    (r2) => {
      t2.value && !a2.value && (t2.value.style.transform = `scale(${r2})`);
    }
  ), { canvasScale: e2, handleZoom: l2 };
}
function S(t2, e2 = 16.66) {
  let a2;
  function l2() {
    r2(), a2 = window.setInterval(t2, e2);
  }
  function r2() {
    window.clearInterval(a2);
  }
  return {
    startTimedQuery: l2,
    stopTimedQuery: r2
  };
}
function v() {
  const { isDark: t2 } = d$2(), e2 = useToggle(t2);
  return {
    isDark: t2,
    toggleDark: e2
  };
}
function b$2() {
  const t2 = ref(false);
  return onMounted(() => {
    f$3(t2), l(t2);
  }), watch(
    () => t2.value,
    () => {
      typeof document < "u" && (t2.value ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark"));
    }
  ), {
    isDark: t2
  };
}
function f$3(t2) {
  if (typeof document > "u") return;
  const e2 = document.documentElement;
  e2 && (t2.value = !!e2.classList.contains("dark"));
}
function l(t2) {
  if (typeof document > "u") return;
  const e2 = document.querySelector("html"), o2 = new MutationObserver((r2) => {
    for (const n2 of r2)
      if (n2.type === "attributes" && n2.attributeName === "class") {
        const u2 = n2.target;
        t2.value = [...u2.classList].includes("dark");
      }
  });
  e2 && o2.observe(e2, {
    attributeFilter: ["class"],
    attributes: true
  }), onUnmounted(() => {
    o2.disconnect();
  });
}
function p() {
  const e2 = ref(1), o2 = ref(false), { isDark: s2 } = b$2(), { pressCtrl: t2, pressShift: a2, pressSpace: c2 } = w();
  return {
    canvasScale: e2,
    disabledZoom: o2,
    isDark: s2,
    pressCtrl: t2,
    pressShift: a2,
    pressSpace: c2
  };
}
const d$2 = createSharedComposable(p);
const x$1 = /* @__PURE__ */ defineComponent({
  inheritAttrs: false,
  __name: "dynamicFormItem",
  props: {
    formItemProps: {},
    hasFormItem: { type: Boolean }
  },
  setup(m2) {
    const e2 = m2, n2 = t$2(), p2 = Me.component.get("form-item"), s2 = (o2) => {
      o2.component && n2.addComponentInstance(
        `${e2.formItemProps.id}_formItem`,
        o2.component
      );
    };
    return (o2, g2) => {
      var t2;
      return e2.hasFormItem ? (openBlock(), createBlock(unref(p2), mergeProps({ key: 0 }, e2.formItemProps, {
        class: { "epic-hidden": (t2 = e2.formItemProps.props) == null ? void 0 : t2.hidden },
        onVnodeMounted: s2
      }), {
        default: withCtx(() => [
          renderSlot(o2.$slots, "default")
        ]),
        _: 3
      }, 16, ["class"])) : renderSlot(o2.$slots, "default", { key: 1 });
    };
  }
});
const i$3 = Symbol("builderDisabled");
function t$1(e2) {
  provide(i$3, e2);
}
function b$1() {
  return inject(
    i$3,
    computed(() => false)
  );
}
const o$1 = Symbol("builderContext");
function i$2() {
  return inject(o$1, {
    fieldStateMap: computed(() => ({})),
    slots: {}
  });
}
const i$1 = Symbol("fieldPathPrefix");
function f$2() {
  return inject(i$1, null);
}
const o = Symbol("nodeAttrs");
function f$1() {
  return { formData: inject(s$2, reactive({})) };
}
const Oe = /* @__PURE__ */ defineComponent({
  name: "EpNode",
  __name: "node",
  props: {
    componentSchema: {},
    isProperty: { type: Boolean, default: false },
    modelValue: { default: void 0 },
    ruleField: { default: () => [] },
    showHiddenItems: { type: Boolean, default: false }
  },
  emits: ["update:modelValue", "change"],
  setup(j, { emit: O }) {
    const a2 = j, w2 = O, U2 = getCurrentInstance(), { formData: d2 } = f$1(), { fieldStateMap: H, slots: W$1 } = i$2(), z2 = b$1(), i2 = t$2(), h2 = f$2(), I = computed(() => h2 ? h2.join(".") : "default"), e2 = reactive(
      m$1(a2.componentSchema, !a2.isProperty)
    ), b2 = computed({
      get: M2,
      set: P
    });
    q2(), watch(
      () => a2.componentSchema,
      (o2) => {
        W(e2, o2, ["children"]) || (g(e2, m$1(o2, false)), q2());
      },
      {
        deep: true
      }
    );
    function M2() {
      return a2.modelValue ?? T(d2, e2.field ?? "");
    }
    function q2() {
      i2.isDesignMode.value && // 判断innerSchema.field的类型，仅在是字符串类型时追加后缀
      // 检查 innerSchema.field 是否为字符串类型
      typeof e2.field == "string" && (e2.field += "-design-mode");
    }
    const g$12 = useAttrs();
    Object.keys(g$12).length > 0 && provide(o, g$12);
    const m2 = shallowRef(null), s2 = ref(null), c2 = ref(null);
    watchEffect(() => {
      var u2;
      const o2 = e2 == null ? void 0 : e2.field, t2 = o2 && ((u2 = H.value) == null ? void 0 : u2[o2]);
      if (!t2) {
        s2.value = null, c2.value = null;
        return;
      }
      const { condition: l2, required: n2, state: r2 } = t2;
      typeof l2 == "function" ? (s2.value = l2(d2) ? r2 : null, c2.value = l2(d2) ? n2 : null) : (s2.value = r2, c2.value = n2);
    });
    const y2 = computed(() => {
      var o2, t2;
      return a2.showHiddenItems && i2.isDesignMode.value || s2.value === "WRITE" ? true : (o2 = e2.props) != null && o2.hidden || s2.value === "HIDE" ? false : typeof e2.show == "boolean" ? e2.show : ((t2 = e2.show) == null ? void 0 : t2.call(e2, { values: d2 })) ?? true;
    }), L = computed(() => {
      var u2, V;
      let o2 = y2.value && ((u2 = e2.rules) == null ? void 0 : u2.map((p2) => {
        var A2;
        const v2 = { ...p2 };
        return v2.required !== void 0 && (v2.required = c2.value ?? ((A2 = e2.props) == null ? void 0 : A2.required) ?? v2.required), p2.validator && (v2.validator = i2.funcs.value[p2.validator]), v2;
      }));
      const t2 = c2.value === true || ((V = e2.props) == null ? void 0 : V.required), l2 = Array.isArray(o2) && o2.some((p2) => p2.required !== void 0);
      if (t2 && !l2) {
        const p2 = {
          message: "必填项",
          required: true,
          trigger: ["change", "blur"],
          type: "string"
        };
        o2 ? o2.push(p2) : o2 = [p2];
      }
      let n2 = e2.field;
      a2.ruleField && a2.ruleField.length > 0 ? n2 = a2.ruleField : h2 && e2.field && (n2 = m$1(h2), n2.push(e2.field));
      const r2 = {
        ...e2,
        ...g$12,
        field: n2,
        rule: o2,
        rules: o2
      };
      return r2.children && delete r2.children, r2;
    }), D = computed(() => Me.component.getComponentConfigByType(e2.type) ?? null), E2 = computed(() => {
      var l2, n2, r2;
      const o2 = ((l2 = D.value) == null ? void 0 : l2.bindModel) ?? "modelValue", t2 = {};
      return i2.isDesignMode.value || e2.on && Object.keys(e2.on).forEach((u2) => {
        t2[`on${c$3(u2)}`] = (...V) => i2.doActions(
          e2.on[u2],
          I.value,
          ...V
        );
      }), {
        ...a2,
        ...g$12,
        ...e2.props,
        bindModel: o2,
        disabled: s2.value !== "WRITE" && (s2.value === "DISABLED" || z2.value || ((n2 = e2.props) == null ? void 0 : n2.disabled)),
        hidden: !y2.value,
        readonly: s2.value !== "WRITE" && (s2.value === "READ" || ((r2 = e2.props) == null ? void 0 : r2.readonly)),
        ...t2
      };
    });
    function B(o2) {
      y2.value && (o2 ? i2.mountMonitor.pop : i2.mountMonitor.push)(
        e2.id
      );
      const t2 = (o2 == null ? void 0 : o2.component) ?? U2;
      !e2.id || !t2 || (t2.exposed ?? (t2.exposed = {}), e2.input && (t2.exposed.setValue = P, t2.exposed.getValue = M2), t2.exposed.schema = e2, t2.exposed.setAttr = (l2, n2) => (e2.props ?? (e2.props = {}), e2.props[l2] = n2), t2.exposed.getAttr = (l2) => {
        var n2;
        return (n2 = e2.props) == null ? void 0 : n2[l2];
      }, i2.addComponentInstance(e2.id, t2, I.value));
    }
    function J2() {
      var o2;
      e2.id && (i2.removeComponentInstance(e2.id, I.value), (o2 = D.value) != null && o2.defaultSchema.input && e2.noFormItem !== true && i2.removeComponentInstance(`${e2.id}_formItem`));
    }
    async function K2() {
      var t2, l2, n2;
      if (((t2 = e2.props) == null ? void 0 : t2.defaultValue) !== void 0) {
        const r2 = i2.isDesignMode.value ? (l2 = e2.props) == null ? void 0 : l2.defaultValue : d2[e2.field] ?? ((n2 = e2.props) == null ? void 0 : n2.defaultValue);
        P(m$1(r2), true);
      }
      if (await Me.hook.execute("nodeRender", e2), e2.type === "slot") {
        const r2 = e2.slotName;
        if (!r2) return;
        m2.value = defineComponent({
          setup() {
            return () => renderSlot(W$1, r2, {
              componentSchema: e2,
              model: d2
            });
          }
        });
        return;
      }
      const o2 = Me.component.get(e2.type);
      if (!o2) {
        console.error(`组件${e2.type}未注册`), i2.mountMonitor.pop(e2.id);
        return;
      }
      if (typeof o2 == "function") {
        const r2 = await o2();
        m2.value = r2.default ?? r2;
      } else
        m2.value = o2;
    }
    function P(o2, t2) {
      const l2 = M2();
      o2 !== l2 && (e2.field && (q$1(d2, e2.field, o2), t2 || i2.hook.execute("formChange", {
        field: e2.field,
        formData: d2,
        value: o2
      })), w2("update:modelValue", o2), w2("change", o2));
    }
    let _ = null;
    return watch(
      () => e2,
      (o2) => {
        const t2 = JSON.stringify({ ...o2, children: void 0 });
        if (t2 === _)
          return false;
        _ = t2, K2();
      },
      {
        deep: true,
        immediate: true
      }
    ), B(), onBeforeUnmount(J2), (o2, t2) => {
      var n2;
      const l2 = resolveComponent("EpNode");
      return m2.value && y2.value ? (openBlock(), createBlock(x$1, {
        key: 0,
        "has-form-item": e2.noFormItem !== true && ((n2 = D.value) == null ? void 0 : n2.defaultSchema.input),
        "form-item-props": L.value
      }, {
        default: withCtx(() => {
          var r2;
          return [
            (openBlock(), createBlock(resolveDynamicComponent(m2.value), mergeProps({ ...E2.value }, {
              [E2.value.bindModel]: b2.value,
              ["onUpdate:" + E2.value.bindModel]: t2[0] || (t2[0] = (u2) => b2.value = u2),
              model: unref(d2),
              class: { "epic-hidden": (r2 = e2.props) == null ? void 0 : r2.hidden },
              onVnodeMounted: B
            }), {
              node: withCtx((u2) => [
                createVNode(l2, normalizeProps(guardReactiveProps(u2)), null, 16)
              ]),
              "edit-node": withCtx(() => [
                renderSlot(o2.$slots, "edit-node")
              ]),
              _: 3
            }, 16, ["model", "class"]))
          ];
        }),
        _: 3
      }, 8, ["has-form-item", "form-item-props"])) : createCommentVNode("", true);
    };
  }
});
const t = Symbol("designerContext");
function r() {
  const e2 = inject(t);
  if (!e2)
    throw new Error(
      "useDesignerContext must be used within a Designer component"
    );
  return e2;
}
const n$2 = Symbol("EventBusContext");
const c$2 = /* @__PURE__ */ new Map();
function y(h2 = "root") {
  const p2 = (o2) => {
    if (!c$2.has(o2)) {
      const t2 = /* @__PURE__ */ new Map(), e2 = /* @__PURE__ */ new Map(), n2 = 10, l2 = {
        // 清空通道
        clear() {
          t2.clear(), e2.clear();
        },
        // 触发事件
        emit(s2, ...r2) {
          e2.has(s2) || e2.set(s2, []);
          const a2 = e2.get(s2);
          a2.push({ args: r2, timestamp: Date.now() }), a2.length > n2 && a2.shift(), t2.has(s2) && t2.get(s2).forEach((m2) => {
            try {
              m2(...r2);
            } catch (M2) {
              console.error(`事件 "${s2}" 处理错误:`, M2);
            }
          });
        },
        // 取消监听
        off(s2, r2) {
          t2.has(s2) && t2.get(s2).delete(r2);
        },
        // 监听事件
        on(s2, r2) {
          if (t2.has(s2) || t2.set(s2, /* @__PURE__ */ new Set()), t2.get(s2).add(r2), e2.has(s2) && e2.get(s2).length > 0) {
            const a2 = e2.get(s2)[e2.get(s2).length - 1];
            try {
              r2(...a2.args);
            } catch (m2) {
              console.error(`缓存事件 "${s2}" 处理错误:`, m2);
            }
          }
          return () => {
            this.off(s2, r2);
          };
        }
      };
      c$2.set(o2, l2);
    }
    return c$2.get(o2);
  }, i2 = p2(h2), f2 = p2("root"), C2 = (o2, ...t2) => {
    i2.emit(o2, ...t2);
  }, L = (o2, ...t2) => {
    f2.emit(o2, ...t2);
  }, w2 = (o2, t2) => {
    i2.off(o2, t2);
  }, B = (o2, t2) => {
    f2.off(o2, t2);
  }, u2 = () => {
    i2.clear(), c$2.delete(h2);
  }, g2 = {
    clear: u2,
    emit: C2,
    emitRoot: L,
    off: w2,
    offRoot: B,
    on: (o2, t2) => {
      const e2 = i2.on(o2, t2);
      return onUnmounted(() => {
        var n2;
        e2(), c$2.has(h2) && ([...((n2 = i2.listeners) == null ? void 0 : n2.values()) || []].some(
          (s2) => s2.size > 0
        ) || u2());
      }), e2;
    },
    onRoot: (o2, t2) => {
      const e2 = f2.on(o2, t2);
      return onUnmounted(() => {
        var n2;
        e2(), c$2.has("root") && ([...((n2 = f2.listeners) == null ? void 0 : n2.values()) || []].some(
          (s2) => s2.size > 0
        ) || u2());
      }), e2;
    }
  };
  return provide(n$2, g2), g2;
}
const e$3 = {
  component: async () => await __vitePreload(() => import("./index.vue-Dg4VKSyX.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0),
  config: {},
  defaultSchema: {
    input: true,
    label: "数据字段",
    type: "EpField"
  }
};
const e$2 = {
  bindModel: "model-value",
  component: async () => await __vitePreload(() => import("./index.vue-Db_MANtB.js").then((n2) => n2.i), true ? __vite__mapDeps([5,1,2,3,4,6,7]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "monacoEditor"
      }
    ]
  },
  defaultSchema: {
    field: "monacoEditor",
    icon: "epic-icon-write",
    input: true,
    label: "代码编辑器",
    type: "monacoEditor"
  }
};
const e$1 = {
  component: async () => await __vitePreload(() => import("./index.vue-CbhhBIAB.js"), true ? __vite__mapDeps([8,2]) : void 0),
  config: {
    attribute: [
      {
        field: "props.name",
        label: "页面名称",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      }
    ]
  },
  defaultSchema: {
    label: "页面",
    props: {},
    type: "page",
    children: []
  }
};
function d$1(o2) {
  o2.component.register(e$1);
}
function x(o2) {
  o2.component.add(
    "EInputSize",
    async () => await __vitePreload(() => import("./index.vue-Cv_qtV9p.js"), true ? __vite__mapDeps([9,1,2,3,4]) : void 0)
  ), o2.component.add(
    "EColEditor",
    async () => await __vitePreload(() => import("./index.vue-DEsQGgFI.js"), true ? __vite__mapDeps([10,11,2,1,3,4,12,13]) : void 0)
  ), o2.component.add(
    "EActionEditor",
    async () => await __vitePreload(() => import("./index.vue-C5Awo9aH.js"), true ? __vite__mapDeps([14,1,2,3,4,12,13]) : void 0)
  ), o2.component.add(
    "epActionModal",
    async () => await __vitePreload(() => import("./index.vue-xW2CsOc2.js"), true ? __vite__mapDeps([15,2,1,3,4,12,16,13]) : void 0)
  ), o2.component.add(
    "ERuleEditor",
    async () => await __vitePreload(() => import("./index.vue-BZP98p21.js"), true ? __vite__mapDeps([17,1,2,3,4,12,13]) : void 0)
  ), o2.component.add(
    "ETabPaneEditor",
    async () => await __vitePreload(() => import("./index.vue-BkXpv9AE.js"), true ? __vite__mapDeps([18,1,2,3,4]) : void 0)
  ), o2.component.add(
    "EOptionsEditor",
    async () => await __vitePreload(() => import("./index.vue-C6OKh2vr.js"), true ? __vite__mapDeps([19,2,1,3,4,6,12,13]) : void 0)
  ), o2.component.add("EpicNode", Oe);
  const t2 = [e$2, e$3];
  d$1(o2), t2.forEach((m2) => {
    o2.component.register(m2);
  });
}
var b = Object.defineProperty;
var N = (n2, r2, e2) => r2 in n2 ? b(n2, r2, { enumerable: true, configurable: true, writable: true, value: e2 }) : n2[r2] = e2;
var h = (n2, r2, e2) => N(n2, r2 + "", e2);
const f = {
  ABS: (n2) => Math.abs(n2),
  AVERAGE: (...n2) => f.SUM(...n2) / (n2.length || 1),
  IF: (n2, r2, e2) => n2 ? r2 : e2,
  MAX: (...n2) => Math.max(...n2),
  MIN: (...n2) => Math.min(...n2),
  // 你可以继续扩展，例如农业常用的：亩转平方米
  MU_TO_SQM: (n2) => n2 * 666.67,
  SUM: (...n2) => n2.reduce((r2, e2) => (Number(r2) || 0) + (Number(e2) || 0), 0)
};
class d {
  constructor(r2 = {}) {
    h(this, "context");
    this.context = r2;
  }
  /**
   * 执行主入口
   * @param expression 表达式字符串
   * @param runtimeContext 运行时实时数据（合并构造函数中的 context）
   */
  calculate(r2, e2 = {}) {
    if (!r2 || typeof r2 != "string") return null;
    const t2 = {
      event: { ...this.context.event, ...e2.event },
      formData: { ...this.context.formData, ...e2.formData },
      vars: { ...this.context.vars, ...e2.vars }
    };
    try {
      const s2 = c$4(r2);
      return this._execute(s2, t2);
    } catch (s2) {
      return console.error("[Epic: 公式解析错误]", s2), null;
    }
  }
  /**
   * 运算符实现
   */
  _applyOperator(r2, e2, t2) {
    switch (r2) {
      case "!=":
      case "!==":
        return e2 !== t2;
      case "*":
        return e2 * t2;
      case "+":
        return (Number(e2) || 0) + (Number(t2) || 0);
      case "-":
        return e2 - t2;
      case "/":
        return t2 === 0 ? 0 : e2 / t2;
      case "<":
        return e2 < t2;
      case "<=":
        return e2 <= t2;
      case "==":
      case "===":
        return e2 === t2;
      case ">":
        return e2 > t2;
      case ">=":
        return e2 >= t2;
      default:
        return 0;
    }
  }
  /**
   * 递归解析 AST 节点
   */
  _execute(r2, e2) {
    switch (r2.type) {
      // 3. 基础运算符: +, -, *, /
      case "BinaryExpression": {
        const t2 = r2, s2 = this._execute(t2.left, e2), a2 = this._execute(t2.right, e2);
        return this._applyOperator(t2.operator, s2, a2);
      }
      // 4. 函数调用: SUM(...)
      case "CallExpression": {
        const t2 = r2, a2 = t2.callee.name.toUpperCase(), i2 = t2.arguments.map((u2) => this._execute(u2, e2)), o2 = f[a2];
        return o2 ? o2(...i2) : (console.warn(`Function not found: ${a2}`), 0);
      }
      // 常量: 123, "abc"
      case "Literal":
        return r2.value;
      // 逻辑表达式: &&, ||
      case "LogicalExpression": {
        const t2 = r2, s2 = this._execute(t2.left, e2), a2 = this._execute(t2.right, e2);
        return t2.operator === "&&" ? s2 && a2 : s2 || a2;
      }
      // 带前缀的变量: $formData.qty 或 $formData.user.address.city
      case "MemberExpression": {
        const t2 = r2, s2 = t2.property, a2 = s2.name || s2.value, i2 = {
          $event: e2.event || {},
          $formData: e2.formData || {},
          $vars: e2.vars || {}
        };
        let o2 = t2.object;
        const u2 = [a2];
        let l2 = "";
        for (; o2; )
          if (o2.type === "Identifier") {
            l2 = o2.name;
            break;
          } else if (o2.type === "MemberExpression") {
            const p2 = o2, m2 = p2.property, y2 = m2.name || m2.value;
            u2.unshift(y2), o2 = p2.object;
          } else
            break;
        let c2 = i2[l2] || {};
        for (const p2 of u2) {
          if (c2 === null) {
            c2 = 0;
            break;
          }
          c2 = c2[p2];
        }
        return c2;
      }
      // 5. 一元运算符: -5, !true
      case "UnaryExpression": {
        const t2 = r2, s2 = this._execute(t2.argument, e2);
        return t2.operator === "-" ? -s2 : s2;
      }
      default:
        return console.warn(`Unsupported node type: ${r2.type}`), 0;
    }
  }
}
function c$1() {
  const n2 = ref([]), t2 = computed(() => n2.value.length === 0);
  function u2(e2) {
    n2.value.push(e2);
  }
  function o2(e2) {
    n2.value = n2.value.filter((l2) => l2 !== e2);
  }
  function i2() {
    n2.value = [];
  }
  return {
    isAllMounted: t2,
    pendingIds: n2,
    pop: o2,
    push: u2,
    reset: i2
  };
}
const n$1 = {
  mobile: "mobile",
  pad: "tablet",
  pc: "desktop"
};
function c(e2) {
  var o2;
  if ((o2 = e2.canvas) != null && o2.mode && e2.canvas.mode in n$1) {
    const t2 = n$1[e2.canvas.mode];
    return {
      ...e2,
      canvas: {
        ...e2.canvas,
        mode: t2
      }
    };
  }
  return e2;
}
const m = {
  script: `const { defineExpose, find } = epic;
  
  function test (){
      console.log('test')
  }
  
  // 通过defineExpose暴露的函数或者属性
  defineExpose({
   test
  })`
};
function C() {
  const e2 = reactive({
    schemas: [],
    script: m.script
  });
  function o2(t2) {
    const i2 = c(t2);
    g(e2, m$1(i2));
  }
  return {
    pageSchema: e2,
    setPageSchema: o2
  };
}
const a = "default";
function ce$1() {
  const w2 = new d(), i2 = ref({}), d$12 = ref({}), h2 = ref(false), b2 = ref([]), p2 = reactive({}), x2 = c$1(), { pageSchema: l2, setPageSchema: k } = C(), y2 = i$4();
  function m2(e2, o2 = "id", t2 = a) {
    const n2 = M2(e2, o2, t2);
    return (n2 == null ? void 0 : n2.exposed) ?? null;
  }
  function E2(e2, o2 = "id", t2 = a) {
    return g2(e2, o2, t2).map((c2) => c2.exposed);
  }
  function M2(e2, o2 = "id", t2 = a) {
    var c2, r2;
    if (o2 === "id")
      return ((c2 = i2.value[e2]) == null ? void 0 : c2[t2]) ?? null;
    const n2 = u(
      l2.schemas,
      (s2) => T(s2, o2) === e2,
      true
    );
    return !n2 || !n2.id ? null : ((r2 = i2.value[n2.id]) == null ? void 0 : r2[t2]) ?? null;
  }
  function g2(e2, o2 = "id", t2 = a) {
    var c2;
    if (o2 === "id") {
      const r2 = (c2 = i2.value[e2]) == null ? void 0 : c2[t2];
      return r2 ? [r2] : [];
    }
    return u(
      l2.schemas,
      (r2) => T(r2, o2) === e2
    ).map((r2) => {
      var s2;
      return (s2 = i2.value[r2.id ?? ""]) == null ? void 0 : s2[t2];
    }).filter(Boolean);
  }
  function P(e2, o2 = "id") {
    return console.warn(
      "[Epic 自定义函数]: `getComponent`方法已废弃，后续版本可能移除该函数，请使用`find`方法"
    ), m2(e2, o2);
  }
  function $(e2, o2, t2 = a) {
    i2.value[e2] || (i2.value[e2] = {}), i2.value[e2][t2] = o2;
  }
  function A2(e2, o2 = a) {
    var t2;
    (t2 = i2.value[e2]) == null || delete t2[o2];
  }
  function I(e2, o2 = false) {
    const t2 = {};
    for (const n2 in Me.publicMethods.methodsMap)
      Object.prototype.hasOwnProperty.call(
        Me.publicMethods.methodsMap,
        n2
      ) && (t2[n2] = Me.publicMethods.methodsMap[n2].handler);
    try {
      new Function(`const epic = this;${e2}`).bind({
        ...t2,
        defineExpose: D,
        find: m2,
        findAll: E2,
        findInstance: M2,
        findInstanceAll: g2,
        getComponent: P,
        pluginManager: Me,
        publicMethods: t2,
        state: Me.global
      })();
    } catch (n2) {
      o2 && console.error("[Epic：自定义函数]异常：", n2);
    }
  }
  function D(e2) {
    e2 && (d$12.value = e2);
  }
  function O(e2, o2 = a, ...t2) {
    if (!e2 || e2.length === 0) {
      console.warn("未提供任何动作");
      return;
    }
    e2.forEach((n2) => {
      let c2 = n2.args ? JSON.parse(n2.args) : t2;
      const r2 = {
        event: t2
      };
      switch (c2 = c2.map((s2) => s2 && typeof s2 == "object" && s2.__isExpression__ ? w2.calculate(s2.content, r2) : s2), n2.type) {
        case "component": {
          j(n2, o2, c2);
          break;
        }
        case "custom": {
          F2(n2, c2);
          break;
        }
        case "public": {
          _(n2, c2);
          break;
        }
        default: {
          console.warn(`未知的动作类型: ${n2.type}`);
          break;
        }
      }
    });
  }
  function _(e2, o2) {
    var t2;
    try {
      (t2 = Me.publicMethods.methodsMap[e2.methodName]) == null || t2.handler(
        ...o2
      );
    } catch (n2) {
      console.error(`[Epic：公共函数(${e2.methodName})]执行异常:`, n2);
    }
  }
  function F2(e2, o2) {
    var t2, n2;
    try {
      (n2 = (t2 = d$12.value)[e2.methodName]) == null || n2.call(t2, ...o2);
    } catch (c2) {
      console.error(`[Epic：自定义函数(${e2.methodName})]执行异常:`, c2);
    }
  }
  function j(e2, o2 = a, t2) {
    const n2 = e2.componentId && m2(e2.componentId, "id", o2);
    if (!n2) {
      console.warn(`[Epic：组件${e2.componentId}]未找到`);
      return;
    }
    try {
      n2[e2.methodName](...t2);
    } catch (c2) {
      console.error(
        `[Epic：组件${e2.componentId}函数(${e2.methodName})]执行异常:`,
        c2
      );
    }
  }
  function N2(e2 = true) {
    h2.value = e2;
  }
  function B(e2) {
    const o2 = u(
      e2,
      () => true
    );
    b2.value = o2.map(
      (t2) => t2.id
    );
  }
  function H(e2, o2 = "default") {
    if (p2[o2]) {
      const n2 = p2[o2];
      return Object.keys(e2).forEach((c2) => {
        n2[c2] = e2[c2];
      }), n2;
    }
    const t2 = reactive(e2);
    return p2[o2] = t2, t2;
  }
  return watchEffect(() => {
    const e2 = l2.script;
    e2 && e2 !== "" && I(e2, !h2.value);
  }), {
    addComponentInstance: $,
    componentInstances: i2,
    defaultComponentIds: b2,
    doActions: O,
    find: m2,
    findAll: E2,
    findInstance: M2,
    findInstanceAll: g2,
    forms: p2,
    funcs: d$12,
    // 兼容处理, 后续版本可能会移除
    getComponentInstance: m2,
    hook: y2,
    isDesignMode: h2,
    mountMonitor: x2,
    pageSchema: l2,
    removeComponentInstance: A2,
    setDefaultComponentIds: B,
    setDesignMode: N2,
    setFormData: H,
    setMethods: I,
    setPageSchema: k
  };
}
function q() {
  const i2 = ref(false), o2 = ce$1(), r2 = ref({});
  function c2() {
    return new Promise((t2) => {
      if (i2.value)
        t2();
      else {
        const a2 = watch(i2, () => {
          a2(), t2();
        });
      }
    });
  }
  async function s2(t2 = "default") {
    var e2;
    await c2();
    const a2 = Object.keys(r2.value || {});
    if (a2.length === 1)
      return r2.value[a2[0]];
    const n2 = (e2 = r2.value) == null ? void 0 : e2[t2];
    if (!n2) throw new Error(`表单 [name=${t2}] 不存在`);
    return n2;
  }
  async function u$1(t2, a2) {
    const n2 = await s2(t2);
    return m$1(await a2(n2));
  }
  async function y2(t2 = "default") {
    return await u$1(t2, (a2) => a2.getData());
  }
  function l2(t2, a2 = "default") {
    var m2, p2, w2;
    const n2 = u(
      o2.pageSchema.schemas,
      (A2) => A2.type === "form"
    );
    n2 && n2.length === 1 && (a2 = n2[0].props.name), o2.setFormData(t2, a2);
    const e2 = (m2 = r2.value) == null ? void 0 : m2[a2];
    ((p2 = e2 == null ? void 0 : e2.clearValidate) == null ? void 0 : p2.call(e2)) ?? ((w2 = e2 == null ? void 0 : e2.restoreValidation) == null || w2.call(e2));
  }
  async function v2(t2 = "default") {
    return await u$1(t2, async (a2) => (await a2.validate(), await a2.getData()));
  }
  async function f2(t2) {
    await c2();
    const a2 = {};
    for (const n2 in r2.value) {
      const e2 = r2.value[n2];
      e2 && (a2[n2] = m$1(await t2(e2)));
    }
    return a2;
  }
  async function h2() {
    return await f2((t2) => t2.getData());
  }
  function D(t2) {
    for (const a2 in t2)
      l2(t2[a2], a2);
  }
  async function F2() {
    return await f2(async (t2) => (await t2.validate(), await t2.getData()));
  }
  function S2() {
    for (const t2 in r2.value) {
      const a2 = r2.value[t2];
      a2 && a2.resetData();
    }
  }
  return {
    formInstances: r2,
    getData: y2,
    getFormInstance: s2,
    getForms: h2,
    pageManager: o2,
    ready: i2,
    resetData: S2,
    setData: l2,
    setForms: D,
    validate: v2,
    validateAll: F2
  };
}
const re = {
  key: 0,
  class: "epic-loading-box"
}, ae = { class: "epic-builder-main ep-scoped" }, ie = { class: "epic-loading-box" }, De = /* @__PURE__ */ defineComponent({
  __name: "builder",
  props: {
    disabled: { type: Boolean },
    fieldStates: {},
    formData: {},
    pageSchema: {}
  },
  emits: ["change", "ready"],
  setup(M2, { expose: S2, emit: b2 }) {
    const i2 = M2, d2 = b2;
    d$1(Me);
    const l2 = Me.component.get("epBuilderSlot"), {
      formInstances: k,
      getData: E2,
      getFormInstance: D,
      getForms: R2,
      pageManager: t2,
      ready: s2,
      resetData: x2,
      setData: u$1,
      setForms: I,
      validate: A2,
      validateAll: F2
    } = q(), f2 = ref(0);
    watch(
      () => i2.pageSchema,
      (e2) => {
        var o2;
        (o2 = e2 == null ? void 0 : e2.schemas) != null && o2.length && (K(e2, true), g(t2.pageSchema, e2), t2.mountMonitor.reset(), f2.value++, s2.value = false);
      },
      {
        deep: true,
        immediate: true
      }
    ), watch(
      () => i2.formData,
      (e2) => {
        e2 && u$1(e2);
      },
      {
        deep: true,
        immediate: true
      }
    ), y(), t$1(computed(() => i2.disabled)), provide(o$1, {
      fieldStateMap: computed(() => {
        var o2;
        const e2 = {};
        return (o2 = i2.fieldStates) == null || o2.forEach((n2) => {
          e2[n2.field] = n2;
        }), e2;
      }),
      slots: useSlots()
    }), g$1(t2), provide(c$5, k);
    function N2() {
      const e2 = watch(
        () => t2.mountMonitor.isAllMounted.value,
        (o2) => {
          o2 && (e2 && e2(), K$1());
        }
      );
    }
    function K$1() {
      s2.value = true, d2("ready", t2), u(t2.pageSchema.schemas, (e2) => {
        var o2;
        return (o2 = e2.on) != null && o2.epicReady && t2.doActions(e2.on.epicReady), false;
      });
    }
    const P = getCurrentInstance();
    return t2.addComponentInstance("builder", P), t2.hook.register("formChange", (e2) => {
      d2("change", e2);
    }), S2({
      getData: E2,
      getFormInstance: D,
      getForms: R2,
      pageManager: t2,
      ready: s2,
      resetData: x2,
      setData: u$1,
      setForms: I,
      validate: A2,
      validateAll: F2
    }), (e2, o2) => !unref(Me).designer.initialized.value || unref(t2).pageSchema.schemas.length === 0 ? (openBlock(), createElementBlock("div", re, [
      createVNode(unref(f$4))
    ])) : (openBlock(), createBlock(Suspense, {
      key: f2.value,
      onResolve: N2
    }, {
      default: withCtx(() => [
        createBaseVNode("div", ae, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(t2).pageSchema.schemas, (n2, V) => (openBlock(), createBlock(unref(Oe), {
            key: V,
            "component-schema": n2
          }, null, 8, ["component-schema"]))), 128)),
          unref(l2) ? (openBlock(), createBlock(resolveDynamicComponent(unref(l2)), { key: 0 })) : createCommentVNode("", true)
        ])
      ]),
      fallback: withCtx(() => [
        createBaseVNode("div", ie, [
          createVNode(unref(f$4))
        ])
      ]),
      _: 1
    }));
  }
});
function i(t2) {
  t2.panel.registerActivitybar({
    component: async () => await __vitePreload(() => import("./index.vue-jSHtWFEw.js"), true ? __vite__mapDeps([20,2,11,1,3,4,6,12,13]) : void 0),
    icon: "icon--epic--extension-outline",
    id: "component_view",
    sort: 100,
    title: "组件"
  }), t2.panel.registerActivitybar({
    component: async () => await __vitePreload(() => import("./index.vue-py4pHuPo.js"), true ? __vite__mapDeps([21,1,2,3,4,12,13]) : void 0),
    icon: "icon--epic--sdk-outline-rounded",
    id: "sound_code_view",
    sort: 200,
    title: "源码"
  }), t2.panel.registerActivitybar({
    component: async () => await __vitePreload(() => import("./outline.vue-B7thSKU7.js"), true ? __vite__mapDeps([22,2,1,3,4,16,12,13]) : void 0),
    icon: "icon--epic--account-tree-outline-rounded",
    id: "outline_view",
    sort: 300,
    title: "大纲"
  });
}
function e(t2) {
  t2.panel.registerRightSidebar({
    component: async () => await __vitePreload(() => import("./attribute.vue-Bs0y0vX-.js"), true ? __vite__mapDeps([23,1,2,3,4,24,12,13]) : void 0),
    id: "attribute_view",
    sort: 100,
    title: "属性"
  }), t2.panel.registerRightSidebar({
    component: async () => await __vitePreload(() => import("./style.vue-BNVhBFXj.js"), true ? __vite__mapDeps([25,1,2,3,4,24,12,13]) : void 0),
    id: "style_view",
    sort: 200,
    title: "样式"
  }), t2.panel.registerRightSidebar({
    component: async () => await __vitePreload(() => import("./event.vue-dtTL8vJm.js"), true ? __vite__mapDeps([26,1,2,3,4,12,13]) : void 0),
    id: "event_view",
    sort: 300,
    title: "事件"
  });
}
function s$1(t2) {
  i(t2), e(t2), x(t2);
}
function F(f2, o2, p2) {
  const u2 = ref(null);
  function x2(r2) {
    return r2 != null && r2.id ? (u2.value = m$1(r2), true) : false;
  }
  function h2(r2) {
    if (!u2.value) return false;
    const n2 = U$1(
      f2.schemas,
      r2 ?? "root"
    );
    if (!n2) return false;
    const { index: i2, list: t2 } = n2, a2 = M(u2.value);
    return t2.splice(i2 + 1, 0, a2), o2(a2), p2("粘贴组件"), true;
  }
  function b2(r2) {
    const n2 = U$1(
      f2.schemas,
      r2 ?? "root"
    );
    if (!n2) return false;
    const { index: i2, schema: t2, list: a2 } = n2, s2 = M(t2);
    return a2.splice(i2 + 1, 0, s2), o2(s2), p2("复制组件"), true;
  }
  function v2(r2) {
    if (!(r2 != null && r2.id)) return false;
    u2.value = m$1(r2);
    const n2 = U$1(f2.schemas, r2.id);
    if (!n2) return false;
    const { index: i2, list: t2 } = n2;
    return t2.splice(i2, 1), i2 === t2.length ? o2(t2[i2 - 1]) : o2(t2[i2]), p2("剪切组件"), true;
  }
  return {
    clipboardNode: u2,
    copy: x2,
    cut: v2,
    duplicate: b2,
    paste: h2
  };
}
function n(t2, u2) {
  let e2 = null;
  return (...i2) => {
    e2 && clearTimeout(e2), e2 = setTimeout(() => {
      t2(...i2);
    }, u2);
  };
}
function X(c2, d2, v2) {
  const o2 = ref([]), u2 = ref([]), t2 = ref(null), p2 = 60, m2 = 200, n$12 = (e2) => {
    try {
      const r2 = JSON.parse(e2.pageSchema);
      g(c2, r2);
      const l2 = e2.selectedId ? J(c2.schemas, e2.selectedId) : void 0;
      v2(l2 ?? void 0);
    } catch (r2) {
      console.error("解析历史记录失败:", r2);
    }
  }, s2 = (e2) => {
    var r2;
    return {
      pageSchema: JSON.stringify(c2),
      selectedId: (r2 = d2.selectedNode) == null ? void 0 : r2.id,
      timestamp: Date.now(),
      type: e2
    };
  }, f2 = n(
    a2,
    m2
  );
  function R2(e2 = "插入组件", r2 = false) {
    var l2;
    if (e2 === "加载数据" && ((l2 = t2.value) == null ? void 0 : l2.type) === "初始化") {
      t2.value = s2(e2);
      return;
    }
    if (r2) {
      a2(e2);
      return;
    }
    f2(e2);
  }
  function a2(e2) {
    t2.value !== null && (o2.value.push(t2.value), u2.value = []), t2.value = s2(e2), o2.value.length > p2 && o2.value.shift();
  }
  function g$12() {
    if (o2.value.length === 0)
      return false;
    const e2 = o2.value.pop();
    return t2.value !== null && u2.value.push(t2.value), t2.value = e2, n$12(e2), true;
  }
  function h2() {
    if (u2.value.length === 0)
      return false;
    const e2 = u2.value.pop();
    return t2.value !== null && o2.value.push(t2.value), t2.value = e2, n$12(e2), true;
  }
  function C2() {
    o2.value = [], u2.value = [], t2.value = null;
  }
  return {
    currentRecord: t2,
    exportHistory: () => ({
      currentRecord: t2.value,
      recordList: [...o2.value],
      undoList: [...u2.value]
    }),
    getRedoCount: () => u2.value.length,
    getUndoCount: () => o2.value.length,
    importHistory: (e2) => {
      o2.value = [...e2.recordList], u2.value = [...e2.undoList], t2.value = e2.currentRecord, e2.currentRecord && n$12(e2.currentRecord);
    },
    previewHistory: (e2) => {
      const r2 = t2.value;
      return n$12(e2), () => {
        r2 && n$12(r2);
      };
    },
    push: R2,
    recordList: o2,
    redo: h2,
    reset: C2,
    undo: g$12,
    undoList: u2
  };
}
let s = {
  schemas: [
    {
      id: "root",
      label: "页面",
      props: {
        style: {
          padding: "16px"
        }
      },
      type: "page",
      children: []
    }
  ],
  script: `const { defineExpose, find } = epic;

function test (){
    console.log('test')
}

// 通过defineExpose暴露的函数或者属性
defineExpose({
 test
})`
};
function Z(r2, h2) {
  const g$12 = ref(false), a2 = ce$1(), t2 = a2.pageSchema, i2 = reactive({
    disabledHover: false,
    hoverNode: null,
    matched: [],
    selectedNode: null
  }), l2 = X(t2, i2, c2), { duplicate: b2 } = F(
    t2,
    c2,
    (e2) => l2.push(e2)
  ), v2 = {
    desktop: {},
    mobile: {
      mode: "mobile",
      width: "390px"
    },
    tablet: {
      mode: "tablet",
      width: "780px"
    }
  };
  watchEffect(() => {
    r2.defaultSchema ? s = r2.defaultSchema : r2.formMode && (s.schemas = Me.designer.formSchema, Me.component.hide("form")), r2.formMode || Me.component.show("form");
    const e2 = r2.canvasMode ?? "desktop";
    t2.canvas = {
      mode: e2,
      ...v2[e2],
      ...s.canvas
    }, N2(), a2.setDefaultComponentIds(s.schemas);
  }), a2.setDesignMode();
  function N2() {
    if (!r2.formMode || !r2.tableJson) return;
    const e2 = r2.tableJson.find(
      (n2) => n2.tableType === "parent"
    );
    if (!e2) return;
    const o2 = u(
      t2.schemas,
      (n2) => n2.type === "form"
    );
    o2.length === 1 && (o2[0].props.name = e2.tableName);
  }
  function S2() {
    var e2;
    return b2((e2 = i2.selectedNode) == null ? void 0 : e2.id);
  }
  function M2() {
    var f2;
    if (!((f2 = i2.selectedNode) != null && f2.id) || i2.selectedNode.id === t2.schemas[0].id)
      return;
    const e2 = U$1(t2.schemas, i2.selectedNode.id);
    if (!e2) return false;
    let { index: o2, list: n2 } = e2;
    n2.splice(o2, 1), o2 === n2.length && o2--, c2(n2[o2]), l2.push("删除组件");
  }
  function c2(e2) {
    if (e2 || (e2 = t2.schemas[0]), m2(e2)) {
      const n2 = z(
        a2.pageSchema.schemas,
        (e2 == null ? void 0 : e2.id) || ""
      ), f2 = n2.length - 2;
      for (let d2 = f2; d2 >= 0; d2--)
        if (!m2(n2[d2])) {
          e2 = n2[d2];
          break;
        }
    }
    const o2 = J(t2.schemas, (e2 == null ? void 0 : e2.id) || "");
    i2.matched = z(
      t2.schemas,
      (o2 == null ? void 0 : o2.id) || ""
    ), i2.selectedNode = o2;
  }
  function m2(e2) {
    var o2;
    return ((o2 = e2.status) == null ? void 0 : o2.lock) || Me.component.getLocked(e2.type);
  }
  function x2(e2 = null) {
    var o2;
    if (!e2 || i2.disabledHover)
      return i2.hoverNode = null, false;
    if (m2(e2)) {
      const n2 = z(
        a2.pageSchema.schemas,
        (e2 == null ? void 0 : e2.id) || ""
      ), f2 = n2.length - 2;
      for (let d2 = f2; d2 >= 0; d2--)
        if (!m2(n2[d2])) {
          e2 = n2[d2];
          break;
        }
    }
    if ((e2 == null ? void 0 : e2.id) === ((o2 = i2.hoverNode) == null ? void 0 : o2.id))
      return false;
    i2.hoverNode = e2;
  }
  function y2() {
    W(t2.schemas, s.schemas) && t2.script === s.script || (g(t2.schemas, s.schemas), t2.script = s.script, c2(t2.schemas[0]), l2.push("重置操作"), h2("reset", t2));
  }
  function k() {
    t2.schemas = m$1(s.schemas), c2(t2.schemas[0]), l2.push("初始化");
  }
  return k(), {
    handleDelete: M2,
    handleDuplicate: S2,
    pageManager: a2,
    pageSchema: t2,
    ready: g$12,
    reset: y2,
    revoke: l2,
    setHoverNode: x2,
    setSelectedNode: c2,
    state: i2
  };
}
function A(m2) {
  let c2 = document;
  const { emit: p2, handleDelete: f2, pageSchema: d2, revoke: s2, setSelectedNode: k, state: o2 } = m2, { copy: y2, cut: E2, duplicate: b2, paste: N2 } = F(
    d2,
    k,
    (e2) => s2.push(e2)
  ), v2 = () => {
    const e2 = document.activeElement;
    return !!(e2 instanceof HTMLInputElement || e2 instanceof HTMLTextAreaElement || e2 instanceof HTMLElement && e2.isContentEditable || (e2 == null ? void 0 : e2.closest(".monaco-editor")));
  };
  let n2 = 0;
  const w2 = 50, i2 = (e2) => {
    var l2, u2;
    const t2 = Date.now();
    if (t2 - n2 < w2 || v2())
      return;
    const r2 = e2.key.toLowerCase();
    if ((r2 === "delete" || r2 === "backspace") && o2.selectedNode) {
      e2.preventDefault(), f2(), n2 = t2;
      return;
    }
    if (!(!e2.ctrlKey && !e2.metaKey))
      switch (["c", "d", "s", "v", "x", "y", "z"].includes(r2) && e2.preventDefault(), r2) {
        case "c": {
          o2.selectedNode && (y2(o2.selectedNode), n2 = t2);
          break;
        }
        case "d": {
          o2.selectedNode && (b2((l2 = o2.selectedNode) == null ? void 0 : l2.id), n2 = t2);
          break;
        }
        case "s": {
          p2("save", d2), n2 = t2;
          break;
        }
        case "v": {
          N2((u2 = o2.selectedNode) == null ? void 0 : u2.id), n2 = t2;
          break;
        }
        case "x": {
          o2.selectedNode && (E2(o2.selectedNode), n2 = t2);
          break;
        }
        case "y": {
          s2.redo(), n2 = t2;
          break;
        }
        case "z": {
          e2.shiftKey ? s2.redo() : s2.undo(), n2 = t2;
          break;
        }
      }
  }, a2 = () => {
    c2.removeEventListener("keydown", i2, { capture: true });
  }, T2 = (e2) => {
    a2(), c2 = e2, c2.addEventListener("keydown", i2, { capture: true });
  };
  return onUnmounted(a2), {
    cleanup: a2,
    setTarget: T2
  };
}
const R = { class: "min-w-750px translate-y-0px h-full rounded" }, U = { class: "h-full rounded" }, Q = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    hideConfirm: { type: Boolean },
    width: { default: "900px" }
  },
  setup(s2, { expose: y2 }) {
    const C2 = s2, _ = Me.component.get("monacoEditor"), d2 = Me.component.get("modal"), f2 = ref(null), l2 = ref(false), r$1 = ref(false), i2 = ref({}), { pageSchema: c2 } = r(), p2 = ref(null), u$1 = computed(() => {
      const o2 = u(
        c2.schemas,
        (e2) => {
          var t2;
          return e2.type.includes("form") && ((t2 = e2.props) == null ? void 0 : t2.name);
        }
      ).map((e2) => {
        var t2;
        return (t2 = e2.props) == null ? void 0 : t2.name;
      });
      return [...new Set(o2)];
    });
    function v2() {
      r$1.value = false;
    }
    function w2() {
      l2.value = false;
    }
    function N2() {
      l2.value = true;
    }
    async function b2() {
      if (!u$1.value.length) {
        Me.global.$message.error("缺少表单组件!");
        return;
      }
      try {
        let o2 = {};
        for (const e2 of u$1.value)
          o2[`${e2}`] = await p2.value.validate(e2);
        u$1.value.length === 1 && u$1.value[0] === "default" && (o2 = o2.default), i2.value = JSON.stringify(o2, null, 2), nextTick(() => {
          var e2;
          (e2 = f2.value) == null || e2.setValue(i2.value);
        }), r$1.value = true;
      } catch (o2) {
        console.error(o2);
      }
    }
    return y2({
      handleOpen: N2
    }), (o2, e2) => (openBlock(), createBlock(unref(d2), {
      modelValue: l2.value,
      "onUpdate:modelValue": e2[1] || (e2[1] = (t2) => l2.value = t2),
      title: "预览",
      width: s2.width,
      "hide-confirm": C2.hideConfirm,
      "ok-text": "表单数据",
      onClose: w2,
      onOk: b2
    }, {
      default: withCtx(() => [
        createBaseVNode("div", R, [
          l2.value ? (openBlock(), createBlock(unref(De), {
            key: 0,
            ref_key: "kb",
            ref: p2,
            "page-schema": unref(c2)
          }, null, 8, ["page-schema"])) : createCommentVNode("", true),
          createVNode(unref(d2), {
            modelValue: r$1.value,
            "onUpdate:modelValue": e2[0] || (e2[0] = (t2) => r$1.value = t2),
            title: "表单数据",
            width: "860px",
            onClose: v2,
            onOk: v2
          }, {
            default: withCtx(() => [
              createBaseVNode("div", U, [
                createVNode(unref(_), {
                  ref_key: "monacoEditorRef",
                  ref: f2,
                  "auto-toggle-theme": "",
                  "read-only": "",
                  class: "editor h-full",
                  "model-value": i2.value
                }, null, 8, ["model-value"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "width", "hide-confirm"]));
  }
});
const fe = {
  key: 0,
  class: "epic-loading-box"
}, ce = {
  key: 0,
  class: "epic-header-container"
}, ue = { class: "epic-loading-box" }, Ie = /* @__PURE__ */ defineComponent({
  __name: "designer",
  props: {
    canvasMode: { default: "desktop" },
    defaultSchema: {},
    disabledZoom: { type: Boolean, default: false },
    draggable: { type: Boolean, default: true },
    formMode: { type: Boolean, default: false },
    hiddenHeader: { type: Boolean, default: false },
    hidePreviewConfirm: { type: Boolean },
    lockDefaultSchemaEdit: { type: Boolean, default: false },
    showHiddenItems: { type: Boolean, default: true },
    sourceCodeReadOnly: { type: Boolean },
    tableJson: {},
    title: { default: "EpicDesigner默认项目" }
  },
  emits: [
    "ready",
    "save",
    "reset",
    "imported",
    "toggleDeviceMode"
  ],
  setup(E2, { expose: P, emit: N2 }) {
    const s2 = E2, a2 = N2;
    s$1(Me);
    const T2 = A$1(() => __vitePreload(() => import("./index.vue-C7wheOyM.js"), true ? __vite__mapDeps([27,1,2,3,4,12,13]) : void 0)), I = A$1(
      () => __vitePreload(() => import("./index.vue-B2dkiyA_.js"), true ? __vite__mapDeps([28,1,2,3,4,29,6]) : void 0)
    ), O = A$1(
      () => __vitePreload(() => import("./index.vue-DdsW3zTl.js"), true ? __vite__mapDeps([30,1,2,3,4,29,6,11,12,13]) : void 0)
    ), V = A$1(
      () => __vitePreload(() => import("./index.vue-r9V5gsrb.js"), true ? __vite__mapDeps([31,1,2,3,4,12,13]) : void 0)
    ), k = Me.component.get("epBuilderSlot"), B = ref(null), {
      handleDelete: w2,
      handleDuplicate: Z$1,
      pageManager: m2,
      pageSchema: f2,
      ready: z2,
      reset: D,
      revoke: n2,
      setHoverNode: S2,
      setSelectedNode: c2,
      state: u2
    } = Z(s2, a2), { setTarget: A$2 } = A({
      emit: a2,
      handleDelete: w2,
      pageSchema: f2,
      revoke: n2,
      setSelectedNode: c2,
      state: u2
    }), { disabledZoom: K$1 } = d$2();
    watchEffect(() => {
      K$1.value = s2.disabledZoom;
    }), y(), provide(t, {
      handleDelete: w2,
      handleDuplicate: Z$1,
      handleImported: W2,
      handleToggleDeviceMode: U2,
      pageSchema: f2,
      preview: h2,
      props: s2,
      reset: D,
      revoke: n2,
      save: v2,
      setDisabledHover: G,
      setHoverNode: S2,
      setSelectedNode: c2,
      state: u2
    }), g$1(m2);
    const d2 = ref(null);
    function L() {
      nextTick(() => {
        var e2;
        z2.value = true, d2.value && A$2(d2.value), (e2 = d2.value) == null || e2.addEventListener("wheel", H, {
          passive: false
        }), a2("ready", { pageManager: m2 });
      });
    }
    async function G(e2 = false) {
      u2.disabledHover = e2;
    }
    function J2(e2) {
      K(e2), m2.setPageSchema(e2), c2(), n2.push("加载数据");
    }
    function C2() {
      return m$1(f2);
    }
    function v2() {
      a2("save", C2());
    }
    function U2(e2) {
      a2("toggleDeviceMode", e2);
    }
    function W2(e2) {
      a2("imported", e2);
    }
    function h2() {
      B.value.handleOpen();
    }
    function H(e2) {
      e2.ctrlKey && e2.preventDefault();
    }
    return onUnmounted(() => {
      var e2;
      (e2 = d2.value) == null || e2.removeEventListener("wheel", H);
    }), P({
      exportHistory: n2.exportHistory,
      getData: C2,
      importHistory: n2.importHistory,
      preview: h2,
      reset: D,
      revoke: n2,
      save: v2,
      setData: J2
    }), (e2, b2) => unref(Me).designer.initialized.value ? (openBlock(), createBlock(Suspense, {
      key: 1,
      onResolve: L
    }, {
      default: withCtx(() => [
        createBaseVNode("div", {
          class: "epic-designer-main ep-scoped",
          onMouseover: b2[0] || (b2[0] = (ve) => unref(S2)()),
          ref_key: "designerRef",
          ref: d2,
          tabindex: "0"
        }, [
          s2.hiddenHeader ? createCommentVNode("", true) : (openBlock(), createElementBlock("div", ce, [
            renderSlot(e2.$slots, "header", {}, () => [
              createVNode(unref(T2), {
                onPreview: h2,
                onSave: v2
              }, {
                header: withCtx(() => [
                  renderSlot(e2.$slots, "header-prefix")
                ]),
                prefix: withCtx(() => [
                  renderSlot(e2.$slots, "header-prefix")
                ]),
                title: withCtx(() => [
                  renderSlot(e2.$slots, "header-title")
                ]),
                "right-prefix": withCtx(() => [
                  renderSlot(e2.$slots, "header-right-prefix")
                ]),
                "right-action": withCtx(() => [
                  renderSlot(e2.$slots, "header-right-action")
                ]),
                "right-suffix": withCtx(() => [
                  renderSlot(e2.$slots, "header-right-suffix")
                ]),
                _: 3
              })
            ])
          ])),
          createBaseVNode("div", {
            class: normalizeClass(["epic-split-view-container", { "hidden-header": E2.hiddenHeader }])
          }, [
            createVNode(unref(I)),
            createVNode(unref(O)),
            createVNode(unref(V))
          ], 2),
          createVNode(Q, {
            ref_key: "previewRef",
            ref: B,
            "hide-confirm": s2.hidePreviewConfirm
          }, null, 8, ["hide-confirm"]),
          unref(k) ? (openBlock(), createBlock(resolveDynamicComponent(unref(k)), { key: 1 })) : createCommentVNode("", true)
        ], 544)
      ]),
      fallback: withCtx(() => [
        createBaseVNode("div", ue, [
          createVNode(unref(p$1))
        ])
      ]),
      _: 3
    })) : (openBlock(), createElementBlock("div", fe, [
      createVNode(unref(p$1))
    ]));
  }
});
const _hoisted_1 = { class: "page-container" };
const _sfc_main = {
  __name: "form-designer",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(unref(Ie), { class: "designer" })
      ]);
    };
  }
};
const formDesigner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-55a18a13"]]);
const formDesigner$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: formDesigner
}, Symbol.toStringTag, { value: "Module" }));
export {
  E,
  Oe as O,
  S,
  useElementSize as a,
  useResizeObserver as b,
  useStorage as c,
  d$2 as d,
  useVModel as e,
  formDesigner$1 as f,
  h$1 as h,
  n,
  o,
  r,
  useClipboard as u,
  v,
  watchOnce as w
};
