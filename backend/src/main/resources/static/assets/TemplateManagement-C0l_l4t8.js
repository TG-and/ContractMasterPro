import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, O as withCtx, Y as createTextVNode, ao as withKeys, V as withDirectives, I as createBlock, a9 as withModifiers, F as Fragment, ab as renderList, X as createCommentVNode, j as reactive, r as ref, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, B as plus_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { ai as getTemplateMasters, aj as resolveTemplate, ak as getTemplateVariants, al as updateTemplateMasterStatus, am as deleteTemplateMaster, an as updateTemplateVariantStatus, ao as deleteTemplateVariant, ap as updateTemplateMaster, aq as createTemplateMaster, ar as updateTemplateVariant, as as createTemplateVariant, at as rollbackTemplateVariant, au as getTemplateVariantVersions } from "./index-B2dJdZDe.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = {
  class: "template-mgmt",
  "data-testid": "template-page"
};
const _hoisted_2 = { class: "template-mgmt__header" };
const _hoisted_3 = { class: "template-mgmt__title" };
const _hoisted_4 = { class: "template-mgmt__desc" };
const _hoisted_5 = { class: "template-mgmt__actions" };
const _hoisted_6 = { class: "template-mgmt__body" };
const _hoisted_7 = { class: "template-mgmt__aside" };
const _hoisted_8 = { class: "template-master-filters" };
const _hoisted_9 = { class: "template-mgmt__pagination" };
const _hoisted_10 = { class: "template-mgmt__main" };
const _hoisted_11 = {
  key: 0,
  class: "template-mgmt__placeholder",
  "data-testid": "template-select-hint"
};
const _hoisted_12 = { class: "template-variant__head" };
const _hoisted_13 = { class: "template-variant__title" };
const _hoisted_14 = { class: "template-resolver" };
const _hoisted_15 = { class: "template-resolver__head" };
const _hoisted_16 = { class: "template-resolver__title" };
const _hoisted_17 = { class: "template-resolver__desc" };
const _hoisted_18 = { class: "template-resolver__controls" };
const _hoisted_19 = {
  key: 0,
  class: "template-resolver__result",
  "data-testid": "template-resolve-result"
};
const _hoisted_20 = { class: "template-resolver__meta" };
const _hoisted_21 = { class: "template-resolver__content" };
const _hoisted_22 = { class: "template-resolver__content-label" };
const _hoisted_23 = { class: "template-resolver__content-title" };
const _hoisted_24 = { class: "template-resolver__content-body" };
const _hoisted_25 = { class: "template-history-version" };
const _hoisted_26 = {
  key: 0,
  class: "template-history-preview"
};
const _hoisted_27 = { class: "template-history-preview__meta" };
const _hoisted_28 = { class: "template-history-preview__title" };
const _hoisted_29 = { class: "template-history-preview__body" };
const _sfc_main = {
  __name: "TemplateManagement",
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const LOCALE_OPTIONS = [
      { value: "zh-CN", label: "简体中文" },
      { value: "en-US", label: "English" },
      { value: "de-DE", label: "Deutsch" }
    ];
    const masters = ref([]);
    const masterLoading = ref(false);
    const masterPage = ref(1);
    const masterPageSize = ref(10);
    const masterTotal = ref(0);
    const masterFilters = reactive({ keyword: "" });
    const selectedMaster = ref(null);
    const masterDrawerVisible = ref(false);
    const masterIsEdit = ref(false);
    const masterEditingId = ref(null);
    const masterSaving = ref(false);
    const masterFormRef = ref(null);
    const masterForm = reactive({
      code: "",
      name: "",
      category: "",
      baselineTitle: "",
      baselineContent: "",
      remark: "",
      status: 1
    });
    const masterRules = computed(() => ({
      code: [{ required: true, message: t("templateMgmt.validation.codeRequired"), trigger: "blur" }],
      name: [{ required: true, message: t("templateMgmt.validation.nameRequired"), trigger: "blur" }]
    }));
    async function loadMasters() {
      masterLoading.value = true;
      try {
        const data = await getTemplateMasters({
          page: masterPage.value - 1,
          size: masterPageSize.value,
          keyword: masterFilters.keyword ? masterFilters.keyword.trim() : void 0
        });
        masters.value = data && data.content || [];
        masterTotal.value = data && data.totalElements || 0;
        if (selectedMaster.value) {
          const stillPresent = masters.value.find((item) => item.id === selectedMaster.value.id);
          selectedMaster.value = stillPresent || null;
        }
      } catch (e) {
        ElMessage.error(t("templateMgmt.message.loadMastersFailed"));
      } finally {
        masterLoading.value = false;
      }
    }
    function applyMasterFilters() {
      masterPage.value = 1;
      loadMasters();
    }
    function resetMasterFilters() {
      masterFilters.keyword = "";
      masterPage.value = 1;
      loadMasters();
    }
    function onMasterSelect(row) {
      selectedMaster.value = row || null;
      variants.value = [];
      resolveResult.value = null;
      if (row) {
        loadVariants();
      }
    }
    function resetMasterForm() {
      masterForm.code = "";
      masterForm.name = "";
      masterForm.category = "";
      masterForm.baselineTitle = "";
      masterForm.baselineContent = "";
      masterForm.remark = "";
      masterForm.status = 1;
      if (masterFormRef.value) {
        masterFormRef.value.clearValidate();
      }
    }
    function openMasterCreate() {
      masterIsEdit.value = false;
      masterEditingId.value = null;
      resetMasterForm();
      masterDrawerVisible.value = true;
    }
    function openMasterEdit(row) {
      masterIsEdit.value = true;
      masterEditingId.value = row.id;
      masterForm.code = row.code || "";
      masterForm.name = row.name || "";
      masterForm.category = row.category || "";
      masterForm.baselineTitle = row.baselineTitle || "";
      masterForm.baselineContent = row.baselineContent || "";
      masterForm.remark = row.remark || "";
      masterForm.status = row.status != null ? row.status : 1;
      masterDrawerVisible.value = true;
    }
    function buildMasterPayload() {
      return {
        code: masterForm.code ? masterForm.code.trim() : "",
        name: masterForm.name ? masterForm.name.trim() : "",
        category: masterForm.category ? masterForm.category.trim() : null,
        baselineTitle: masterForm.baselineTitle ? masterForm.baselineTitle.trim() : null,
        baselineContent: masterForm.baselineContent || null,
        remark: masterForm.remark ? masterForm.remark.trim() : null,
        status: masterForm.status
      };
    }
    async function submitMaster() {
      if (masterSaving.value || !masterFormRef.value) return;
      try {
        await masterFormRef.value.validate();
      } catch (e) {
        return;
      }
      masterSaving.value = true;
      try {
        if (masterIsEdit.value) {
          await updateTemplateMaster(masterEditingId.value, buildMasterPayload());
          ElMessage.success(t("templateMgmt.message.updateMasterSuccess"));
        } else {
          await createTemplateMaster(buildMasterPayload());
          ElMessage.success(t("templateMgmt.message.createMasterSuccess"));
        }
        masterDrawerVisible.value = false;
        await loadMasters();
      } catch (e) {
      } finally {
        masterSaving.value = false;
      }
    }
    async function removeMaster(row) {
      try {
        await ElMessageBox.confirm(
          t("templateMgmt.message.deleteMasterConfirm", { name: row.name }),
          t("templateMgmt.message.warningTitle"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteTemplateMaster(row.id);
        ElMessage.success(t("templateMgmt.message.deleteMasterSuccess"));
        if (selectedMaster.value && selectedMaster.value.id === row.id) {
          selectedMaster.value = null;
          variants.value = [];
        }
        await loadMasters();
      } catch (e) {
      }
    }
    async function toggleMasterStatus(row, enabled) {
      try {
        await updateTemplateMasterStatus(row.id, enabled ? 1 : 0);
        row.status = enabled ? 1 : 0;
        ElMessage.success(t("templateMgmt.message.masterStatusSuccess"));
      } catch (e) {
        await loadMasters();
      }
    }
    const variants = ref([]);
    const variantLoading = ref(false);
    const variantDrawerVisible = ref(false);
    const variantIsEdit = ref(false);
    const variantEditingId = ref(null);
    const variantSaving = ref(false);
    const variantFormRef = ref(null);
    const variantForm = reactive({
      locale: "zh-CN",
      title: "",
      content: "",
      status: 2,
      changeNote: ""
    });
    const variantRules = computed(() => ({
      locale: [{ required: true, message: t("templateMgmt.validation.localeRequired"), trigger: "change" }],
      title: [{ required: true, message: t("templateMgmt.validation.titleRequired"), trigger: "blur" }],
      content: [{ required: true, message: t("templateMgmt.validation.contentRequired"), trigger: "blur" }]
    }));
    async function loadVariants() {
      if (!selectedMaster.value) return;
      variantLoading.value = true;
      try {
        const data = await getTemplateVariants(selectedMaster.value.id);
        variants.value = Array.isArray(data) ? data : [];
      } catch (e) {
        ElMessage.error(t("templateMgmt.message.loadVariantsFailed"));
      } finally {
        variantLoading.value = false;
      }
    }
    function resetVariantForm() {
      variantForm.locale = "zh-CN";
      variantForm.title = "";
      variantForm.content = "";
      variantForm.status = 2;
      variantForm.changeNote = "";
      if (variantFormRef.value) {
        variantFormRef.value.clearValidate();
      }
    }
    function openVariantCreate() {
      if (!selectedMaster.value) {
        ElMessage.warning(t("templateMgmt.message.selectMasterFirst"));
        return;
      }
      variantIsEdit.value = false;
      variantEditingId.value = null;
      resetVariantForm();
      variantDrawerVisible.value = true;
    }
    function openVariantEdit(row) {
      variantIsEdit.value = true;
      variantEditingId.value = row.id;
      variantForm.locale = row.locale || "zh-CN";
      variantForm.title = row.title || "";
      variantForm.content = row.content || "";
      variantForm.status = row.status != null ? row.status : 2;
      variantForm.changeNote = row.changeNote || "";
      variantDrawerVisible.value = true;
    }
    function buildVariantPayload() {
      return {
        locale: variantForm.locale,
        title: variantForm.title ? variantForm.title.trim() : "",
        content: variantForm.content || "",
        status: variantForm.status,
        changeNote: variantForm.changeNote ? variantForm.changeNote.trim() : null
      };
    }
    async function submitVariant() {
      if (variantSaving.value || !variantFormRef.value) return;
      try {
        await variantFormRef.value.validate();
      } catch (e) {
        return;
      }
      variantSaving.value = true;
      try {
        if (variantIsEdit.value) {
          await updateTemplateVariant(variantEditingId.value, buildVariantPayload());
          ElMessage.success(t("templateMgmt.message.updateVariantSuccess"));
        } else {
          await createTemplateVariant(selectedMaster.value.id, buildVariantPayload());
          ElMessage.success(t("templateMgmt.message.createVariantSuccess"));
        }
        variantDrawerVisible.value = false;
        await loadVariants();
      } catch (e) {
      } finally {
        variantSaving.value = false;
      }
    }
    async function changeVariantStatus(row, status) {
      try {
        await updateTemplateVariantStatus(row.id, status);
        ElMessage.success(t("templateMgmt.message.variantStatusSuccess"));
        await loadVariants();
      } catch (e) {
        await loadVariants();
      }
    }
    async function removeVariant(row) {
      try {
        await ElMessageBox.confirm(
          t("templateMgmt.message.deleteVariantConfirm", { name: row.title }),
          t("templateMgmt.message.warningTitle"),
          { type: "warning" }
        );
      } catch (e) {
        return;
      }
      try {
        await deleteTemplateVariant(row.id);
        ElMessage.success(t("templateMgmt.message.deleteVariantSuccess"));
        await loadVariants();
      } catch (e) {
      }
    }
    const historyDrawerVisible = ref(false);
    const historyLoading = ref(false);
    const historyVersions = ref([]);
    const historyVariant = ref(null);
    const historyContentVisible = ref(false);
    const historyPreview = ref(null);
    async function openHistory(row) {
      historyVariant.value = row;
      historyVersions.value = [];
      historyDrawerVisible.value = true;
      await loadHistory();
    }
    async function loadHistory() {
      if (!historyVariant.value) return;
      historyLoading.value = true;
      try {
        const data = await getTemplateVariantVersions(historyVariant.value.id);
        historyVersions.value = Array.isArray(data) ? data : [];
      } catch (e) {
        ElMessage.error(t("templateMgmt.message.loadHistoryFailed"));
      } finally {
        historyLoading.value = false;
      }
    }
    function viewHistoryContent(row) {
      historyPreview.value = row;
      historyContentVisible.value = true;
    }
    async function rollbackVersion(row) {
      try {
        await ElMessageBox.confirm(
          t("templateMgmt.historyRollbackConfirm", { version: row.versionNo }),
          t("templateMgmt.message.warningTitle"),
          { type: "warning", confirmButtonText: t("templateMgmt.confirm"), cancelButtonText: t("templateMgmt.cancel") }
        );
      } catch (e) {
        return;
      }
      try {
        await rollbackTemplateVariant(historyVariant.value.id, row.versionNo);
        ElMessage.success(t("templateMgmt.message.rollbackSuccess"));
        await loadHistory();
        await loadVariants();
      } catch (e) {
      }
    }
    const resolverLocale = ref("zh-CN");
    const resolveResult = ref(null);
    async function doResolve() {
      if (!selectedMaster.value) {
        ElMessage.warning(t("templateMgmt.message.selectMasterFirst"));
        return;
      }
      try {
        resolveResult.value = await resolveTemplate(selectedMaster.value.id, resolverLocale.value);
      } catch (e) {
        resolveResult.value = null;
        ElMessage.error(t("templateMgmt.message.resolveFailed"));
      }
    }
    async function reloadAll() {
      await loadMasters();
      if (selectedMaster.value) {
        await loadVariants();
      }
    }
    function statusLabel(status) {
      if (status === 1) return t("templateMgmt.enabled");
      if (status === 0) return t("templateMgmt.disabled");
      return t("templateMgmt.draft");
    }
    function statusTagType(status) {
      if (status === 1) return "success";
      if (status === 0) return "info";
      return "warning";
    }
    function formatTime(value) {
      if (!value) return "-";
      if (Array.isArray(value)) {
        const [y, m, d, hh = 0, mm = 0, ss = 0] = value;
        const pad = (n) => String(n).padStart(2, "0");
        return `${y}-${pad(m)}-${pad(d)} ${pad(hh)}:${pad(mm)}:${pad(ss)}`;
      }
      return String(value).replace("T", " ").slice(0, 19);
    }
    onMounted(loadMasters);
    __expose({ loadMasters, loadVariants, doResolve });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_alert = resolveComponent("el-alert");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_drawer = resolveComponent("el-drawer");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", null, [
            createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("templateMgmt.title")), 1),
            createBaseVNode("p", _hoisted_4, toDisplayString(unref(t)("templateMgmt.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createVNode(_component_el_button, {
              icon: unref(refresh_default),
              onClick: reloadAll
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.refresh")), 1)
              ]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(plus_default),
              "data-testid": "template-add",
              onClick: openMasterCreate
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.addMaster")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("aside", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createVNode(_component_el_input, {
                modelValue: masterFilters.keyword,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => masterFilters.keyword = $event),
                class: "template-master-keyword",
                placeholder: unref(t)("templateMgmt.keywordPlaceholder"),
                clearable: "",
                onKeyup: withKeys(applyMasterFilters, ["enter"])
              }, null, 8, ["modelValue", "placeholder"]),
              createVNode(_component_el_button, {
                type: "primary",
                "data-testid": "template-master-search",
                onClick: applyMasterFilters
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("templateMgmt.search")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                "data-testid": "template-master-reset",
                onClick: resetMasterFilters
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("templateMgmt.reset")), 1)
                ]),
                _: 1
              })
            ]),
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: masters.value,
              border: "",
              stripe: "",
              "highlight-current-row": "",
              class: "template-master-table",
              "data-testid": "template-master-table",
              onCurrentChange: onMasterSelect
            }, {
              empty: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.mastersEmpty")), 1)
              ]),
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "code",
                  label: unref(t)("templateMgmt.code"),
                  width: "150",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "name",
                  label: unref(t)("templateMgmt.name"),
                  "min-width": "150",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "category",
                  label: unref(t)("templateMgmt.category"),
                  width: "110",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.baselineVersion"),
                  width: "90",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode("v" + toDisplayString(row.baselineVersionNo), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.status"),
                  width: "90",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_switch, {
                      class: "template-master-status-switch",
                      "model-value": row.status === 1,
                      onClick: _cache[1] || (_cache[1] = withModifiers(() => {
                      }, ["stop"])),
                      onChange: ($event) => toggleMasterStatus(row, $event)
                    }, null, 8, ["model-value", "onChange"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.actions"),
                  width: "150",
                  fixed: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "template-master-edit",
                      onClick: withModifiers(($event) => openMasterEdit(row), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("templateMgmt.editMaster")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "danger",
                      class: "template-master-delete",
                      onClick: withModifiers(($event) => removeMaster(row), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("templateMgmt.deleteMaster")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, masterLoading.value]
            ]),
            createBaseVNode("div", _hoisted_9, [
              createVNode(_component_el_pagination, {
                "current-page": masterPage.value,
                "onUpdate:currentPage": _cache[2] || (_cache[2] = ($event) => masterPage.value = $event),
                "page-size": masterPageSize.value,
                "onUpdate:pageSize": _cache[3] || (_cache[3] = ($event) => masterPageSize.value = $event),
                "page-sizes": [10, 20, 50],
                total: masterTotal.value,
                layout: "total, prev, pager, next",
                onCurrentChange: loadMasters
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          createBaseVNode("section", _hoisted_10, [
            !selectedMaster.value ? (openBlock(), createElementBlock("div", _hoisted_11, [
              createVNode(_component_el_empty, {
                description: unref(t)("templateMgmt.selectMasterHint")
              }, null, 8, ["description"])
            ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("div", _hoisted_12, [
                createBaseVNode("div", _hoisted_13, [
                  createBaseVNode("span", null, toDisplayString(unref(t)("templateMgmt.variantsTitle")), 1),
                  createVNode(_component_el_tag, {
                    size: "small",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(selectedMaster.value.code), 1)
                    ]),
                    _: 1
                  })
                ]),
                createVNode(_component_el_button, {
                  type: "primary",
                  icon: unref(plus_default),
                  "data-testid": "template-variant-add",
                  onClick: openVariantCreate
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("templateMgmt.addVariant")), 1)
                  ]),
                  _: 1
                }, 8, ["icon"])
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: variants.value,
                border: "",
                stripe: "",
                class: "template-variant-table",
                "data-testid": "template-variant-table"
              }, {
                empty: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("templateMgmt.variantsEmpty")), 1)
                ]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: unref(t)("templateMgmt.locale"),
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
                    prop: "title",
                    label: unref(t)("templateMgmt.variantTitle"),
                    "min-width": "180",
                    "show-overflow-tooltip": ""
                  }, null, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    label: unref(t)("templateMgmt.status"),
                    width: "100",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_tag, {
                        type: statusTagType(row.status),
                        size: "small"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(statusLabel(row.status)), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    label: unref(t)("templateMgmt.version"),
                    width: "80",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode("v" + toDisplayString(row.versionNo), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    label: unref(t)("templateMgmt.updateTime"),
                    width: "170",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(formatTime(row.updateTime)), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    label: unref(t)("templateMgmt.actions"),
                    width: "260",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        class: "template-variant-edit",
                        onClick: ($event) => openVariantEdit(row)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("templateMgmt.editVariant")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      row.status !== 1 ? (openBlock(), createBlock(_component_el_button, {
                        key: 0,
                        link: "",
                        type: "success",
                        class: "template-variant-enable",
                        onClick: ($event) => changeVariantStatus(row, 1)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("templateMgmt.enable")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        link: "",
                        type: "warning",
                        class: "template-variant-disable",
                        onClick: ($event) => changeVariantStatus(row, 0)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("templateMgmt.disable")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        class: "template-variant-history",
                        onClick: ($event) => openHistory(row)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("templateMgmt.history")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_component_el_button, {
                        link: "",
                        type: "danger",
                        class: "template-variant-delete",
                        onClick: ($event) => removeVariant(row)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("templateMgmt.deleteVariant")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, variantLoading.value]
              ]),
              createBaseVNode("div", _hoisted_14, [
                createBaseVNode("div", _hoisted_15, [
                  createBaseVNode("span", _hoisted_16, toDisplayString(unref(t)("templateMgmt.resolverTitle")), 1),
                  createBaseVNode("span", _hoisted_17, toDisplayString(unref(t)("templateMgmt.resolverDesc")), 1)
                ]),
                createBaseVNode("div", _hoisted_18, [
                  createVNode(_component_el_select, {
                    modelValue: resolverLocale.value,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => resolverLocale.value = $event),
                    class: "template-resolve-locale",
                    placeholder: unref(t)("templateMgmt.resolverLocale"),
                    style: { "width": "180px" }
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
                  }, 8, ["modelValue", "placeholder"]),
                  createVNode(_component_el_button, {
                    type: "primary",
                    "data-testid": "template-resolve-btn",
                    onClick: doResolve
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("templateMgmt.resolverAction")), 1)
                    ]),
                    _: 1
                  })
                ]),
                resolveResult.value ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createVNode(_component_el_alert, {
                    type: resolveResult.value.fallback ? "warning" : "success",
                    closable: false,
                    "show-icon": "",
                    "data-testid": "template-resolve-fallback",
                    title: resolveResult.value.fallback ? unref(t)("templateMgmt.resolverFallbackYes") : unref(t)("templateMgmt.resolverFallbackNo")
                  }, null, 8, ["type", "title"]),
                  createBaseVNode("div", _hoisted_20, [
                    createBaseVNode("span", null, [
                      createTextVNode(toDisplayString(unref(t)("templateMgmt.resolverSource")) + ": ", 1),
                      createVNode(_component_el_tag, {
                        size: "small",
                        type: resolveResult.value.fallback ? "info" : "success"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(resolveResult.value.fallback ? unref(t)("templateMgmt.resolverSourceBaseline") : unref(t)("templateMgmt.resolverSourceVariant")), 1)
                        ]),
                        _: 1
                      }, 8, ["type"])
                    ]),
                    createBaseVNode("span", null, toDisplayString(unref(t)("templateMgmt.resolverVersion")) + ": v" + toDisplayString(resolveResult.value.versionNo), 1),
                    createBaseVNode("span", null, toDisplayString(unref(t)("templateMgmt.locale")) + ": " + toDisplayString(resolveResult.value.locale), 1)
                  ]),
                  createBaseVNode("div", _hoisted_21, [
                    createBaseVNode("div", _hoisted_22, toDisplayString(unref(t)("templateMgmt.resolverContent")), 1),
                    createBaseVNode("div", _hoisted_23, toDisplayString(resolveResult.value.title), 1),
                    createBaseVNode("pre", _hoisted_24, toDisplayString(resolveResult.value.content), 1)
                  ])
                ])) : createCommentVNode("", true)
              ])
            ], 64))
          ])
        ]),
        createVNode(_component_el_drawer, {
          modelValue: masterDrawerVisible.value,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => masterDrawerVisible.value = $event),
          title: masterIsEdit.value ? unref(t)("templateMgmt.editMaster") : unref(t)("templateMgmt.addMaster"),
          size: "520px",
          "data-testid": "template-master-drawer"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[12] || (_cache[12] = ($event) => masterDrawerVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: masterSaving.value,
              "data-testid": "template-master-submit",
              onClick: submitMaster
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "masterFormRef",
              ref: masterFormRef,
              model: masterForm,
              rules: masterRules.value,
              "label-width": "110px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  class: "template-master-form-code",
                  label: unref(t)("templateMgmt.code"),
                  prop: "code"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.code,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => masterForm.code = $event),
                      placeholder: unref(t)("templateMgmt.codePlaceholder"),
                      maxlength: "64"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-name",
                  label: unref(t)("templateMgmt.name"),
                  prop: "name"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.name,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => masterForm.name = $event),
                      placeholder: unref(t)("templateMgmt.namePlaceholder"),
                      maxlength: "200"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-category",
                  label: unref(t)("templateMgmt.category"),
                  prop: "category"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.category,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => masterForm.category = $event),
                      placeholder: unref(t)("templateMgmt.categoryPlaceholder"),
                      maxlength: "100"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-baseline-title",
                  label: unref(t)("templateMgmt.baselineTitle"),
                  prop: "baselineTitle"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.baselineTitle,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => masterForm.baselineTitle = $event),
                      maxlength: "300"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-baseline-content",
                  label: unref(t)("templateMgmt.baselineContent"),
                  prop: "baselineContent"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.baselineContent,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => masterForm.baselineContent = $event),
                      type: "textarea",
                      rows: 6
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-remark",
                  label: unref(t)("templateMgmt.remark"),
                  prop: "remark"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: masterForm.remark,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => masterForm.remark = $event),
                      type: "textarea",
                      rows: 2,
                      maxlength: "500"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-master-form-status",
                  label: unref(t)("templateMgmt.status"),
                  prop: "status"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: masterForm.status,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => masterForm.status = $event),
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
        createVNode(_component_el_drawer, {
          modelValue: variantDrawerVisible.value,
          "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => variantDrawerVisible.value = $event),
          title: variantIsEdit.value ? unref(t)("templateMgmt.editVariant") : unref(t)("templateMgmt.addVariant"),
          size: "520px",
          "data-testid": "template-variant-drawer"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[19] || (_cache[19] = ($event) => variantDrawerVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              loading: variantSaving.value,
              "data-testid": "template-variant-submit",
              onClick: submitVariant
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              ref_key: "variantFormRef",
              ref: variantFormRef,
              model: variantForm,
              rules: variantRules.value,
              "label-width": "110px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  class: "template-variant-form-locale",
                  label: unref(t)("templateMgmt.locale"),
                  prop: "locale"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: variantForm.locale,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => variantForm.locale = $event),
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
                  class: "template-variant-form-title",
                  label: unref(t)("templateMgmt.variantTitle"),
                  prop: "title"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: variantForm.title,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => variantForm.title = $event),
                      placeholder: unref(t)("templateMgmt.variantTitlePlaceholder"),
                      maxlength: "300"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-variant-form-content",
                  label: unref(t)("templateMgmt.variantContent"),
                  prop: "content"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: variantForm.content,
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => variantForm.content = $event),
                      type: "textarea",
                      rows: 8,
                      placeholder: unref(t)("templateMgmt.variantContentPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-variant-form-status",
                  label: unref(t)("templateMgmt.status"),
                  prop: "status"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: variantForm.status,
                      "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => variantForm.status = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: unref(t)("templateMgmt.enabled"),
                          value: 1
                        }, null, 8, ["label"]),
                        createVNode(_component_el_option, {
                          label: unref(t)("templateMgmt.disabled"),
                          value: 0
                        }, null, 8, ["label"]),
                        createVNode(_component_el_option, {
                          label: unref(t)("templateMgmt.draft"),
                          value: 2
                        }, null, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  class: "template-variant-form-note",
                  label: unref(t)("templateMgmt.changeNote"),
                  prop: "changeNote"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: variantForm.changeNote,
                      "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => variantForm.changeNote = $event),
                      placeholder: unref(t)("templateMgmt.changeNotePlaceholder"),
                      maxlength: "500"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_drawer, {
          modelValue: historyDrawerVisible.value,
          "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => historyDrawerVisible.value = $event),
          title: unref(t)("templateMgmt.historyTitle"),
          size: "640px",
          "data-testid": "template-history-drawer"
        }, {
          default: withCtx(() => [
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: historyVersions.value,
              border: "",
              "data-testid": "template-history-table"
            }, {
              empty: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.historyEmpty")), 1)
              ]),
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.historyVersion"),
                  width: "90",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createBaseVNode("span", _hoisted_25, "v" + toDisplayString(row.versionNo), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "changeType",
                  label: unref(t)("templateMgmt.historyChangeType"),
                  width: "110",
                  align: "center"
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "changeNote",
                  label: unref(t)("templateMgmt.historyChangeNote"),
                  "min-width": "150",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  prop: "operatedBy",
                  label: unref(t)("templateMgmt.historyOperatedBy"),
                  width: "110",
                  "show-overflow-tooltip": ""
                }, null, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.historyOperatedTime"),
                  width: "160",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(formatTime(row.operatedTime)), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_table_column, {
                  label: unref(t)("templateMgmt.actions"),
                  width: "150",
                  fixed: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "template-history-view",
                      onClick: ($event) => viewHistoryContent(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("templateMgmt.historyView")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "warning",
                      class: "template-history-rollback",
                      onClick: ($event) => rollbackVersion(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("templateMgmt.historyRollback")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, historyLoading.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: historyContentVisible.value,
          "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => historyContentVisible.value = $event),
          title: unref(t)("templateMgmt.historyContentTitle"),
          width: "560px",
          "data-testid": "template-history-content-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[22] || (_cache[22] = ($event) => historyContentVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("templateMgmt.close")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            historyPreview.value ? (openBlock(), createElementBlock("div", _hoisted_26, [
              createBaseVNode("div", _hoisted_27, [
                createVNode(_component_el_tag, { size: "small" }, {
                  default: withCtx(() => [
                    createTextVNode("v" + toDisplayString(historyPreview.value.versionNo), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tag, {
                  size: "small",
                  type: "info"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(historyPreview.value.changeType), 1)
                  ]),
                  _: 1
                })
              ]),
              createBaseVNode("div", _hoisted_28, toDisplayString(historyPreview.value.title), 1),
              createBaseVNode("pre", _hoisted_29, toDisplayString(historyPreview.value.content), 1)
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const TemplateManagement = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b8665ad7"]]);
export {
  TemplateManagement as default
};
