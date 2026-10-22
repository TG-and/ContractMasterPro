import { aU as useRouter, aX as useRoute, m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, Z as toDisplayString, V as withDirectives, ap as vModelText, aY as vModelSelect, aW as createStaticVNode, F as Fragment, ab as renderList, X as createCommentVNode, a9 as withModifiers, am as vModelRadio, c as computed, r as ref } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "template-edit-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-left" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "form-wrapper" };
const _hoisted_6 = { class: "form-main" };
const _hoisted_7 = { class: "section-card" };
const _hoisted_8 = { class: "form-content" };
const _hoisted_9 = { class: "form-group" };
const _hoisted_10 = { class: "form-row" };
const _hoisted_11 = { class: "form-group" };
const _hoisted_12 = { class: "form-group" };
const _hoisted_13 = { class: "section-card" };
const _hoisted_14 = { class: "form-content" };
const _hoisted_15 = { class: "editor-wrapper" };
const _hoisted_16 = { class: "section-card" };
const _hoisted_17 = { class: "form-content" };
const _hoisted_18 = { class: "variable-table" };
const _hoisted_19 = { class: "table-body" };
const _hoisted_20 = ["onUpdate:modelValue"];
const _hoisted_21 = ["onUpdate:modelValue"];
const _hoisted_22 = ["onUpdate:modelValue"];
const _hoisted_23 = ["onUpdate:modelValue"];
const _hoisted_24 = ["onClick"];
const _hoisted_25 = {
  key: 0,
  class: "empty-vars"
};
const _hoisted_26 = { class: "form-side" };
const _hoisted_27 = { class: "section-card" };
const _hoisted_28 = { class: "form-content" };
const _hoisted_29 = {
  key: 0,
  class: "upload-placeholder"
};
const _hoisted_30 = {
  key: 1,
  class: "file-preview"
};
const _hoisted_31 = { class: "file-info" };
const _hoisted_32 = { class: "file-name" };
const _hoisted_33 = { class: "file-size" };
const _hoisted_34 = { class: "section-card" };
const _hoisted_35 = { class: "form-content" };
const _hoisted_36 = { class: "form-group" };
const _hoisted_37 = { class: "status-options" };
const _hoisted_38 = { class: "radio-label" };
const _hoisted_39 = { class: "radio-label" };
const _sfc_main = {
  __name: "edit",
  setup(__props) {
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
    const mockEditData = {
      id: 1,
      name: "软件开发服务合同",
      category: "服务合同",
      description: "适用于软件开发项目的服务合同模板",
      content: "{{project_name}}软件项目开发合同\n\n甲方（委托方）：{{party_a}}\n乙方（受托方）：{{party_b}}\n\n一、项目内容\n本合同标的为甲方委托乙方进行{{project_name}}的开发工作。",
      variables: [
        { name: "{{project_name}}", label: "项目名称", type: "text", default: "" },
        { name: "{{party_a}}", label: "甲方名称", type: "text", default: "" },
        { name: "{{party_b}}", label: "乙方名称", type: "text", default: "" },
        { name: "{{amount}}", label: "合同金额", type: "amount", default: "0" }
      ]
    };
    function fetchTemplate() {
      if (isEdit.value) {
        formData.value = { ...mockEditData };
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
        ElMessage.success("文件上传成功");
      }
    }
    function handleDrop(event) {
      const file = event.dataTransfer.files[0];
      if (file && (file.name.endsWith(".docx") || file.name.endsWith(".doc"))) {
        formData.value.file = file;
        ElMessage.success("文件上传成功");
      } else {
        ElMessage.warning("请上传Word文件");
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
        ElMessage.warning("请输入模板名称");
        return;
      }
      if (!formData.value.category) {
        ElMessage.warning("请选择模板分类");
        return;
      }
      formData.value.status = "draft";
      ElMessage.success("草稿保存成功");
    }
    function handleSubmit() {
      if (!formData.value.name) {
        ElMessage.warning("请输入模板名称");
        return;
      }
      if (!formData.value.category) {
        ElMessage.warning("请选择模板分类");
        return;
      }
      formData.value.status = "published";
      ElMessage.success("模板保存并发布成功");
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
            }, [..._cache[7] || (_cache[7] = [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1),
              createTextVNode(" 返回 ", -1)
            ])]),
            createBaseVNode("h1", _hoisted_4, toDisplayString(isEdit.value ? "编辑模板" : "创建模板"), 1)
          ]),
          createBaseVNode("div", { class: "header-actions" }, [
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleSaveDraft
            }, "保存草稿"),
            createBaseVNode("button", {
              class: "btn-primary",
              onClick: handleSubmit
            }, "保存并发布")
          ])
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              _cache[12] || (_cache[12] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "基本信息")
              ], -1)),
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("div", _hoisted_9, [
                  _cache[8] || (_cache[8] = createBaseVNode("label", { class: "form-label" }, [
                    createTextVNode("模板名称 "),
                    createBaseVNode("span", { class: "required" }, "*")
                  ], -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.value.name = $event),
                    type: "text",
                    class: "form-input",
                    placeholder: "请输入模板名称"
                  }, null, 512), [
                    [vModelText, formData.value.name]
                  ])
                ]),
                createBaseVNode("div", _hoisted_10, [
                  createBaseVNode("div", _hoisted_11, [
                    _cache[10] || (_cache[10] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("模板分类 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.category = $event),
                      class: "form-select"
                    }, [..._cache[9] || (_cache[9] = [
                      createStaticVNode('<option value="" data-v-2264c6b8>请选择分类</option><option value="采购合同" data-v-2264c6b8>采购合同</option><option value="服务合同" data-v-2264c6b8>服务合同</option><option value="租赁合同" data-v-2264c6b8>租赁合同</option><option value="劳动合同" data-v-2264c6b8>劳动合同</option><option value="其他合同" data-v-2264c6b8>其他合同</option>', 6)
                    ])], 512), [
                      [vModelSelect, formData.value.category]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_12, [
                  _cache[11] || (_cache[11] = createBaseVNode("label", { class: "form-label" }, "模板描述", -1)),
                  withDirectives(createBaseVNode("textarea", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.value.description = $event),
                    class: "form-textarea",
                    placeholder: "请输入模板描述",
                    rows: "3"
                  }, null, 512), [
                    [vModelText, formData.value.description]
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_13, [
              _cache[13] || (_cache[13] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "模板内容"),
                createBaseVNode("div", { class: "header-tip" }, [
                  createBaseVNode("span", null, "使用 {{变量名}} 格式定义变量")
                ])
              ], -1)),
              createBaseVNode("div", _hoisted_14, [
                createBaseVNode("div", _hoisted_15, [
                  withDirectives(createBaseVNode("textarea", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.value.content = $event),
                    class: "form-textarea editor",
                    placeholder: "请输入模板内容...\n示例：\n{{project_name}}软件项目开发合同\n\n甲方（委托方）：{{party_a}}\n乙方（受托方）：{{party_b}}\n\n一、项目内容\n本合同标的为甲方委托乙方进行{{project_name}}的开发工作...\n\n二、合同金额\n本合同总金额为人民币{{amount}}元整...",
                    rows: "20"
                  }, null, 512), [
                    [vModelText, formData.value.content]
                  ])
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("div", { class: "card-header" }, [
                _cache[15] || (_cache[15] = createBaseVNode("h2", { class: "card-title" }, "模板变量定义", -1)),
                createBaseVNode("button", {
                  class: "btn-add-var",
                  onClick: addVariable
                }, [..._cache[14] || (_cache[14] = [
                  createBaseVNode("svg", {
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
                  ], -1),
                  createTextVNode(" 添加变量 ", -1)
                ])])
              ]),
              createBaseVNode("div", _hoisted_17, [
                createBaseVNode("div", _hoisted_18, [
                  _cache[19] || (_cache[19] = createStaticVNode('<div class="table-header" data-v-2264c6b8><span class="col-name" data-v-2264c6b8>变量名</span><span class="col-label" data-v-2264c6b8>显示名称</span><span class="col-type" data-v-2264c6b8>类型</span><span class="col-default" data-v-2264c6b8>默认值</span><span class="col-action" data-v-2264c6b8>操作</span></div>', 1)),
                  createBaseVNode("div", _hoisted_19, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(formData.value.variables, (variable, index) => {
                      return openBlock(), createElementBlock("div", {
                        class: "table-row",
                        key: index
                      }, [
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.name = $event,
                          type: "text",
                          class: "form-input col-name",
                          placeholder: "如：{{party_a}}"
                        }, null, 8, _hoisted_20), [
                          [vModelText, variable.name]
                        ]),
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.label = $event,
                          type: "text",
                          class: "form-input col-label",
                          placeholder: "如：甲方名称"
                        }, null, 8, _hoisted_21), [
                          [vModelText, variable.label]
                        ]),
                        withDirectives(createBaseVNode("select", {
                          "onUpdate:modelValue": ($event) => variable.type = $event,
                          class: "form-select col-type"
                        }, [..._cache[16] || (_cache[16] = [
                          createBaseVNode("option", { value: "text" }, "文本", -1),
                          createBaseVNode("option", { value: "number" }, "数字", -1),
                          createBaseVNode("option", { value: "date" }, "日期", -1),
                          createBaseVNode("option", { value: "amount" }, "金额", -1)
                        ])], 8, _hoisted_22), [
                          [vModelSelect, variable.type]
                        ]),
                        withDirectives(createBaseVNode("input", {
                          "onUpdate:modelValue": ($event) => variable.default = $event,
                          type: "text",
                          class: "form-input col-default",
                          placeholder: "默认值（可选）"
                        }, null, 8, _hoisted_23), [
                          [vModelText, variable.default]
                        ]),
                        createBaseVNode("button", {
                          class: "btn-remove",
                          onClick: ($event) => removeVariable(index)
                        }, [..._cache[17] || (_cache[17] = [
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
                        ])], 8, _hoisted_24)
                      ]);
                    }), 128)),
                    formData.value.variables.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_25, [..._cache[18] || (_cache[18] = [
                      createBaseVNode("p", null, "暂未定义变量", -1),
                      createBaseVNode("span", null, '点击"添加变量"或直接在内容中使用 {{变量名}} 格式', -1)
                    ])])) : createCommentVNode("", true)
                  ])
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_26, [
            createBaseVNode("div", _hoisted_27, [
              _cache[24] || (_cache[24] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "模板附件")
              ], -1)),
              createBaseVNode("div", _hoisted_28, [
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
                  !formData.value.file ? (openBlock(), createElementBlock("div", _hoisted_29, [..._cache[20] || (_cache[20] = [
                    createBaseVNode("svg", {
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
                    ], -1),
                    createBaseVNode("p", null, "点击或拖拽上传Word文件", -1),
                    createBaseVNode("span", null, "支持 .docx, .doc 格式", -1)
                  ])])) : (openBlock(), createElementBlock("div", _hoisted_30, [
                    _cache[22] || (_cache[22] = createBaseVNode("div", { class: "file-icon" }, [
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
                    createBaseVNode("div", _hoisted_31, [
                      createBaseVNode("span", _hoisted_32, toDisplayString(formData.value.file.name), 1),
                      createBaseVNode("span", _hoisted_33, toDisplayString(formatFileSize(formData.value.file.size)), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-remove-file",
                      onClick: withModifiers(removeFile, ["stop"])
                    }, [..._cache[21] || (_cache[21] = [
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
                _cache[23] || (_cache[23] = createBaseVNode("p", { class: "upload-tip" }, "上传Word模板文件，方便用户下载使用", -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_34, [
              _cache[30] || (_cache[30] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "发布设置")
              ], -1)),
              createBaseVNode("div", _hoisted_35, [
                createBaseVNode("div", _hoisted_36, [
                  _cache[29] || (_cache[29] = createBaseVNode("label", { class: "form-label" }, "模板状态", -1)),
                  createBaseVNode("div", _hoisted_37, [
                    createBaseVNode("label", _hoisted_38, [
                      withDirectives(createBaseVNode("input", {
                        type: "radio",
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.value.status = $event),
                        value: "draft"
                      }, null, 512), [
                        [vModelRadio, formData.value.status]
                      ]),
                      _cache[25] || (_cache[25] = createBaseVNode("span", { class: "radio-custom" }, null, -1)),
                      _cache[26] || (_cache[26] = createTextVNode(" 草稿 ", -1))
                    ]),
                    createBaseVNode("label", _hoisted_39, [
                      withDirectives(createBaseVNode("input", {
                        type: "radio",
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.value.status = $event),
                        value: "published"
                      }, null, 512), [
                        [vModelRadio, formData.value.status]
                      ]),
                      _cache[27] || (_cache[27] = createBaseVNode("span", { class: "radio-custom" }, null, -1)),
                      _cache[28] || (_cache[28] = createTextVNode(" 已发布 ", -1))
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
const edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2264c6b8"]]);
export {
  edit as default
};
