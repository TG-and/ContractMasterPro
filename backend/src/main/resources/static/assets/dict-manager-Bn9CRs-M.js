import { aq as ElMessageBox, f as ElMessage } from "./element-plus-GodikQFf.js";
import { s as service } from "./request-CtLw092p.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, Y as createTextVNode, F as Fragment, ab as renderList, I as createBlock, P as createBaseVNode, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "card-header" };
const _sfc_main = {
  __name: "dict-manager",
  setup(__props) {
    const activeTab = ref("types");
    const dictTypes = ref([]);
    const dictDataList = ref([]);
    const selectedDictId = ref(null);
    const typeDialogVisible = ref(false);
    const typeDialogTitle = ref("新增字典");
    const typeForm = reactive({
      id: null,
      name: "",
      code: "",
      description: ""
    });
    const dataDialogVisible = ref(false);
    const dataDialogTitle = ref("新增数据");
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
        dictTypes.value = res.data || [];
      } catch (e) {
        console.error("加载字典类型失败", e);
      }
    }
    async function loadDictData() {
      if (!selectedDictId.value) return;
      try {
        const res = await service.get(`/dict/data/${selectedDictId.value}`);
        dictDataList.value = res.data || [];
      } catch (e) {
        console.error("加载字典数据失败", e);
      }
    }
    function handleAdd() {
      typeForm.id = null;
      typeForm.name = "";
      typeForm.code = "";
      typeForm.description = "";
      typeDialogTitle.value = "新增字典";
      typeDialogVisible.value = true;
    }
    function handleEditType(row) {
      typeForm.id = row.id;
      typeForm.name = row.name;
      typeForm.code = row.code;
      typeForm.description = row.description;
      typeDialogTitle.value = "编辑字典";
      typeDialogVisible.value = true;
    }
    async function handleSaveType() {
      try {
        await service.post("/dict/types", typeForm);
        ElMessage.success("保存成功");
        typeDialogVisible.value = false;
        loadDictTypes();
      } catch (e) {
        ElMessage.error("保存失败");
      }
    }
    async function handleDeleteType(row) {
      try {
        await ElMessageBox.confirm("确定删除该字典吗？", "提示", { type: "warning" });
        await service.delete(`/dict/types/${row.id}`);
        ElMessage.success("删除成功");
        loadDictTypes();
      } catch (e) {
        if (e !== "cancel") {
          ElMessage.error("删除失败");
        }
      }
    }
    function handleAddData() {
      if (!selectedDictId.value) {
        ElMessage.warning("请先选择字典类型");
        return;
      }
      dataForm.id = null;
      dataForm.dictId = selectedDictId.value;
      dataForm.label = "";
      dataForm.value = "";
      dataForm.sort = 0;
      dataDialogTitle.value = "新增数据";
      dataDialogVisible.value = true;
    }
    function handleEditData(row) {
      dataForm.id = row.id;
      dataForm.dictId = row.dictId;
      dataForm.label = row.label;
      dataForm.value = row.value;
      dataForm.sort = row.sort;
      dataDialogTitle.value = "编辑数据";
      dataDialogVisible.value = true;
    }
    async function handleSaveData() {
      try {
        await service.post("/dict/data", dataForm);
        ElMessage.success("保存成功");
        dataDialogVisible.value = false;
        loadDictData();
      } catch (e) {
        ElMessage.error("保存失败");
      }
    }
    async function handleDeleteData(row) {
      try {
        await ElMessageBox.confirm("确定删除该数据吗？", "提示", { type: "warning" });
        await service.delete(`/dict/data/${row.id}`);
        ElMessage.success("删除成功");
        loadDictData();
      } catch (e) {
        if (e !== "cancel") {
          ElMessage.error("删除失败");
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
              _cache[13] || (_cache[13] = createBaseVNode("span", null, "数据字典", -1)),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleAdd
              }, {
                default: withCtx(() => [..._cache[12] || (_cache[12] = [
                  createTextVNode("新增字典", -1)
                ])]),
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
                  label: "字典类型",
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
                          label: "字典名称"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "code",
                          label: "字典编码"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "description",
                          label: "描述"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "180"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: ($event) => handleEditType(row)
                            }, {
                              default: withCtx(() => [..._cache[14] || (_cache[14] = [
                                createTextVNode("编辑", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "danger",
                              onClick: ($event) => handleDeleteType(row)
                            }, {
                              default: withCtx(() => [..._cache[15] || (_cache[15] = [
                                createTextVNode("删除", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "字典数据",
                  name: "data"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form, { inline: true }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, { label: "字典类型" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_select, {
                              modelValue: selectedDictId.value,
                              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedDictId.value = $event),
                              placeholder: "请选择",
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
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "primary",
                              onClick: handleAddData
                            }, {
                              default: withCtx(() => [..._cache[16] || (_cache[16] = [
                                createTextVNode("新增数据", -1)
                              ])]),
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
                          label: "显示标签"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "value",
                          label: "值"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "sort",
                          label: "排序",
                          width: "80"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "180"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: ($event) => handleEditData(row)
                            }, {
                              default: withCtx(() => [..._cache[17] || (_cache[17] = [
                                createTextVNode("编辑", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "danger",
                              onClick: ($event) => handleDeleteData(row)
                            }, {
                              default: withCtx(() => [..._cache[18] || (_cache[18] = [
                                createTextVNode("删除", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                })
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
              default: withCtx(() => [..._cache[19] || (_cache[19] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSaveType
            }, {
              default: withCtx(() => [..._cache[20] || (_cache[20] = [
                createTextVNode("确定", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: typeForm,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, { label: "字典名称" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.name,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => typeForm.name = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "字典编码" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.code,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => typeForm.code = $event),
                      disabled: !!typeForm.id
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "描述" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: typeForm.description,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => typeForm.description = $event),
                      type: "textarea"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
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
              default: withCtx(() => [..._cache[21] || (_cache[21] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSaveData
            }, {
              default: withCtx(() => [..._cache[22] || (_cache[22] = [
                createTextVNode("确定", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: dataForm,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, { label: "显示标签" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: dataForm.label,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dataForm.label = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "值" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: dataForm.value,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => dataForm.value = $event)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "排序" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: dataForm.sort,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => dataForm.sort = $event),
                      min: 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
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
const dictManager = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5c43d4bf"]]);
export {
  dictManager as default
};
