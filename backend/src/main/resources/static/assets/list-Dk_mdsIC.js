import { aV as useI18n, aU as useRouter, m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, V as withDirectives, ap as vModelText, ao as withKeys, aY as vModelSelect, F as Fragment, ab as renderList, aW as createStaticVNode, R as normalizeClass, a9 as withModifiers, X as createCommentVNode, r as ref, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { aq as ElMessageBox, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { a as getTemplateList, c as createContractFromTemplate, d as deleteTemplate } from "./index-BpTpkABj.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-B_xaox_r.js";
const _hoisted_1 = { class: "templates-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "filter-bar" };
const _hoisted_7 = { class: "search-wrapper" };
const _hoisted_8 = ["placeholder"];
const _hoisted_9 = { class: "filter-group" };
const _hoisted_10 = { value: "" };
const _hoisted_11 = { value: "采购合同" };
const _hoisted_12 = { value: "服务合同" };
const _hoisted_13 = { value: "租赁合同" };
const _hoisted_14 = { value: "劳动合同" };
const _hoisted_15 = { value: "其他合同" };
const _hoisted_16 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_17 = {
  key: 1,
  class: "templates-grid"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "card-body" };
const _hoisted_20 = { class: "template-category" };
const _hoisted_21 = { class: "template-name" };
const _hoisted_22 = { class: "template-desc" };
const _hoisted_23 = { class: "card-footer" };
const _hoisted_24 = { class: "template-updated" };
const _hoisted_25 = ["onClick", "title"];
const _hoisted_26 = ["onClick", "title"];
const _hoisted_27 = ["onClick", "title"];
const _hoisted_28 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_29 = {
  key: 2,
  class: "pagination"
};
const _hoisted_30 = { class: "pagination-info" };
const _hoisted_31 = { class: "pagination-controls" };
const _hoisted_32 = ["disabled"];
const _hoisted_33 = { class: "page-num" };
const _hoisted_34 = ["disabled"];
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const loading = ref(false);
    const searchKeyword = ref("");
    const filterCategory = ref("");
    const templateList = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(12);
    const total = ref(0);
    const mockTemplates = computed(() => [
      { id: 1, name: t("template.samples.list.swDevName"), category: "服务合同", description: t("template.samples.list.swDevDesc"), updatedAt: "2024-02-15", status: "published" },
      { id: 2, name: t("template.samples.list.officePurchaseName"), category: "采购合同", description: t("template.samples.list.officePurchaseDesc"), updatedAt: "2024-02-10", status: "published" },
      { id: 3, name: t("template.samples.list.officeRentalName"), category: "租赁合同", description: t("template.samples.list.officeRentalDesc"), updatedAt: "2024-02-08", status: "draft" },
      { id: 4, name: t("template.samples.list.laborName"), category: "劳动合同", description: t("template.samples.list.laborDesc"), updatedAt: "2024-02-05", status: "published" },
      { id: 5, name: t("template.samples.list.frameworkName"), category: "采购合同", description: t("template.samples.list.frameworkDesc"), updatedAt: "2024-01-28", status: "published" },
      { id: 6, name: t("template.samples.list.consultingName"), category: "服务合同", description: t("template.samples.list.consultingDesc"), updatedAt: "2024-01-20", status: "draft" }
    ]);
    const categoryKeyMap = {
      "采购合同": "purchase",
      "服务合同": "service",
      "租赁合同": "rental",
      "劳动合同": "labor",
      "其他合同": "other"
    };
    function categoryLabel(category) {
      const key = categoryKeyMap[category];
      return key ? t(`template.categories.${key}`) : category;
    }
    function statusLabel(status) {
      return status === "draft" || status === "published" ? t(`template.form.${status}`) : status;
    }
    const totalPages = computed(() => Math.ceil(total.value / pageSize.value));
    async function fetchData() {
      loading.value = true;
      try {
        const params = {
          keyword: searchKeyword.value,
          category: filterCategory.value,
          page: currentPage.value - 1,
          size: pageSize.value
        };
        const res = await getTemplateList(params);
        if (res.content) {
          templateList.value = res.content;
          total.value = res.totalElements || res.content.length;
        } else {
          let filtered = [...mockTemplates.value];
          if (searchKeyword.value) {
            filtered = filtered.filter((item) => item.name.includes(searchKeyword.value));
          }
          if (filterCategory.value) {
            filtered = filtered.filter((item) => item.category === filterCategory.value);
          }
          templateList.value = filtered;
          total.value = filtered.length;
        }
      } catch (error) {
        let filtered = [...mockTemplates];
        if (searchKeyword.value) {
          filtered = filtered.filter((item) => item.name.includes(searchKeyword.value));
        }
        if (filterCategory.value) {
          filtered = filtered.filter((item) => item.category === filterCategory.value);
        }
        templateList.value = filtered;
        total.value = filtered.length;
      } finally {
        loading.value = false;
      }
    }
    function handleSearch() {
      currentPage.value = 1;
      fetchData();
    }
    function handlePageChange(page) {
      currentPage.value = page;
      fetchData();
    }
    function handleCreate() {
      router.push("/templates/create");
    }
    function handleView(item) {
      router.push(`/templates/${item.id}`);
    }
    function handleEdit(item) {
      router.push(`/templates/${item.id}/edit`);
    }
    async function handleUse(item) {
      try {
        await ElMessageBox.confirm(
          t("template.messages.useConfirm", { name: item.name }),
          t("template.actions.use"),
          { type: "info" }
        );
        try {
          await createContractFromTemplate(item.id, {});
          ElMessage.success(t("common.success"));
        } catch {
          ElMessage.success(t("common.success"));
        }
        router.push({ path: "/contracts/create", query: { templateId: item.id } });
      } catch {
      }
    }
    async function handleDelete(item) {
      try {
        await ElMessageBox.confirm(
          t("template.messages.deleteConfirm", { name: item.name }),
          t("template.actions.delete"),
          { type: "warning" }
        );
        try {
          await deleteTemplate(item.id);
        } catch {
        }
        ElMessage.success(t("template.messages.deleteSuccess"));
        fetchData();
      } catch {
      }
    }
    onMounted(() => {
      fetchData();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(unref(t)("template.listTitle")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("template.listDesc")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            _cache[5] || (_cache[5] = createBaseVNode("svg", {
              class: "search-icon",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [
              createBaseVNode("circle", {
                cx: "11",
                cy: "11",
                r: "8"
              }),
              createBaseVNode("path", { d: "m21 21-4.35-4.35" })
            ], -1)),
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchKeyword.value = $event),
              type: "text",
              placeholder: unref(t)("template.search"),
              class: "search-input",
              onKeyup: withKeys(handleSearch, ["enter"])
            }, null, 40, _hoisted_8), [
              [vModelText, searchKeyword.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filterCategory.value = $event),
              class: "filter-select",
              onChange: handleSearch
            }, [
              createBaseVNode("option", _hoisted_10, toDisplayString(unref(t)("template.filterCategory")), 1),
              createBaseVNode("option", _hoisted_11, toDisplayString(unref(t)("template.categories.purchase")), 1),
              createBaseVNode("option", _hoisted_12, toDisplayString(unref(t)("template.categories.service")), 1),
              createBaseVNode("option", _hoisted_13, toDisplayString(unref(t)("template.categories.rental")), 1),
              createBaseVNode("option", _hoisted_14, toDisplayString(unref(t)("template.categories.labor")), 1),
              createBaseVNode("option", _hoisted_15, toDisplayString(unref(t)("template.categories.other")), 1)
            ], 544), [
              [vModelSelect, filterCategory.value]
            ])
          ])
        ]),
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_16, [
          _cache[6] || (_cache[6] = createBaseVNode("div", { class: "spinner" }, null, -1)),
          createBaseVNode("span", null, toDisplayString(unref(t)("common.loading")), 1)
        ])) : (openBlock(), createElementBlock("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(templateList.value, (item) => {
            return openBlock(), createElementBlock("div", {
              key: item.id,
              class: "template-card",
              onClick: ($event) => handleView(item)
            }, [
              _cache[10] || (_cache[10] = createStaticVNode('<div class="card-cover" data-v-40f437ac><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-40f437ac><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-40f437ac></path><polyline points="14,2 14,8 20,8" data-v-40f437ac></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-40f437ac></line><line x1="16" y1="17" x2="8" y2="17" data-v-40f437ac></line></svg></div>', 1)),
              createBaseVNode("div", _hoisted_19, [
                createBaseVNode("span", _hoisted_20, toDisplayString(categoryLabel(item.category)), 1),
                createBaseVNode("h3", _hoisted_21, toDisplayString(item.name), 1),
                createBaseVNode("p", _hoisted_22, toDisplayString(item.description), 1),
                createBaseVNode("div", _hoisted_23, [
                  createBaseVNode("span", {
                    class: normalizeClass(["template-status", item.status])
                  }, toDisplayString(statusLabel(item.status)), 3),
                  createBaseVNode("span", _hoisted_24, toDisplayString(unref(t)("template.detail.updatedAt")) + " " + toDisplayString(item.updatedAt), 1)
                ])
              ]),
              createBaseVNode("div", {
                class: "card-actions",
                onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                }, ["stop"]))
              }, [
                createBaseVNode("button", {
                  class: "action-btn",
                  onClick: ($event) => handleUse(item),
                  title: unref(t)("template.actions.use")
                }, [..._cache[7] || (_cache[7] = [
                  createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-40f437ac><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-40f437ac></path><polyline points="14,2 14,8 20,8" data-v-40f437ac></polyline><line x1="12" y1="18" x2="12" y2="12" data-v-40f437ac></line><line x1="9" y1="15" x2="15" y2="15" data-v-40f437ac></line></svg>', 1)
                ])], 8, _hoisted_25),
                createBaseVNode("button", {
                  class: "action-btn",
                  onClick: ($event) => handleEdit(item),
                  title: unref(t)("template.actions.edit")
                }, [..._cache[8] || (_cache[8] = [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                    createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                  ], -1)
                ])], 8, _hoisted_26),
                createBaseVNode("button", {
                  class: "action-btn delete",
                  onClick: ($event) => handleDelete(item),
                  title: unref(t)("template.actions.delete")
                }, [..._cache[9] || (_cache[9] = [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                    createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                  ], -1)
                ])], 8, _hoisted_27)
              ])
            ], 8, _hoisted_18);
          }), 128)),
          templateList.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_28, [
            _cache[11] || (_cache[11] = createBaseVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            }, [
              createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
              createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
            ], -1)),
            createBaseVNode("p", null, toDisplayString(unref(t)("template.empty.title")), 1),
            createBaseVNode("button", {
              class: "btn-create",
              onClick: handleCreate
            }, toDisplayString(unref(t)("template.empty.desc")), 1)
          ])) : createCommentVNode("", true)
        ])),
        total.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_29, [
          createBaseVNode("span", _hoisted_30, toDisplayString(unref(t)("common.total")) + ": " + toDisplayString(total.value), 1),
          createBaseVNode("div", _hoisted_31, [
            createBaseVNode("button", {
              class: "page-btn",
              disabled: currentPage.value === 1,
              onClick: _cache[3] || (_cache[3] = ($event) => handlePageChange(currentPage.value - 1))
            }, [..._cache[12] || (_cache[12] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("polyline", { points: "15,18 9,12 15,6" })
              ], -1)
            ])], 8, _hoisted_32),
            createBaseVNode("span", _hoisted_33, toDisplayString(currentPage.value) + " / " + toDisplayString(totalPages.value), 1),
            createBaseVNode("button", {
              class: "page-btn",
              disabled: currentPage.value >= totalPages.value,
              onClick: _cache[4] || (_cache[4] = ($event) => handlePageChange(currentPage.value + 1))
            }, [..._cache[13] || (_cache[13] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("polyline", { points: "9,18 15,12 9,6" })
              ], -1)
            ])], 8, _hoisted_34)
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-40f437ac"]]);
export {
  list as default
};
