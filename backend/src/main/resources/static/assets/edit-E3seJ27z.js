import { m as onMounted, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, R as normalizeClass, r as ref, aV as useI18n, aU as useRouter, aX as useRoute, u as unref, X as createCommentVNode, Y as createTextVNode, M as createVNode, V as withDirectives, ap as vModelText, aY as vModelSelect, F as Fragment, ab as renderList, a9 as withModifiers, c as computed, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { g as getWorkflowList } from "./index-FsP7Gi3y.js";
import { g as getTemplateById } from "./index-C0-Ih3gs.js";
import { getContractById, getLegalMembers, updateContract, createContract, submitContractWithProcess, submitContract } from "./index-0TJK_ScU.js";
import { s as service, a as useLocaleStore, F as FALLBACK_CURRENCIES } from "./index-B2dJdZDe.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1$1 = { class: "contract-no-generator" };
const _hoisted_2$1 = { class: "label" };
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
        createBaseVNode("span", _hoisted_2$1, toDisplayString(_ctx.$t("contract.no")), 1),
        createBaseVNode("span", {
          class: normalizeClass(["value", { "is-loading": loading.value }])
        }, toDisplayString(loading.value ? _ctx.$t("contract.messages.generating") : contractNo.value), 3)
      ]);
    };
  }
};
const ContractNoGenerator = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-d2a776aa"]]);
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
const _hoisted_13 = { class: "card-header" };
const _hoisted_14 = { class: "card-title" };
const _hoisted_15 = { class: "form-content" };
const _hoisted_16 = { class: "contract-no-wrapper" };
const _hoisted_17 = { class: "form-group" };
const _hoisted_18 = { class: "form-label" };
const _hoisted_19 = ["placeholder"];
const _hoisted_20 = { class: "form-row" };
const _hoisted_21 = { class: "form-group" };
const _hoisted_22 = { class: "form-label" };
const _hoisted_23 = { value: "" };
const _hoisted_24 = { value: "采购合同" };
const _hoisted_25 = { value: "服务合同" };
const _hoisted_26 = { value: "租赁合同" };
const _hoisted_27 = { value: "劳动合同" };
const _hoisted_28 = { value: "其他合同" };
const _hoisted_29 = { class: "form-row" };
const _hoisted_30 = { class: "form-group" };
const _hoisted_31 = { class: "form-label" };
const _hoisted_32 = ["placeholder"];
const _hoisted_33 = { class: "form-group" };
const _hoisted_34 = { class: "form-label" };
const _hoisted_35 = ["placeholder"];
const _hoisted_36 = { class: "form-group" };
const _hoisted_37 = { class: "form-label" };
const _hoisted_38 = ["placeholder"];
const _hoisted_39 = { class: "form-row" };
const _hoisted_40 = { class: "form-group" };
const _hoisted_41 = { class: "form-label" };
const _hoisted_42 = { class: "amount-input" };
const _hoisted_43 = ["value"];
const _hoisted_44 = { class: "form-group" };
const _hoisted_45 = { class: "form-label" };
const _hoisted_46 = { class: "form-row" };
const _hoisted_47 = { class: "form-group" };
const _hoisted_48 = { class: "form-label" };
const _hoisted_49 = { class: "form-group" };
const _hoisted_50 = { class: "form-label" };
const _hoisted_51 = { class: "form-group" };
const _hoisted_52 = { class: "form-label" };
const _hoisted_53 = { value: null };
const _hoisted_54 = ["value"];
const _hoisted_55 = { class: "form-help" };
const _hoisted_56 = { class: "form-group" };
const _hoisted_57 = { class: "form-label" };
const _hoisted_58 = { value: "" };
const _hoisted_59 = ["value"];
const _hoisted_60 = { class: "form-help" };
const _hoisted_61 = { class: "form-right" };
const _hoisted_62 = { class: "section-card" };
const _hoisted_63 = { class: "card-header" };
const _hoisted_64 = { class: "card-title" };
const _hoisted_65 = { class: "form-content" };
const _hoisted_66 = {
  key: 0,
  class: "upload-placeholder"
};
const _hoisted_67 = {
  key: 1,
  class: "file-list"
};
const _hoisted_68 = { class: "file-info" };
const _hoisted_69 = { class: "file-name" };
const _hoisted_70 = { class: "file-size" };
const _hoisted_71 = ["onClick"];
const _hoisted_72 = {
  key: 0,
  class: "section-card"
};
const _hoisted_73 = { class: "card-header" };
const _hoisted_74 = { class: "card-title" };
const _hoisted_75 = { class: "form-content" };
const _hoisted_76 = { class: "var-fill-form" };
const _hoisted_77 = { class: "form-label" };
const _hoisted_78 = {
  key: 0,
  class: "required"
};
const _hoisted_79 = ["onUpdate:modelValue", "placeholder"];
const _sfc_main = {
  __name: "edit",
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();
    const localeStore = useLocaleStore();
    const currencyOptions = computed(() => {
      const list = localeStore.currencies && localeStore.currencies.length ? localeStore.currencies : FALLBACK_CURRENCIES;
      return list.filter((c) => c.enabled !== false);
    });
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
            { name: "project_name", label: t("contract.variables.projectName"), required: true },
            { name: "party_a", label: t("contract.variables.partyAName"), required: true },
            { name: "party_b", label: t("contract.variables.partyBName"), required: true },
            { name: "amount", label: t("contract.variables.amount"), required: true },
            { name: "start_date", label: t("contract.variables.startDate"), required: false },
            { name: "end_date", label: t("contract.variables.endDate"), required: false }
          ];
        }
      } catch (error) {
        console.error("获取模板详情失败:", error);
        templateVariables.value = [
          { name: "project_name", label: t("contract.variables.projectName"), required: true },
          { name: "party_a", label: t("contract.variables.partyAName"), required: true },
          { name: "party_b", label: t("contract.variables.partyBName"), required: true },
          { name: "amount", label: t("contract.variables.amount"), required: true },
          { name: "start_date", label: t("contract.variables.startDate"), required: false },
          { name: "end_date", label: t("contract.variables.endDate"), required: false }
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
          ElMessage.error(t("contract.messages.loadContractFailed"));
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
        ElMessage.warning(t("contract.messages.fileTooLarge"));
        return;
      }
      attachments.value.push(file);
      ElMessage.success(t("contract.messages.fileAdded"));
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
          differences.push(t("contract.partyA"));
        }
        if (formData.partyB && recognizedData.partyB !== formData.partyB) {
          differences.push(t("contract.partyB"));
        }
        if (formData.amount && recognizedData.amount !== formData.amount) {
          differences.push(t("contract.amount"));
        }
        if (formData.signDate && recognizedData.signDate !== formData.signDate) {
          differences.push(t("contract.form.signDate"));
        }
        if (formData.startDate && recognizedData.startDate !== formData.startDate) {
          differences.push(t("contract.startDate"));
        }
        if (formData.endDate && recognizedData.endDate !== formData.endDate) {
          differences.push(t("contract.endDate"));
        }
        if (formData.type && recognizedData.type !== formData.type) {
          differences.push(t("contract.type"));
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
          ElMessage.success(t("contract.messages.aiRecognized", { count }));
        };
        if (differences.length > 0) {
          aiStatus.value = "idle";
          try {
            await ElMessageBox.confirm(
              t("contract.messages.aiDiffConfirm", { fields: differences.join(t("contract.messages.listSeparator")) }),
              t("contract.messages.confirmOverwriteTitle"),
              {
                confirmButtonText: t("contract.messages.overwrite"),
                cancelButtonText: t("contract.actions.cancel"),
                type: "warning"
              }
            );
            applyRecognizedData();
          } catch (cancelAction) {
            aiStatus.value = "idle";
            ElMessage.info(t("contract.messages.aiCancelled"));
            return;
          }
        } else {
          applyRecognizedData();
        }
      } catch (error) {
        console.error("AI识别失败:", error);
        aiStatus.value = "error";
        ElMessage.error(t("contract.messages.aiFailed"));
      }
    }
    function formatFileSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }
    function validateForDraft() {
      if (!formData.title) {
        ElMessage.warning(t("contract.messages.titleRequired"));
        return false;
      }
      return true;
    }
    function validateForSubmit() {
      const missingFields = [];
      if (!formData.title) missingFields.push(t("contract.title"));
      if (!formData.type) missingFields.push(t("contract.type"));
      if (!formData.partyA) missingFields.push(t("contract.partyA"));
      if (!formData.partyB) missingFields.push(t("contract.partyB"));
      if (!formData.amount) missingFields.push(t("contract.amount"));
      if (!formData.signDate) missingFields.push(t("contract.form.signDate"));
      if (!formData.startDate) missingFields.push(t("contract.startDate"));
      if (!formData.endDate) missingFields.push(t("contract.endDate"));
      for (const v of templateVariables.value) {
        if (v.required && !variableValues.value[v.name]) {
          missingFields.push(t("contract.messages.templateVariableMissing", { label: v.label }));
        }
      }
      if (missingFields.length > 0) {
        ElMessage.warning(t("contract.messages.requiredFields", { fields: missingFields.join(t("contract.messages.listSeparator")) }));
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
          ElMessage.success(t("contract.messages.draftSaved"));
        } else {
          const res = await createContract(submitData);
          const newId = ((_a = res.data) == null ? void 0 : _a.id) || res.id;
          if (newId) {
            router.replace(`/contracts/${newId}/edit`);
            ElMessage.success(t("contract.messages.draftSaved"));
          } else {
            ElMessage.error(t("contract.messages.saveFailed"));
          }
        }
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error(t("contract.messages.saveFailedDetail", { message: error.message || t("contract.messages.unknownError") }));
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
            throw new Error(t("contract.messages.createFailed"));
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
        ElMessage.success(t("contract.messages.submitSuccess"));
        router.push("/contracts");
      } catch (error) {
        console.error("提交失败:", error);
        ElMessage.error(error.message || t("contract.messages.submitFailed"));
      } finally {
        submitting.value = false;
      }
    }
    onMounted(() => {
      fetchContract();
      fetchLegalMembers();
      localeStore.loadCurrencies();
      if (!isEdit.value) {
        formData.currency = localeStore.defaultCurrency || "CNY";
      }
      if (route.query.templateId) {
        selectedTemplate.value = { id: route.query.templateId, name: route.query.templateName || t("contract.messages.templateContract") };
        formData.templateId = route.query.templateId;
        fetchTemplateDetail(route.query.templateId);
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        loading.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          _cache[14] || (_cache[14] = createBaseVNode("div", { class: "loading-spinner" }, null, -1)),
          createBaseVNode("span", null, toDisplayString(unref(t)("contract.messages.loading")), 1)
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("button", {
              class: "btn-back",
              onClick: goBack
            }, [
              _cache[15] || (_cache[15] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M19 12H5M12 19l-7-7 7-7" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("contract.actions.back")), 1)
            ]),
            createBaseVNode("h1", _hoisted_5, toDisplayString(isEdit.value ? unref(t)("contract.form.editTitle") : unref(t)("contract.form.createTitle")), 1),
            templateName.value ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(unref(t)("contract.form.fromTemplate", { name: templateName.value })), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("button", {
              class: "btn-secondary",
              onClick: handleSaveDraft,
              disabled: submitting.value
            }, toDisplayString(submitting.value ? unref(t)("contract.form.savingDraft") : unref(t)("contract.actions.saveDraft")), 9, _hoisted_8),
            createBaseVNode("button", {
              class: "btn-primary",
              onClick: handleSubmit,
              disabled: submitting.value
            }, toDisplayString(submitting.value ? unref(t)("contract.form.submitting") : unref(t)("contract.actions.submit")), 9, _hoisted_9)
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("h2", _hoisted_14, toDisplayString(unref(t)("contract.form.basicInfo")), 1)
              ]),
              createBaseVNode("div", _hoisted_15, [
                createBaseVNode("div", _hoisted_16, [
                  createVNode(ContractNoGenerator, {
                    modelValue: formData.contractNo,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.contractNo = $event)
                  }, null, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_17, [
                  createBaseVNode("label", _hoisted_18, [
                    createTextVNode(toDisplayString(unref(t)("contract.title")) + " ", 1),
                    _cache[16] || (_cache[16] = createBaseVNode("span", { class: "required" }, "*", -1))
                  ]),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.title = $event),
                    type: "text",
                    class: "form-input",
                    placeholder: unref(t)("contract.form.titlePlaceholder")
                  }, null, 8, _hoisted_19), [
                    [vModelText, formData.title]
                  ])
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("div", _hoisted_21, [
                    createBaseVNode("label", _hoisted_22, [
                      createTextVNode(toDisplayString(unref(t)("contract.type")) + " ", 1),
                      _cache[17] || (_cache[17] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("select", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.type = $event),
                      class: "form-select"
                    }, [
                      createBaseVNode("option", _hoisted_23, toDisplayString(unref(t)("contract.form.selectType")), 1),
                      createBaseVNode("option", _hoisted_24, toDisplayString(unref(t)("contract.types.purchase")), 1),
                      createBaseVNode("option", _hoisted_25, toDisplayString(unref(t)("contract.types.service")), 1),
                      createBaseVNode("option", _hoisted_26, toDisplayString(unref(t)("contract.types.lease")), 1),
                      createBaseVNode("option", _hoisted_27, toDisplayString(unref(t)("contract.types.labor")), 1),
                      createBaseVNode("option", _hoisted_28, toDisplayString(unref(t)("contract.types.other")), 1)
                    ], 512), [
                      [vModelSelect, formData.type]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_29, [
                  createBaseVNode("div", _hoisted_30, [
                    createBaseVNode("label", _hoisted_31, [
                      createTextVNode(toDisplayString(unref(t)("contract.partyA")) + " ", 1),
                      _cache[18] || (_cache[18] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.partyA = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: unref(t)("contract.form.partyAPlaceholder")
                    }, null, 8, _hoisted_32), [
                      [vModelText, formData.partyA]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_33, [
                    createBaseVNode("label", _hoisted_34, [
                      createTextVNode(toDisplayString(unref(t)("contract.partyB")) + " ", 1),
                      _cache[19] || (_cache[19] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => formData.partyB = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: unref(t)("contract.form.partyBPlaceholder")
                    }, null, 8, _hoisted_35), [
                      [vModelText, formData.partyB]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_36, [
                    createBaseVNode("label", _hoisted_37, toDisplayString(unref(t)("contract.form.partyCOptional")), 1),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.partyC = $event),
                      type: "text",
                      class: "form-input",
                      placeholder: unref(t)("contract.form.partyCPlaceholder")
                    }, null, 8, _hoisted_38), [
                      [vModelText, formData.partyC]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_39, [
                  createBaseVNode("div", _hoisted_40, [
                    createBaseVNode("label", _hoisted_41, [
                      createTextVNode(toDisplayString(unref(t)("contract.amount")) + " ", 1),
                      _cache[20] || (_cache[20] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    createBaseVNode("div", _hoisted_42, [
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
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(currencyOptions.value, (item) => {
                          return openBlock(), createElementBlock("option", {
                            key: item.code,
                            value: item.code
                          }, toDisplayString(item.code), 9, _hoisted_43);
                        }), 128))
                      ], 512), [
                        [vModelSelect, formData.currency]
                      ])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_44, [
                    createBaseVNode("label", _hoisted_45, toDisplayString(unref(t)("contract.form.signDate")), 1),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => formData.signDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.signDate]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_46, [
                  createBaseVNode("div", _hoisted_47, [
                    createBaseVNode("label", _hoisted_48, [
                      createTextVNode(toDisplayString(unref(t)("contract.form.startDateLabel")) + " ", 1),
                      _cache[21] || (_cache[21] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => formData.startDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.startDate]
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_49, [
                    createBaseVNode("label", _hoisted_50, [
                      createTextVNode(toDisplayString(unref(t)("contract.form.endDateLabel")) + " ", 1),
                      _cache[22] || (_cache[22] = createBaseVNode("span", { class: "required" }, "*", -1))
                    ]),
                    withDirectives(createBaseVNode("input", {
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => formData.endDate = $event),
                      type: "date",
                      class: "form-input"
                    }, null, 512), [
                      [vModelText, formData.endDate]
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_51, [
                  createBaseVNode("label", _hoisted_52, toDisplayString(unref(t)("contract.form.workflow")), 1),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => formData.workflowId = $event),
                    class: "form-select"
                  }, [
                    createBaseVNode("option", _hoisted_53, toDisplayString(unref(t)("contract.form.noWorkflow")), 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(workflowList.value, (wf) => {
                      return openBlock(), createElementBlock("option", {
                        key: wf.key || wf.id,
                        value: wf.key || wf.id
                      }, toDisplayString(wf.name), 9, _hoisted_54);
                    }), 128))
                  ], 512), [
                    [vModelSelect, formData.workflowId]
                  ]),
                  createBaseVNode("p", _hoisted_55, toDisplayString(unref(t)("contract.form.workflowHelp")), 1)
                ]),
                createBaseVNode("div", _hoisted_56, [
                  createBaseVNode("label", _hoisted_57, toDisplayString(unref(t)("contract.form.legalApprover")), 1),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => formData.assignedLegalUser = $event),
                    class: "form-select"
                  }, [
                    createBaseVNode("option", _hoisted_58, toDisplayString(unref(t)("contract.form.autoAssign")), 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(legalMembers.value, (member) => {
                      return openBlock(), createElementBlock("option", {
                        key: member.username,
                        value: member.username
                      }, toDisplayString(member.realName) + " (" + toDisplayString(member.role === "legal_director" ? unref(t)("contract.form.legalDirector") : unref(t)("contract.form.legalSpecialist")) + ") ", 9, _hoisted_59);
                    }), 128))
                  ], 512), [
                    [vModelSelect, formData.assignedLegalUser]
                  ]),
                  createBaseVNode("p", _hoisted_60, toDisplayString(unref(t)("contract.form.legalApproverHelp")), 1)
                ])
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_61, [
            createBaseVNode("div", _hoisted_62, [
              createBaseVNode("div", _hoisted_63, [
                createBaseVNode("h2", _hoisted_64, toDisplayString(unref(t)("contract.form.attachments")), 1)
              ]),
              createBaseVNode("div", _hoisted_65, [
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
                  attachments.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_66, [
                    _cache[23] || (_cache[23] = createBaseVNode("svg", {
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
                    createBaseVNode("p", null, toDisplayString(unref(t)("contract.form.uploadHint")), 1),
                    createBaseVNode("span", null, toDisplayString(unref(t)("contract.form.uploadFormats")), 1)
                  ])) : (openBlock(), createElementBlock("div", _hoisted_67, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (file, index) => {
                      return openBlock(), createElementBlock("div", {
                        key: index,
                        class: "file-item"
                      }, [
                        _cache[25] || (_cache[25] = createBaseVNode("div", { class: "file-icon" }, [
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
                        createBaseVNode("div", _hoisted_68, [
                          createBaseVNode("span", _hoisted_69, toDisplayString(file.name), 1),
                          createBaseVNode("span", _hoisted_70, toDisplayString(formatFileSize(file.size)), 1)
                        ]),
                        createBaseVNode("button", {
                          class: "btn-remove",
                          onClick: withModifiers(($event) => removeFile(index), ["stop"])
                        }, [..._cache[24] || (_cache[24] = [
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
                        ])], 8, _hoisted_71)
                      ]);
                    }), 128)),
                    createBaseVNode("div", {
                      class: "add-more",
                      onClick: withModifiers(triggerUpload, ["stop"])
                    }, [
                      _cache[26] || (_cache[26] = createBaseVNode("svg", {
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
                      createBaseVNode("span", null, toDisplayString(unref(t)("contract.form.addMore")), 1)
                    ])
                  ]))
                ], 32)
              ])
            ]),
            templateVariables.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_72, [
              createBaseVNode("div", _hoisted_73, [
                createBaseVNode("h2", _hoisted_74, toDisplayString(unref(t)("contract.form.templateVariables")), 1)
              ]),
              createBaseVNode("div", _hoisted_75, [
                createBaseVNode("div", _hoisted_76, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(templateVariables.value, (v) => {
                    return openBlock(), createElementBlock("div", {
                      class: "form-group",
                      key: v.name
                    }, [
                      createBaseVNode("label", _hoisted_77, [
                        createTextVNode(toDisplayString(v.label) + " ", 1),
                        v.required ? (openBlock(), createElementBlock("span", _hoisted_78, "*")) : createCommentVNode("", true)
                      ]),
                      withDirectives(createBaseVNode("input", {
                        "onUpdate:modelValue": ($event) => variableValues.value[v.name] = $event,
                        type: "text",
                        class: "form-input",
                        placeholder: v.default || unref(t)("contract.form.enterValue")
                      }, null, 8, _hoisted_79), [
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
const edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1de31d12"]]);
export {
  edit as default
};
