import { aV as useI18n, aU as useRouter, aX as useRoute, m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, Z as toDisplayString, u as unref, V as withDirectives, ap as vModelText, aY as vModelSelect, F as Fragment, ab as renderList, X as createCommentVNode, a9 as withModifiers, am as vModelRadio, c as computed, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "template-edit-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-left" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "header-actions" };
const _hoisted_6 = { class: "form-wrapper" };
const _hoisted_7 = { class: "form-main" };
const _hoisted_8 = { class: "section-card" };
const _hoisted_9 = { class: "card-header" };
const _hoisted_10 = { class: "card-title" };
const _hoisted_11 = { class: "form-content" };
const _hoisted_12 = { class: "form-group" };
const _hoisted_13 = { class: "form-label" };
const _hoisted_14 = ["placeholder"];
const _hoisted_15 = { class: "form-row" };
const _hoisted_16 = { class: "form-group" };
const _hoisted_17 = { class: "form-label" };
const _hoisted_18 = { value: "" };
const _hoisted_19 = { value: "采购合同" };
const _hoisted_20 = { value: "服务合同" };
const _hoisted_21 = { value: "租赁合同" };
const _hoisted_22 = { value: "劳动合同" };
const _hoisted_23 = { value: "其他合同" };
const _hoisted_24 = { class: "form-group" };
const _hoisted_25 = { class: "form-label" };
const _hoisted_26 = ["placeholder"];
const _hoisted_27 = { class: "section-card" };
const _hoisted_28 = { class: "card-header" };
const _hoisted_29 = { class: "card-title" };
const _hoisted_30 = { class: "header-tip" };
const _hoisted_31 = { class: "form-content" };
const _hoisted_32 = { class: "editor-wrapper" };
const _hoisted_33 = ["placeholder"];
const _hoisted_34 = { class: "section-card" };
const _hoisted_35 = { class: "card-header" };
const _hoisted_36 = { class: "card-title" };
const _hoisted_37 = { class: "form-content" };
const _hoisted_38 = { class: "variable-table" };
const _hoisted_39 = { class: "table-header" };
const _hoisted_40 = { class: "col-name" };
const _hoisted_41 = { class: "col-label" };
const _hoisted_42 = { class: "col-type" };
const _hoisted_43 = { class: "col-default" };
const _hoisted_44 = { class: "col-action" };
const _hoisted_45 = { class: "table-body" };
const _hoisted_46 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_47 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_48 = ["onUpdate:modelValue"];
const _hoisted_49 = { value: "text" };
const _hoisted_50 = { value: "number" };
const _hoisted_51 = { value: "date" };
const _hoisted_52 = { value: "amount" };
const _hoisted_53 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_54 = ["onClick"];
const _hoisted_55 = {
  key: 0,
  class: "empty-vars"
};
const _hoisted_56 = { class: "form-side" };
const _hoisted_57 = { class: "section-card" };
const _hoisted_58 = { class: "card-header" };
const _hoisted_59 = { class: "card-title" };
const _hoisted_60 = { class: "form-content" };
const _hoisted_61 = {
  key: 0,
  class: "upload-placeholder"
};
const _hoisted_62 = {
  key: 1,
  class: "file-preview"
};
const _hoisted_63 = { class: "file-info" };
const _hoisted_64 = { class: "file-name" };
const _hoisted_65 = { class: "file-size" };
const _hoisted_66 = { class: "upload-tip" };
const _hoisted_67 = { class: "section-card" };
const _hoisted_68 = { class: "card-header" };
const _hoisted_69 = { class: "card-title" };
const _hoisted_70 = { class: "form-content" };
const _hoisted_71 = { class: "form-group" };
const _hoisted_72 = { class: "form-label" };
const _hoisted_73 = { class: "status-options" };
const _hoisted_74 = { class: "radio-label" };
const _hoisted_75 = { class: "radio-label" };
const _sfc_main = {
  __name: "edit",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();
    const fileInput = ref(null);
    const isEdit = computed(() => !!route.params.id);
    const formData = ref({
      name: "",
      category: "",
      description: "",
      content: "",
      variables: [],
      file: null,
      status: "draft"
    });
    const mockEditData = computed(() => ({
      id: 1,
      name: t("template.samples.edit.name"),
      category: "服务合同",
      description: t("template.samples.edit.description"),
      content: t("template.samples.edit.content"),
      variables: [
        { name: "{{project_name}}", label: t("template.samples.varLabels.projectName"), type: "text", default: "" },
        { name: "{{party_a}}", label: t("template.samples.varLabels.partyA"), type: "text", default: "" },
        { name: "{{party_b}}", label: t("template.samples.varLabels.partyB"), type: "text", default: "" },
        { name: "{{amount}}", label: t("template.samples.varLabels.amount"), type: "amount", default: "0" }
      ]
    }));
    function fetchTemplate() {
      if (isEdit.value) {
        formData.value = { ...mockEditData.value };
      }
    }
    function goBack() {
      router.push("/templates");
    }
    function triggerUpload() {
      var _a;
      (_a = fileInput.value) == null ? void 0 : _a.click();
    }
    function handleFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        formData.value.file = file;
        ElMessage.success(t("template.messages.fileUploadSuccess"));
      }
    }
    function handleDrop(event) {
      const file = event.dataTransfer.files[0];
      if (file && (file.name.endsWith(".docx") || file.name.endsWith(".doc"))) {
        formData.value.file = file;
        ElMessage.success(t("template.messages.fileUploadSuccess"));
      } else {
        ElMessage.warning(t("template.messages.invalidFile"));
      }
    }
    function removeFile() {
      formData.value.file = null;
    }
    function formatFileSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }
    function addVariable() {
      formData.value.variables.push({
        name: "",
        label: "",
        type: "text",
        default: ""
      });
    }
    function removeVariable(index) {
      formData.value.variables.splice(index, 1);
    }
    function handleSaveDraft() {
      if (!formData.value.name) {
        ElMessage.warning(t("template.messages.nameRequired"));
        return;
      }
      if (!formData.value.category) {
        ElMessage.warning(t("template.messages.categoryRequired"));
        return;
      }
      formData.value.status = "draft";
      ElMessage.success(t("template.messages.saveDraft"));
    }
    function handleSubmit() {
      if (!formData.value.name) {
        ElMessage.warning(t("template.messages.nameRequired"));
        return;
      }
      if (!formData.value.category) {
        ElMessage.warning(t("template.messages.categoryRequired"));
        return;
      }
      formData.value.status = "published";
      ElMessage.success(t("template.messages.publishSuccess"));
      router.push("/templates");
    }
    onMounted(() => {
      fetchTemplate();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("button", {
              class: "btn-back",
              onClick: goBack
            }, [
              _cache[7] || (_cache[7] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("common.back")), 1)
            ]),
            createBaseVNode("h1", _hoisted_4, toDisplayString(isEdit.value ? unref(t)("template.editTitle") : unref(t)("template.createNew")), 1)
          ]),
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleSaveDraft
            }, toDisplayString(unref(t)("template.form.saveDraft")), 1),
            createBaseVNode("button", {
              class: "btn-primary",
              onClick: handleSubmit
            }, toDisplayString(unref(t)("template.form.savePublish")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("div", _hoisted_9, [
                createBaseVNode("h2", _hoisted_10, toDisplayString(unref(t)("template.form.basicInfo")), 1)
              ]),
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("label", _hoisted_13, [
                    createTextVNode(toDisplayString(unref(t)("template.form.name")) + " ", 1),
                    _cache[8] || (_cache[8] = createBaseVNode("span", { class: "required" }, "*", -1))
                  ]),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.value.name = $event),
                    type: "text",
                    class: "form-input",
                    placeholder: unref(t)("template.form.namePlaceholder")
                  }, null, 8, _hoisted_14), [
                    [vModelText, formData.value.name]
                  ])
                ]),
                createBaseVNode("div", _hoisted_15, [
                  createBaseVNode("div", _hoisted_16, [
                    createBaseVNode("label", _hoisted_17, [
                      createTextVNode(toDisplayString(unref(t)("template.form.category")) + " ", 1),
                      _cache[9] || (_cache[9] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.category = $event),
                      class: "form-select"
                    }, [
                      createBaseVNode("option", _hoisted_18, toDisplayString(unref(t)("template.form.categoryPlaceholder")), 1),
                      createBaseVNode("option", _hoisted_19, toDisplayString(unref(t)("template.categories.purchase")), 1),
                      createBaseVNode("option", _hoisted_20, toDisplayString(unref(t)("template.categories.service")), 1),
                      createBaseVNode("option", _hoisted_21, toDisplayString(unref(t)("template.categories.rental")), 1),
                      createBaseVNode("option", _hoisted_22, toDisplayString(unref(t)("template.categories.labor")), 1),
                      createBaseVNode("option", _hoisted_23, toDisplayString(unref(t)("template.categories.other")), 1)
                    ], 512), [
                      [vModelSelect, formData.value.category]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_24, [
                  createBaseVNode("label", _hoisted_25, toDisplayString(unref(t)("template.form.description")), 1),
                  withDirectives(createBaseVNode("textarea", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.value.description = $event),
                    class: "form-textarea",
                    placeholder: unref(t)("template.form.descriptionPlaceholder"),
                    rows: "3"
                  }, null, 8, _hoisted_26), [
                    [vModelText, formData.value.description]
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_27, [
              createBaseVNode("div", _hoisted_28, [
                createBaseVNode("h2", _hoisted_29, toDisplayString(unref(t)("template.form.content")), 1),
                createBaseVNode("div", _hoisted_30, [
                  createBaseVNode("span", null, toDisplayString(unref(t)("template.form.contentTip")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_31, [
                createBaseVNode("div", _hoisted_32, [
                  withDirectives(createBaseVNode("textarea", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.value.content = $event),
                    class: "form-textarea editor",
                    placeholder: unref(t)("template.form.contentExample"),
                    rows: "20"
                  }, null, 8, _hoisted_33), [
                    [vModelText, formData.value.content]
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_34, [
              createBaseVNode("div", _hoisted_35, [
                createBaseVNode("h2", _hoisted_36, toDisplayString(unref(t)("template.form.variables")), 1),
                createBaseVNode("button", {
                  class: "btn-add-var",
                  onClick: addVariable
                }, [
                  _cache[10] || (_cache[10] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("line", {
                      x1: "12",
                      y1: "5",
                      x2: "12",
                      y2: "19"
                    }),
                    createBaseVNode("line", {
                      x1: "5",
                      y1: "12",
                      x2: "19",
                      y2: "12"
                    })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(unref(t)("template.form.addVariable")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_37, [
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("div", _hoisted_39, [
                    createBaseVNode("span", _hoisted_40, toDisplayString(unref(t)("template.form.varName")), 1),
                    createBaseVNode("span", _hoisted_41, toDisplayString(unref(t)("template.form.varLabel")), 1),
                    createBaseVNode("span", _hoisted_42, toDisplayString(unref(t)("template.form.varType")), 1),
                    createBaseVNode("span", _hoisted_43, toDisplayString(unref(t)("template.form.varDefault")), 1),
                    createBaseVNode("span", _hoisted_44, toDisplayString(unref(t)("template.form.varAction")), 1)
                  ]),
                  createBaseVNode("div", _hoisted_45, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(formData.value.variables, (variable, index) => {
                      return openBlock(), createElementBlock("div", {
                        class: "table-row",
                        key: index
                      }, [
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.name = $event,
                          type: "text",
                          class: "form-input col-name",
                          placeholder: unref(t)("template.form.varNamePlaceholder")
                        }, null, 8, _hoisted_46), [
                          [vModelText, variable.name]
                        ]),
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.label = $event,
                          type: "text",
                          class: "form-input col-label",
                          placeholder: unref(t)("template.form.varLabelPlaceholder")
                        }, null, 8, _hoisted_47), [
                          [vModelText, variable.label]
                        ]),
                        withDirectives(createBaseVNode("select", {
                          "onUpdate:modelValue": ($event) => variable.type = $event,
                          class: "form-select col-type"
                        }, [
                          createBaseVNode("option", _hoisted_49, toDisplayString(unref(t)("template.form.varTypes.text")), 1),
                          createBaseVNode("option", _hoisted_50, toDisplayString(unref(t)("template.form.varTypes.number")), 1),
                          createBaseVNode("option", _hoisted_51, toDisplayString(unref(t)("template.form.varTypes.date")), 1),
                          createBaseVNode("option", _hoisted_52, toDisplayString(unref(t)("template.form.varTypes.amount")), 1)
                        ], 8, _hoisted_48), [
                          [vModelSelect, variable.type]
                        ]),
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.default = $event,
                          type: "text",
                          class: "form-input col-default",
                          placeholder: unref(t)("template.form.varDefaultPlaceholder")
                        }, null, 8, _hoisted_53), [
                          [vModelText, variable.default]
                        ]),
                        createBaseVNode("button", {
                          class: "btn-remove",
                          onClick: ($event) => removeVariable(index)
                        }, [..._cache[11] || (_cache[11] = [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("line", {
                              x1: "18",
                              y1: "6",
                              x2: "6",
                              y2: "18"
                            }),
                            createBaseVNode("line", {
                              x1: "6",
                              y1: "6",
                              x2: "18",
                              y2: "18"
                            })
                          ], -1)
                        ])], 8, _hoisted_54)
                      ]);
                    }), 128)),
                    formData.value.variables.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_55, [
                      createBaseVNode("p", null, toDisplayString(unref(t)("template.form.noVariables")), 1),
                      createBaseVNode("span", null, toDisplayString(unref(t)("template.form.noVariablesTip")), 1)
                    ])) : createCommentVNode("", true)
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_56, [
            createBaseVNode("div", _hoisted_57, [
              createBaseVNode("div", _hoisted_58, [
                createBaseVNode("h2", _hoisted_59, toDisplayString(unref(t)("template.form.attachment")), 1)
              ]),
              createBaseVNode("div", _hoisted_60, [
                createBaseVNode("div", {
                  class: "upload-area",
                  onClick: triggerUpload,
                  onDragover: _cache[4] || (_cache[4] = withModifiers(() => {
                  }, ["prevent"])),
                  onDrop: withModifiers(handleDrop, ["prevent"])
                }, [
                  createBaseVNode("input", {
                    ref_key: "fileInput",
                    ref: fileInput,
                    type: "file",
                    accept: ".docx,.doc",
                    style: { "display": "none" },
                    onChange: handleFileChange
                  }, null, 544),
                  !formData.value.file ? (openBlock(), createElementBlock("div", _hoisted_61, [
                    _cache[12] || (_cache[12] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.5"
                    }, [
                      createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                      createBaseVNode("polyline", { points: "17,8 12,3 7,8" }),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "3",
                        x2: "12",
                        y2: "15"
                      })
                    ], -1)),
                    createBaseVNode("p", null, toDisplayString(unref(t)("template.form.uploadPlaceholder")), 1),
                    createBaseVNode("span", null, toDisplayString(unref(t)("template.form.uploadFormat")), 1)
                  ])) : (openBlock(), createElementBlock("div", _hoisted_62, [
                    _cache[14] || (_cache[14] = createBaseVNode("div", { class: "file-icon" }, [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "1.5"
                      }, [
                        createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                        createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                      ])
                    ], -1)),
                    createBaseVNode("div", _hoisted_63, [
                      createBaseVNode("span", _hoisted_64, toDisplayString(formData.value.file.name), 1),
                      createBaseVNode("span", _hoisted_65, toDisplayString(formatFileSize(formData.value.file.size)), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-remove-file",
                      onClick: withModifiers(removeFile, ["stop"])
                    }, [..._cache[13] || (_cache[13] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("line", {
                          x1: "18",
                          y1: "6",
                          x2: "6",
                          y2: "18"
                        }),
                        createBaseVNode("line", {
                          x1: "6",
                          y1: "6",
                          x2: "18",
                          y2: "18"
                        })
                      ], -1)
                    ])])
                  ]))
                ], 32),
                createBaseVNode("p", _hoisted_66, toDisplayString(unref(t)("template.form.attachmentTip")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_67, [
              createBaseVNode("div", _hoisted_68, [
                createBaseVNode("h2", _hoisted_69, toDisplayString(unref(t)("template.form.publishSettings")), 1)
              ]),
              createBaseVNode("div", _hoisted_70, [
                createBaseVNode("div", _hoisted_71, [
                  createBaseVNode("label", _hoisted_72, toDisplayString(unref(t)("template.form.status")), 1),
                  createBaseVNode("div", _hoisted_73, [
                    createBaseVNode("label", _hoisted_74, [
                      withDirectives(createBaseVNode("input", {
                        type: "radio",
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.value.status = $event),
                        value: "draft"
                      }, null, 512), [
                        [vModelRadio, formData.value.status]
                      ]),
                      _cache[15] || (_cache[15] = createBaseVNode("span", { class: "radio-custom" }, null, -1)),
                      createTextVNode(" " + toDisplayString(unref(t)("template.form.draft")), 1)
                    ]),
                    createBaseVNode("label", _hoisted_75, [
                      withDirectives(createBaseVNode("input", {
                        type: "radio",
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.value.status = $event),
                        value: "published"
                      }, null, 512), [
                        [vModelRadio, formData.value.status]
                      ]),
                      _cache[16] || (_cache[16] = createBaseVNode("span", { class: "radio-custom" }, null, -1)),
                      createTextVNode(" " + toDisplayString(unref(t)("template.form.published")), 1)
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b6ef65b6"]]);
export {
  edit as default
};
