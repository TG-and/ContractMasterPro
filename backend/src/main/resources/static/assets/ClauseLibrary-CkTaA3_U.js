import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, a9 as withModifiers, X as createCommentVNode, ao as withKeys, F as Fragment, ab as renderList, V as withDirectives, I as createBlock, r as ref, c as computed, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { a8 as getClauseCategories, a9 as getClauses, aa as deleteClauseCategory, ab as updateClauseStatus, ac as copyClause, ad as deleteClause, ae as updateClause, af as createClause, ag as updateClauseCategory, ah as createClauseCategory } from "./index-Bypkg7xv.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = {
  class: "clause-library",
  "data-testid": "clause-page"
};
const _hoisted_2 = { class: "clause-library__header" };
const _hoisted_3 = { class: "clause-library__title" };
const _hoisted_4 = { class: "clause-library__desc" };
const _hoisted_5 = { class: "clause-library__actions" };
const _hoisted_6 = { class: "clause-library__body" };
const _hoisted_7 = { class: "clause-library__aside" };
const _hoisted_8 = { class: "clause-library__aside-head" };
const _hoisted_9 = { class: "clause-library__aside-title" };
const _hoisted_10 = { class: "clause-tree-node" };
const _hoisted_11 = { class: "clause-tree-node__label" };
const _hoisted_12 = {
  key: 0,
  class: "clause-tree-node__actions"
};
const _hoisted_13 = { class: "clause-library__main" };
const _hoisted_14 = { class: "clause-filters" };
const _hoisted_15 = { class: "clause-filter clause-filter-keyword" };
const _hoisted_16 = { class: "clause-filter clause-filter-locale" };
const _hoisted_17 = { class: "clause-filter clause-filter-jurisdiction" };
const _hoisted_18 = { class: "clause-filter clause-filter-status" };
const _hoisted_19 = { key: 1 };
const _hoisted_20 = { class: "clause-status-cell" };
const _hoisted_21 = { class: "clause-pagination" };
const _sfc_main = {
  __name: "ClauseLibrary",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const LOCALE_OPTIONS = [
      { value: "zh-CN", label: "简体中文" },
      { value: "en-US", label: "English" },
      { value: "de-DE", label: "Deutsch" },
      { value: "ja-JP", label: "日本語" },
      { value: "fr-FR", label: "Français" }
    ];
    const JURISDICTIONS = ["CN", "SG", "US", "DE", "AE", "UK", "EU"];
    const treeProps = { label: "name", children: "children" };
    const treeRef = ref(null);
    const list = ref([]);
    const loading = ref(false);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const total = ref(0);
    const selectedCategoryId = ref(null);
    const filters = reactive({ keyword: "", locale: null, jurisdiction: null, status: null });
    const categories = ref([]);
    const treeData = computed(() => {
      const root = { id: 0, name: t("clause.allCategories"), children: [] };
      const map = /* @__PURE__ */ new Map();
      map.set(0, root);
      categories.value.forEach((category) => map.set(category.id, { id: category.id, name: category.name, children: [] }));
      categories.value.forEach((category) => {
        const node = map.get(category.id);
        const parent = map.get(category.parentId != null ? category.parentId : 0) || root;
        if (node && parent) {
          parent.children.push(node);
        }
      });
      return [root];
    });
    const flatCategories = computed(() => {
      const result = [];
      const walk = (nodes, depth) => {
        nodes.forEach((node) => {
          if (node.id !== 0) {
            result.push({ id: node.id, label: "　".repeat(depth) + node.name });
            if (node.children && node.children.length) {
              walk(node.children, depth + 1);
            }
          } else if (node.children && node.children.length) {
            walk(node.children, depth);
          }
        });
      };
      walk(treeData.value, 0);
      return result;
    });
    function categoryName(categoryId) {
      if (categoryId == null) return t("clause.uncategorized");
      const found = categories.value.find((category) => category.id === categoryId);
      return found ? found.name : t("clause.uncategorized");
    }
    async function loadCategories() {
      try {
        const data = await getClauseCategories();
        categories.value = Array.isArray(data) ? data : [];
      } catch (e) {
        ElMessage.error(t("clause.categoryLoadFailed"));
      }
    }
    async function loadClauses() {
      loading.value = true;
      try {
        const data = await getClauses({
          page: currentPage.value - 1,
          size: pageSize.value,
          keyword: filters.keyword ? filters.keyword.trim() : void 0,
          categoryId: selectedCategoryId.value != null ? selectedCategoryId.value : void 0,
          locale: filters.locale || void 0,
          jurisdiction: filters.jurisdiction || void 0,
          status: filters.status != null ? filters.status : void 0
        });
        list.value = data && data.content || [];
        total.value = data && data.totalElements || 0;
      } catch (e) {
        ElMessage.error(t("clause.loadFailed"));
      } finally {
        loading.value = false;
      }
    }
    async function reloadAll() {
      await loadCategories();
      await loadClauses();
    }
    function applyFilters() {
      currentPage.value = 1;
      loadClauses();
    }
    function onSizeChange() {
      currentPage.value = 1;
      loadClauses();
    }
    function resetFilters() {
      filters.keyword = "";
      filters.locale = null;
      filters.jurisdiction = null;
      filters.status = null;
      selectedCategoryId.value = null;
      if (treeRef.value) {
        treeRef.value.setCurrentKey(0);
      }
      currentPage.value = 1;
      loadClauses();
    }
    function onCategorySelect(data) {
      selectedCategoryId.value = data && data.id !== 0 ? data.id : null;
      currentPage.value = 1;
      loadClauses();
    }
    const drawerVisible = ref(false);
    const isEdit = ref(false);
    const editingId = ref(null);
    const saving = ref(false);
    const formRef = ref(null);
    const form = reactive({
      clauseNo: "",
      title: "",
      content: "",
      categoryId: null,
      locale: "zh-CN",
      jurisdiction: null,
      tags: "",
      applicableTypes: "",
      remark: "",
      status: 1
    });
    const rules = computed(() => ({
      clauseNo: [{ required: true, message: t("clause.validation.clauseNoRequired"), trigger: "blur" }],
      title: [{ required: true, message: t("clause.validation.titleRequired"), trigger: "blur" }],
      content: [{ required: true, message: t("clause.validation.contentRequired"), trigger: "blur" }],
      locale: [{ required: true, message: t("clause.validation.localeRequired"), trigger: "change" }]
    }));
    function resetForm() {
      form.clauseNo = "";
      form.title = "";
      form.content = "";
      form.categoryId = selectedCategoryId.value;
      form.locale = "zh-CN";
      form.jurisdiction = null;
      form.tags = "";
      form.applicableTypes = "";
      form.remark = "";
      form.status = 1;
      if (formRef.value) {
        formRef.value.clearValidate();
      }
    }
    function openCreate() {
      isEdit.value = false;
      editingId.value = null;
      resetForm();
      drawerVisible.value = true;
    }
    function openEdit(row) {
      isEdit.value = true;
      editingId.value = row.id;
      form.clauseNo = row.clauseNo || "";
      form.title = row.title || "";
      form.content = row.content || "";
      form.categoryId = row.categoryId != null ? row.categoryId : null;
      form.locale = row.locale || "zh-CN";
      form.jurisdiction = row.jurisdiction || null;
      form.tags = row.tags || "";
      form.applicableTypes = row.applicableTypes || "";
      form.remark = row.remark || "";
      form.status = row.status != null ? row.status : 1;
      drawerVisible.value = true;
    }
    function buildPayload() {
      return {
        clauseNo: form.clauseNo ? form.clauseNo.trim() : "",
        title: form.title ? form.title.trim() : "",
        content: form.content || "",
        categoryId: form.categoryId != null ? form.categoryId : null,
        locale: form.locale || "zh-CN",
        jurisdiction: form.jurisdiction || null,
        tags: form.tags ? form.tags.trim() : null,
        applicableTypes: form.applicableTypes ? form.applicableTypes.trim() : null,
        remark: form.remark ? form.remark.trim() : null,
        status: form.status
      };
    }
    async function submit() {
      if (saving.value || !formRef.value) return;
      try {
        await formRef.value.validate();
      } catch (e) {
        return;
      }
      saving.value = true;
      try {
        if (isEdit.value) {
          await updateClause(editingId.value, buildPayload());
          ElMessage.success(t("clause.message.updateSuccess"));
        } else {
          await createClause(buildPayload());
          ElMessage.success(t("clause.message.createSuccess"));
        }
        drawerVisible.value = false;
        await loadClauses();
      } catch (e) {
      } finally {
        saving.value = false;
      }
    }
    async function toggleStatus(row, enabled) {
      try {
        await updateClauseStatus(row.id, enabled ? 1 : 0);
        row.status = enabled ? 1 : 0;
        ElMessage.success(t("clause.message.statusSuccess"));
      } catch (e) {
        await loadClauses();
      }
    }
    async function copyVersion(row) {
      try {
        await copyClause(row.id);
        ElMessage.success(t("clause.message.copySuccess"));
        await loadClauses();
      } catch (e) {
      }
    }
    async function removeClause(row) {
      try {
        await ElMessageBox.confirm(
          t("clause.message.deleteConfirm", { name: row.title }),
          t("clause.message.warningTitle"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteClause(row.id);
        ElMessage.success(t("clause.message.deleteSuccess"));
        await loadClauses();
      } catch (e) {
      }
    }
    const categoryDialogVisible = ref(false);
    const isCategoryEdit = ref(false);
    const editingCategoryId = ref(null);
    const categorySaving = ref(false);
    const categoryFormRef = ref(null);
    const categoryForm = reactive({
      name: "",
      parentId: 0,
      sortOrder: 0,
      enabled: true
    });
    const categoryRules = computed(() => ({
      name: [{ required: true, message: t("clause.validation.categoryNameRequired"), trigger: "blur" }]
    }));
    function resetCategoryForm() {
      categoryForm.name = "";
      categoryForm.parentId = 0;
      categoryForm.sortOrder = 0;
      categoryForm.enabled = true;
      if (categoryFormRef.value) {
        categoryFormRef.value.clearValidate();
      }
    }
    function openCategoryCreate() {
      isCategoryEdit.value = false;
      editingCategoryId.value = null;
      resetCategoryForm();
      categoryDialogVisible.value = true;
    }
    function openCategoryEdit(data) {
      isCategoryEdit.value = true;
      editingCategoryId.value = data.id;
      const found = categories.value.find((category) => category.id === data.id);
      categoryForm.name = found ? found.name : data.name;
      categoryForm.parentId = found && found.parentId != null ? found.parentId : 0;
      categoryForm.sortOrder = found && found.sortOrder != null ? found.sortOrder : 0;
      categoryForm.enabled = found ? found.enabled !== false : true;
      categoryDialogVisible.value = true;
    }
    async function submitCategory() {
      if (categorySaving.value || !categoryFormRef.value) return;
      try {
        await categoryFormRef.value.validate();
      } catch (e) {
        return;
      }
      const payload = {
        name: categoryForm.name ? categoryForm.name.trim() : "",
        parentId: categoryForm.parentId == null ? 0 : categoryForm.parentId,
        sortOrder: categoryForm.sortOrder == null ? 0 : categoryForm.sortOrder,
        enabled: categoryForm.enabled
      };
      categorySaving.value = true;
      try {
        if (isCategoryEdit.value) {
          await updateClauseCategory(editingCategoryId.value, payload);
          ElMessage.success(t("clause.message.categoryUpdateSuccess"));
        } else {
          await createClauseCategory(payload);
          ElMessage.success(t("clause.message.categoryCreateSuccess"));
        }
        categoryDialogVisible.value = false;
        await loadCategories();
      } catch (e) {
      } finally {
        categorySaving.value = false;
      }
    }
    async function removeCategory(data) {
      try {
        await ElMessageBox.confirm(
          t("clause.message.categoryDeleteConfirm", { name: data.name }),
          t("clause.message.warningTitle"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteClauseCategory(data.id);
        ElMessage.success(t("clause.message.categoryDeleteSuccess"));
        if (selectedCategoryId.value === data.id) {
          selectedCategoryId.value = null;
        }
        await loadCategories();
        await loadClauses();
      } catch (e) {
      }
    }
    onMounted(reloadAll);
    __expose({ loadClauses, loadCategories });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_tree = resolveComponent("el-tree");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_drawer = resolveComponent("el-drawer");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", null, [
            createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("clause.title")), 1),
            createBaseVNode("p", _hoisted_4, toDisplayString(unref(t)("clause.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createVNode(_component_el_button, {
              icon: unref(refresh_default),
              onClick: reloadAll
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.refresh")), 1)
              ]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(plus_default),
              "data-testid": "clause-add",
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.add")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("aside", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(unref(t)("clause.categoryManage")), 1),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                icon: unref(plus_default),
                "data-testid": "clause-category-add",
                onClick: openCategoryCreate
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("clause.addCategory")), 1)
                ]),
                _: 1
              }, 8, ["icon"])
            ]),
            createVNode(_component_el_tree, {
              ref_key: "treeRef",
              ref: treeRef,
              class: "clause-tree",
              "data-testid": "clause-tree",
              "node-key": "id",
              data: treeData.value,
              props: treeProps,
              "expand-on-click-node": false,
              "highlight-current": "",
              "default-expand-all": "",
              onNodeClick: onCategorySelect
            }, {
              default: withCtx(({ data }) => [
                createBaseVNode("span", _hoisted_10, [
                  createBaseVNode("span", _hoisted_11, toDisplayString(data.name), 1),
                  data.id !== 0 ? (openBlock(), createElementBlock("span", _hoisted_12, [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "clause-tree-edit",
                      onClick: withModifiers(($event) => openCategoryEdit(data), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("clause.edit")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "danger",
                      class: "clause-tree-delete",
                      onClick: withModifiers(($event) => removeCategory(data), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("clause.delete")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          createBaseVNode("section", _hoisted_13, [
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("div", _hoisted_15, [
                createVNode(_component_el_input, {
                  modelValue: filters.keyword,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filters.keyword = $event),
                  placeholder: unref(t)("clause.keywordPlaceholder"),
                  clearable: "",
                  onKeyup: withKeys(applyFilters, ["enter"])
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              createBaseVNode("div", _hoisted_16, [
                createVNode(_component_el_select, {
                  modelValue: filters.locale,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filters.locale = $event),
                  placeholder: unref(t)("clause.locale"),
                  clearable: "",
                  onChange: applyFilters
                }, {
                  default: withCtx(() => [
                    (openBlock(), createElementBlock(Fragment, null, renderList(LOCALE_OPTIONS, (item) => {
                      return createVNode(_component_el_option, {
                        key: item.value,
                        label: item.label,
                        value: item.value
                      }, null, 8, ["label", "value"]);
                    }), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ]),
              createBaseVNode("div", _hoisted_17, [
                createVNode(_component_el_select, {
                  modelValue: filters.jurisdiction,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filters.jurisdiction = $event),
                  placeholder: unref(t)("clause.jurisdiction"),
                  clearable: "",
                  onChange: applyFilters
                }, {
                  default: withCtx(() => [
                    (openBlock(), createElementBlock(Fragment, null, renderList(JURISDICTIONS, (code) => {
                      return createVNode(_component_el_option, {
                        key: code,
                        label: code,
                        value: code
                      }, null, 8, ["label", "value"]);
                    }), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ]),
              createBaseVNode("div", _hoisted_18, [
                createVNode(_component_el_select, {
                  modelValue: filters.status,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filters.status = $event),
                  placeholder: unref(t)("clause.status"),
                  clearable: "",
                  onChange: applyFilters
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: unref(t)("clause.enabled"),
                      value: 1
                    }, null, 8, ["label"]),
                    createVNode(_component_el_option, {
                      label: unref(t)("clause.disabled"),
                      value: 0
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ]),
              createVNode(_component_el_button, {
                type: "primary",
                "data-testid": "clause-search",
                onClick: applyFilters
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("clause.search")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                "data-testid": "clause-reset",
                onClick: resetFilters
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("clause.reset")), 1)
                ]),
                _: 1
              })
            ]),
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: list.value,
              border: "",
              stripe: "",
              class: "clause-table",
              "data-testid": "clause-table"
            }, {
              empty: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.empty")), 1)
              ]),
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "clauseNo",
                  label: unref(t)("clause.clauseNo"),
                  width: "150",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "title",
                  label: unref(t)("clause.titleField"),
                  "min-width": "180",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.category"),
                  width: "130"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(categoryName(row.categoryId)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.locale"),
                  width: "110",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_tag, {
                      size: "small",
                      type: "info"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(row.locale), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.jurisdiction"),
                  width: "110",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    row.jurisdiction ? (openBlock(), createBlock(_component_el_tag, {
                      key: 0,
                      size: "small",
                      type: "warning"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(row.jurisdiction), 1)
                      ]),
                      _: 2
                    }, 1024)) : (openBlock(), createElementBlock("span", _hoisted_19, "-"))
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.version"),
                  width: "80",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode("v" + toDisplayString(row.versionNo), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.status"),
                  width: "100",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createBaseVNode("span", _hoisted_20, [
                      createVNode(_component_el_switch, {
                        class: "clause-status-switch",
                        "model-value": row.status === 1,
                        onChange: ($event) => toggleStatus(row, $event)
                      }, null, 8, ["model-value", "onChange"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("clause.actions"),
                  width: "240",
                  fixed: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "clause-edit",
                      onClick: ($event) => openEdit(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("clause.edit")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "clause-copy",
                      onClick: ($event) => copyVersion(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("clause.copy")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "danger",
                      class: "clause-delete",
                      onClick: ($event) => removeClause(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("clause.delete")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, loading.value]
            ]),
            createBaseVNode("div", _hoisted_21, [
              createVNode(_component_el_pagination, {
                "current-page": currentPage.value,
                "onUpdate:currentPage": _cache[4] || (_cache[4] = ($event) => currentPage.value = $event),
                "page-size": pageSize.value,
                "onUpdate:pageSize": _cache[5] || (_cache[5] = ($event) => pageSize.value = $event),
                "page-sizes": [10, 20, 50],
                total: total.value,
                layout: "total, sizes, prev, pager, next",
                onCurrentChange: loadClauses,
                onSizeChange
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ])
        ]),
        createVNode(_component_el_drawer, {
          modelValue: drawerVisible.value,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => drawerVisible.value = $event),
          title: isEdit.value ? unref(t)("clause.edit") : unref(t)("clause.add"),
          size: "560px",
          "data-testid": "clause-drawer"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[16] || (_cache[16] = ($event) => drawerVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: saving.value,
              "data-testid": "clause-submit",
              onClick: submit
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "formRef",
              ref: formRef,
              model: form,
              rules: rules.value,
              "label-width": "110px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  class: "clause-form-no",
                  label: unref(t)("clause.clauseNo"),
                  prop: "clauseNo"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.clauseNo,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.clauseNo = $event),
                      placeholder: unref(t)("clause.clauseNoPlaceholder"),
                      maxlength: "50"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-title",
                  label: unref(t)("clause.titleField"),
                  prop: "title"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.title,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.title = $event),
                      placeholder: unref(t)("clause.titlePlaceholder"),
                      maxlength: "300"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-content",
                  label: unref(t)("clause.content"),
                  prop: "content"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.content,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.content = $event),
                      type: "textarea",
                      rows: 6,
                      placeholder: unref(t)("clause.contentPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-category",
                  label: unref(t)("clause.category"),
                  prop: "categoryId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.categoryId,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => form.categoryId = $event),
                      clearable: "",
                      placeholder: unref(t)("clause.category"),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(flatCategories.value, (item) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: item.id,
                            label: item.label,
                            value: item.id
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-locale",
                  label: unref(t)("clause.locale"),
                  prop: "locale"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.locale,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => form.locale = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(LOCALE_OPTIONS, (item) => {
                          return createVNode(_component_el_option, {
                            key: item.value,
                            label: item.label,
                            value: item.value
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-jurisdiction",
                  label: unref(t)("clause.jurisdiction"),
                  prop: "jurisdiction"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.jurisdiction,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => form.jurisdiction = $event),
                      clearable: "",
                      placeholder: unref(t)("clause.jurisdiction"),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(JURISDICTIONS, (code) => {
                          return createVNode(_component_el_option, {
                            key: code,
                            label: code,
                            value: code
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-tags",
                  label: unref(t)("clause.tags"),
                  prop: "tags"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.tags,
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => form.tags = $event),
                      placeholder: unref(t)("clause.tagsPlaceholder"),
                      maxlength: "500"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-applicable",
                  label: unref(t)("clause.applicableTypes"),
                  prop: "applicableTypes"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.applicableTypes,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => form.applicableTypes = $event),
                      placeholder: unref(t)("clause.applicableTypesPlaceholder"),
                      maxlength: "500"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-remark",
                  label: unref(t)("clause.remark"),
                  prop: "remark"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.remark,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => form.remark = $event),
                      type: "textarea",
                      rows: 2,
                      maxlength: "500"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-form-status",
                  label: unref(t)("clause.status"),
                  prop: "status"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: form.status,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => form.status = $event),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: categoryDialogVisible.value,
          "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => categoryDialogVisible.value = $event),
          title: isCategoryEdit.value ? unref(t)("clause.editCategory") : unref(t)("clause.addCategory"),
          width: "460px",
          "data-testid": "clause-category-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[22] || (_cache[22] = ($event) => categoryDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: categorySaving.value,
              "data-testid": "clause-category-submit",
              onClick: submitCategory
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("clause.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "categoryFormRef",
              ref: categoryFormRef,
              model: categoryForm,
              rules: categoryRules.value,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  class: "clause-category-name-item",
                  label: unref(t)("clause.categoryName"),
                  prop: "name"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: categoryForm.name,
                      "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => categoryForm.name = $event),
                      placeholder: unref(t)("clause.categoryNamePlaceholder"),
                      maxlength: "100"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-category-parent-item",
                  label: unref(t)("clause.parentCategory"),
                  prop: "parentId"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: categoryForm.parentId,
                      "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => categoryForm.parentId = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: unref(t)("clause.rootCategory"),
                          value: 0
                        }, null, 8, ["label"]),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(flatCategories.value, (item) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: item.id,
                            label: item.label,
                            value: item.id,
                            disabled: item.id === editingCategoryId.value
                          }, null, 8, ["label", "value", "disabled"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-category-sort-item",
                  label: unref(t)("clause.sortOrder"),
                  prop: "sortOrder"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: categoryForm.sortOrder,
                      "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => categoryForm.sortOrder = $event),
                      min: 0,
                      controls: false,
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "clause-category-enabled-item",
                  label: unref(t)("clause.enabledLabel"),
                  prop: "enabled"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: categoryForm.enabled,
                      "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => categoryForm.enabled = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const ClauseLibrary = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-675dfdec"]]);
export {
  ClauseLibrary as default
};
