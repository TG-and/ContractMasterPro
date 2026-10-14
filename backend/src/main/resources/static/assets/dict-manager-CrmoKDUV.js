import { aq as ElMessageBox, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { aV as useI18n, r as ref, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, Y as createTextVNode, Z as toDisplayString, F as Fragment, ab as renderList, I as createBlock, P as createBaseVNode, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { s as service } from "./index-J3nciGAx.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "card-header" };
const _sfc_main = {
  __name: "dict-manager",
  setup(__props) {
    const { t } = useI18n();
    const activeTab = ref("types");
    const dictTypes = ref([]);
    const dictDataList = ref([]);
    const selectedDictId = ref(null);
    const typeDialogVisible = ref(false);
    const typeDialogTitle = ref(t("platform.dict.addType"));
    const typeForm = reactive({
      id: null,
      name: "",
      code: "",
      description: ""
    });
    const dataDialogVisible = ref(false);
    const dataDialogTitle = ref(t("platform.dict.addData"));
    const dataForm = reactive({
      id: null,
      dictId: null,
      label: "",
      value: "",
      sort: 0
    });
    onMounted(() => {
      loadDictTypes();
    });
    async function loadDictTypes() {
      try {
        const res = await service.get("/dict/types");
        dictTypes.value = Array.isArray(res) ? res : (res == null ? void 0 : res.data) || [];
      } catch (e) {
        console.error("加载字典类型失败", e);
      }
    }
    async function loadDictData() {
      if (!selectedDictId.value) return;
      try {
        const res = await service.get(`/dict/data/${selectedDictId.value}`);
        dictDataList.value = Array.isArray(res) ? res : (res == null ? void 0 : res.data) || [];
      } catch (e) {
        console.error("加载字典数据失败", e);
      }
    }
    function handleAdd() {
      typeForm.id = null;
      typeForm.name = "";
      typeForm.code = "";
      typeForm.description = "";
      typeDialogTitle.value = t("platform.dict.addType");
      typeDialogVisible.value = true;
    }
    function handleEditType(row) {
      typeForm.id = row.id;
      typeForm.name = row.name;
      typeForm.code = row.code;
      typeForm.description = row.description;
      typeDialogTitle.value = t("platform.dict.editType");
      typeDialogVisible.value = true;
    }
    async function handleSaveType() {
      try {
        await service.post("/dict/types", typeForm);
        ElMessage.success(t("common.saveSuccess"));
        typeDialogVisible.value = false;
        loadDictTypes();
      } catch (e) {
        ElMessage.error(t("common.saveFailed"));
      }
    }
    async function handleDeleteType(row) {
      try {
        await ElMessageBox.confirm(t("platform.dict.confirmDeleteType"), t("common.tip"), { type: "warning" });
        await service.delete(`/dict/types/${row.id}`);
        ElMessage.success(t("common.deleteSuccess"));
        loadDictTypes();
      } catch (e) {
        if (e !== "cancel") {
          ElMessage.error(t("common.deleteFailed"));
        }
      }
    }
    function handleAddData() {
      if (!selectedDictId.value) {
        ElMessage.warning(t("platform.dict.selectTypeFirst"));
        return;
      }
      dataForm.id = null;
      dataForm.dictId = selectedDictId.value;
      dataForm.label = "";
      dataForm.value = "";
      dataForm.sort = 0;
      dataDialogTitle.value = t("platform.dict.addData");
      dataDialogVisible.value = true;
    }
    function handleEditData(row) {
      dataForm.id = row.id;
      dataForm.dictId = row.dictId;
      dataForm.label = row.label;
      dataForm.value = row.value;
      dataForm.sort = row.sort;
      dataDialogTitle.value = t("platform.dict.editData");
      dataDialogVisible.value = true;
    }
    async function handleSaveData() {
      try {
        await service.post("/dict/data", dataForm);
        ElMessage.success(t("common.saveSuccess"));
        dataDialogVisible.value = false;
        loadDictData();
      } catch (e) {
        ElMessage.error(t("common.saveFailed"));
      }
    }
    async function handleDeleteData(row) {
      try {
        await ElMessageBox.confirm(t("platform.dict.confirmDeleteData"), t("common.tip"), { type: "warning" });
        await service.delete(`/dict/data/${row.id}`);
        ElMessage.success(t("common.deleteSuccess"));
        loadDictData();
      } catch (e) {
        if (e !== "cancel") {
          ElMessage.error(t("common.deleteFailed"));
        }
      }
    }
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_card = resolveComponent("el-card");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_input_number = resolveComponent("el-input-number");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_el_card, null, {
          header: withCtx(() => [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("span", null, toDisplayString(_ctx.$t("platform.dict.title")), 1),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleAdd
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.$t("platform.dict.addType")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => activeTab.value = $event)
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("platform.dict.typeTab"),
                  name: "types"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table, {
                      data: dictTypes.value,
                      border: "",
                      stripe: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "id",
                          label: "ID",
                          width: "80"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "name",
                          label: _ctx.$t("platform.dict.name")
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "code",
                          label: _ctx.$t("platform.dict.code")
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "description",
                          label: _ctx.$t("common.description")
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: _ctx.$t("common.actions"),
                          width: "180"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: ($event) => handleEditType(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.edit")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "danger",
                              onClick: ($event) => handleDeleteType(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("platform.dict.dataTab"),
                  name: "data"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form, { inline: true }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: _ctx.$t("platform.dict.type")
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: selectedDictId.value,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedDictId.value = $event),
                              placeholder: _ctx.$t("common.pleaseSelect"),
                              onChange: loadDictData
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(dictTypes.value, (item) => {
                                  return openBlock(), createBlock(_component_el_option, {
                                    key: item.id,
                                    label: item.name,
                                    value: item.id
                                  }, null, 8, ["label", "value"]);
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_form_item, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "primary",
                              onClick: handleAddData
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("platform.dict.addData")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table, {
                      data: dictDataList.value,
                      border: "",
                      stripe: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "id",
                          label: "ID",
                          width: "80"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "label",
                          label: _ctx.$t("platform.dict.label")
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "value",
                          label: _ctx.$t("platform.dict.value")
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "sort",
                          label: _ctx.$t("common.order"),
                          width: "80"
                        }, null, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          label: _ctx.$t("common.actions"),
                          width: "180"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: ($event) => handleEditData(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.edit")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "danger",
                              onClick: ($event) => handleDeleteData(row)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        createVNode(_component_el_dialog, {
          modelValue: typeDialogVisible.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => typeDialogVisible.value = $event),
          title: typeDialogTitle.value,
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[5] || (_cache[5] = ($event) => typeDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSaveType
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.ok")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: typeForm,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("platform.dict.name")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.name,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => typeForm.name = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("platform.dict.code")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.code,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => typeForm.code = $event),
                      disabled: !!typeForm.id
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("common.description")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.description,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => typeForm.description = $event),
                      type: "textarea"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: dataDialogVisible.value,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => dataDialogVisible.value = $event),
          title: dataDialogTitle.value,
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[10] || (_cache[10] = ($event) => dataDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSaveData
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.ok")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: dataForm,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("platform.dict.label")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: dataForm.label,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dataForm.label = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("platform.dict.value")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: dataForm.value,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => dataForm.value = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("common.order")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: dataForm.sort,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => dataForm.sort = $event),
                      min: 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const DictManager = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cd3bd0c1"]]);
export {
  DictManager as default
};
