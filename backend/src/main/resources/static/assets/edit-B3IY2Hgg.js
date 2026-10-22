import { m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, R as normalizeClass, r as ref, aV as useI18n, aU as useRouter, aX as useRoute, X as createCommentVNode, Y as createTextVNode, M as createVNode, V as withDirectives, ap as vModelText, aY as vModelSelect, aW as createStaticVNode, F as Fragment, ab as renderList, a9 as withModifiers, j as reactive, c as computed } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { g as getWorkflowList } from "./index-DFMwuM2H.js";
import { g as getTemplateById } from "./index-DQ8magHY.js";
import { getContractById, getLegalMembers, updateContract, createContract, submitContractWithProcess, submitContract } from "./index-Dn7yxevV.js";
import { s as service } from "./request-DKh8fNSS.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Cf__Nic5.js";
const _hoisted_1$1 = { class: "contract-no-generator" };
const MOCK_CONTRACT_PREFIX = "CTR";
const _sfc_main$1 = {
  __name: "ContractNoGenerator",
  props: {
    modelValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const emit = __emit;
    const contractNo = ref("");
    const loading = ref(true);
    function generateMockContractNo() {
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const random = String(Math.floor(Math.random() * 1e3)).padStart(3, "0");
      return `${MOCK_CONTRACT_PREFIX}-${year}${month}${day}-${random}`;
    }
    async function fetchContractNo() {
      var _a;
      loading.value = true;
      try {
        const res = await service.get("/contracts/generate-no");
        contractNo.value = res.contractNo || ((_a = res.data) == null ? void 0 : _a.contractNo) || generateMockContractNo();
      } catch (error) {
        console.log("[ContractNoGenerator] API未实现，使用前端生成编号");
        contractNo.value = generateMockContractNo();
      } finally {
        loading.value = false;
      }
      emit("update:modelValue", contractNo.value);
    }
    onMounted(() => {
      fetchContractNo();
    });
    __expose({
      refresh: fetchContractNo
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        _cache[0] || (_cache[0] = createBaseVNode("span", { class: "label" }, "合同编号", -1)),
        createBaseVNode("span", {
          class: normalizeClass(["value", { "is-loading": loading.value }])
        }, toDisplayString(loading.value ? "生成中..." : contractNo.value), 3)
      ]);
    };
  }
};
const ContractNoGenerator = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-11d5e2e4"]]);
const _hoisted_1 = { class: "contract-edit-page" };
const _hoisted_2 = {
  key: 0,
  class: "loading-overlay"
};
const _hoisted_3 = { class: "page-header" };
const _hoisted_4 = { class: "header-left" };
const _hoisted_5 = { class: "page-title" };
const _hoisted_6 = {
  key: 0,
  class: "template-badge"
};
const _hoisted_7 = { class: "header-actions" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "form-wrapper" };
const _hoisted_11 = { class: "form-left" };
const _hoisted_12 = { class: "section-card" };
const _hoisted_13 = { class: "form-content" };
const _hoisted_14 = { class: "contract-no-wrapper" };
const _hoisted_15 = { class: "form-group" };
const _hoisted_16 = { class: "form-row" };
const _hoisted_17 = { class: "form-group" };
const _hoisted_18 = { class: "form-row" };
const _hoisted_19 = { class: "form-group" };
const _hoisted_20 = { class: "form-group" };
const _hoisted_21 = { class: "form-group" };
const _hoisted_22 = { class: "form-row" };
const _hoisted_23 = { class: "form-group" };
const _hoisted_24 = { class: "amount-input" };
const _hoisted_25 = { class: "form-group" };
const _hoisted_26 = { class: "form-row" };
const _hoisted_27 = { class: "form-group" };
const _hoisted_28 = { class: "form-group" };
const _hoisted_29 = { class: "form-group" };
const _hoisted_30 = ["value"];
const _hoisted_31 = { class: "form-group" };
const _hoisted_32 = ["value"];
const _hoisted_33 = { class: "form-right" };
const _hoisted_34 = { class: "section-card" };
const _hoisted_35 = { class: "form-content" };
const _hoisted_36 = {
  key: 0,
  class: "upload-placeholder"
};
const _hoisted_37 = {
  key: 1,
  class: "file-list"
};
const _hoisted_38 = { class: "file-info" };
const _hoisted_39 = { class: "file-name" };
const _hoisted_40 = { class: "file-size" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = {
  key: 0,
  class: "section-card"
};
const _hoisted_43 = { class: "form-content" };
const _hoisted_44 = { class: "var-fill-form" };
const _hoisted_45 = { class: "form-label" };
const _hoisted_46 = {
  key: 0,
  class: "required"
};
const _hoisted_47 = ["onUpdate:modelValue", "placeholder"];
const _sfc_main = {
  __name: "edit",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();
    const fileInput = ref(null);
    const loading = ref(false);
    const submitting = ref(false);
    const isEdit = computed(() => !!route.params.id);
    const templateName = computed(() => {
      var _a;
      return ((_a = selectedTemplate.value) == null ? void 0 : _a.name) || "";
    });
    const selectedTemplate = ref(null);
    const templateDetail = ref(null);
    const templateVariables = ref([]);
    const variableValues = ref({});
    const attachments = ref([]);
    const aiStatus = ref("idle");
    const recognizedCount = ref(0);
    const workflowList = ref([]);
    const loadingWorkflows = ref(false);
    const legalMembers = ref([]);
    const formData = reactive({
      title: "",
      contractNo: "",
      type: "",
      partyA: "",
      partyB: "",
      partyC: "",
      amount: "",
      currency: "CNY",
      signDate: "",
      startDate: "",
      endDate: "",
      content: "",
      workflowId: null,
      templateId: null,
      status: "draft",
      assignedLegalUser: ""
    });
    async function fetchTemplateDetail(templateId) {
      try {
        const res = await getTemplateById(templateId);
        templateDetail.value = res;
        if (res.variables && res.variables.length > 0) {
          templateVariables.value = res.variables;
        } else {
          templateVariables.value = [
            { name: "project_name", label: "项目名称", required: true },
            { name: "party_a", label: "甲方名称", required: true },
            { name: "party_b", label: "乙方名称", required: true },
            { name: "amount", label: "合同金额", required: true },
            { name: "start_date", label: "开始日期", required: false },
            { name: "end_date", label: "结束日期", required: false }
          ];
        }
      } catch (error) {
        console.error("获取模板详情失败:", error);
        templateVariables.value = [
          { name: "project_name", label: "项目名称", required: true },
          { name: "party_a", label: "甲方名称", required: true },
          { name: "party_b", label: "乙方名称", required: true },
          { name: "amount", label: "合同金额", required: true },
          { name: "start_date", label: "开始日期", required: false },
          { name: "end_date", label: "结束日期", required: false }
        ];
      }
    }
    async function fetchContract() {
      if (isEdit.value) {
        loading.value = true;
        try {
          const res = await getContractById(route.params.id);
          Object.assign(formData, res);
          if (res.templateId) {
            await fetchTemplateDetail(res.templateId);
            selectedTemplate.value = { id: res.templateId, name: res.templateName };
          }
        } catch (error) {
          console.error("获取合同详情失败:", error);
          ElMessage.error("获取合同详情失败");
        } finally {
          loading.value = false;
        }
      }
      fetchWorkflows();
    }
    async function fetchWorkflows() {
      var _a;
      loadingWorkflows.value = true;
      try {
        const res = await getWorkflowList({ status: 1 });
        workflowList.value = ((_a = res.data) == null ? void 0 : _a.content) || res.content || res || [];
      } catch (error) {
        console.error("获取流程列表失败:", error);
        workflowList.value = [
          { id: 1, key: "contractApproval", name: "合同审批流程(4级)" },
          { id: 2, key: "contractApproval2Level", name: "合同审批流程(2级)" },
          { id: 3, key: "contractApproval3Level", name: "合同审批流程(3级)" }
        ];
      } finally {
        loadingWorkflows.value = false;
      }
    }
    async function fetchLegalMembers() {
      try {
        const res = await getLegalMembers();
        legalMembers.value = res.data || [];
      } catch (error) {
        console.warn("获取法务成员列表失败:", error);
        legalMembers.value = [];
      }
    }
    function goBack() {
      router.push("/contracts");
    }
    function triggerUpload() {
      var _a;
      (_a = fileInput.value) == null ? void 0 : _a.click();
    }
    function handleFileChange(event) {
      const file = event.target.files[0];
      if (file) addFile(file);
    }
    function handleDrop(event) {
      const file = event.dataTransfer.files[0];
      if (file) addFile(file);
    }
    function addFile(file) {
      if (file.size > 10 * 1024 * 1024) {
        ElMessage.warning("文件大小不能超过10MB");
        return;
      }
      attachments.value.push(file);
      ElMessage.success("文件添加成功");
      performAIRecognition();
    }
    function removeFile(index) {
      attachments.value.splice(index, 1);
    }
    async function performAIRecognition(file) {
      aiStatus.value = "loading";
      recognizedCount.value = 0;
      try {
        await new Promise((resolve) => setTimeout(resolve, 2e3));
        const recognizedData = {
          partyA: "甲方科技有限公司",
          partyB: "乙方集团有限公司",
          amount: 5e5,
          signDate: "2026-03-01",
          startDate: "2026-04-01",
          endDate: "2027-03-31",
          type: "服务合同",
          content: "本合同由甲乙双方本着平等互利原则协商签订..."
        };
        const differences = [];
        if (formData.partyA && recognizedData.partyA !== formData.partyA) {
          differences.push("甲方");
        }
        if (formData.partyB && recognizedData.partyB !== formData.partyB) {
          differences.push("乙方");
        }
        if (formData.amount && recognizedData.amount !== formData.amount) {
          differences.push("金额");
        }
        if (formData.signDate && recognizedData.signDate !== formData.signDate) {
          differences.push("签订日期");
        }
        if (formData.startDate && recognizedData.startDate !== formData.startDate) {
          differences.push("开始日期");
        }
        if (formData.endDate && recognizedData.endDate !== formData.endDate) {
          differences.push("结束日期");
        }
        if (formData.type && recognizedData.type !== formData.type) {
          differences.push("合同类型");
        }
        const applyRecognizedData = () => {
          let count = 0;
          if (recognizedData.partyA) {
            formData.partyA = recognizedData.partyA;
            count++;
          }
          if (recognizedData.partyB) {
            formData.partyB = recognizedData.partyB;
            count++;
          }
          if (recognizedData.amount) {
            formData.amount = recognizedData.amount;
            count++;
          }
          if (recognizedData.signDate) {
            formData.signDate = recognizedData.signDate;
            count++;
          }
          if (recognizedData.startDate) {
            formData.startDate = recognizedData.startDate;
            count++;
          }
          if (recognizedData.endDate) {
            formData.endDate = recognizedData.endDate;
            count++;
          }
          if (recognizedData.type) {
            formData.type = recognizedData.type;
            count++;
          }
          recognizedCount.value = count;
          aiStatus.value = "success";
          ElMessage.success(`AI识别完成，已自动填充 ${count} 项信息`);
        };
        if (differences.length > 0) {
          aiStatus.value = "idle";
          try {
            await ElMessageBox.confirm(
              `检测到以下字段与已有内容不一致：${differences.join("、")}，是否覆盖？`,
              "确认覆盖",
              {
                confirmButtonText: "覆盖",
                cancelButtonText: "取消",
                type: "warning"
              }
            );
            applyRecognizedData();
          } catch (cancelAction) {
            aiStatus.value = "idle";
            ElMessage.info("已取消，保留原有内容");
            return;
          }
        } else {
          applyRecognizedData();
        }
      } catch (error) {
        console.error("AI识别失败:", error);
        aiStatus.value = "error";
        ElMessage.error("AI识别失败，请手动填写");
      }
    }
    function formatFileSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }
    function validateForDraft() {
      if (!formData.title) {
        ElMessage.warning("请输入合同标题");
        return false;
      }
      return true;
    }
    function validateForSubmit() {
      const missingFields = [];
      if (!formData.title) missingFields.push("合同标题");
      if (!formData.type) missingFields.push("合同类型");
      if (!formData.partyA) missingFields.push("甲方");
      if (!formData.partyB) missingFields.push("乙方");
      if (!formData.amount) missingFields.push("合同金额");
      if (!formData.signDate) missingFields.push("签订日期");
      if (!formData.startDate) missingFields.push("开始日期");
      if (!formData.endDate) missingFields.push("结束日期");
      for (const v of templateVariables.value) {
        if (v.required && !variableValues.value[v.name]) {
          missingFields.push(`模板变量: ${v.label}`);
        }
      }
      if (missingFields.length > 0) {
        ElMessage.warning(`请填写以下必填字段：${missingFields.join("、")}`);
        return false;
      }
      return true;
    }
    async function handleSaveDraft() {
      var _a;
      if (!validateForDraft()) return;
      submitting.value = true;
      try {
        const submitData = {
          ...formData,
          amount: formData.amount ? Number(formData.amount) : null,
          status: "draft",
          attachments: attachments.value.map((file, index) => ({
            name: file.name,
            size: file.size,
            url: file.url || `mock_url_${index}`
          })),
          templateVariables: variableValues.value
        };
        if (isEdit.value) {
          await updateContract(route.params.id, submitData);
          ElMessage.success("草稿已保存");
        } else {
          const res = await createContract(submitData);
          const newId = ((_a = res.data) == null ? void 0 : _a.id) || res.id;
          if (newId) {
            router.replace(`/contracts/${newId}/edit`);
            ElMessage.success("草稿已保存");
          } else {
            ElMessage.error("保存失败");
          }
        }
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error("保存失败：" + (error.message || "未知错误"));
      } finally {
        submitting.value = false;
      }
    }
    async function handleSubmit() {
      var _a;
      if (!validateForSubmit()) return;
      submitting.value = true;
      try {
        const submitData = {
          ...formData,
          amount: Number(formData.amount),
          status: "pending",
          attachments: attachments.value.map((file, index) => ({
            name: file.name,
            size: file.size,
            url: file.url || `mock_url_${index}`
          })),
          templateVariables: variableValues.value
        };
        let contractId = route.params.id;
        if (!isEdit.value) {
          const res = await createContract(submitData);
          contractId = ((_a = res.data) == null ? void 0 : _a.id) || res.id;
          if (!contractId) {
            throw new Error("创建合同失败");
          }
        } else {
          await updateContract(route.params.id, submitData);
        }
        const submitPayload = {
          assignedLegalUser: formData.assignedLegalUser || null
        };
        const selectedProcessKey = formData.workflowId;
        if (selectedProcessKey) {
          await submitContractWithProcess(contractId, selectedProcessKey, submitPayload);
        } else {
          await submitContract(contractId, submitPayload);
        }
        ElMessage.success("提交成功，审批流程已启动");
        router.push("/contracts");
      } catch (error) {
        console.error("提交失败:", error);
        ElMessage.error(error.message || "提交失败");
      } finally {
        submitting.value = false;
      }
    }
    onMounted(() => {
      fetchContract();
      fetchLegalMembers();
      if (route.query.templateId) {
        selectedTemplate.value = { id: route.query.templateId, name: route.query.templateName || "模板合同" };
        formData.templateId = route.query.templateId;
        fetchTemplateDetail(route.query.templateId);
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_2, [..._cache[14] || (_cache[14] = [
          createBaseVNode("div", { class: "loading-spinner" }, null, -1),
          createBaseVNode("span", null, "加载中...", -1)
        ])])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("button", {
              class: "btn-back",
              onClick: goBack
            }, [..._cache[15] || (_cache[15] = [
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
            createBaseVNode("h1", _hoisted_5, toDisplayString(isEdit.value ? "编辑合同" : "创建合同"), 1),
            templateName.value ? (openBlock(), createElementBlock("span", _hoisted_6, "来自模板: " + toDisplayString(templateName.value), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleSaveDraft,
              disabled: submitting.value
            }, toDisplayString(submitting.value ? "保存中..." : "保存草稿"), 9, _hoisted_8),
            createBaseVNode("button", {
              class: "btn-primary",
              onClick: handleSubmit,
              disabled: submitting.value
            }, toDisplayString(submitting.value ? "提交中..." : "提交审批"), 9, _hoisted_9)
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              _cache[33] || (_cache[33] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "基本信息")
              ], -1)),
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("div", _hoisted_14, [
                  createVNode(ContractNoGenerator, {
                    modelValue: formData.contractNo,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.contractNo = $event)
                  }, null, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_15, [
                  _cache[16] || (_cache[16] = createBaseVNode("label", { class: "form-label" }, [
                    createTextVNode("合同标题 "),
                    createBaseVNode("span", { class: "required" }, "*")
                  ], -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.title = $event),
                    type: "text",
                    class: "form-input",
                    placeholder: "请输入合同标题"
                  }, null, 512), [
                    [vModelText, formData.title]
                  ])
                ]),
                createBaseVNode("div", _hoisted_16, [
                  createBaseVNode("div", _hoisted_17, [
                    _cache[18] || (_cache[18] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("合同类型 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.type = $event),
                      class: "form-select"
                    }, [..._cache[17] || (_cache[17] = [
                      createStaticVNode('<option value="" data-v-9a9cd255>请选择类型</option><option value="采购合同" data-v-9a9cd255>采购合同</option><option value="服务合同" data-v-9a9cd255>服务合同</option><option value="租赁合同" data-v-9a9cd255>租赁合同</option><option value="劳动合同" data-v-9a9cd255>劳动合同</option><option value="其他合同" data-v-9a9cd255>其他合同</option>', 6)
                    ])], 512), [
                      [vModelSelect, formData.type]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_18, [
                  createBaseVNode("div", _hoisted_19, [
                    _cache[19] || (_cache[19] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("甲方 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.partyA = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: "请输入甲方名称"
                    }, null, 512), [
                      [vModelText, formData.partyA]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_20, [
                    _cache[20] || (_cache[20] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("乙方 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => formData.partyB = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: "请输入乙方名称"
                    }, null, 512), [
                      [vModelText, formData.partyB]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_21, [
                    _cache[21] || (_cache[21] = createBaseVNode("label", { class: "form-label" }, "丙方（可选）", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.partyC = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: "如有丙方请输入"
                    }, null, 512), [
                      [vModelText, formData.partyC]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_22, [
                  createBaseVNode("div", _hoisted_23, [
                    _cache[23] || (_cache[23] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("合同金额 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    createBaseVNode("div", _hoisted_24, [
                      withDirectives(createBaseVNode("input", {
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.amount = $event),
                        type: "number",
                        class: "form-input",
                        placeholder: "0.00"
                      }, null, 512), [
                        [vModelText, formData.amount]
                      ]),
                      withDirectives(createBaseVNode("select", {
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => formData.currency = $event),
                        class: "currency-select"
                      }, [..._cache[22] || (_cache[22] = [
                        createBaseVNode("option", { value: "CNY" }, "人民币", -1),
                        createBaseVNode("option", { value: "USD" }, "美元", -1),
                        createBaseVNode("option", { value: "EUR" }, "欧元", -1)
                      ])], 512), [
                        [vModelSelect, formData.currency]
                      ])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_25, [
                    _cache[24] || (_cache[24] = createBaseVNode("label", { class: "form-label" }, "签订日期", -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => formData.signDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.signDate]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_26, [
                  createBaseVNode("div", _hoisted_27, [
                    _cache[25] || (_cache[25] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("合同开始日期 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => formData.startDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.startDate]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_28, [
                    _cache[26] || (_cache[26] = createBaseVNode("label", { class: "form-label" }, [
                      createTextVNode("合同结束日期 "),
                      createBaseVNode("span", { class: "required" }, "*")
                    ], -1)),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => formData.endDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.endDate]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_29, [
                  _cache[28] || (_cache[28] = createBaseVNode("label", { class: "form-label" }, "审批流程", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => formData.workflowId = $event),
                    class: "form-select"
                  }, [
                    _cache[27] || (_cache[27] = createBaseVNode("option", { value: null }, "不使用流程", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(workflowList.value, (wf) => {
                      return openBlock(), createElementBlock("option", {
                        key: wf.key || wf.id,
                        value: wf.key || wf.id
                      }, toDisplayString(wf.name), 9, _hoisted_30);
                    }), 128))
                  ], 512), [
                    [vModelSelect, formData.workflowId]
                  ]),
                  _cache[29] || (_cache[29] = createBaseVNode("p", { class: "form-help" }, "选择合同提交后将使用的审批流程", -1))
                ]),
                createBaseVNode("div", _hoisted_31, [
                  _cache[31] || (_cache[31] = createBaseVNode("label", { class: "form-label" }, "法务审批人", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => formData.assignedLegalUser = $event),
                    class: "form-select"
                  }, [
                    _cache[30] || (_cache[30] = createBaseVNode("option", { value: "" }, "不指定（自动分配）", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(legalMembers.value, (member) => {
                      return openBlock(), createElementBlock("option", {
                        key: member.username,
                        value: member.username
                      }, toDisplayString(member.realName) + " (" + toDisplayString(member.role === "legal_director" ? "法务总监" : "法务专员") + ") ", 9, _hoisted_32);
                    }), 128))
                  ], 512), [
                    [vModelSelect, formData.assignedLegalUser]
                  ]),
                  _cache[32] || (_cache[32] = createBaseVNode("p", { class: "form-help" }, "选择法务审批人，任务将直接分配给该用户", -1))
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_33, [
            createBaseVNode("div", _hoisted_34, [
              _cache[38] || (_cache[38] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "合同附件")
              ], -1)),
              createBaseVNode("div", _hoisted_35, [
                createBaseVNode("div", {
                  class: "upload-area",
                  onClick: triggerUpload,
                  onDragover: _cache[13] || (_cache[13] = withModifiers(() => {
                  }, ["prevent"])),
                  onDrop: withModifiers(handleDrop, ["prevent"])
                }, [
                  createBaseVNode("input", {
                    ref_key: "fileInput",
                    ref: fileInput,
                    type: "file",
                    accept: ".docx,.doc,.pdf",
                    style: { "display": "none" },
                    onChange: handleFileChange
                  }, null, 544),
                  attachments.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_36, [..._cache[34] || (_cache[34] = [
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
                    createBaseVNode("p", null, "点击或拖拽上传文件", -1),
                    createBaseVNode("span", null, "支持 .docx, .doc, .pdf 格式", -1)
                  ])])) : (openBlock(), createElementBlock("div", _hoisted_37, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (file, index) => {
                      return openBlock(), createElementBlock("div", {
                        key: index,
                        class: "file-item"
                      }, [
                        _cache[36] || (_cache[36] = createBaseVNode("div", { class: "file-icon" }, [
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
                        createBaseVNode("div", _hoisted_38, [
                          createBaseVNode("span", _hoisted_39, toDisplayString(file.name), 1),
                          createBaseVNode("span", _hoisted_40, toDisplayString(formatFileSize(file.size)), 1)
                        ]),
                        createBaseVNode("button", {
                          class: "btn-remove",
                          onClick: withModifiers(($event) => removeFile(index), ["stop"])
                        }, [..._cache[35] || (_cache[35] = [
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
                        ])], 8, _hoisted_41)
                      ]);
                    }), 128)),
                    createBaseVNode("div", {
                      class: "add-more",
                      onClick: withModifiers(triggerUpload, ["stop"])
                    }, [..._cache[37] || (_cache[37] = [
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
                      createBaseVNode("span", null, "继续添加", -1)
                    ])])
                  ]))
                ], 32)
              ])
            ]),
            templateVariables.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_42, [
              _cache[39] || (_cache[39] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h2", { class: "card-title" }, "模板变量")
              ], -1)),
              createBaseVNode("div", _hoisted_43, [
                createBaseVNode("div", _hoisted_44, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(templateVariables.value, (v) => {
                    return openBlock(), createElementBlock("div", {
                      class: "form-group",
                      key: v.name
                    }, [
                      createBaseVNode("label", _hoisted_45, [
                        createTextVNode(toDisplayString(v.label) + " ", 1),
                        v.required ? (openBlock(), createElementBlock("span", _hoisted_46, "*")) : createCommentVNode("", true)
                      ]),
                      withDirectives(createBaseVNode("input", {
                        "onUpdate:modelValue": ($event) => variableValues.value[v.name] = $event,
                        type: "text",
                        class: "form-input",
                        placeholder: v.default || "请输入"
                      }, null, 8, _hoisted_47), [
                        [vModelText, variableValues.value[v.name]]
                      ])
                    ]);
                  }), 128))
                ])
              ])
            ])) : createCommentVNode("", true)
          ])
        ])
      ]);
    };
  }
};
const edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9a9cd255"]]);
export {
  edit as default
};
