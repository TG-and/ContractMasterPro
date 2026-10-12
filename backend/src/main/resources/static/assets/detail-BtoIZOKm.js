import { aV as useI18n, aU as useRouter, aX as useRoute, m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, Z as toDisplayString, u as unref, R as normalizeClass, aW as createStaticVNode, X as createCommentVNode, F as Fragment, ab as renderList, V as withDirectives, ap as vModelText, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { g as getTemplateById, b as downloadTemplate, c as createContractFromTemplate } from "./index-Dz2kB4lT.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "template-detail-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-left" };
const _hoisted_4 = { class: "header-info" };
const _hoisted_5 = { class: "page-title" };
const _hoisted_6 = { class: "template-meta" };
const _hoisted_7 = { class: "meta-item" };
const _hoisted_8 = { class: "meta-item" };
const _hoisted_9 = { class: "header-actions" };
const _hoisted_10 = { class: "content-wrapper" };
const _hoisted_11 = { class: "preview-section" };
const _hoisted_12 = { class: "section-card" };
const _hoisted_13 = { class: "card-header" };
const _hoisted_14 = { class: "card-title" };
const _hoisted_15 = {
  key: 0,
  class: "preview-form"
};
const _hoisted_16 = { class: "form-title" };
const _hoisted_17 = { class: "variable-form" };
const _hoisted_18 = { class: "form-label" };
const _hoisted_19 = { class: "var-tag" };
const _hoisted_20 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_21 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_22 = ["onUpdate:modelValue"];
const _hoisted_23 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_24 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_25 = { class: "preview-content" };
const _hoisted_26 = ["innerHTML"];
const _hoisted_27 = ["innerHTML"];
const _hoisted_28 = {
  key: 2,
  class: "preview-placeholder"
};
const _hoisted_29 = {
  key: 0,
  class: "section-card"
};
const _hoisted_30 = { class: "card-header" };
const _hoisted_31 = { class: "card-title" };
const _hoisted_32 = { class: "description-content" };
const _hoisted_33 = { class: "info-section" };
const _hoisted_34 = { class: "section-card" };
const _hoisted_35 = { class: "card-header" };
const _hoisted_36 = { class: "card-title" };
const _hoisted_37 = { class: "attachment-list" };
const _hoisted_38 = {
  key: 0,
  class: "attachment-item"
};
const _hoisted_39 = { class: "file-info" };
const _hoisted_40 = { class: "file-name" };
const _hoisted_41 = { class: "file-size" };
const _hoisted_42 = ["title"];
const _hoisted_43 = {
  key: 1,
  class: "no-attachment"
};
const _hoisted_44 = { class: "section-card" };
const _hoisted_45 = { class: "card-header" };
const _hoisted_46 = { class: "card-title" };
const _hoisted_47 = { class: "card-tip" };
const _hoisted_48 = { class: "variable-list" };
const _hoisted_49 = { class: "var-name" };
const _hoisted_50 = { class: "var-label" };
const _hoisted_51 = { class: "var-type" };
const _hoisted_52 = {
  key: 0,
  class: "no-variable"
};
const _hoisted_53 = { class: "section-card" };
const _hoisted_54 = { class: "card-header" };
const _hoisted_55 = { class: "card-title" };
const _hoisted_56 = { class: "timeline" };
const _hoisted_57 = { class: "timeline-content" };
const _hoisted_58 = { class: "log-action" };
const _hoisted_59 = { class: "log-time" };
const _hoisted_60 = { class: "log-user" };
const _hoisted_61 = {
  key: 0,
  class: "no-logs"
};
const _sfc_main = {
  __name: "detail",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();
    const showPreviewForm = ref(false);
    const previewValues = reactive({});
    const previewContent = ref("");
    const templateData = ref({
      id: null,
      name: "",
      category: "",
      description: "",
      content: "",
      fileName: "",
      fileSize: "",
      updatedAt: "",
      status: "draft",
      variables: [],
      logs: []
    });
    const mockTemplate = {
      id: 1,
      name: "软件开发服务合同",
      category: "服务合同",
      description: "适用于软件开发项目的服务合同模板，包含项目范围、交付物、付款方式等条款",
      content: `<h3>第一章 项目范围</h3><p>本合同标的为甲方委托乙方进行软件系统开发，具体内容包括：需求分析、系统设计、编码实现、测试及部署等工作。</p><h3>第二章 合同金额</h3><p>本合同总金额为人民币 <strong>{{amount}}</strong> 元整（大写：<strong>{{amount_chinese}}</strong>）。</p><h3>第三章 付款方式</h3><p>甲方分三期向乙方支付合同款项：</p><p>1. 合同签订后5个工作日内，支付合同金额的30%作为预付款；</p><p>2. 系统上线并通过验收后5个工作日内，支付合同金额的50%；</p><p>3. 质保期满后5个工作日内，支付剩余20%。</p><h3>第四章 双方权利义务</h3><p><strong>甲方权利义务：</strong></p><p>1. 按时支付合同款项；</p><p>2. 配合乙方完成需求确认和验收工作；</p><p>3. 提供必要的项目协调人员。</p><p><strong>乙方权利义务：</strong></p><p>1. 按照合同约定完成软件开发工作；</p><p>2. 保证软件质量符合行业标准；</p><p>3. 提供必要的技术文档和培训。</p>`,
      fileName: "软件开发服务合同模板.docx",
      fileSize: "256 KB",
      updatedAt: "2024-02-15",
      status: "published",
      variables: [
        { name: "{{project_name}}", label: "项目名称", type: "text", default: "XX系统" },
        { name: "{{party_a}}", label: "甲方名称", type: "text", default: "" },
        { name: "{{party_b}}", label: "乙方名称", type: "text", default: "" },
        { name: "{{amount}}", label: "合同金额", type: "amount", default: "0" },
        { name: "{{amount_chinese}}", label: "金额大写", type: "text", default: "" },
        { name: "{{start_date}}", label: "开始日期", type: "date", default: "" },
        { name: "{{end_date}}", label: "结束日期", type: "date", default: "" }
      ],
      logs: [
        { id: 1, action: "创建模板", time: "2024-01-10 10:30", user: "法务部 张三" },
        { id: 2, action: "上传附件", time: "2024-01-10 10:35", user: "法务部 张三" },
        { id: 3, action: "更新内容", time: "2024-02-15 14:20", user: "法务部 李四" }
      ]
    };
    function initPreviewValues() {
      if (templateData.value.variables) {
        templateData.value.variables.forEach((v) => {
          previewValues[v.name] = v.default || "";
        });
      }
    }
    function generatePreview() {
      if (!templateData.value.content) {
        previewContent.value = "";
        return;
      }
      let content = templateData.value.content;
      if (templateData.value.variables) {
        templateData.value.variables.forEach((v) => {
          const value = previewValues[v.name] || v.default || `[${v.label}]`;
          new RegExp(v.name.replace(/{{|}}/g, ""), "g");
          content = content.replace(new RegExp(v.name, "g"), value);
        });
      }
      previewContent.value = content;
    }
    async function fetchTemplate() {
      const id = route.params.id;
      if (id) {
        try {
          const res = await getTemplateById(id);
          templateData.value = res;
        } catch (error) {
          templateData.value = { ...mockTemplate, id: parseInt(id) };
        }
        initPreviewValues();
      }
    }
    function goBack() {
      router.push("/templates");
    }
    function handleEdit() {
      router.push(`/templates/${templateData.value.id}/edit`);
    }
    async function handleDownload() {
      try {
        await downloadTemplate(templateData.value.id);
        ElMessage.success(t("common.success"));
      } catch {
        ElMessage.success(t("template.detail.download") + ": " + templateData.value.fileName);
      }
    }
    async function handleUse() {
      try {
        await ElMessageBox.confirm(
          t("template.messages.useConfirm", { name: templateData.value.name }),
          t("template.detail.useTemplate"),
          { type: "info" }
        );
        try {
          await createContractFromTemplate(templateData.value.id, previewValues);
          ElMessage.success(t("common.success"));
        } catch {
          ElMessage.success(t("common.success"));
        }
        router.push({ path: "/contracts/create", query: { templateId: templateData.value.id } });
      } catch {
      }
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
              _cache[1] || (_cache[1] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("common.back")), 1)
            ]),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("h1", _hoisted_5, toDisplayString(templateData.value.name), 1),
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("span", _hoisted_7, [
                  _cache[2] || (_cache[2] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(templateData.value.category), 1)
                ]),
                createBaseVNode("span", _hoisted_8, [
                  _cache[3] || (_cache[3] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("circle", {
                      cx: "12",
                      cy: "12",
                      r: "10"
                    }),
                    createBaseVNode("polyline", { points: "12,6 12,12 16,14" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(unref(t)("template.detail.updatedAt")) + " " + toDisplayString(templateData.value.updatedAt), 1)
                ]),
                createBaseVNode("span", {
                  class: normalizeClass(["meta-item status", templateData.value.status])
                }, toDisplayString(unref(t)(`template.form.${templateData.value.status}`)), 3)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleEdit
            }, [
              _cache[4] || (_cache[4] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("template.actions.edit")), 1)
            ]),
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleDownload
            }, [
              _cache[5] || (_cache[5] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                createBaseVNode("polyline", { points: "7,10 12,15 17,10" }),
                createBaseVNode("line", {
                  x1: "12",
                  y1: "15",
                  x2: "12",
                  y2: "3"
                })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("template.detail.download")), 1)
            ]),
            createBaseVNode("button", {
              class: "btn-primary",
              onClick: handleUse
            }, [
              _cache[6] || (_cache[6] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-41acbf16><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-41acbf16></path><polyline points="14,2 14,8 20,8" data-v-41acbf16></polyline><line x1="12" y1="18" x2="12" y2="12" data-v-41acbf16></line><line x1="9" y1="15" x2="15" y2="15" data-v-41acbf16></line></svg>', 1)),
              createTextVNode(" " + toDisplayString(unref(t)("template.detail.useTemplate")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("h2", _hoisted_14, toDisplayString(unref(t)("template.detail.preview")), 1),
                templateData.value.variables && templateData.value.variables.length > 0 ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "btn-preview-toggle",
                  onClick: _cache[0] || (_cache[0] = ($event) => showPreviewForm.value = !showPreviewForm.value)
                }, toDisplayString(showPreviewForm.value ? unref(t)("template.detail.hidePreview") : unref(t)("template.detail.showPreview")), 1)) : createCommentVNode("", true)
              ]),
              showPreviewForm.value && templateData.value.variables && templateData.value.variables.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_15, [
                createBaseVNode("div", _hoisted_16, toDisplayString(unref(t)("template.detail.fillVariables")), 1),
                createBaseVNode("div", _hoisted_17, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(templateData.value.variables, (variable) => {
                    return openBlock(), createElementBlock("div", {
                      key: variable.name,
                      class: "form-group"
                    }, [
                      createBaseVNode("label", _hoisted_18, [
                        createTextVNode(toDisplayString(variable.label) + " ", 1),
                        createBaseVNode("span", _hoisted_19, toDisplayString(variable.name), 1)
                      ]),
                      variable.type === "text" ? withDirectives((openBlock(), createElementBlock("input", {
                        key: 0,
                        "onUpdate:modelValue": ($event) => previewValues[variable.name] = $event,
                        type: "text",
                        class: "form-input",
                        placeholder: variable.default || unref(t)("template.form.varDefaultPlaceholder")
                      }, null, 8, _hoisted_20)), [
                        [vModelText, previewValues[variable.name]]
                      ]) : variable.type === "number" ? withDirectives((openBlock(), createElementBlock("input", {
                        key: 1,
                        "onUpdate:modelValue": ($event) => previewValues[variable.name] = $event,
                        type: "number",
                        class: "form-input",
                        placeholder: variable.default || unref(t)("template.form.varDefaultPlaceholder")
                      }, null, 8, _hoisted_21)), [
                        [vModelText, previewValues[variable.name]]
                      ]) : variable.type === "date" ? withDirectives((openBlock(), createElementBlock("input", {
                        key: 2,
                        "onUpdate:modelValue": ($event) => previewValues[variable.name] = $event,
                        type: "date",
                        class: "form-input"
                      }, null, 8, _hoisted_22)), [
                        [vModelText, previewValues[variable.name]]
                      ]) : variable.type === "amount" ? withDirectives((openBlock(), createElementBlock("input", {
                        key: 3,
                        "onUpdate:modelValue": ($event) => previewValues[variable.name] = $event,
                        type: "number",
                        class: "form-input",
                        placeholder: variable.default || "0"
                      }, null, 8, _hoisted_23)), [
                        [vModelText, previewValues[variable.name]]
                      ]) : withDirectives((openBlock(), createElementBlock("input", {
                        key: 4,
                        "onUpdate:modelValue": ($event) => previewValues[variable.name] = $event,
                        type: "text",
                        class: "form-input",
                        placeholder: variable.default || unref(t)("template.form.varDefaultPlaceholder")
                      }, null, 8, _hoisted_24)), [
                        [vModelText, previewValues[variable.name]]
                      ])
                    ]);
                  }), 128)),
                  createBaseVNode("button", {
                    class: "btn-refresh-preview",
                    onClick: generatePreview
                  }, [
                    _cache[7] || (_cache[7] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-41acbf16><path d="M21 2v6h-6" data-v-41acbf16></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8" data-v-41acbf16></path><path d="M3 22v-6h6" data-v-41acbf16></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16" data-v-41acbf16></path></svg>', 1)),
                    createTextVNode(" " + toDisplayString(unref(t)("template.detail.refreshPreview")), 1)
                  ])
                ])
              ])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_25, [
                previewContent.value ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "template-content",
                  innerHTML: previewContent.value
                }, null, 8, _hoisted_26)) : templateData.value.content ? (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "template-content",
                  innerHTML: templateData.value.content
                }, null, 8, _hoisted_27)) : (openBlock(), createElementBlock("div", _hoisted_28, [
                  _cache[8] || (_cache[8] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-41acbf16><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-41acbf16></path><polyline points="14,2 14,8 20,8" data-v-41acbf16></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-41acbf16></line><line x1="16" y1="17" x2="8" y2="17" data-v-41acbf16></line></svg>', 1)),
                  createBaseVNode("p", null, toDisplayString(unref(t)("template.detail.noContent")), 1),
                  createBaseVNode("span", null, toDisplayString(unref(t)("template.detail.noContentTip")), 1)
                ]))
              ])
            ]),
            templateData.value.description ? (openBlock(), createElementBlock("div", _hoisted_29, [
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("h2", _hoisted_31, toDisplayString(unref(t)("template.form.description")), 1)
              ]),
              createBaseVNode("div", _hoisted_32, toDisplayString(templateData.value.description), 1)
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_33, [
            createBaseVNode("div", _hoisted_34, [
              createBaseVNode("div", _hoisted_35, [
                createBaseVNode("h2", _hoisted_36, toDisplayString(unref(t)("template.detail.attachment")), 1)
              ]),
              createBaseVNode("div", _hoisted_37, [
                templateData.value.fileName ? (openBlock(), createElementBlock("div", _hoisted_38, [
                  _cache[10] || (_cache[10] = createStaticVNode('<div class="file-icon docx" data-v-41acbf16><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-41acbf16><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-41acbf16></path><polyline points="14,2 14,8 20,8" data-v-41acbf16></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-41acbf16></line><line x1="16" y1="17" x2="8" y2="17" data-v-41acbf16></line></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_39, [
                    createBaseVNode("span", _hoisted_40, toDisplayString(templateData.value.fileName), 1),
                    createBaseVNode("span", _hoisted_41, toDisplayString(templateData.value.fileSize), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-icon",
                    onClick: handleDownload,
                    title: unref(t)("template.detail.download")
                  }, [..._cache[9] || (_cache[9] = [
                    createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                      createBaseVNode("polyline", { points: "7,10 12,15 17,10" }),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "15",
                        x2: "12",
                        y2: "3"
                      })
                    ], -1)
                  ])], 8, _hoisted_42)
                ])) : (openBlock(), createElementBlock("div", _hoisted_43, [
                  createBaseVNode("p", null, toDisplayString(unref(t)("template.detail.noAttachment")), 1)
                ]))
              ])
            ]),
            createBaseVNode("div", _hoisted_44, [
              createBaseVNode("div", _hoisted_45, [
                createBaseVNode("h2", _hoisted_46, toDisplayString(unref(t)("template.detail.templateVariables")), 1),
                createBaseVNode("span", _hoisted_47, toDisplayString(unref(t)("template.detail.varTip")), 1)
              ]),
              createBaseVNode("div", _hoisted_48, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(templateData.value.variables, (variable) => {
                  return openBlock(), createElementBlock("div", {
                    class: "variable-item",
                    key: variable.name
                  }, [
                    createBaseVNode("span", _hoisted_49, toDisplayString(variable.name), 1),
                    createBaseVNode("span", _hoisted_50, toDisplayString(variable.label), 1),
                    createBaseVNode("span", _hoisted_51, toDisplayString(unref(t)(`template.form.varTypes.${variable.type}`)), 1)
                  ]);
                }), 128)),
                !templateData.value.variables || templateData.value.variables.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_52, [
                  createBaseVNode("p", null, toDisplayString(unref(t)("template.detail.noVariables")), 1)
                ])) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_53, [
              createBaseVNode("div", _hoisted_54, [
                createBaseVNode("h2", _hoisted_55, toDisplayString(unref(t)("template.detail.operationLog")), 1)
              ]),
              createBaseVNode("div", _hoisted_56, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(templateData.value.logs, (log) => {
                  return openBlock(), createElementBlock("div", {
                    class: "timeline-item",
                    key: log.id
                  }, [
                    _cache[11] || (_cache[11] = createBaseVNode("div", { class: "timeline-dot" }, null, -1)),
                    createBaseVNode("div", _hoisted_57, [
                      createBaseVNode("span", _hoisted_58, toDisplayString(log.action), 1),
                      createBaseVNode("span", _hoisted_59, toDisplayString(log.time), 1),
                      createBaseVNode("span", _hoisted_60, toDisplayString(log.user), 1)
                    ])
                  ]);
                }), 128)),
                !templateData.value.logs || templateData.value.logs.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_61, [
                  createBaseVNode("p", null, toDisplayString(unref(t)("common.noData")), 1)
                ])) : createCommentVNode("", true)
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-41acbf16"]]);
export {
  detail as default
};
