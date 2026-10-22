const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DKqY9axf.js","assets/vue-vendor-BdjcYOWI.js","assets/element-plus-Umc74ZnZ.js","assets/_plugin-vue_export-helper-1tPrXgE0.js","assets/index-jQAFkw5k.css","assets/index-B-Os13AJ.js","assets/index-BpD6AcfD.css","assets/index-U8FktxXm.js","assets/index-CkTa7h34.js","assets/index-mwvH2ym3.js","assets/index-D-K0xPN1.css","assets/index--D4GVLJb.js","assets/index-DSJySl_N.css","assets/list-C0rFOcIJ.js","assets/list-BcYQlM5R.css","assets/list-BWlMR6N9.js","assets/list-B7aPbX-m.css","assets/edit-BdkxRr-g.js","assets/index-C2V3B-Kf.js","assets/index-2B71Ql6V.js","assets/edit-CyNU63ev.css","assets/detail-CGbOgQtd.js","assets/index-2MAlw4ju.js","assets/useFormat-CsuenwZW.js","assets/detail-TvDq6zCi.css","assets/list-D5zJ9uQ6.js","assets/list-ChQldUo_.css","assets/edit-CQQCu3M1.js","assets/edit-BTDRkCPK.css","assets/detail-D3IpN2-2.js","assets/detail-hMJ8CEm4.css","assets/todo-BumsG55g.js","assets/todo-qQIlzJL3.css","assets/done-CKFBxh6R.js","assets/done-D-xdRvdr.css","assets/tasks-FSAOGAps.js","assets/tasks-bQwbA6gA.css","assets/review-C58u7ZVe.js","assets/review-BiVvdhZU.css","assets/history-DXY6WTqV.js","assets/history-BvwN1oM6.css","assets/dashboard-SWg7wLBB.js","assets/echarts-BG7hjmyV.js","assets/dashboard-D-N3H5T4.css","assets/designer-CWWUdz7e.js","assets/designer-DHVAWhJ0.css","assets/users-_K7wVfQK.js","assets/index-XpWbr3VQ.js","assets/users-CoIvqDq_.css","assets/roles-B8K0ebMy.js","assets/roles-DtRRFq1z.css","assets/departments-CtI8DMkR.js","assets/departments-Bdb_kVaG.css","assets/menus-HtQSVSH4.js","assets/menus-DwzDlFe3.css","assets/permissions-CZIShMPx.js","assets/permissions-xqqw7Rqb.css","assets/logs-CEQgtr9m.js","assets/logs-sBHSp5UT.css","assets/config-DvZYAbHP.js","assets/config-CVZCU2Zr.css","assets/posts-_kmIiugz.js","assets/posts-CSd63wOX.css","assets/manage-ti8S5low.js","assets/manage-Bk6gUqEC.css","assets/bpmn-designer-CBI6yr0f.js","assets/bpmn-designer-ByihZ5Rl.css","assets/business-flow-m6y6V9JI.js","assets/business-flow-DObaedTI.css","assets/dict-manager-BvHnNE5Y.js","assets/dict-manager-8hDfAyRU.css","assets/settings-6EQsNSC3.js","assets/settings-BShdCt1Y.css","assets/form-designer-CT_-vQVg.js","assets/useForm-BfB4sGy6.js","assets/form-designer-B0iWGZ0G.css","assets/ApprovalMatrixManager-BNW-1pvx.js","assets/ApprovalMatrixManager-BE3CICa8.css","assets/ProcessMappingManager-MVu7qIBq.js","assets/ProcessMappingManager-D-a78Nhu.css","assets/ClauseLibrary-CkTaA3_U.js","assets/ClauseLibrary-Cj131u1L.css","assets/TemplateManagement-CvrHhZIr.js","assets/TemplateManagement-DOvHcZTT.css","assets/button-CAmUxYw7.js","assets/card-C3ku7iFA.js","assets/checkbox-36F3fyTn.js","assets/el-select-BKLURuAr.css","assets/col-CMIL4_M_.js","assets/collapse-DcfLLG4R.js","assets/collapseItem-DucWhWLw.js","assets/form-QeR_ML-K.js","assets/formItem-CmVuluRD.js","assets/modal-BIS74L5x.js","assets/radio-CFHaEsv_.js","assets/row-CngZN5rD.js","assets/select-Bc2k8xiZ.js","assets/tabPane-7GqqH2DA.js","assets/tabs-DOHSnQ17.js","assets/uploadFile-nYV4BRFx.js","assets/uploadImage-DlPsrJKi.js"])))=>i.map(i=>d[i]);
import { ax as defineStore, r as ref, c as computed, ay as createI18n, m as onMounted, ag as resolveComponent, H as openBlock, I as createBlock, O as withCtx, P as createBaseVNode, R as normalizeClass, u as unref, M as createVNode, az as createRouter, aA as createWebHistory, B as defineComponent, L as createElementBlock, N as NOOP, aB as extend$2, b as isString$1, aC as NO, aD as isSymbol, aE as isBuiltInDirective, p as capitalize, q as camelize, aF as EMPTY_OBJ, a as isObject$1, ai as toHandlerKey, i as isArray$1, aG as isOn, aH as isReservedProp, aI as isVoidTag, aJ as isHTMLTag, aK as isSVGTag, aL as isMathMLTag, aM as parseStringStyle, aN as makeMap, aO as generateCodeFrame, aP as runtimeDom_esmBundler, aQ as shared_esmBundler, aR as defineAsyncComponent, f as isRef, aS as isProxy, ae as toRaw, j as reactive, s as shallowRef, k as watchEffect, au as createApp, aT as createPinia } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage, e as element_plus_default, g as getAugmentedNamespace, a as getDefaultExportFromCjs, b as ElFormItem, d as ElCollapse, f as ElCollapseItem } from "./element-plus-Umc74ZnZ.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const themes$1 = {
  "科技蓝": {
    name: "科技蓝",
    primary: "#135bec",
    primaryLight: "rgba(19,91,236,0.1)",
    bgPage: "#f5f7fa",
    bgSidebar: "#ffffff",
    bgCard: "#ffffff",
    textPrimary: "#303133",
    textRegular: "#606266",
    textSecondary: "#909399",
    border: "#dcdfe6",
    isDark: false
  },
  "深空暗色": {
    name: "深空暗色",
    primary: "#6366f1",
    primaryLight: "rgba(99,102,241,0.1)",
    bgPage: "#0d1117",
    bgSidebar: "#161b22",
    bgCard: "#1c2128",
    textPrimary: "#f5f7fa",
    textRegular: "#c0c4cc",
    textSecondary: "#909399",
    border: "#30363d",
    isDark: true
  }
};
const useThemeStore = defineStore("theme", () => {
  const currentThemeName = ref(localStorage.getItem("theme-name") || "科技蓝");
  const currentTheme = computed(() => themes$1[currentThemeName.value] || themes$1["科技蓝"]);
  const isDark = computed(() => currentTheme.value.isDark);
  function applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-primary-light", theme.primaryLight);
    root.style.setProperty("--color-bg-page", theme.bgPage);
    root.style.setProperty("--color-bg-sidebar", theme.bgSidebar);
    root.style.setProperty("--color-bg-card", theme.bgCard);
    root.style.setProperty("--color-text-primary", theme.textPrimary);
    root.style.setProperty("--color-text-regular", theme.textRegular);
    root.style.setProperty("--color-text-secondary", theme.textSecondary);
    root.style.setProperty("--color-border", theme.border);
    document.body.classList.toggle("dark", theme.isDark);
  }
  function setTheme(themeName) {
    if (themes$1[themeName]) {
      currentThemeName.value = themeName;
      localStorage.setItem("theme-name", themeName);
      applyTheme(themes$1[themeName]);
    }
  }
  function initTheme() {
    applyTheme(currentTheme.value);
  }
  function toggleTheme() {
    const themeNames = Object.keys(themes$1);
    const currentIndex = themeNames.indexOf(currentThemeName.value);
    const nextIndex = (currentIndex + 1) % themeNames.length;
    setTheme(themeNames[nextIndex]);
  }
  return {
    currentThemeName,
    currentTheme,
    isDark,
    setTheme,
    initTheme,
    toggleTheme,
    themes: themes$1
  };
});
const ai$1 = {
  "ai": {
    "title": "AI助手",
    "desc": "智能合同审核与分析",
    "review": "AI审核",
    "history": "审核历史",
    "riskAnalysis": "风险分析",
    "complianceCheck": "合规性校验",
    "suggestions": "修改建议",
    "riskLevel": "风险等级",
    "high": "高风险",
    "medium": "中风险",
    "low": "低风险",
    "pendingAssessment": "待评估",
    "inputPlaceholder": "请输入合同内容或上传合同文件...",
    "startReview": "开始审核",
    "reviewing": "审核中...",
    "reviewResult": "审核结果",
    "noResult": "暂无审核结果",
    "uploadFile": "上传文件",
    "dragDrop": "或将文件拖拽到此处",
    "supportedFormats": "支持 .docx, .pdf, .txt 格式",
    "historyList": "审核历史记录",
    "noHistory": "暂无审核记录",
    "reviewPage": {
      "title": "AI 智能审核",
      "desc": "智能分析合同风险，提供专业修改建议",
      "tabs": {
        "text": "文本输入",
        "word": "Word上传",
        "pdf": "PDF上传"
      },
      "contractContent": "合同内容",
      "contractNo": "合同编号（可选）",
      "contractNoPlaceholder": "请输入合同编号",
      "contractType": "合同类型",
      "contractTypePlaceholder": "请选择合同类型",
      "contractTypes": {
        "purchase": "采购合同",
        "service": "服务合同",
        "rental": "租赁合同",
        "labor": "劳动合同",
        "other": "其他"
      },
      "focusPoints": "重点关注（可选）",
      "focusPointsPlaceholder": "请输入希望AI重点关注的方面，用逗号分隔，如：违约责任、付款条款",
      "focusPointsHint": "例如：违约责任、付款条款、争议解决、知识产权",
      "contractBody": "合同正文",
      "contractBodyPlaceholder": "请粘贴合同正文内容，AI将自动分析风险点并提供修改建议...",
      "startReview": "开始AI审核",
      "analyzing": "分析中...",
      "word": {
        "title": "Word文档审核",
        "uploadText": "点击上传Word文档",
        "uploadHint": "支持 .docx, .doc 格式",
        "addComments": "在Word中添加批注",
        "highlightIssues": "高亮显示风险条款",
        "startReview": "开始AI审核并添加批注",
        "commentInfo": "审核完成后，AI将在Word文档中以批注形式添加修改建议",
        "reportFileName": "_审核报告.docx"
      },
      "pdf": {
        "title": "PDF文档审核",
        "uploadText": "点击上传PDF文档",
        "uploadHint": "支持 .pdf 格式"
      },
      "tips": {
        "title": "使用提示",
        "item1": "支持粘贴合同正文进行AI智能分析",
        "item2": "AI将识别潜在法律风险点和合规性问题",
        "item3": "提供针对性修改建议，帮助完善合同条款",
        "item4": "支持中英文合同内容分析"
      },
      "issueCount": "发现 {count} 个风险点",
      "noIssues": "未发现风险项",
      "suggestions": "综合修改建议",
      "empty": {
        "title": "等待分析",
        "line1": "请在左侧输入合同内容",
        "line2": "开始AI智能审核"
      },
      "riskDesc": {
        "high": "存在较多风险点，建议仔细修改",
        "medium": "存在一些风险点，建议适当完善",
        "low": "风险较低，条款较为完善"
      },
      "severity": {
        "high": "严重",
        "medium": "中等",
        "low": "轻微"
      },
      "messages": {
        "contentRequired": "请输入合同内容",
        "reviewComplete": "AI审核完成",
        "reviewFailed": "AI审核失败，请重试",
        "invalidWordFile": "请上传 .docx 或 .doc 格式的Word文件",
        "fileTooLarge": "文件大小不能超过10MB",
        "uploadSuccess": "文件上传成功: {name}",
        "invalidPdfFile": "请上传PDF文件",
        "pdfUploadSuccess": "PDF文件上传成功",
        "pdfRequired": "请先上传PDF文档",
        "pdfReviewComplete": "PDF文档审核完成",
        "reviewFailedRetry": "审核失败，请重试",
        "wordRequired": "请先上传Word文档",
        "wordReviewComplete": "审核完成！已生成带审核报告的Word文档"
      }
    },
    "historyPage": {
      "desc": "查看历史AI审核记录",
      "searchPlaceholder": "合同编号/合同名称",
      "reviewerPlaceholder": "审核人",
      "reviewerOptions": {
        "ai": "AI审核",
        "zhangSan": "张三",
        "liSi": "李四"
      },
      "columns": {
        "contractNo": "合同编号",
        "contractType": "合同类型",
        "focusPoints": "关注点",
        "reviewTime": "审核时间",
        "reviewer": "审核人"
      },
      "downloadReport": "下载报告",
      "detailTitle": "审核详情",
      "contractName": "合同名称",
      "risksFound": "发现的风险点 ({count})",
      "suggestionLabel": "修改建议：",
      "downloadWordReport": "下载Word报告",
      "defaultTitle": "合同审核",
      "messages": {
        "fetchFailed": "获取数据失败",
        "downloading": "正在下载 {contractNo} 的审核报告..."
      }
    }
  }
};
const __vite_glob_0_0$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ai$1
}, Symbol.toStringTag, { value: "Module" }));
const aiErrors$1 = {
  "ai": {
    "errors": {
      "deepseekApiKey": "请配置 DeepSeek API Key（环境变量：VITE_DEEPSEEK_API_KEY）",
      "minimaxApiKey": "请配置 MiniMax API Key（环境变量：VITE_MINIMAX_API_KEY）",
      "apiError": "API 错误：{message}",
      "unknownError": "未知错误",
      "invalidResponse": "API 返回格式异常",
      "timeout": "API 请求超时，请检查网络连接",
      "callFailed": "API 调用失败",
      "emptyContent": "合同内容不能为空",
      "pdfFailed": "PDF 文件解析失败：{message}",
      "unsupportedFormat": "不支持的文件格式"
    }
  }
};
const __vite_glob_0_1$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: aiErrors$1
}, Symbol.toStringTag, { value: "Module" }));
const approval$1 = {
  "approval": {
    "title": "审批中心",
    "desc": "处理合同审批流程",
    "doneDesc": "查看已处理的审批任务",
    "todo": "待办任务",
    "done": "已办任务",
    "tasks": "全部任务",
    "transferred": "转办任务",
    "initiate": "发起审批",
    "approve": "通过",
    "reject": "驳回",
    "transfer": "转办",
    "delegate": "加签",
    "opinion": "审批意见",
    "comment": "审批意见",
    "reason": "驳回原因",
    "transferTo": "转办给",
    "transferReason": "转办原因",
    "result": "审批结果",
    "approved": "已通过",
    "rejected": "已驳回",
    "pending": "待审批",
    "processing": "处理中",
    "completed": "已完成",
    "statistics": "审批统计",
    "pendingCount": "待审批",
    "approvedCount": "已通过",
    "rejectedCount": "已驳回",
    "transferredCount": "已转办",
    "todayCount": "今日待办",
    "doneCount": "已处理",
    "allCount": "全部已办",
    "applicant": "申请人",
    "initiator": "发起人",
    "currentNode": "当前节点",
    "processType": "流程类型",
    "contractInfo": "合同信息",
    "contractName": "合同名称",
    "contractType": "合同类型",
    "contractNo": "合同编号",
    "contractAmount": "合同金额",
    "createdAt": "申请时间",
    "completedAt": "完成时间",
    "applicationTime": "申请时间",
    "approvalTime": "审批时间",
    "transferTime": "转办时间",
    "actions": "操作",
    "searchPlaceholder": "搜索合同名称...",
    "searchTaskPlaceholder": "搜索任务标题...",
    "resultFilter": "审批结果",
    "typeFilter": "流程类型",
    "allResults": "全部结果",
    "allTypes": "全部类型",
    "opinionLabel": "审批意见：",
    "approvalActions": "审批操作",
    "opinionOptional": "审批意见（可选）",
    "reasonRequired": "驳回原因（必填）",
    "opinionPlaceholder": "请输入审批意见...",
    "opinionPlaceholderRequired": "请输入审批意见（驳回时必填）",
    "reasonPlaceholder": "请输入驳回原因...",
    "transferToPlaceholder": "请选择转办人",
    "transferReasonPlaceholder": "请输入转办原因",
    "unknownType": "未知类型",
    "defaultProcessType": "审批流程",
    "today": "今天",
    "yesterday": "昨天",
    "daysAgo": "{days}天前",
    "resultApproved": "通过",
    "resultRejected": "驳回",
    "resultTransferred": "转办",
    "processTypes": {
      "contract": "合同审批",
      "purchase": "采购审批",
      "lease": "租赁审批",
      "contract_review": "合同复核"
    },
    "contractTypes": {
      "contract": "服务合同",
      "purchase": "采购合同",
      "lease": "租赁合同",
      "contract_review": "合同复核"
    },
    "messages": {
      "approveSuccess": "审批通过",
      "rejectSuccess": "已驳回",
      "transferSuccess": "转办成功",
      "rejectReasonRequired": "请输入驳回原因",
      "transferToRequired": "请选择转办人",
      "confirmApprove": "确认通过此审批？",
      "confirmReject": "确认驳回此审批？",
      "confirmTransfer": "确认转办给 {name}？",
      "detailInDevelopment": "查看详情功能开发中"
    },
    "dialogs": {
      "approval": "审批",
      "approvalDetail": "审批详情",
      "transfer": "转办",
      "approveTitle": "审批通过",
      "rejectTitle": "审批驳回"
    },
    "buttons": {
      "cancel": "取消",
      "confirm": "确认",
      "approve": "审批通过",
      "approval": "审批",
      "reject": "驳回",
      "detail": "详情",
      "viewDetail": "查看详情",
      "close": "关闭",
      "transferReview": "转审",
      "confirmApprove": "确认通过",
      "confirmReject": "确认驳回",
      "confirmTransfer": "确认转办"
    },
    "empty": {
      "todo": "暂无待办任务",
      "done": "暂无已办任务",
      "tasks": "暂无任务",
      "transferred": "暂无转办任务"
    }
  }
};
const __vite_glob_0_2$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: approval$1
}, Symbol.toStringTag, { value: "Module" }));
const approvalMatrix$1 = {
  "approvalMatrix": {
    "title": "审批矩阵",
    "desc": "按业务类型、金额区间、组织与辖区配置审批链，提交审批时自动解析审批人；未命中时由部门负责人逐级上溯兜底。",
    "add": "新增规则",
    "edit": "编辑规则",
    "name": "规则名称",
    "namePlaceholder": "请输入规则名称",
    "nameRequired": "规则名称不能为空",
    "bizType": "业务类型",
    "bizTypePlaceholder": "业务方传入，留空表示不限",
    "deptId": "组织/部门",
    "deptPlaceholder": "部门ID，留空表示不限",
    "deptSummary": "部门 {id}",
    "anyBizType": "不限业务",
    "anyDept": "不限部门",
    "jurisdiction": "辖区/区域",
    "jurisdictionPlaceholder": "如 EU、US，留空表示不限",
    "anyJurisdiction": "不限辖区",
    "amountMin": "金额下限",
    "amountMax": "金额上限",
    "amountPlaceholder": "金额区间",
    "anyAmount": "不限金额",
    "unlimited": "不限",
    "amountRangeInvalid": "金额下限不能大于金额上限",
    "priority": "优先级",
    "priorityTip": "数值越小越优先",
    "condition": "匹配条件",
    "nodes": "审批链",
    "nodeCount": "节点数",
    "addNode": "添加节点",
    "nodeSeq": "序号",
    "approverType": "审批人类型",
    "approverValue": "审批人标识",
    "approverValuePlaceholder": "角色码或用户ID",
    "displayName": "显示名称",
    "displayNamePlaceholder": "选填",
    "typeRole": "角色",
    "typeUser": "用户",
    "typeDeptLeader": "部门负责人",
    "moveUp": "上移",
    "moveDown": "下移",
    "atLeastOneNode": "至少需要一个审批节点",
    "approverValueRequired": "请填写角色码或用户标识",
    "createSuccess": "规则创建成功",
    "updateSuccess": "规则更新成功",
    "deleteSuccess": "规则删除成功",
    "statusUpdateSuccess": "状态已更新",
    "deleteConfirm": "确定删除规则「{name}」吗？",
    "loadFailed": "加载审批矩阵失败"
  }
};
const __vite_glob_0_3$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: approvalMatrix$1
}, Symbol.toStringTag, { value: "Module" }));
const auth$1 = {
  "auth": {
    "login": "登录",
    "loginButton": "登 录",
    "loggingIn": "登录中...",
    "logout": "退出登录",
    "username": "用户名",
    "password": "密码",
    "usernamePlaceholder": "请输入用户名",
    "passwordPlaceholder": "请输入密码",
    "rememberMe": "记住我",
    "forgotPassword": "忘记密码？",
    "welcomeBack": "欢迎回来",
    "loginSubtitle": "请登录您的账号继续",
    "captcha": "验证码",
    "captchaPlaceholder": "请输入验证码",
    "captchaRefresh": "点击刷新验证码",
    "captchaAlt": "验证码",
    "demoLogin": "快速预览体验",
    "demoLoggingIn": "演示登录中...",
    "usernamePasswordRequired": "请输入用户名和密码",
    "captchaRequired": "请输入验证码",
    "loginSuccess": "登录成功",
    "loginFailed": "登录失败",
    "demoSuccess": "已进入演示模式",
    "demoFailed": "演示账号登录失败，请稍后重试",
    "sessionExpired": "登录已过期，请重新登录",
    "brandName": "企业合同管理系统",
    "brandTitle": "智能合同管理平台",
    "featureLifecycle": "全生命周期合同管理",
    "featureApproval": "灵活自定义审批流程",
    "featureAiRisk": "AI 智能风险分析",
    "featureSecurity": "企业级数据安全保障",
    "changePassword": "修改密码",
    "oldPassword": "原密码",
    "newPassword": "新密码",
    "confirmPassword": "确认密码",
    "passwordMismatch": "两次输入的密码不一致",
    "passwordChanged": "密码修改成功",
    "loginLogs": "登录日志"
  }
};
const __vite_glob_0_4$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: auth$1
}, Symbol.toStringTag, { value: "Module" }));
const clause$1 = {
  "clause": {
    "title": "条款库",
    "desc": "沉淀可复用的合同条款资产，支持多语言、辖区标签与分类检索，供合同与模板引用。",
    "add": "新增条款",
    "edit": "编辑条款",
    "copy": "复制新版本",
    "delete": "删除",
    "refresh": "刷新",
    "search": "查询",
    "reset": "重置",
    "confirm": "确定",
    "cancel": "取消",
    "clauseNo": "条款编号",
    "clauseNoPlaceholder": "如 LB-GDPR-001",
    "titleField": "条款标题",
    "titlePlaceholder": "请输入条款标题",
    "content": "条款正文",
    "contentPlaceholder": "请输入条款正文",
    "category": "分类",
    "allCategories": "全部分类",
    "uncategorized": "未分类",
    "locale": "语言",
    "jurisdiction": "辖区",
    "status": "状态",
    "version": "版本",
    "tags": "标签",
    "tagsPlaceholder": "逗号分隔，如 保密,合规",
    "applicableTypes": "适用类型",
    "applicableTypesPlaceholder": "逗号分隔的业务类型标签（可选）",
    "remark": "备注",
    "keywordPlaceholder": "搜索编号 / 标题 / 标签",
    "all": "全部",
    "enabled": "启用",
    "disabled": "停用",
    "enabledLabel": "启用",
    "categoryManage": "分类管理",
    "addCategory": "新增分类",
    "editCategory": "编辑分类",
    "categoryName": "分类名称",
    "categoryNamePlaceholder": "请输入分类名称",
    "parentCategory": "父分类",
    "rootCategory": "顶级分类",
    "sortOrder": "排序",
    "actions": "操作",
    "empty": "暂无条款",
    "loadFailed": "加载条款失败",
    "categoryLoadFailed": "加载分类失败",
    "validation": {
      "clauseNoRequired": "条款编号不能为空",
      "titleRequired": "条款标题不能为空",
      "contentRequired": "条款正文不能为空",
      "localeRequired": "语言不能为空",
      "categoryNameRequired": "分类名称不能为空"
    },
    "message": {
      "createSuccess": "条款已创建",
      "updateSuccess": "条款已更新",
      "deleteSuccess": "条款已删除",
      "copySuccess": "已复制为新版本",
      "statusSuccess": "状态已更新",
      "categoryCreateSuccess": "分类已创建",
      "categoryUpdateSuccess": "分类已更新",
      "categoryDeleteSuccess": "分类已删除",
      "deleteConfirm": "确认删除条款「{name}」吗？",
      "categoryDeleteConfirm": "确认删除分类「{name}」吗？",
      "warningTitle": "提示"
    }
  }
};
const __vite_glob_0_5$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: clause$1
}, Symbol.toStringTag, { value: "Module" }));
const common$1 = {
  "common": {
    "save": "保存",
    "cancel": "取消",
    "confirm": "确认",
    "delete": "删除",
    "edit": "编辑",
    "add": "新增",
    "create": "创建",
    "search": "搜索",
    "reset": "重置",
    "submit": "提交",
    "back": "返回",
    "loading": "加载中...",
    "success": "操作成功",
    "error": "操作失败",
    "warning": "警告",
    "noData": "暂无数据",
    "close": "关闭",
    "view": "查看",
    "viewDetails": "查看详情",
    "all": "全部",
    "filter": "筛选",
    "actions": "操作",
    "total": "共计",
    "export": "导出",
    "import": "导入",
    "refresh": "刷新",
    "saveSuccess": "保存成功",
    "deleteSuccess": "删除成功",
    "confirmDelete": "确认删除",
    "operation": "操作",
    "ok": "确定",
    "yes": "是",
    "no": "否",
    "tip": "提示",
    "notice": "通知",
    "detail": "详情",
    "status": "状态",
    "enabled": "启用",
    "disabled": "禁用",
    "enable": "启用",
    "disable": "禁用",
    "createSuccess": "创建成功",
    "updateSuccess": "更新成功",
    "operationSuccess": "操作成功",
    "operationFailed": "操作失败",
    "deleteConfirm": "确定要删除吗？此操作不可恢复。",
    "deleteConfirmNamed": "确定要删除「{name}」吗？此操作不可恢复。",
    "submitConfirm": "确定要提交吗？",
    "required": "必填",
    "optional": "可选",
    "pleaseInput": "请输入",
    "pleaseSelect": "请选择",
    "pleaseChoose": "请选择",
    "selectAll": "全选",
    "clear": "清空",
    "more": "更多",
    "expand": "展开",
    "collapse": "收起",
    "copy": "复制",
    "copySuccess": "复制成功",
    "download": "下载",
    "upload": "上传",
    "preview": "预览",
    "print": "打印",
    "sort": "排序",
    "ascending": "升序",
    "descending": "降序",
    "selectDate": "选择日期",
    "startDate": "开始日期",
    "endDate": "结束日期",
    "to": "至",
    "keyword": "关键字",
    "remark": "备注",
    "description": "描述",
    "name": "名称",
    "code": "编码",
    "type": "类型",
    "order": "排序",
    "sortOrder": "排序",
    "createTime": "创建时间",
    "updateTime": "更新时间",
    "creator": "创建人",
    "update": "更新",
    "updater": "更新人",
    "lastUpdated": "最后更新",
    "noPermission": "没有权限执行此操作",
    "notFound": "请求的资源不存在",
    "serverError": "服务器内部错误，请稍后重试",
    "networkError": "网络错误，请检查网络连接",
    "requestTimeout": "请求超时，请稍后重试",
    "requestFailed": "请求失败",
    "loadFailed": "加载失败",
    "retry": "重试",
    "empty": "暂无数据",
    "inputPlaceholder": "请输入",
    "selectPlaceholder": "请选择",
    "processing": "处理中...",
    "unknown": "未知",
    "notSet": "未设置",
    "language": "语言",
    "theme": "主题",
    "logout": "退出登录",
    "profile": "个人中心",
    "fullscreen": "全屏",
    "messages": "消息",
    "notifications": "通知",
    "welcome": "欢迎",
    "unit": "单位",
    "count": "数量",
    "page": "页",
    "confirmAction": "确认操作",
    "saveFailed": "保存失败",
    "deleteFailed": "删除失败",
    "updateFailed": "更新失败",
    "createFailed": "创建失败",
    "selectRequired": "请选择{field}",
    "inputRequired": "请输入{field}",
    "copyFailed": "复制失败",
    "addSuccess": "新增成功",
    "noChanges": "没有变更",
    "selected": "已选 {count} 项",
    "clearSelection": "取消选择"
  },
  "date": {
    "format": "YYYY-MM-DD",
    "timeFormat": "YYYY-MM-DD HH:mm:ss"
  }
};
const __vite_glob_0_6$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$1
}, Symbol.toStringTag, { value: "Module" }));
const contract$1 = {
  "contract": {
    "title": "合同标题",
    "no": "合同编号",
    "type": "合同类型",
    "statusLabel": "合同状态",
    "partyA": "甲方",
    "partyB": "乙方",
    "amount": "金额",
    "currency": "币种",
    "startDate": "开始日期",
    "endDate": "结束日期",
    "content": "合同内容",
    "draft": "草稿",
    "pending": "待审批",
    "reviewing": "审核中",
    "approved": "已通过",
    "rejected": "已驳回",
    "completed": "已完成",
    "archived": "已归档",
    "active": "执行中",
    "listTitle": "合同列表",
    "listDesc": "管理和跟踪所有企业级法律协议",
    "createNew": "新建合同",
    "total": "总计",
    "search": "搜索合同...",
    "filterStatus": "合同状态",
    "filterType": "合同类型",
    "allStatus": "全部状态",
    "allTypes": "全部类型",
    "dateRange": "日期范围",
    "status": {
      "draft": "草稿",
      "pending": "待审批",
      "reviewing": "审核中",
      "approved": "已通过",
      "rejected": "已驳回",
      "completed": "已完成",
      "archived": "已归档",
      "active": "执行中",
      "signed": "已签署",
      "executing": "执行中",
      "terminated": "已终止",
      "unknown": "未知"
    },
    "types": {
      "purchase": "采购合同",
      "service": "服务合同",
      "lease": "租赁合同",
      "labor": "劳动合同",
      "other": "其他合同"
    },
    "currencies": {
      "CNY": "人民币",
      "USD": "美元",
      "EUR": "欧元"
    },
    "list": {
      "searchBtn": "搜索",
      "reset": "重置",
      "exportExcel": "导出Excel",
      "empty": "暂无合同",
      "showing": "显示 {start} 到 {end} 条，共 {total} 条",
      "perPage": "每页",
      "items": "条",
      "prevPage": "上一页",
      "nextPage": "下一页",
      "exportFileName": "合同列表_{date}"
    },
    "form": {
      "createTitle": "创建合同",
      "editTitle": "编辑合同",
      "fromTemplate": "来自模板: {name}",
      "savingDraft": "保存中...",
      "submitting": "提交中...",
      "basicInfo": "基本信息",
      "titlePlaceholder": "请输入合同标题",
      "selectType": "请选择类型",
      "partyAPlaceholder": "请输入甲方名称",
      "partyBPlaceholder": "请输入乙方名称",
      "partyCOptional": "丙方（可选）",
      "partyCPlaceholder": "如有丙方请输入",
      "signDate": "签订日期",
      "startDateLabel": "合同开始日期",
      "endDateLabel": "合同结束日期",
      "workflow": "审批流程",
      "noWorkflow": "不使用流程",
      "workflowHelp": "选择合同提交后将使用的审批流程",
      "legalApprover": "法务审批人",
      "autoAssign": "不指定（自动分配）",
      "legalDirector": "法务总监",
      "legalSpecialist": "法务专员",
      "legalApproverHelp": "选择法务审批人，任务将直接分配给该用户",
      "attachments": "合同附件",
      "uploadHint": "点击或拖拽上传文件",
      "uploadFormats": "支持 .docx, .doc, .pdf 格式",
      "addMore": "继续添加",
      "templateVariables": "模板变量",
      "enterValue": "请输入"
    },
    "variables": {
      "projectName": "项目名称",
      "partyAName": "甲方名称",
      "partyBName": "乙方名称",
      "amount": "合同金额",
      "startDate": "开始日期",
      "endDate": "结束日期"
    },
    "detail": {
      "basicInfo": "基本信息",
      "contractContent": "合同内容",
      "noContent": "暂无合同内容",
      "approvalProcess": "审批流程",
      "pendingTask": "您有待处理的审批任务：{name}",
      "milestoneTab": "里程碑",
      "milestones": "里程碑跟踪",
      "totalMilestones": "总里程碑",
      "inProgress": "进行中",
      "plannedDateLabel": "计划日期：",
      "actualDateLabel": "实际日期：",
      "remarkLabel": "备注：",
      "noMilestones": "暂无里程碑",
      "contractLabel": "合同：",
      "currentTaskLabel": "当前任务：",
      "partyC": "丙方",
      "contractTerm": "合同期限",
      "dateRange": "{start} 至 {end}",
      "upload": "上传",
      "approvalComment": "审批意见",
      "approvalCommentPlaceholder": "请输入审批意见（可选）",
      "rejectionReasonPlaceholder": "请输入驳回原因（必填）",
      "approveTitle": "审批通过",
      "rejectTitle": "审批驳回",
      "confirmApprove": "确认通过",
      "confirmReject": "确认驳回",
      "editMilestone": "编辑里程碑",
      "addMilestone": "添加里程碑",
      "milestoneName": "里程碑名称",
      "milestoneNamePlaceholder": "请输入里程碑名称",
      "plannedDate": "计划日期",
      "selectPlannedDate": "选择计划日期",
      "actualDate": "实际日期",
      "selectActualDate": "选择实际日期",
      "status": "状态",
      "remark": "备注",
      "remarkPlaceholder": "请输入备注信息",
      "aiReviewHistory": "AI审核历史",
      "aiReview": "AI审核",
      "focusPoints": "关注点：",
      "issuesFound": "发现问题：",
      "issueCount": "{count} 个",
      "viewDetail": "查看详情",
      "noAIReview": "暂无AI审核记录",
      "startAIReview": "发起AI审核",
      "attachments": "合同附件",
      "noAttachments": "暂无附件",
      "operationLogs": "操作记录",
      "approvalProcessName": "合同审批流程",
      "approvalNode": "审批节点{index}",
      "approvalNodeDefault": "审批",
      "pendingHandler": "待处理",
      "milestoneStatus": {
        "pending": "待完成",
        "completed": "已完成",
        "delayed": "已延期",
        "unknown": "未知"
      },
      "workflowStatus": {
        "running": "审批中",
        "completed": "已完成",
        "rejected": "已驳回",
        "withdrawn": "已撤回",
        "unknown": "未知"
      },
      "risk": {
        "high": "高风险",
        "medium": "中风险",
        "low": "低风险",
        "unknown": "未知"
      }
    },
    "lifecycle": {
      "stages": {
        "draft": {
          "label": "草稿",
          "statusText": "草稿中",
          "description": "合同正在起草，尚未提交审批"
        },
        "pending": {
          "label": "待审批",
          "statusText": "等待审批",
          "description": "合同已提交，等待审批人处理"
        },
        "reviewing": {
          "label": "审核中",
          "statusText": "审核中",
          "description": "合同正在审批流程中"
        },
        "approved": {
          "label": "已通过",
          "statusText": "已通过",
          "description": "合同已通过审批，等待签署"
        },
        "signed": {
          "label": "已签署",
          "statusText": "已签署",
          "description": "合同已签署生效，进入执行阶段"
        },
        "executing": {
          "label": "执行中",
          "statusText": "执行中",
          "description": "合同正在履行中"
        },
        "completed": {
          "label": "已完成",
          "statusText": "已完成",
          "description": "合同已履行完成"
        },
        "archived": {
          "label": "已归档",
          "statusText": "已归档",
          "description": "合同已归档保存"
        }
      },
      "rejected": {
        "label": "已驳回",
        "statusText": "已驳回",
        "description": "合同未通过审批，已被驳回"
      }
    },
    "messages": {
      "loading": "加载中...",
      "generating": "生成中...",
      "listSeparator": "、",
      "loadContractFailed": "获取合同详情失败",
      "deleteConfirm": "确定删除合同“{title}”吗？",
      "deleteConfirmTitle": "确认删除",
      "deleteSuccess": "删除成功",
      "deleteFailed": "删除失败",
      "noDataToExport": "没有数据可导出",
      "exportSuccess": "导出成功",
      "fileTooLarge": "文件大小不能超过10MB",
      "fileAdded": "文件添加成功",
      "aiRecognized": "AI识别完成，已自动填充 {count} 项信息",
      "aiDiffConfirm": "检测到以下字段与已有内容不一致：{fields}，是否覆盖？",
      "confirmOverwriteTitle": "确认覆盖",
      "overwrite": "覆盖",
      "aiCancelled": "已取消，保留原有内容",
      "aiFailed": "AI识别失败，请手动填写",
      "titleRequired": "请输入合同标题",
      "templateVariableMissing": "模板变量: {label}",
      "requiredFields": "请填写以下必填字段：{fields}",
      "draftSaved": "草稿已保存",
      "saveFailed": "保存失败",
      "saveFailedDetail": "保存失败：{message}",
      "unknownError": "未知错误",
      "createFailed": "创建合同失败",
      "submitSuccess": "提交成功，审批流程已启动",
      "submitFailed": "提交失败",
      "templateContract": "模板合同",
      "approvalSuccess": "审批已通过",
      "rejected": "已驳回",
      "operationFailed": "操作失败，请重试",
      "milestoneNameRequired": "请输入里程碑名称",
      "milestoneUpdated": "里程碑更新成功",
      "milestoneAdded": "里程碑添加成功",
      "milestoneDeleted": "里程碑删除成功",
      "deleteFailedRetry": "删除失败，请重试",
      "submitApprovalSuccess": "提交审批成功",
      "submitApprovalFailed": "提交审批失败，请重试",
      "withdrawReason": "用户撤回",
      "withdrawn": "已撤回",
      "withdrawFailed": "撤回失败，请重试",
      "contractCompleted": "合同已完成",
      "contractArchived": "合同已归档",
      "uploadInDevelopment": "上传功能开发中",
      "downloadStarted": "开始下载 {name}"
    },
    "columns": {
      "title": "合同标题",
      "no": "编号",
      "type": "类型",
      "partyA": "甲方",
      "partyB": "乙方",
      "amount": "金额",
      "status": "状态",
      "startDate": "开始日期",
      "endDate": "结束日期",
      "actions": "操作"
    },
    "actions": {
      "view": "查看",
      "edit": "编辑",
      "delete": "删除",
      "submit": "提交审批",
      "back": "返回",
      "saveDraft": "保存草稿",
      "cancel": "取消",
      "confirm": "确认",
      "approve": "通过",
      "reject": "驳回",
      "withdraw": "撤回",
      "complete": "确认完成",
      "archive": "归档",
      "addMilestone": "添加里程碑",
      "download": "下载",
      "save": "保存",
      "add": "添加"
    }
  }
};
const __vite_glob_0_7$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: contract$1
}, Symbol.toStringTag, { value: "Module" }));
const currency$1 = {
  "currency": {
    "title": "币种管理",
    "desc": "配置系统支持的币种（代码 / 符号 / 小数位 / 启用状态）",
    "code": "币种代码",
    "name": "币种名称",
    "symbol": "货币符号",
    "decimals": "小数位数",
    "enabled": "启用",
    "disabled": "禁用",
    "sortOrder": "排序",
    "add": "新增币种",
    "edit": "编辑币种",
    "codePlaceholder": "如 USD、EUR（ISO 4217）",
    "namePlaceholder": "请输入币种名称",
    "symbolPlaceholder": "如 $、€、¥",
    "decimalsPlaceholder": "0-4",
    "enabledTip": "仅启用中的币种可在合同中选择",
    "codeRequired": "请输入币种代码",
    "codeFormat": "币种代码必须为 3 位大写字母（ISO 4217）",
    "nameRequired": "请输入币种名称",
    "decimalsRequired": "请输入小数位数",
    "decimalsRange": "小数位数需在 0-4 之间",
    "deleteConfirm": "确定要删除币种「{code}」吗？",
    "deleteInUse": "该币种已被使用，无法删除",
    "createSuccess": "币种创建成功",
    "updateSuccess": "币种更新成功",
    "deleteSuccess": "币种删除成功",
    "loadFailed": "币种加载失败",
    "defaultCurrency": "默认币种",
    "selectCurrency": "请选择币种",
    "currency": "币种"
  }
};
const __vite_glob_0_8$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: currency$1
}, Symbol.toStringTag, { value: "Module" }));
const dashboard$1 = {
  "dashboard": {
    "title": "工作台",
    "desc": "欢迎回到合同管理平台，这里是您今天的工作概览",
    "welcome": "早上好",
    "greeting": "早上好，{name}",
    "userFallback": "用户",
    "quickActions": "快捷操作",
    "createContract": "新建合同",
    "fromTemplate": "从模板创建",
    "layoutConfig": "布局配置",
    "statistics": "数据概览",
    "totalContracts": "合同总数",
    "pendingApproval": "待审批",
    "approved": "已通过",
    "expiring": "即将到期",
    "recentContracts": "最近合同",
    "todoTasks": "待办任务",
    "recentActivities": "最近活动",
    "shortcuts": "快捷入口",
    "templates": "合同模板",
    "aiReview": "AI审核",
    "reports": "报表中心",
    "workflow": "工作流设计",
    "noTasks": "暂无待办任务",
    "noContracts": "暂无最近合同",
    "viewAll": "查看全部",
    "selectWidgets": "选择要显示的工作台组件：",
    "restoreDefault": "恢复默认",
    "handleAction": "处理",
    "contractTypeDistribution": "合同类型分布",
    "statisticsReport": "统计报表",
    "processDesign": "流程设计",
    "expiryReminder": "合同到期提醒",
    "recentOperations": "最近操作",
    "dueDate": "到期日期：{date}",
    "daysLeft": "{days}天后",
    "layoutSaved": "布局配置已保存",
    "layoutReset": "已恢复默认布局",
    "taskFallback": "审批任务",
    "contractApprovalType": "合同审批",
    "logActionFallback": "操作",
    "widget": {
      "stats": "统计卡片",
      "todo": "待办任务",
      "recentContracts": "最近合同",
      "chart": "类型分布图",
      "shortcuts": "快捷入口",
      "reminder": "到期提醒",
      "activity": "最近操作",
      "contractTodo": "合同待办"
    },
    "status": {
      "draft": "草稿",
      "pending": "待审批",
      "reviewing": "审核中",
      "approved": "已通过",
      "rejected": "已驳回",
      "terminated": "已终止",
      "completed": "已完成",
      "archived": "已归档"
    },
    "time": {
      "minutesAgo": "{count}分钟前",
      "hoursAgo": "{count}小时前",
      "daysAgo": "{count}天前",
      "weeksAgo": "{count}周前",
      "yesterday": "昨天"
    },
    "mock": {
      "todo1Title": "软件开发服务合同审批",
      "todo1Type": "服务合同",
      "todo2Title": "办公设备采购合同审批",
      "todo2Type": "采购合同",
      "todo3Title": "办公楼租赁合同审批",
      "todo3Type": "租赁合同",
      "contract1": "软件开发服务合同",
      "contract2": "办公设备采购合同",
      "contract3": "办公楼租赁合同",
      "typeService": "服务合同",
      "typePurchase": "采购合同",
      "typeLease": "租赁合同",
      "typeLabor": "劳动合同",
      "expiring1": "办公楼租赁合同",
      "expiring2": "设备维护服务合同",
      "expiring3": "办公用品采购合同"
    }
  }
};
const __vite_glob_0_9$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dashboard$1
}, Symbol.toStringTag, { value: "Module" }));
const menu$1 = {
  "menu": {
    "dashboard": "工作台",
    "contracts": "合同库",
    "contractCreate": "新建合同",
    "contractDetail": "合同详情",
    "contractEdit": "编辑合同",
    "parties": "合同方",
    "reports": "报表中心",
    "reportDesigner": "报表设计",
    "templates": "合同模板",
    "templateCreate": "新建模板",
    "templateDetail": "模板详情",
    "templateEdit": "编辑模板",
    "approval": "审批中心",
    "approvalTodo": "待办任务",
    "approvalDone": "已办任务",
    "approvalTasks": "我的申请",
    "approvalTasksAll": "全部任务",
    "ai": "AI助手",
    "aiAssistant": "AI助手",
    "aiReview": "智能审核",
    "aiHistory": "审核历史",
    "workflow": "流程管理",
    "workflowDesigner": "流程设计",
    "workflowManage": "流程定义",
    "workflowBusinessFlow": "业务流程",
    "workflowPermissions": "权限配置",
    "system": "系统管理",
    "users": "用户管理",
    "roles": "角色管理",
    "departments": "部门管理",
    "menus": "菜单管理",
    "permissions": "权限管理",
    "posts": "岗位管理",
    "logs": "日志管理",
    "config": "系统设置",
    "platform": "平台管理",
    "dict": "数据字典",
    "approvalMatrix": "审批矩阵",
    "processMapping": "流程映射",
    "formDesigner": "表单设计器",
    "listConfigurator": "列表配置",
    "settingsCenter": "设置中心",
    "clauses": "条款库",
    "templateMgmt": "模板管理",
    "profile": "个人中心",
    "messages": "消息中心",
    "support": "帮助支持",
    "settings": "设置"
  }
};
const __vite_glob_0_10$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: menu$1
}, Symbol.toStringTag, { value: "Module" }));
const message$1 = {
  "message": {
    "title": "消息通知",
    "markAllRead": "全部已读",
    "deleteRead": "删除已读",
    "unreadTag": "未读",
    "markRead": "标记已读",
    "tabs": {
      "all": "全部消息",
      "unread": "未读消息",
      "read": "已读消息"
    },
    "empty": {
      "all": "暂无消息",
      "unread": "暂无未读消息",
      "read": "暂无已读消息"
    },
    "stats": {
      "unread": "未读消息",
      "read": "已读消息",
      "total": "总消息数"
    },
    "time": {
      "today": "今天 {time}",
      "yesterday": "昨天 {time}",
      "daysAgo": "{days}天前"
    },
    "confirm": {
      "markAllRead": "确定要将所有消息标记为已读吗？",
      "delete": "确定要删除这条消息吗？",
      "deleteRead": "确定要删除所有已读消息吗？"
    },
    "messages": {
      "markReadSuccess": "标记已读成功",
      "markReadFailed": "标记已读失败",
      "markAllReadSuccess": "全部标记已读成功",
      "deleteSuccess": "删除成功",
      "deleteFailed": "删除失败",
      "operationFailed": "操作失败"
    }
  }
};
const __vite_glob_0_11$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: message$1
}, Symbol.toStringTag, { value: "Module" }));
const nav$1 = {
  "nav": {
    "home": "首页",
    "dashboard": "工作台",
    "create": "创建",
    "edit": "编辑",
    "detail": "详情",
    "history": "历史",
    "review": "审核",
    "language": "语言",
    "selectLanguage": "选择语言",
    "theme": "主题",
    "selectTheme": "选择主题",
    "themeSwitched": "主题已切换为：{name}",
    "messages": "消息",
    "profile": "个人中心",
    "fullscreen": "全屏",
    "exitFullscreen": "退出全屏",
    "logout": "退出登录",
    "notifications": "通知",
    "search": "搜索",
    "recentVisited": "最近访问",
    "noRecent": "暂无最近访问",
    "collapseSidebar": "收起侧边栏",
    "expandSidebar": "展开侧边栏",
    "breadcrumbHome": "首页",
    "switchToEnglish": "English",
    "switchToChinese": "中文",
    "languageChanged": "语言已切换为 {name}",
    "appName": "合同管理",
    "notificationsTitle": "消息通知",
    "markAllRead": "全部已读",
    "noNewMessages": "暂无新消息",
    "viewAllMessages": "查看全部消息",
    "administrator": "管理员",
    "rolePermissions": "角色权限",
    "permissionAssign": "权限分配",
    "organization": "组织架构",
    "systemConfig": "系统配置",
    "aiServiceConfig": "AI服务配置",
    "approvalRuleConfig": "审批规则配置",
    "fileStorageConfig": "文件存储配置",
    "notificationConfig": "通知配置",
    "basicConfig": "基础配置",
    "operationLogs": "操作日志",
    "processMonitor": "流程监控",
    "processDesigner": "流程设计器",
    "businessFlowConfig": "业务流程配置",
    "operationPermissionDesign": "操作级权限设计",
    "minutesAgo": "{count}分钟前",
    "hoursAgo": "{count}小时前",
    "yesterday": "昨天",
    "notificationApprovalTitle": "合同审批提醒",
    "notificationApprovalContent": "您有待审批的合同需要处理",
    "notificationExpiryTitle": "合同到期提醒",
    "notificationExpiryContent": "3份合同即将到期",
    "notificationSystemTitle": "系统通知",
    "notificationSystemContent": "系统将于今晚22:00进行维护"
  }
};
const __vite_glob_0_12$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nav$1
}, Symbol.toStringTag, { value: "Module" }));
const obligation$1 = {
  obligation: {
    tab: "义务台账",
    title: "义务台账",
    add: "新增义务",
    edit: "编辑义务",
    empty: "暂无义务记录",
    loading: "加载中...",
    refreshOverdue: "刷新逾期状态",
    refreshSuccess: "逾期状态已刷新，共 {count} 条",
    filter: {
      status: "状态",
      type: "类型",
      overdue: "逾期",
      allStatus: "全部状态",
      allType: "全部类型",
      overdueOnly: "仅看逾期",
      notOverdueOnly: "仅看未逾期"
    },
    column: {
      type: "类型",
      title: "标题",
      responsible: "责任人",
      dueDate: "截止日",
      status: "状态",
      remind: "提醒",
      actions: "操作"
    },
    remindText: "提前 {days} 天",
    type: {
      PAYMENT: "付款",
      DELIVERY: "交付",
      REPORT: "报告",
      COMPLIANCE: "合规",
      OTHER: "其他"
    },
    status: {
      PENDING: "待开始",
      IN_PROGRESS: "进行中",
      DONE: "已完成",
      OVERDUE: "已逾期",
      CANCELLED: "已取消"
    },
    recurrence: {
      NONE: "不重复",
      MONTHLY: "每月",
      QUARTERLY: "每季度",
      YEARLY: "每年"
    },
    party: {
      OURS: "我方",
      THEIRS: "对方",
      BOTH: "双方"
    },
    form: {
      type: "义务类型",
      title: "标题",
      description: "描述",
      responsibleParty: "责任方",
      responsibleName: "责任人",
      startDate: "起算日",
      dueDate: "截止日",
      recurrence: "周期",
      recurrenceCount: "周期数",
      remindDaysBefore: "提前提醒天数",
      titlePlaceholder: "请输入义务标题",
      descriptionPlaceholder: "请输入义务描述",
      responsibleNamePlaceholder: "请输入责任人",
      recurrenceCountPlaceholder: "可选，留空表示不限"
    },
    action: {
      edit: "编辑",
      delete: "删除",
      complete: "标记完成",
      cancel: "取消义务",
      reopen: "重新打开",
      save: "保存",
      confirm: "确定"
    },
    complete: {
      title: "标记完成",
      note: "完成说明",
      notePlaceholder: "请输入完成说明（可选）",
      confirm: "确认完成",
      generatedNext: "已生成下一期义务",
      done: "义务已完成"
    },
    message: {
      created: "义务已创建",
      updated: "义务已更新",
      deleted: "义务已删除",
      cancelled: "义务已取消",
      reopened: "义务已重新打开",
      required: "请填写必填项",
      operationFailed: "操作失败，请重试"
    },
    stats: {
      pending: "待办",
      overdue: "逾期",
      upcoming: "即将到期",
      completed: "已完成"
    },
    todo: {
      title: "合同待办",
      upcomingObligations: "即将到期义务",
      overdueObligations: "已逾期义务",
      upcomingRenewals: "即将到期合同",
      empty: "暂无待办"
    }
  }
};
const __vite_glob_0_13$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: obligation$1
}, Symbol.toStringTag, { value: "Module" }));
const platform$3 = {
  "platform": {
    "dict": {
      "title": "数据字典",
      "typeTab": "字典类型",
      "dataTab": "字典数据",
      "addType": "新增字典",
      "editType": "编辑字典",
      "addData": "新增数据",
      "editData": "编辑数据",
      "name": "字典名称",
      "code": "字典编码",
      "type": "字典类型",
      "label": "显示标签",
      "value": "值",
      "confirmDeleteType": "确定删除该字典吗？",
      "confirmDeleteData": "确定删除该数据吗？",
      "selectTypeFirst": "请先选择字典类型"
    },
    "listConfigurator": {
      "title": "列表配置器",
      "savedToConsole": "列表配置已保存到控制台",
      "columnsTab": "列表列",
      "searchTab": "搜索条件",
      "actionsTab": "操作按钮",
      "configJson": "配置JSON",
      "addColumn": "添加列",
      "newColumn": "新列",
      "addSearchCondition": "添加搜索条件",
      "searchCondition": "搜索条件",
      "addAction": "添加操作",
      "icon": "图标",
      "label": "标签",
      "fieldName": "字段名",
      "sampleTitle": "标题",
      "sampleAmount": "金额"
    },
    "actionType": {
      "primary": "主要",
      "default": "默认",
      "danger": "危险",
      "success": "成功"
    },
    "searchType": {
      "input": "文本输入",
      "select": "下拉选择",
      "date": "日期",
      "daterange": "日期范围",
      "number": "数字"
    },
    "fieldType": {
      "input": "单行文本",
      "textarea": "多行文本",
      "number": "数字",
      "select": "下拉选择",
      "radio": "单选",
      "checkbox": "多选",
      "date": "日期",
      "datetime": "日期时间",
      "currency": "金额",
      "switch": "开关"
    },
    "fieldConfig": {
      "title": "字段属性",
      "fieldType": "字段类型",
      "fieldName": "字段名",
      "label": "标签",
      "placeholder": "占位符",
      "required": "必填",
      "empty": "请选择字段进行配置"
    },
    "formCanvas": {
      "emptyTip": "从左侧拖拽字段到这里"
    },
    "designer": {
      "formName": "表单名称",
      "formCode": "表单编码",
      "fieldComponents": "字段组件",
      "formDesign": "表单设计",
      "emptyCanvas": "从左侧拖拽字段到此处",
      "fieldProperties": "字段属性",
      "fieldKey": "字段标识",
      "fieldName": "字段名称",
      "fieldType": "字段类型",
      "placeholderHint": "占位提示",
      "required": "必填",
      "defaultValue": "默认值",
      "optionData": "选项数据",
      "optionsFormat": "格式: label1,value1\nlabel2,value2",
      "selectFieldToConfigure": "选择字段进行配置",
      "formPreview": "表单预览",
      "noFields": "请先添加字段",
      "formNameRequired": "请输入表单名称",
      "atLeastOneField": "请添加至少一个字段",
      "savedToConsole": "表单配置已保存到控制台",
      "copySuffix": " (副本)"
    },
    "settings": {
      "title": "设置中心",
      "desc": "集中管理平台级系统参数、数据字典与通知模板，无需改代码即可生效。",
      "dictUnavailable": "数据字典组件不可用",
      "tabs": {
        "config": "系统参数",
        "dict": "数据字典",
        "template": "通知模板"
      },
      "config": {
        "add": "新增参数",
        "edit": "编辑参数",
        "group": "分组",
        "allGroups": "全部分组",
        "groupPlaceholder": "请输入或选择分组",
        "key": "参数键",
        "name": "参数名称",
        "value": "参数值",
        "valueType": "值类型",
        "description": "描述",
        "builtin": "内置",
        "typeString": "字符串",
        "typeNumber": "数字",
        "typeBoolean": "布尔",
        "typeJson": "JSON",
        "keyRequired": "参数键不能为空",
        "keyInvalid": "参数键仅支持字母、数字、下划线、中点和短横线",
        "keyExists": "参数键已存在",
        "nameRequired": "参数名称不能为空",
        "valueRequired": "参数值不能为空",
        "numberInvalid": "参数值必须是合法数字",
        "booleanInvalid": "参数值必须是 true 或 false",
        "jsonInvalid": "参数值必须是合法 JSON",
        "valuePlaceholder": "请输入参数值",
        "jsonPlaceholder": "请输入合法 JSON",
        "createSuccess": "参数创建成功",
        "updateSuccess": "参数更新成功",
        "deleteSuccess": "参数删除成功",
        "deleteConfirm": "确定删除参数 {key} 吗？",
        "builtinCannotDelete": "内置参数不允许删除",
        "empty": "暂无系统参数",
        "loadFailed": "加载系统参数失败"
      },
      "template": {
        "add": "新增模板",
        "edit": "编辑模板",
        "key": "模板键",
        "keyPlaceholder": "例如：approval.created",
        "locale": "语言",
        "allLocales": "全部语言",
        "titleTemplate": "标题模板",
        "bodyTemplate": "正文模板",
        "titlePlaceholder": "例如：审批通知（支持 businessKey 等占位符）",
        "bodyPlaceholder": "例如：您好 businessKey，请及时处理（businessKey 为占位符）",
        "description": "描述",
        "status": "状态",
        "placeholders": "占位符",
        "noPlaceholders": "未使用占位符",
        "keyRequired": "模板键不能为空",
        "titleRequired": "标题模板不能为空",
        "bodyRequired": "正文模板不能为空",
        "localeRequired": "请选择语言",
        "createSuccess": "通知模板创建成功",
        "updateSuccess": "通知模板更新成功",
        "deleteSuccess": "通知模板删除成功",
        "deleteConfirm": "确定删除模板 {key} 吗？",
        "empty": "暂无通知模板",
        "loadFailed": "加载通知模板失败",
        "preview": "预览",
        "previewVariables": "预览变量（JSON）",
        "previewResult": "渲染结果",
        "variablesInvalid": "预览变量必须是合法 JSON",
        "previewFailed": "预览渲染失败"
      }
    }
  }
};
const __vite_glob_0_14$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: platform$3
}, Symbol.toStringTag, { value: "Module" }));
const preferences$1 = {
  "preferences": {
    "title": "本地化偏好",
    "desc": "设置界面语言、时区与默认币种",
    "language": "界面语言",
    "timezone": "时区",
    "defaultCurrency": "默认币种",
    "timezoneTip": "列表、详情与审计时间将按此时区显示",
    "currencyTip": "新建合同时默认选中的币种",
    "saved": "偏好已保存",
    "saveFailed": "偏好保存失败"
  }
};
const __vite_glob_0_15$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: preferences$1
}, Symbol.toStringTag, { value: "Module" }));
const processMapping$1 = {
  "processMapping": {
    "title": "流程映射",
    "desc": "把业务类型映射到已部署的流程定义，支持优先级与默认映射；管理员在界面上即可完成「哪个业务走哪个流程」的配置，无需改代码。",
    "definitions": "已部署流程定义",
    "definitionKey": "流程定义 Key",
    "definitionName": "名称",
    "version": "版本",
    "deployedStatus": "部署状态",
    "active": "已激活",
    "suspended": "已挂起",
    "viewXml": "查看 XML",
    "activate": "激活",
    "suspend": "挂起",
    "activateSuccess": "流程定义已激活",
    "suspendSuccess": "流程定义已挂起",
    "definitionLoadFailed": "加载流程定义失败",
    "emptyDefinitions": "暂无已部署的流程定义",
    "mappings": "业务映射",
    "add": "新增映射",
    "edit": "编辑映射",
    "bizType": "业务类型",
    "bizTypePlaceholder": "业务侧声明的类型标识，如 CONTRACT",
    "bizTypeRequired": "业务类型不能为空",
    "name": "映射名称",
    "namePlaceholder": "请输入映射名称",
    "nameRequired": "映射名称不能为空",
    "processDefinition": "流程定义",
    "processDefinitionRequired": "请选择流程定义",
    "selectProcessDefinition": "请选择已部署的流程定义",
    "notDeployed": "未部署",
    "defaultFlag": "默认映射",
    "isDefault": "默认",
    "setDefault": "设为默认",
    "setDefaultSuccess": "已设为默认映射",
    "defaultConflict": "同一业务类型下只允许一个默认映射",
    "priority": "优先级",
    "priorityTip": "数值越小越优先",
    "statusUpdateSuccess": "状态已更新",
    "createSuccess": "映射创建成功",
    "updateSuccess": "映射更新成功",
    "deleteSuccess": "映射删除成功",
    "deleteConfirm": "确定删除映射「{name}」吗？",
    "loadFailed": "加载流程映射失败",
    "emptyMappings": "暂无业务映射，请点击「新增映射」配置",
    "xmlTitle": "BPMN XML 预览",
    "xmlEmpty": "未获取到 XML 内容"
  }
};
const __vite_glob_0_16$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: processMapping$1
}, Symbol.toStringTag, { value: "Module" }));
const profile$1 = {
  "profile": {
    "title": "个人中心",
    "desc": "管理您的个人信息和账户设置",
    "basicInfo": "基本信息",
    "personalInfo": "个人信息",
    "editProfile": "编辑资料",
    "changeAvatar": "更换头像",
    "chooseAvatar": "选择头像",
    "avatarAlt": "头像",
    "avatarOptionAlt": "头像选项",
    "username": "用户名",
    "realName": "姓名",
    "email": "邮箱",
    "phone": "手机号",
    "mobile": "手机",
    "role": "角色",
    "department": "部门",
    "defaultDepartment": "技术研发部",
    "securitySettings": "安全设置",
    "loginPassword": "登录密码",
    "loginPasswordDesc": "定期更换密码可保护账户安全",
    "changePasswordBtn": "修改密码",
    "bindPhone": "绑定手机",
    "boundPhone": "已绑定：{phone}",
    "notBound": "未绑定",
    "modify": "修改",
    "logoutSection": "退出登录",
    "logoutDesc": "安全退出当前账户",
    "workStats": "工作统计",
    "pendingApproval": "待审批",
    "approved": "已审批",
    "myCreated": "我创建的",
    "recentOperations": "最近操作",
    "noOperations": "暂无操作记录",
    "saveSuccess": "保存成功",
    "changePasswordInProgress": "修改密码功能开发中",
    "changePhoneInProgress": "修改手机号功能开发中",
    "confirmLogout": "确定要退出登录吗？",
    "tabInfo": "基本信息",
    "tabPassword": "修改密码",
    "tabLogs": "登录日志",
    "changePasswordTitle": "修改密码",
    "currentPassword": "当前密码",
    "newPassword": "新密码",
    "confirmPassword": "确认密码",
    "placeholderCurrentPassword": "请输入当前密码",
    "placeholderNewPassword": "请输入新密码",
    "placeholderConfirmPassword": "请再次输入新密码",
    "confirmChange": "确认修改",
    "loginTime": "登录时间",
    "ipAddress": "IP地址",
    "loginLocation": "登录地点",
    "device": "设备",
    "browser": "浏览器",
    "success": "成功",
    "failed": "失败",
    "personalSettings": "个人设置",
    "uiTheme": "界面主题",
    "uiThemeDesc": "选择您喜欢的外观风格",
    "lightMode": "浅色模式",
    "darkMode": "深色模式",
    "uiLanguage": "界面语言",
    "uiLanguageDesc": "选择系统显示语言",
    "langZhCN": "中文 (简体)",
    "langZhTW": "中文 (繁體)",
    "langEnUS": "English",
    "messageNotify": "消息通知",
    "messageNotifyDesc": "接收系统消息推送",
    "emailNotify": "邮件通知",
    "emailNotifyDesc": "通过邮件接收通知",
    "roleAdmin": "管理员",
    "roleLegal": "法务",
    "roleBusiness": "业务",
    "roleOperator": "操作员",
    "roleUser": "普通用户",
    "roleDemo": "预览用户",
    "roleDefault": "用户",
    "passwordMismatch": "两次输入的密码不一致",
    "oldPasswordRequired": "请输入当前密码",
    "newPasswordRequired": "请输入新密码",
    "passwordLength": "密码长度为6-20个字符",
    "confirmPasswordRequired": "请再次输入新密码",
    "passwordChanged": "密码修改成功，请重新登录",
    "passwordChangeFailed": "密码修改失败",
    "themeUpdated": "主题设置已更新",
    "languageChanged": "语言已切换",
    "activityCreated": "创建合同 软件开发服务合同",
    "activityApproved": "审批通过 采购合同",
    "activityUploaded": "上传合同附件",
    "timeTwoHoursAgo": "2小时前",
    "timeYesterday": "昨天",
    "timeThreeDaysAgo": "3天前",
    "locationShanghai": "中国 · 上海",
    "locationBeijing": "中国 · 北京",
    "locationShenzhen": "中国 · 深圳",
    "browserWechat": "微信浏览器"
  }
};
const __vite_glob_0_17$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: profile$1
}, Symbol.toStringTag, { value: "Module" }));
const renewal$1 = {
  renewal: {
    tab: "续约信息",
    title: "续约信息",
    add: "新增续约",
    edit: "编辑续约",
    empty: "暂无续约信息",
    loading: "加载中...",
    execute: "执行续约",
    column: {
      renewalType: "续约方式",
      expiryDate: "合同到期日",
      remindDaysBefore: "提醒天数",
      status: "状态",
      newExpiryDate: "续约后到期日",
      actions: "操作"
    },
    type: {
      AUTO: "自动续约",
      MANUAL: "手动续约",
      NONE: "不续约"
    },
    status: {
      PENDING: "待处理",
      IN_PROGRESS: "洽谈中",
      RENEWED: "已续约",
      EXPIRED: "已过期",
      NOT_RENEWING: "不续约"
    },
    form: {
      renewalType: "续约方式",
      expiryDate: "合同到期日",
      remindDaysBefore: "提前提醒天数",
      status: "续约状态",
      newExpiryDate: "续约后到期日",
      remark: "备注",
      remarkPlaceholder: "请输入备注"
    },
    execute: {
      title: "执行续约",
      newExpiryDate: "续约后到期日",
      remark: "备注",
      remarkPlaceholder: "请输入续约说明",
      confirm: "确认续约",
      confirmText: "确定执行续约？该操作会更新续约后到期日并记录历史。",
      success: "续约已执行",
      required: "请选择续约后到期日",
      afterCurrent: "续约后到期日必须晚于当前到期日"
    },
    history: {
      title: "续约历史",
      action: "操作",
      oldExpiryDate: "原到期日",
      newExpiryDate: "新到期日",
      remark: "备注",
      operatedAt: "操作时间",
      empty: "暂无续约历史"
    },
    action: {
      save: "保存",
      edit: "编辑",
      delete: "删除",
      cancel: "取消"
    },
    message: {
      created: "续约信息已创建",
      updated: "续约信息已更新",
      deleted: "续约信息已删除",
      required: "请填写必填项",
      operationFailed: "操作失败，请重试"
    },
    stats: {
      pending: "待处理",
      upcoming: "即将到期",
      renewed: "已续约",
      expired: "已过期"
    }
  }
};
const __vite_glob_0_18$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: renewal$1
}, Symbol.toStringTag, { value: "Module" }));
const report$1 = {
  "reports": {
    "title": "报表中心",
    "desc": "合同数据统计与分析",
    "totalContracts": "合同总数",
    "totalAmount": "合同总金额",
    "pendingCount": "待审批",
    "expiringCount": "即将到期",
    "dateRange": "时间范围",
    "startDate": "开始日期",
    "endDate": "结束日期",
    "thisWeek": "本周",
    "thisMonth": "本月",
    "thisQuarter": "本季度",
    "thisYear": "今年",
    "all": "全部",
    "lastWeek": "最近一周",
    "lastMonth": "最近一月",
    "lastQuarter": "最近三月",
    "statusDistribution": "合同状态分布",
    "typeDistribution": "合同类型分布",
    "trend": "合同数量趋势",
    "departmentStats": "各部门合同统计",
    "departmentStatistics": "各部门合同数量",
    "approvalEfficiency": "审批效率分析",
    "avgApprovalTime": "平均审批时长",
    "todayApproved": "今日审批",
    "weekApproved": "本周审批",
    "approvalRate": "通过率",
    "export": "导出报表",
    "exportSuccess": "报表导出成功",
    "exportError": "报表导出失败",
    "fetchError": "数据获取失败",
    "status": {
      "completed": "已完成",
      "pending": "待审批",
      "reviewing": "审核中",
      "draft": "草稿",
      "rejected": "已驳回"
    },
    "type": {
      "purchase": "采购合同",
      "service": "服务合同",
      "rent": "租赁合同",
      "labor": "劳动合同",
      "other": "其他"
    },
    "chart": {
      "months": {
        "m1": "1月",
        "m2": "2月",
        "m3": "3月",
        "m4": "4月",
        "m5": "5月",
        "m6": "6月",
        "m7": "7月",
        "m8": "8月",
        "m9": "9月",
        "m10": "10月",
        "m11": "11月",
        "m12": "12月"
      }
    },
    "dashboard": {
      "designReport": "设计报表",
      "days": "{days}天"
    },
    "designer": {
      "back": "返回",
      "preview": "预览",
      "save": "保存",
      "chartComponents": "图表组件",
      "dataSource": "数据源",
      "selectDataSource": "选择数据源",
      "reportName": "报表名称",
      "reportNamePlaceholder": "请输入报表名称",
      "untitledReport": "未命名报表",
      "newReport": "新报表",
      "chartConfig": "图表配置",
      "reportProperties": "报表属性",
      "chartTitle": "图表标题",
      "chartTitlePlaceholder": "请输入图表标题",
      "chartType": "图表类型",
      "dataField": "数据字段",
      "selectDataField": "选择数据字段",
      "labelField": "标签字段",
      "selectLabelField": "选择标签字段",
      "refreshData": "刷新数据",
      "refreshSuccess": "数据刷新成功",
      "refreshError": "刷新数据失败",
      "createdAt": "创建时间",
      "availableDataSources": "可用数据源",
      "previewTitle": "报表预览",
      "editChart": "编辑图表",
      "addChart": "添加图表",
      "cancel": "取消",
      "confirm": "确定",
      "clickToConfigure": "点击配置数据源",
      "dragHint": "从左侧拖拽图表组件到此处",
      "supportedCharts": "支持柱状图、折线图、饼图",
      "unknown": "未知",
      "deleteConfirm": "确定要删除该图表吗？",
      "tip": "提示",
      "deleteSuccess": "删除成功",
      "addChartFirst": "请先添加图表组件",
      "reportNameRequired": "请输入报表名称",
      "saveSuccess": "保存成功",
      "saveError": "保存失败",
      "chartTypes": {
        "bar": "柱状图",
        "line": "折线图",
        "pie": "饼图"
      },
      "dataSourceNames": {
        "contractStatus": "合同状态分布",
        "contractType": "合同类型分布",
        "contractTrend": "合同趋势",
        "departmentStat": "部门统计",
        "contractAmount": "合同金额统计"
      },
      "dataSourceDesc": {
        "contractStatus": "按合同状态统计数量",
        "contractType": "按合同类型统计数量",
        "contractTrend": "合同数量月度趋势",
        "departmentStat": "各部门合同数量",
        "contractAmount": "合同金额统计"
      },
      "field": {
        "status": "状态",
        "count": "数量",
        "type": "类型",
        "month": "月份",
        "department": "部门",
        "amount": "金额"
      }
    }
  }
};
const __vite_glob_0_19$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: report$1
}, Symbol.toStringTag, { value: "Module" }));
const reportCurrency$1 = {
  "reports": {
    "currencyBreakdown": "各币种金额分布",
    "currencyBreakdownTip": "不同币种不直接相加，分行展示",
    "contractCountShort": "{count} 份合同",
    "currencyNoData": "暂无金额数据"
  }
};
const __vite_glob_0_20$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: reportCurrency$1
}, Symbol.toStringTag, { value: "Module" }));
const system$1 = {
  "system": {
    "title": "系统管理",
    "desc": "配置系统各项参数",
    "user": "用户管理",
    "role": "角色管理",
    "department": "部门管理",
    "config": {
      "title": "系统配置",
      "desc": "系统参数配置",
      "general": "基本设置",
      "security": "安全设置",
      "notification": "通知设置",
      "pageDesc": "管理系统全局配置和参数设置",
      "saveConfig": "保存配置",
      "saveSuccess": "配置保存成功",
      "resetSuccess": "配置已重置",
      "on": "开启",
      "off": "关闭",
      "unitMinutes": "分钟",
      "unitChars": "字符",
      "unitDays": "天",
      "maintenance": "系统维护",
      "tab": {
        "ai": "AI服务",
        "approval": "审批规则",
        "file": "文件存储"
      },
      "theme": {
        "title": "主题设置",
        "desc": "自定义系统外观和显示效果",
        "interfaceTheme": "界面主题",
        "light": "浅色模式",
        "dark": "深色模式",
        "auto": "跟随系统",
        "primaryColor": "主题颜色",
        "sidebar": "侧边栏",
        "collapse": "收起",
        "expand": "展开",
        "colorBlue": "蓝色",
        "colorCyan": "青色",
        "colorGreen": "绿色",
        "colorOrange": "橙色",
        "colorRed": "红色",
        "colorPurple": "紫色"
      },
      "locale": {
        "title": "语言与地区",
        "desc": "设置界面语言和本地化选项",
        "interfaceLanguage": "界面语言",
        "zhCN": "中文 (简体)",
        "zhTW": "中文 (繁體)",
        "timezone": "时区",
        "tzShanghai": "中国标准时间 (UTC+8)",
        "tzTokyo": "日本标准时间 (UTC+9)",
        "tzNewYork": "美国东部时间 (UTC-5)",
        "dateFormat": "日期格式",
        "switchedZh": "语言已切换为中文",
        "switchedEn": "语言已切换为英文"
      },
      "loginSecurity": {
        "title": "登录安全",
        "desc": "控制用户登录和会话管理",
        "sessionTimeout": "登录超时",
        "passwordMinLength": "密码最小长度",
        "passwordComplexity": "密码复杂度",
        "loginLock": "登录失败锁定",
        "loginLockHint": "连续失败5次后锁定账户",
        "forcePasswordReset": "强制重置密码",
        "forcePasswordResetHint": "90天后需重置密码"
      },
      "permissionControl": {
        "title": "权限控制",
        "desc": "配置用户权限和访问控制策略",
        "defaultRole": "默认用户角色",
        "roleUser": "普通用户",
        "roleOperator": "操作员",
        "roleAdmin": "管理员",
        "ipWhitelist": "IP白名单",
        "twoFactor": "二次验证",
        "auditLog": "操作日志"
      },
      "notificationSettings": {
        "title": "消息通知",
        "desc": "配置系统消息推送方式",
        "inApp": "站内消息",
        "email": "邮件通知",
        "sms": "短信通知",
        "approvalReminder": "审批提醒",
        "contractExpiry": "合同到期提醒"
      },
      "mail": {
        "title": "邮件配置",
        "desc": "设置邮件服务器和发送参数",
        "smtpHost": "SMTP服务器",
        "smtpPort": "SMTP端口",
        "smtpFrom": "发件人邮箱",
        "username": "用户名",
        "usernamePlaceholder": "smtp用户名",
        "password": "密码",
        "passwordPlaceholder": "smtp密码",
        "testEmail": "测试邮件",
        "incomplete": "请填写完整的邮件配置",
        "testSent": "测试邮件已发送，请查收"
      },
      "systemParams": {
        "title": "系统参数",
        "desc": "配置系统运行参数",
        "systemName": "系统名称",
        "systemNamePlaceholder": "合同管理系统",
        "maxUploadSize": "文件上传大小",
        "dataRetentionDays": "数据保留期限",
        "debugMode": "开启调试模式"
      },
      "systemInfo": {
        "title": "系统信息",
        "desc": "查看系统版本和运行状态",
        "version": "系统版本",
        "buildTime": "构建时间",
        "frontend": "前端框架",
        "nodeVersion": "Node版本",
        "serverStatus": "服务器状态",
        "running": "正常运行中",
        "lastUpdated": "最后更新时间"
      },
      "ai": {
        "apiUrl": "AI服务地址",
        "apiUrlTip": "Ollama或其他兼容OpenAI格式的AI服务地址",
        "apiKey": "API密钥",
        "defaultModel": "默认模型",
        "timeout": "超时时间(秒)",
        "save": "保存配置"
      },
      "approval": {
        "timeoutHours": "审批超时时间(小时)",
        "timeoutHoursTip": "超过此时间未处理将发送催办通知",
        "reminderInterval": "自动催办间隔(小时)",
        "reminderIntervalTip": "催办通知的发送间隔",
        "maxRejectCount": "允许驳回次数",
        "rejectAction": "驳回后处理",
        "rejectActionBackToDraft": "退回至草稿",
        "rejectActionBackToApplicant": "退回至申请人",
        "save": "保存配置"
      },
      "file": {
        "maxSize": "最大文件大小(MB)",
        "allowedTypes": "允许的文件类型",
        "allowedTypesTip": "多个类型用逗号分隔，如: doc,docx,pdf,jpg,png",
        "storagePath": "存储路径",
        "storagePathTip": "文件存储的服务器路径",
        "save": "保存配置"
      }
    },
    "logs": {
      "title": "操作日志",
      "desc": "查看系统操作记录",
      "operation": "操作",
      "operator": "操作人",
      "ip": "IP地址",
      "time": "操作时间",
      "module": "模块",
      "pageDesc": "查看系统操作记录和审计日志",
      "exportLog": "导出日志",
      "totalLogs": "日志总数",
      "todayLogs": "今日日志",
      "errorLogs": "错误日志",
      "searchPlaceholder": "搜索操作人、操作内容...",
      "allModules": "全部模块",
      "moduleContract": "合同管理",
      "moduleTemplate": "模板管理",
      "moduleApproval": "审批管理",
      "moduleSystem": "系统管理",
      "moduleAuth": "认证管理",
      "allActions": "全部操作",
      "actionCreate": "创建",
      "actionEdit": "编辑",
      "actionDelete": "删除",
      "actionApprove": "审批",
      "actionLogin": "登录",
      "actionLogout": "退出",
      "actionExport": "导出",
      "actionImport": "导入",
      "allStatus": "全部状态",
      "statusSuccess": "成功",
      "statusFailed": "失败",
      "actionType": "操作类型",
      "content": "操作内容",
      "noExportData": "没有可导出的数据",
      "exportFileName": "操作日志_{date}.csv",
      "exportSuccess": "成功导出 {count} 条日志记录"
    },
    "theme": "主题设置",
    "menus": {
      "title": "菜单管理",
      "desc": "配置系统菜单",
      "pageDesc": "管理系统菜单结构和权限配置",
      "addRoot": "新增根菜单",
      "name": "菜单名称",
      "type": "菜单类型",
      "typePage": "页面",
      "typeButton": "按钮",
      "routePath": "路由路径",
      "componentPath": "组件路径",
      "moveUp": "上移",
      "moveDown": "下移",
      "addChild": "新增子菜单",
      "add": "新增菜单",
      "edit": "编辑菜单",
      "parent": "父级菜单",
      "parentPlaceholder": "请选择父级菜单",
      "namePlaceholder": "请输入菜单名称",
      "pathPlaceholder": "请输入路由路径，如：/system/users",
      "componentPlaceholder": "请输入组件路径，如：system/users",
      "permission": "权限标识",
      "permissionPlaceholder": "请输入权限标识，如：system:user:add",
      "icon": "图标",
      "iconPlaceholder": "点击选择图标",
      "selectIcon": "选择图标",
      "currentMenu": "当前菜单：{name}",
      "permissionCode": "权限码",
      "permView": "查看",
      "permAdd": "新增",
      "permEdit": "编辑",
      "permDelete": "删除",
      "permExport": "导出",
      "nameRequired": "请输入菜单名称",
      "pathRequired": "请输入路由路径",
      "permissionRequired": "请输入权限标识",
      "deleteConfirm": '确定删除菜单"{name}"吗？',
      "deleteConfirmWithChildren": '确定删除菜单"{name}"吗？该菜单包含子菜单，删除后子菜单也会被删除。',
      "enabledMsg": "菜单已启用",
      "disabledMsg": "菜单已禁用",
      "movedUp": '菜单"{name}"已上移',
      "movedDown": '菜单"{name}"已下移',
      "selectPermissionRequired": "请至少选择一个权限",
      "permissionSaveSuccess": "权限配置保存成功",
      "pathRequiredPage": "页面类型菜单请填写路由路径",
      "permissionRequiredButton": "按钮类型菜单请填写权限标识"
    },
    "users": {
      "title": "用户管理",
      "desc": "管理系统用户账号",
      "add": "新增用户",
      "edit": "编辑用户",
      "username": "用户名",
      "realName": "姓名",
      "email": "邮箱",
      "phone": "电话",
      "department": "部门",
      "role": "角色",
      "status": "状态",
      "enabled": "启用",
      "disabled": "禁用",
      "createTime": "创建时间",
      "user": "用户",
      "totalUsers": "总用户数",
      "activeUsers": "启用用户",
      "disabledUsers": "禁用用户",
      "admins": "管理员",
      "searchPlaceholder": "搜索用户名、姓名、邮箱...",
      "mobile": "手机号",
      "usernamePlaceholder": "请输入用户名",
      "realNamePlaceholder": "请输入姓名",
      "emailPlaceholder": "请输入邮箱",
      "mobilePlaceholder": "请输入手机号",
      "usernameRequired": "请输入用户名",
      "realNameRequired": "请输入姓名",
      "emailInvalid": "请输入正确的邮箱格式",
      "totalRecords": "共 {total} 条记录",
      "deleteConfirm": '确定删除用户"{name}"吗？'
    },
    "roles": {
      "title": "角色管理",
      "desc": "管理系统角色权限",
      "add": "新增角色",
      "edit": "编辑角色",
      "name": "角色名称",
      "code": "角色编码",
      "description": "角色描述",
      "permissions": "权限配置",
      "users": "关联用户",
      "pageDesc": "管理系统角色和权限配置",
      "totalRoles": "角色总数",
      "activeRoles": "启用角色",
      "userCountLabel": "用户数量",
      "userCount": "用户数",
      "namePlaceholder": "请输入角色名称",
      "codePlaceholder": "请输入角色编码",
      "descriptionPlaceholder": "请输入描述",
      "currentRole": "当前角色：{name}",
      "permView": "查看",
      "permCreate": "新增",
      "permUpdate": "编辑",
      "permDelete": "删除",
      "deleteConfirm": '确定删除角色"{name}"吗？',
      "fillRequired": "请填写完整信息",
      "loadPermissionsFailed": "获取权限数据失败",
      "permissionSaveSuccess": "权限保存成功",
      "permissionSaveFailed": "权限保存失败",
      "dataScope": {
        "all": "全部数据",
        "dept": "本部门数据",
        "deptAndChildren": "本部门及子部门",
        "self": "仅本人数据",
        "custom": "指定部门"
      }
    },
    "departments": {
      "title": "部门管理",
      "desc": "组织架构管理",
      "add": "新增部门",
      "edit": "编辑部门",
      "name": "部门名称",
      "code": "部门编码",
      "parent": "上级部门",
      "manager": "负责人",
      "order": "排序",
      "pageDesc": "管理公司组织架构和部门信息",
      "orgStructure": "组织架构",
      "peopleCount": "{count}人",
      "addChild": "添加子部门",
      "leader": "部门主管",
      "memberCount": "部门人数",
      "phone": "联系电话",
      "members": "部门成员",
      "addMember": "添加成员",
      "selectHint": "选择部门查看详情",
      "namePlaceholder": "请输入部门名称",
      "codePlaceholder": "请输入部门编码",
      "parentPlaceholder": "请选择上级部门",
      "leaderPlaceholder": "请输入部门主管",
      "phonePlaceholder": "请输入联系电话",
      "descriptionPlaceholder": "请输入描述",
      "deleteChildrenFirst": "请先删除子部门",
      "deleteConfirm": '确定删除部门"{name}"吗？此操作不可恢复。',
      "nameCodeRequired": "请填写部门名称和编码",
      "selectDeptFirst": "请先选择部门",
      "addMemberDev": "添加成员功能开发中",
      "memberRemoved": "已移除成员 {name}"
    },
    "rolePermissions": {
      "title": "权限分配 - {role}",
      "menuPermissions": "菜单权限",
      "buttonPermissions": "按钮权限",
      "dataScope": "数据范围",
      "specifyDepartments": "指定部门",
      "saveSuccess": "权限分配成功"
    },
    "permissions": {
      "title": "权限管理",
      "pageDesc": "配置角色菜单权限、用户角色分配及菜单权限分配",
      "tabRoleMenu": "角色菜单权限",
      "tabUserRole": "用户角色分配",
      "tabMenuPermission": "菜单权限分配",
      "roleList": "角色列表",
      "roleMenuTitle": "{name} - 菜单权限",
      "selectRole": "请选择角色",
      "saveConfig": "保存配置",
      "permView": "查看",
      "permCreate": "新增",
      "permUpdate": "编辑",
      "permDelete": "删除",
      "selectRoleHint": "请从左侧选择角色进行权限配置",
      "searchUserPlaceholder": "搜索用户姓名或用户名",
      "userRoleTitle": "{name} - 角色分配",
      "selectUser": "请选择用户",
      "saveAssignment": "保存分配",
      "selectUserHint": "请从左侧选择用户进行角色分配",
      "menuList": "菜单列表",
      "typePage": "页面",
      "typeButton": "按钮",
      "menuPermissionTitle": "{name} - 权限配置",
      "selectMenu": "请选择菜单",
      "menuName": "菜单名称",
      "menuType": "菜单类型",
      "routePath": "路由路径",
      "componentPath": "组件路径",
      "permissionCode": "权限标识",
      "rolePermissions": "角色权限",
      "role": "角色",
      "permission": "权限",
      "noPermission": "无权限",
      "selectMenuHint": "请从左侧选择菜单查看和配置权限",
      "editRolePermission": "编辑角色权限",
      "saveRoleMenusSuccess": "权限配置保存成功",
      "saveUserRolesSuccess": "用户角色分配保存成功",
      "rolePermissionUpdated": "角色权限更新成功"
    },
    "posts": {
      "title": "岗位管理",
      "add": "新增岗位",
      "name": "岗位名称",
      "code": "岗位编码",
      "addDev": "新增岗位功能开发中",
      "editDev": "编辑岗位功能开发中",
      "deleteConfirm": "确认删除该岗位吗？"
    }
  },
  "dept": {
    "tech": "技术研发部",
    "legal": "法务部",
    "finance": "财务部",
    "hr": "人力资源部",
    "marketing": "市场部"
  },
  "role": {
    "admin": "系统管理员",
    "user": "普通用户",
    "legal": "法务人员",
    "manager": "部门经理"
  }
};
const __vite_glob_0_21$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: system$1
}, Symbol.toStringTag, { value: "Module" }));
const template$1 = {
  "template": {
    "title": "合同模板",
    "listTitle": "合同模板",
    "listDesc": "管理公司标准合同模板",
    "createNew": "新建模板",
    "editTitle": "编辑模板",
    "search": "搜索模板名称...",
    "filterCategory": "全部分类",
    "categories": {
      "all": "全部分类",
      "purchase": "采购合同",
      "service": "服务合同",
      "rental": "租赁合同",
      "labor": "劳动合同",
      "other": "其他合同"
    },
    "form": {
      "name": "模板名称",
      "namePlaceholder": "请输入模板名称",
      "category": "模板分类",
      "categoryPlaceholder": "请选择分类",
      "description": "模板描述",
      "descriptionPlaceholder": "请输入模板描述",
      "content": "模板内容",
      "contentPlaceholder": "请输入模板内容...",
      "contentExample": "请输入模板内容...\n示例：\n{'{{'}project_name{'}}'}软件项目开发合同\n\n甲方（委托方）：{'{{'}party_a{'}}'}\n乙方（受托方）：{'{{'}party_b{'}}'}\n\n一、项目内容\n本合同标的为甲方委托乙方进行{'{{'}project_name{'}}'}的开发工作...\n\n二、合同金额\n本合同总金额为人民币{'{{'}amount{'}}'}元整...",
      "contentTip": "使用 {'{{'}变量名{'}}'} 格式定义变量",
      "basicInfo": "基本信息",
      "variables": "模板变量定义",
      "addVariable": "添加变量",
      "varName": "变量名",
      "varNamePlaceholder": "如：{'{{'}party_a{'}}'}",
      "varLabel": "显示名称",
      "varLabelPlaceholder": "如：甲方名称",
      "varType": "类型",
      "varDefault": "默认值",
      "varDefaultPlaceholder": "默认值（可选）",
      "varAction": "操作",
      "noVariables": "暂未定义变量",
      "noVariablesTip": "点击“添加变量”或直接在内容中使用 {'{{'}变量名{'}}'} 格式",
      "varTypes": {
        "text": "文本",
        "number": "数字",
        "date": "日期",
        "amount": "金额"
      },
      "attachment": "模板附件",
      "attachmentTip": "上传Word模板文件，方便用户下载使用",
      "uploadPlaceholder": "点击或拖拽上传Word文件",
      "uploadFormat": "支持 .docx, .doc 格式",
      "publishSettings": "发布设置",
      "saveDraft": "保存草稿",
      "savePublish": "保存并发布",
      "status": "模板状态",
      "draft": "草稿",
      "published": "已发布"
    },
    "detail": {
      "preview": "模板内容预览",
      "noContent": "暂无内容预览",
      "noContentTip": "请下载模板文件查看完整内容",
      "showPreview": "填写变量预览",
      "hidePreview": "关闭预览",
      "fillVariables": "填写变量生成预览",
      "refreshPreview": "刷新预览",
      "attachment": "附件文件",
      "noAttachment": "暂无附件",
      "templateVariables": "模板变量",
      "noVariables": "暂无变量",
      "varTip": "创建合同时需填写",
      "operationLog": "操作记录",
      "download": "下载模板",
      "useTemplate": "使用模板创建合同",
      "updatedAt": "更新于"
    },
    "actions": {
      "view": "查看",
      "edit": "编辑",
      "delete": "删除",
      "use": "使用模板"
    },
    "messages": {
      "createSuccess": "模板创建成功",
      "updateSuccess": "模板更新成功",
      "deleteSuccess": "模板删除成功",
      "deleteConfirm": '确定删除模板"{name}"吗？',
      "useConfirm": '确定使用"{name}"创建合同吗？',
      "saveDraft": "草稿保存成功",
      "publishSuccess": "模板保存并发布成功",
      "fileUploadSuccess": "文件上传成功",
      "invalidFile": "请上传Word文件",
      "nameRequired": "请输入模板名称",
      "categoryRequired": "请选择模板分类"
    },
    "empty": {
      "title": "暂无模板",
      "desc": "创建第一个模板"
    },
    "samples": {
      "varLabels": {
        "projectName": "项目名称",
        "partyA": "甲方名称",
        "partyB": "乙方名称",
        "amount": "合同金额",
        "amountChinese": "金额大写",
        "startDate": "开始日期",
        "endDate": "结束日期"
      },
      "defaults": {
        "projectName": "XX系统"
      },
      "list": {
        "swDevName": "软件开发服务合同",
        "swDevDesc": "适用于软件开发项目的服务合同模板",
        "officePurchaseName": "办公设备采购合同",
        "officePurchaseDesc": "适用于办公设备采购的合同模板",
        "officeRentalName": "办公楼租赁合同",
        "officeRentalDesc": "适用于办公楼租赁的合同模板",
        "laborName": "劳动合同模板",
        "laborDesc": "适用于员工入职的劳动合同模板",
        "frameworkName": "采购框架协议",
        "frameworkDesc": "适用于长期采购合作的框架协议",
        "consultingName": "咨询服务合同",
        "consultingDesc": "适用于咨询服务的合同模板"
      },
      "edit": {
        "name": "软件开发服务合同",
        "description": "适用于软件开发项目的服务合同模板",
        "content": "{'{{'}project_name{'}}'}软件项目开发合同\n\n甲方（委托方）：{'{{'}party_a{'}}'}\n乙方（受托方）：{'{{'}party_b{'}}'}\n\n一、项目内容\n本合同标的为甲方委托乙方进行{'{{'}project_name{'}}'}的开发工作。"
      },
      "detail": {
        "name": "软件开发服务合同",
        "description": "适用于软件开发项目的服务合同模板，包含项目范围、交付物、付款方式等条款",
        "content": "<h3>第一章 项目范围</h3><p>本合同标的为甲方委托乙方进行软件系统开发，具体内容包括：需求分析、系统设计、编码实现、测试及部署等工作。</p><h3>第二章 合同金额</h3><p>本合同总金额为人民币 <strong>{'{{'}amount{'}}'}</strong> 元整（大写：<strong>{'{{'}amount_chinese{'}}'}</strong>）。</p><h3>第三章 付款方式</h3><p>甲方分三期向乙方支付合同款项：</p><p>1. 合同签订后5个工作日内，支付合同金额的30%作为预付款；</p><p>2. 系统上线并通过验收后5个工作日内，支付合同金额的50%；</p><p>3. 质保期满后5个工作日内，支付剩余20%。</p><h3>第四章 双方权利义务</h3><p><strong>甲方权利义务：</strong></p><p>1. 按时支付合同款项；</p><p>2. 配合乙方完成需求确认和验收工作；</p><p>3. 提供必要的项目协调人员。</p><p><strong>乙方权利义务：</strong></p><p>1. 按照合同约定完成软件开发工作；</p><p>2. 保证软件质量符合行业标准；</p><p>3. 提供必要的技术文档和培训。</p>",
        "fileName": "软件开发服务合同模板.docx",
        "logCreate": "创建模板",
        "logUpload": "上传附件",
        "logUpdate": "更新内容",
        "logUserZhang": "法务部 张三",
        "logUserLi": "法务部 李四"
      }
    }
  }
};
const __vite_glob_0_22$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: template$1
}, Symbol.toStringTag, { value: "Module" }));
const templateMgmt$1 = {
  templateMgmt: {
    title: "模板管理",
    desc: "维护主模板与各语言（locale）变体：同一语言仅允许一个启用变体，可回看历史并回滚，解析时无启用变体自动回退主模板基线。",
    addMaster: "新增主模板",
    editMaster: "编辑主模板",
    deleteMaster: "删除主模板",
    addVariant: "新增变体",
    editVariant: "编辑变体",
    deleteVariant: "删除变体",
    history: "历史版本",
    refresh: "刷新",
    search: "查询",
    reset: "重置",
    confirm: "确定",
    cancel: "取消",
    close: "关闭",
    keywordPlaceholder: "搜索编码 / 名称 / 分类",
    code: "模板编码",
    codePlaceholder: "如 TPL-NDA-STD",
    name: "模板名称",
    namePlaceholder: "请输入模板名称",
    category: "业务分类",
    categoryPlaceholder: "可空，如 保密协议",
    baselineTitle: "基线标题",
    baselineContent: "基线正文",
    baselineVersion: "基线版本",
    version: "版本",
    status: "状态",
    remark: "备注",
    enabled: "启用",
    disabled: "停用",
    draft: "草稿",
    all: "全部",
    locale: "语言",
    variantTitle: "变体标题",
    variantContent: "变体正文",
    variantTitlePlaceholder: "请输入该语言的标题",
    variantContentPlaceholder: "请输入该语言的正文",
    changeNote: "变更说明",
    changeNotePlaceholder: "可空，记录本次改动",
    updateTime: "更新时间",
    actions: "操作",
    mastersEmpty: "暂无主模板",
    variantsTitle: "语言变体",
    variantsEmpty: "该主模板暂无变体",
    selectMasterHint: "请先在左侧选择一个主模板",
    enable: "启用",
    disable: "停用",
    setDraft: "置为草稿",
    resolverTitle: "解析预览",
    resolverDesc: "选择语言，查看最终使用哪份内容；若该语言无启用变体则回退主模板基线。",
    resolverAction: "解析",
    resolverLocale: "目标语言",
    resolverSource: "内容来源",
    resolverSourceVariant: "语言变体",
    resolverSourceBaseline: "主模板基线",
    resolverFallbackYes: "未命中该语言启用变体，已回退主模板基线",
    resolverFallbackNo: "已命中该语言的启用变体",
    resolverContent: "最终内容",
    resolverVersion: "内容版本",
    historyTitle: "历史版本",
    historyEmpty: "暂无历史版本",
    historyVersion: "版本号",
    historyChangeType: "变更类型",
    historyChangeNote: "变更说明",
    historyOperatedBy: "操作人",
    historyOperatedTime: "操作时间",
    historyView: "查看",
    historyRollback: "回滚",
    historyContentTitle: "版本内容",
    historyCurrent: "当前",
    historyRollbackConfirm: "确认回滚到版本 v{version} 吗？将生成一个新版本，历史记录不会被修改。",
    validation: {
      codeRequired: "模板编码不能为空",
      nameRequired: "模板名称不能为空",
      localeRequired: "语言不能为空",
      titleRequired: "变体标题不能为空",
      contentRequired: "变体正文不能为空"
    },
    message: {
      createMasterSuccess: "主模板已创建",
      updateMasterSuccess: "主模板已更新",
      deleteMasterSuccess: "主模板已删除",
      masterStatusSuccess: "主模板状态已更新",
      createVariantSuccess: "变体已创建",
      updateVariantSuccess: "变体已更新",
      deleteVariantSuccess: "变体已删除",
      variantStatusSuccess: "变体状态已更新",
      rollbackSuccess: "已回滚并生成新版本",
      deleteMasterConfirm: "确认删除主模板「{name}」吗？其下所有语言变体将一并删除。",
      deleteVariantConfirm: "确认删除变体「{name}」吗？",
      warningTitle: "提示",
      loadMastersFailed: "加载主模板失败",
      loadVariantsFailed: "加载语言变体失败",
      loadHistoryFailed: "加载历史版本失败",
      resolveFailed: "解析失败",
      selectMasterFirst: "请先选择主模板"
    }
  }
};
const __vite_glob_0_23$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: templateMgmt$1
}, Symbol.toStringTag, { value: "Module" }));
const workflow$1 = {
  "workflow": {
    "title": "工作流",
    "desc": "流程设计与管理",
    "designer": "流程设计器",
    "permissions": "权限配置",
    "instances": "流程实例",
    "nodeTypes": {
      "start": "开始",
      "end": "结束",
      "approval": "审批",
      "condition": "条件",
      "parallel": "并行",
      "startNode": "开始节点",
      "approvalNode": "审批节点",
      "counterSignNode": "会签节点",
      "orSignNode": "或签节点",
      "conditionNode": "条件节点",
      "gatewayNode": "网关节点",
      "endNode": "结束节点",
      "gateway": "网关"
    },
    "messages": {
      "status": "状态",
      "enabled": "启用",
      "disabled": "禁用",
      "edit": "编辑",
      "delete": "删除",
      "view": "查看",
      "copy": "复制",
      "detail": "详情",
      "pause": "暂停",
      "terminate": "终止",
      "submit": "提交",
      "cancel": "取消",
      "confirm": "确定",
      "save": "保存",
      "back": "返回",
      "actions": "操作",
      "description": "描述",
      "prompt": "提示",
      "warning": "警告",
      "notConfigured": "未配置",
      "saveSuccess": "保存成功",
      "addSuccess": "添加成功",
      "saveFailed": "保存失败",
      "createSuccess": "创建成功",
      "deleteSuccess": "删除成功",
      "deleteFailed": "删除失败",
      "submitSuccess": "提交成功",
      "submitFailed": "提交失败",
      "operationFailed": "操作失败"
    },
    "sampleUsers": {
      "zhang": "张三",
      "li": "李四",
      "wang": "王五",
      "zhao": "赵六"
    },
    "sampleRoles": {
      "deptManager": "部门经理",
      "financeManager": "财务经理",
      "generalManager": "总经理",
      "legal": "法务"
    },
    "manage": {
      "title": "流程管理",
      "createProcess": "新建流程",
      "definitions": "流程定义",
      "searchDefinitionPlaceholder": "搜索流程名称或Key",
      "processName": "流程名称",
      "processKey": "流程Key",
      "version": "版本",
      "suspended": "已挂起",
      "active": "激活",
      "activate": "激活",
      "deploymentTime": "部署时间",
      "suspend": "挂起",
      "instances": "流程实例",
      "searchInstancePlaceholder": "搜索流程Key或业务Key",
      "instanceId": "实例ID",
      "businessKey": "业务Key",
      "instanceName": "实例名称",
      "paused": "已暂停",
      "running": "运行中",
      "startTime": "开始时间",
      "myTasks": "我的任务",
      "searchTaskPlaceholder": "搜索任务名称",
      "taskName": "任务名称",
      "taskDescription": "任务描述",
      "assignee": "处理人",
      "createTime": "创建时间",
      "dueDate": "到期时间",
      "claim": "签收",
      "handle": "办理",
      "monitor": "流程监控",
      "completed": "已完成",
      "terminated": "已终止",
      "runningProcesses": "运行中的流程",
      "history": "历史记录",
      "searchHistoryPlaceholder": "搜索业务Key",
      "inProgress": "进行中",
      "endTime": "结束时间",
      "duration": "耗时",
      "tasks": "任务",
      "instanceDetailTitle": "流程实例详情",
      "processDefinitionId": "流程定义ID",
      "processVariables": "流程变量",
      "variableName": "变量名",
      "variableValue": "变量值",
      "currentTasks": "当前任务",
      "completeTaskTitle": "办理任务",
      "approvalComment": "审批意见",
      "approvalCommentPlaceholder": "请输入审批意见",
      "approvalResult": "审批结果",
      "approve": "通过",
      "reject": "驳回",
      "rejected": "已驳回",
      "historyTasksTitle": "历史任务",
      "completionStatus": "完成状态",
      "copyConfirm": "确定要复制该流程吗？",
      "copySuccess": "复制成功",
      "copyFailed": "复制失败",
      "activateSuccess": "激活成功",
      "activateFailed": "激活失败",
      "suspendSuccess": "挂起成功",
      "deleteProcessConfirm": "确定要删除该流程吗？此操作不可恢复。",
      "loadDetailFailed": "加载详情失败",
      "pauseSuccess": "暂停成功",
      "pauseFailed": "暂停失败",
      "terminateConfirm": "确定要终止该流程实例吗？",
      "terminateSuccess": "终止成功",
      "terminateFailed": "终止失败",
      "claimSuccess": "签收成功",
      "claimFailed": "签收失败",
      "loadHistoryTasksFailed": "加载历史任务失败",
      "durationDaysHours": "{days}天{hours}小时",
      "durationHoursMinutes": "{hours}小时{minutes}分钟",
      "durationMinutesSeconds": "{minutes}分钟{seconds}秒",
      "durationSeconds": "{seconds}秒"
    },
    "businessFlow": {
      "title": "业务流程配置",
      "alertTitle": "业务流程配置说明",
      "alertDesc": "在此配置系统中各业务类型对应的审批流程。当业务触发审批时，系统将根据此配置自动选择对应的流程模板。",
      "initDefault": "初始化常用业务",
      "addBusiness": "新增业务",
      "businessKey": "业务标识",
      "businessName": "业务名称",
      "relatedProcess": "关联流程",
      "processVersion": "流程版本",
      "editTitle": "编辑业务配置",
      "addTitle": "新增业务配置",
      "businessKeyPlaceholder": "如: contract_approval",
      "businessKeyTip": "唯一标识，用于代码中调用",
      "businessNamePlaceholder": "如: 合同审批",
      "descriptionPlaceholder": "业务描述",
      "selectProcess": "请选择流程",
      "selectProcessTip": "选择该业务对应的审批流程",
      "processVariables": "流程变量",
      "processVariablesPlaceholder": '{"key": "value"} (可选)',
      "processVariablesTip": "流程启动时的默认变量，JSON格式",
      "businessKeyRequired": "请输入业务标识",
      "businessKeyPattern": "只能包含小写字母、数字、下划线",
      "businessNameRequired": "请输入业务名称",
      "processRequired": "请选择关联流程",
      "initConfirm": "将自动创建系统中常用的业务类型配置（已存在的不影响）。是否继续？",
      "initConfirmTitle": "初始化确认",
      "initSuccess": "已添加 {count} 个业务类型配置",
      "disable": "禁用",
      "enable": "启用",
      "disableConfirm": "确定要禁用该业务配置吗？",
      "enableConfirm": "确定要启用该业务配置吗？",
      "disableSuccess": "禁用成功",
      "enableSuccess": "启用成功",
      "deleteConfirm": "确定要删除该业务配置吗？",
      "defaultTypes": {
        "contractApproval": {
          "name": "合同审批",
          "description": "合同签订前的审批流程"
        },
        "contractTemplateApproval": {
          "name": "合同模板审批",
          "description": "合同模板的审批流程"
        },
        "contractRenewalApproval": {
          "name": "合同续签审批",
          "description": "合同到期续签的审批流程"
        },
        "contractTerminationApproval": {
          "name": "合同终止审批",
          "description": "合同提前终止的审批流程"
        },
        "purchaseApproval": {
          "name": "采购审批",
          "description": "采购申请的审批流程"
        },
        "paymentApproval": {
          "name": "付款审批",
          "description": "付款申请的审批流程"
        },
        "expenseApproval": {
          "name": "费用报销审批",
          "description": "费用报销的审批流程"
        },
        "leaveApproval": {
          "name": "请假审批",
          "description": "员工请假申请的审批流程"
        },
        "overtimeApproval": {
          "name": "加班审批",
          "description": "员工加班申请的审批流程"
        }
      }
    },
    "designer": {
      "processNamePlaceholder": "请输入流程名称",
      "processKeyPlaceholder": "流程Key",
      "preview": "预览",
      "publish": "发布",
      "nodePalette": "节点组件",
      "nodeConfig": "节点配置",
      "edgeConfig": "连线配置",
      "nodeType": "节点类型",
      "nodeName": "节点名称",
      "nodeNamePlaceholder": "请输入节点名称",
      "approver": "审批人",
      "specifyUser": "指定用户",
      "specifyRole": "指定角色",
      "selectApprover": "选择审批人",
      "selectApproverPlaceholder": "请选择审批人",
      "selectRole": "选择角色",
      "selectRolePlaceholder": "请选择角色",
      "deadline": "审批期限",
      "daysPlaceholder": "天数",
      "days": "天",
      "gatewayType": "网关类型",
      "selectGatewayTypePlaceholder": "请选择网关类型",
      "gatewayExclusive": "排他网关 (Exclusive)",
      "gatewayParallel": "并行网关 (Parallel)",
      "gatewayInclusive": "包容网关 (Inclusive)",
      "gatewayDescription": "网关描述",
      "gatewayDescriptionPlaceholder": "请输入网关描述",
      "conditionType": "条件类型",
      "selectConditionTypePlaceholder": "请选择条件类型",
      "conditionAmount": "金额条件",
      "conditionContractType": "类型条件",
      "conditionCustom": "自定义条件",
      "amountOperator": "金额运算符",
      "selectPlaceholder": "请选择",
      "opGt": "大于",
      "opGte": "大于等于",
      "opLt": "小于",
      "opLte": "小于等于",
      "opEq": "等于",
      "opNe": "不等于",
      "amountThreshold": "金额阈值",
      "contractType": "合同类型",
      "selectContractTypePlaceholder": "请选择合同类型",
      "contractPurchase": "采购合同",
      "contractSale": "销售合同",
      "contractService": "服务合同",
      "contractRent": "租赁合同",
      "conditionExpression": "条件表达式",
      "conditionExpressionPlaceholder": "例如: amount > 100000",
      "conditionDescription": "条件描述",
      "conditionDescriptionPlaceholder": "请输入条件描述",
      "startNodeId": "开始节点ID",
      "startNodeIdPlaceholder": "开始节点标识",
      "descriptionPlaceholder": "请输入描述",
      "endNodeId": "结束节点ID",
      "endNodeIdPlaceholder": "结束节点标识",
      "endResult": "结束结果",
      "selectEndResultPlaceholder": "请选择结束结果",
      "endApproved": "审批通过",
      "endRejected": "审批拒绝",
      "endCancelled": "取消",
      "deleteNode": "删除节点",
      "edgeName": "连线名称",
      "edgeNamePlaceholder": "请输入连线名称",
      "conditionNone": "无条件",
      "expression": "表达式",
      "operator": "运算符",
      "amount": "金额",
      "deleteEdge": "删除连线",
      "emptyTip": "点击节点或连线查看配置",
      "previewTitle": "流程预览",
      "defaultFlow": "默认流程",
      "unknown": "未知",
      "newProcess": "新流程",
      "deleteNodeConfirm": "确定要删除该节点吗？",
      "deleteEdgeConfirm": "确定要删除该连线吗？",
      "processNameRequired": "请输入流程名称",
      "deploying": "正在部署流程...",
      "publishSuccess": "发布成功！流程已部署到Flowable引擎",
      "publishUncertain": "发布完成，但无法确认部署结果",
      "deployFailedDraft": "部署到引擎失败，将保存为草稿"
    },
    "permissions": {
      "title": "操作级权限设计",
      "subtitle": "配置不同角色的操作权限，控制用户对功能模块的访问和操作",
      "roleList": "角色列表",
      "addRole": "新增角色",
      "configTitle": "权限配置 - {name}",
      "selectRolePlaceholder": "请选择角色",
      "saveConfig": "保存配置",
      "emptyTip": "请选择一个角色进行权限配置",
      "saveSuccess": "权限配置保存成功",
      "roles": {
        "admin": {
          "name": "系统管理员",
          "type": "超级管理员"
        },
        "legal": {
          "name": "法务专员",
          "type": "业务角色"
        },
        "business": {
          "name": "业务人员",
          "type": "业务角色"
        },
        "approver": {
          "name": "审批人",
          "type": "业务角色"
        },
        "staff": {
          "name": "普通员工",
          "type": "普通角色"
        }
      },
      "modules": {
        "contract": {
          "name": "合同管理",
          "view": "查看合同",
          "create": "创建合同",
          "edit": "编辑合同",
          "delete": "删除合同",
          "export": "导出合同"
        },
        "approval": {
          "name": "审批管理",
          "view": "查看审批",
          "approve": "审批通过",
          "reject": "审批驳回",
          "delegate": "委托审批"
        },
        "ai": {
          "name": "AI审核",
          "review": "AI审核",
          "history": "审核历史",
          "export": "导出报告"
        },
        "template": {
          "name": "模板管理",
          "view": "查看模板",
          "create": "创建模板",
          "edit": "编辑模板",
          "delete": "删除模板"
        },
        "system": {
          "name": "系统管理",
          "user": "用户管理",
          "role": "角色管理",
          "menu": "菜单管理",
          "log": "日志管理"
        },
        "workflow": {
          "name": "流程设计",
          "design": "流程设计",
          "publish": "发布流程",
          "monitor": "流程监控"
        }
      }
    },
    "propertyPanel": {
      "basicInfo": "基本信息",
      "idPlaceholder": "自动生成",
      "name": "名称",
      "namePlaceholder": "请输入名称",
      "descriptionPlaceholder": "请输入描述",
      "taskConfig": "任务配置",
      "taskType": "任务类型",
      "selectTaskType": "请选择任务类型",
      "userTask": "用户任务",
      "serviceTask": "服务任务",
      "scriptTask": "脚本任务",
      "businessRuleTask": "业务规则任务",
      "assigneeType": "审批人类型",
      "specifyUser": "指定用户",
      "specifyRole": "指定角色",
      "expression": "表达式",
      "selectUser": "选择用户",
      "selectUserPlaceholder": "请选择用户",
      "selectRole": "选择角色",
      "selectRolePlaceholder": "请选择角色",
      "assigneeExpressionTip": "支持变量: ${initiator}, ${manager}, ${dept}",
      "multiInstanceConfig": "多实例配置",
      "multiInstanceType": "多实例类型",
      "none": "无",
      "parallel": "并行",
      "sequential": "串行",
      "collection": "集合",
      "elementVariable": "元素变量",
      "completionCondition": "完成条件",
      "builtInVariablesTip": "内置变量: nrOfInstances, nrOfActiveInstances, nrOfCompletedInstances",
      "implementationType": "实现方式",
      "javaClass": "Java类",
      "delegateExpression": "代理表达式",
      "scriptFormat": "脚本格式",
      "scriptContent": "脚本内容",
      "resultVariable": "结果变量",
      "otherConfig": "其他配置",
      "priority": "优先级",
      "dueDate": "到期时间",
      "dueDatePlaceholder": "P3D (3天) 或 ${dueDate}",
      "dueDateTip": "ISO 8601格式: P3D (3天), PT8H (8小时)",
      "formKey": "表单Key",
      "gatewayConfig": "网关配置",
      "gatewayType": "网关类型",
      "selectGatewayType": "请选择网关类型",
      "gatewayExclusive": "排他网关 (XOR)",
      "gatewayExclusiveDesc": "只选择一条路径执行",
      "gatewayParallel": "并行网关 (AND)",
      "gatewayParallelDesc": "所有路径同时执行",
      "gatewayInclusive": "包容网关 (OR)",
      "gatewayInclusiveDesc": "选择一条或多条路径执行",
      "gatewayEvent": "事件网关",
      "gatewayEventDesc": "基于事件选择路径",
      "defaultFlow": "默认路径",
      "selectDefaultFlow": "请选择默认路径",
      "defaultFlowTip": "当所有条件都不满足时执行的路径",
      "flowConfig": "连线配置",
      "conditionType": "条件类型",
      "conditionNone": "无条件",
      "script": "脚本",
      "conditionExpression": "条件表达式",
      "conditionExpressionTip": "支持变量: ${amount}, ${type}, ${status}",
      "conditionScript": "条件脚本",
      "eventConfig": "事件配置",
      "eventType": "事件类型",
      "selectEventType": "请选择事件类型",
      "timerEvent": "定时器事件",
      "messageEvent": "消息事件",
      "signalEvent": "信号事件",
      "errorEvent": "错误事件",
      "terminateEvent": "终止事件",
      "timerType": "定时类型",
      "timeDate": "指定时间",
      "timeDuration": "持续时间",
      "timeCycle": "循环周期",
      "timerValue": "定时表达式",
      "timerValuePlaceholder": "P3D 或 ${deadline}",
      "timerValueTip": "ISO 8601格式: 2024-12-31T23:59:59, P3D, R5/P1D",
      "messageName": "消息名称",
      "messageNamePlaceholder": "请输入消息名称",
      "signalName": "信号名称",
      "signalNamePlaceholder": "请输入信号名称",
      "errorCode": "错误代码",
      "errorCodePlaceholder": "请输入错误代码",
      "executionListeners": "执行监听器",
      "addListener": "添加监听器",
      "configureListener": "配置执行监听器",
      "eventStart": "开始",
      "eventEnd": "结束",
      "eventTake": "执行",
      "extensions": "扩展属性",
      "attrName": "属性名",
      "attrValue": "属性值",
      "addAttribute": "添加属性",
      "elementStartEvent": "开始事件",
      "elementEndEvent": "结束事件",
      "elementUserTask": "用户任务",
      "elementServiceTask": "服务任务",
      "elementScriptTask": "脚本任务",
      "elementExclusiveGateway": "排他网关",
      "elementParallelGateway": "并行网关",
      "elementInclusiveGateway": "包容网关",
      "elementSequenceFlow": "顺序流",
      "elementIntermediateCatchEvent": "中间捕获事件",
      "elementBoundaryEvent": "边界事件",
      "elementDefault": "元素属性",
      "nameRequired": "请输入名称",
      "nameLength": "长度在 2 到 50 个字符",
      "taskTypeRequired": "请选择任务类型"
    },
    "bpmnDesigner": {
      "processNamePlaceholder": "流程名称",
      "saved": "已保存",
      "undo": "撤销 (Ctrl+Z)",
      "redo": "重做 (Ctrl+Y)",
      "zoomOut": "缩小",
      "zoomIn": "放大",
      "fitCanvas": "适应画布",
      "fit": "适应",
      "alignLeft": "左对齐",
      "alignCenter": "水平居中",
      "alignRight": "右对齐",
      "alignTop": "顶部对齐",
      "alignBottom": "底部对齐",
      "validate": "校验",
      "preview": "预览",
      "save": "保存",
      "deploy": "部署",
      "searchNodePlaceholder": "搜索节点",
      "groupEvents": "开始/结束事件",
      "groupTasks": "任务",
      "groupGateways": "网关",
      "groupIntermediate": "中间事件",
      "groupBoundary": "边界事件",
      "groupContainers": "容器",
      "quickTemplates": "快速模板",
      "tmplSimple": "简单审批",
      "tmplTwoLevel": "二级审批",
      "tmplThreeLevel": "三级审批",
      "tmplParallel": "并行审批",
      "tmplExclusive": "条件分支",
      "properties": "属性配置",
      "basicInfo": "基本信息",
      "assigneeConfig": "负责人设置",
      "formConfig": "表单配置",
      "conditionConfig": "流转条件",
      "multiInstanceConfig": "多实例设置",
      "listeners": "执行监听器",
      "extensions": "扩展属性",
      "nodeId": "节点ID",
      "nodeName": "节点名称",
      "nodeType": "节点类型",
      "approvalType": "审批类型",
      "specifyUser": "指定人员",
      "specifyRole": "指定角色",
      "deptManager": "部门负责人",
      "initiatorSelf": "发起人自己",
      "formField": "表单字段",
      "processExpression": "流程表达式",
      "approver": "审批人",
      "selectApprover": "选择审批人",
      "approverRole": "审批角色",
      "selectRole": "选择角色",
      "selectFormField": "选择表单字段",
      "approverField": "审批人字段",
      "deptManagerField": "部门负责人字段",
      "expression": "表达式",
      "expressionPlaceholder": "如: ${approver}",
      "formType": "表单类型",
      "innerForm": "内置表单",
      "outerForm": "关联表单",
      "selectForm": "选择表单",
      "selectRelatedForm": "选择关联表单",
      "formContract": "合同审批表",
      "formLeave": "请假申请表",
      "formExpense": "报销申请表",
      "formFields": "表单字段",
      "addField": "+ 添加字段",
      "conditionType": "条件类型",
      "script": "脚本",
      "conditionExpression": "条件表达式",
      "conditionScript": "条件脚本",
      "conditionEditor": "条件编辑器",
      "multiInstanceType": "会签类型",
      "none": "非会签",
      "parallelSign": "并行会签",
      "sequentialSign": "串行会签",
      "completionCondition": "完成条件",
      "completionConditionPlaceholder": "如: ${nrOfCompletedInstances/nrOfInstances >= 0.5}",
      "collectionVariable": "集合变量",
      "collectionVariablePlaceholder": "如: assigneeList",
      "elementVariable": "元素变量",
      "elementVariablePlaceholder": "如: assignee",
      "delete": "删除",
      "addListener": "+ 添加监听器",
      "attrName": "属性名",
      "attrValue": "属性值",
      "addAttribute": "+ 添加属性",
      "selectNode": "请选择一个节点",
      "xmlPreviewTitle": "BPMN XML 预览",
      "copy": "复制",
      "download": "下载",
      "validateTitle": "流程校验结果",
      "validatePassed": "校验通过",
      "validatePassedSubtitle": "流程定义符合BPMN规范",
      "validateProblems": "发现以下问题",
      "addListenerTitle": "添加执行监听器",
      "eventType": "事件类型",
      "selectEvent": "选择事件",
      "eventStart": "开始",
      "eventEnd": "结束",
      "eventExecution": "执行",
      "listenerClass": "监听器类",
      "formFieldDev": "表单字段选择器开发中",
      "alignDev": "对齐功能开发中",
      "validationStartRequired": "流程至少需要一个开始事件",
      "validationEndRequired": "流程至少需要一个结束事件",
      "validationNoIncoming": '节点 "{name}" 没有入口连线',
      "validationNoOutgoing": '节点 "{name}" 没有出口连线',
      "copied": "已复制到剪贴板",
      "saveFailed": "保存失败: ",
      "deploySuccess": "部署成功",
      "deployFailed": "部署失败: ",
      "unnamedProcess": "未命名流程",
      "newProcess": "新流程",
      "startEventName": "开始",
      "endEventName": "结束",
      "deptApproval": "部门审批",
      "gmApproval": "总经理审批",
      "financeApproval": "财务审批",
      "legalApproval": "法务审批",
      "parallelSplit": "并行分裂",
      "parallelJoin": "并行汇合",
      "submitApplication": "提交申请",
      "amountDecision": "金额判断",
      "amountLe": "金额 ≤ 10000",
      "amountGt": "金额 > 10000",
      "fieldApplicant": "申请人",
      "fieldDept": "申请部门",
      "fieldTime": "申请时间",
      "elementSequenceFlow": "顺序流",
      "nodes": {
        "startEvent": "开始事件",
        "endEvent": "结束事件",
        "endTerminate": "终止结束",
        "endCancel": "取消结束",
        "userTask": "用户任务",
        "serviceTask": "服务任务",
        "scriptTask": "脚本任务",
        "businessRule": "业务规则",
        "manualTask": "手工任务",
        "receiveTask": "接收任务",
        "sendTask": "发送任务",
        "exclusiveGateway": "排他网关",
        "parallelGateway": "并行网关",
        "inclusiveGateway": "包容网关",
        "eventGateway": "事件网关",
        "intermediateTimer": "定时器",
        "intermediateMessage": "消息事件",
        "intermediateSignal": "信号事件",
        "boundaryTimer": "边界定时器",
        "boundaryMessage": "边界消息",
        "boundaryError": "边界错误",
        "boundarySignal": "边界信号",
        "subProcess": "子流程",
        "eventSubProcess": "事件子流程",
        "callActivity": "调用活动",
        "transaction": "事务"
      }
    }
  }
};
const __vite_glob_0_24$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: workflow$1
}, Symbol.toStringTag, { value: "Module" }));
function isPlainObject$1(value) {
  return Object.prototype.toString.call(value) === "[object Object]";
}
function deepMerge(...sources) {
  const result = {};
  for (const source of sources) {
    if (!source) continue;
    for (const [key, value] of Object.entries(source)) {
      if (isPlainObject$1(value) && isPlainObject$1(result[key])) {
        result[key] = deepMerge(result[key], value);
      } else if (isPlainObject$1(value)) {
        result[key] = deepMerge({}, value);
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}
function mergeLocaleModules(modules2) {
  return deepMerge(...Object.values(modules2).map((mod) => mod && mod.default).filter(Boolean));
}
const modules$1 = /* @__PURE__ */ Object.assign({ "./ai.js": __vite_glob_0_0$1, "./aiErrors.js": __vite_glob_0_1$1, "./approval.js": __vite_glob_0_2$1, "./approvalMatrix.js": __vite_glob_0_3$1, "./auth.js": __vite_glob_0_4$1, "./clause.js": __vite_glob_0_5$1, "./common.js": __vite_glob_0_6$1, "./contract.js": __vite_glob_0_7$1, "./currency.js": __vite_glob_0_8$1, "./dashboard.js": __vite_glob_0_9$1, "./menu.js": __vite_glob_0_10$1, "./message.js": __vite_glob_0_11$1, "./nav.js": __vite_glob_0_12$1, "./obligation.js": __vite_glob_0_13$1, "./platform.js": __vite_glob_0_14$1, "./preferences.js": __vite_glob_0_15$1, "./processMapping.js": __vite_glob_0_16$1, "./profile.js": __vite_glob_0_17$1, "./renewal.js": __vite_glob_0_18$1, "./report.js": __vite_glob_0_19$1, "./reportCurrency.js": __vite_glob_0_20$1, "./system.js": __vite_glob_0_21$1, "./template.js": __vite_glob_0_22$1, "./templateMgmt.js": __vite_glob_0_23$1, "./workflow.js": __vite_glob_0_24$1 });
const zhCN = mergeLocaleModules(modules$1);
const ai = {
  "ai": {
    "title": "AI Assistant",
    "desc": "Intelligent contract review and analysis",
    "review": "AI Review",
    "history": "Review History",
    "riskAnalysis": "Risk Analysis",
    "complianceCheck": "Compliance Check",
    "suggestions": "Recommendations",
    "riskLevel": "Risk Level",
    "high": "High Risk",
    "medium": "Medium Risk",
    "low": "Low Risk",
    "pendingAssessment": "Pending assessment",
    "inputPlaceholder": "Enter contract content or upload a contract file...",
    "startReview": "Start Review",
    "reviewing": "Reviewing...",
    "reviewResult": "Review Result",
    "noResult": "No review results yet",
    "uploadFile": "Upload File",
    "dragDrop": "or drag and drop a file here",
    "supportedFormats": "Supports .docx, .pdf and .txt",
    "historyList": "Review History",
    "noHistory": "No review records yet",
    "reviewPage": {
      "title": "AI-Powered Contract Review",
      "desc": "Analyze contract risks intelligently and receive professional revision recommendations",
      "tabs": {
        "text": "Text Input",
        "word": "Upload Word",
        "pdf": "Upload PDF"
      },
      "contractContent": "Contract Content",
      "contractNo": "Contract No. (Optional)",
      "contractNoPlaceholder": "Enter the contract number",
      "contractType": "Contract Type",
      "contractTypePlaceholder": "Select a contract type",
      "contractTypes": {
        "purchase": "Purchase Contract",
        "service": "Service Contract",
        "rental": "Lease Contract",
        "labor": "Employment Contract",
        "other": "Other"
      },
      "focusPoints": "Key Focus Areas (Optional)",
      "focusPointsPlaceholder": "Specify the areas you would like the AI to focus on, separated by commas, e.g. liability for breach, payment terms",
      "focusPointsHint": "Examples: liability for breach, payment terms, dispute resolution, intellectual property",
      "contractBody": "Contract Body",
      "contractBodyPlaceholder": "Paste the contract text here. The AI will automatically identify risk points and provide revision recommendations...",
      "startReview": "Start AI Review",
      "analyzing": "Analyzing...",
      "word": {
        "title": "Word Document Review",
        "uploadText": "Click to upload a Word document",
        "uploadHint": "Supports .docx and .doc",
        "addComments": "Add comments in Word",
        "highlightIssues": "Highlight risky clauses",
        "startReview": "Start AI Review and Add Comments",
        "commentInfo": "Once the review is complete, the AI will add its recommendations as comments in the Word document",
        "reportFileName": "_review-report.docx"
      },
      "pdf": {
        "title": "PDF Document Review",
        "uploadText": "Click to upload a PDF document",
        "uploadHint": "Supports .pdf"
      },
      "tips": {
        "title": "Tips",
        "item1": "Paste the contract text for AI-powered analysis",
        "item2": "The AI identifies potential legal risks and compliance issues",
        "item3": "Provides targeted recommendations to help improve contract clauses",
        "item4": "Supports analysis of both Chinese and English contracts"
      },
      "issueCount": "{count} risk item(s) identified",
      "noIssues": "No risk items identified",
      "suggestions": "Overall Recommendations",
      "empty": {
        "title": "Awaiting Analysis",
        "line1": "Enter the contract content on the left",
        "line2": "to start the AI-powered review"
      },
      "riskDesc": {
        "high": "Multiple risk points identified; careful revision is recommended",
        "medium": "Some risk points identified; moderate refinement is recommended",
        "low": "Low risk; the clauses are reasonably sound"
      },
      "severity": {
        "high": "Critical",
        "medium": "Moderate",
        "low": "Minor"
      },
      "messages": {
        "contentRequired": "Please enter the contract content",
        "reviewComplete": "AI review completed",
        "reviewFailed": "AI review failed. Please try again.",
        "invalidWordFile": "Please upload a Word file in .docx or .doc format",
        "fileTooLarge": "The file size must not exceed 10 MB",
        "uploadSuccess": "File uploaded successfully: {name}",
        "invalidPdfFile": "Please upload a PDF file",
        "pdfUploadSuccess": "PDF file uploaded successfully",
        "pdfRequired": "Please upload a PDF document first",
        "pdfReviewComplete": "PDF document review completed",
        "reviewFailedRetry": "Review failed. Please try again.",
        "wordRequired": "Please upload a Word document first",
        "wordReviewComplete": "Review completed! A Word document with the review report has been generated"
      }
    },
    "historyPage": {
      "desc": "View past AI review records",
      "searchPlaceholder": "Contract No. / Contract Name",
      "reviewerPlaceholder": "Reviewer",
      "reviewerOptions": {
        "ai": "AI Review",
        "zhangSan": "Zhang San",
        "liSi": "Li Si"
      },
      "columns": {
        "contractNo": "Contract No.",
        "contractType": "Contract Type",
        "focusPoints": "Focus Areas",
        "reviewTime": "Review Time",
        "reviewer": "Reviewer"
      },
      "downloadReport": "Download Report",
      "detailTitle": "Review Details",
      "contractName": "Contract Name",
      "risksFound": "Identified Risks ({count})",
      "suggestionLabel": "Recommendation:",
      "downloadWordReport": "Download Word Report",
      "defaultTitle": "Contract Review",
      "messages": {
        "fetchFailed": "Failed to retrieve data",
        "downloading": "Downloading the review report for {contractNo}..."
      }
    }
  }
};
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ai
}, Symbol.toStringTag, { value: "Module" }));
const aiErrors = {
  "ai": {
    "errors": {
      "deepseekApiKey": "Please configure the DeepSeek API key (environment variable: VITE_DEEPSEEK_API_KEY)",
      "minimaxApiKey": "Please configure the MiniMax API key (environment variable: VITE_MINIMAX_API_KEY)",
      "apiError": "API error: {message}",
      "unknownError": "Unknown error",
      "invalidResponse": "Unexpected API response format",
      "timeout": "API request timed out. Please check your network connection.",
      "callFailed": "API call failed",
      "emptyContent": "Contract content cannot be empty",
      "pdfFailed": "Failed to parse the PDF file: {message}",
      "unsupportedFormat": "Unsupported file format"
    }
  }
};
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: aiErrors
}, Symbol.toStringTag, { value: "Module" }));
const approval = {
  "approval": {
    "title": "Approval Center",
    "desc": "Process contract approval workflows",
    "doneDesc": "Review processed approval tasks",
    "todo": "To Do",
    "done": "Done",
    "tasks": "All Tasks",
    "transferred": "Transferred",
    "initiate": "Initiate",
    "approve": "Approve",
    "reject": "Reject",
    "transfer": "Transfer",
    "delegate": "Delegate",
    "opinion": "Opinion",
    "comment": "Comment",
    "reason": "Rejection Reason",
    "transferTo": "Transfer To",
    "transferReason": "Transfer Reason",
    "result": "Approval Result",
    "approved": "Approved",
    "rejected": "Rejected",
    "pending": "Pending Approval",
    "processing": "In Progress",
    "completed": "Completed",
    "statistics": "Approval Statistics",
    "pendingCount": "Pending Approval",
    "approvedCount": "Approved",
    "rejectedCount": "Rejected",
    "transferredCount": "Transferred",
    "todayCount": "Pending Today",
    "doneCount": "Processed",
    "allCount": "All Processed",
    "applicant": "Applicant",
    "initiator": "Initiator",
    "currentNode": "Current Step",
    "processType": "Process Type",
    "contractInfo": "Contract Information",
    "contractName": "Contract Name",
    "contractType": "Contract Type",
    "contractNo": "Contract No.",
    "contractAmount": "Contract Amount",
    "createdAt": "Submitted At",
    "completedAt": "Completed At",
    "applicationTime": "Submitted At",
    "approvalTime": "Approved At",
    "transferTime": "Transferred At",
    "actions": "Actions",
    "searchPlaceholder": "Search contract name...",
    "searchTaskPlaceholder": "Search task title...",
    "resultFilter": "Approval Result",
    "typeFilter": "Process Type",
    "allResults": "All Results",
    "allTypes": "All Types",
    "opinionLabel": "Opinion: ",
    "approvalActions": "Approval Actions",
    "opinionOptional": "Opinion (Optional)",
    "reasonRequired": "Rejection Reason (Required)",
    "opinionPlaceholder": "Enter your opinion...",
    "opinionPlaceholderRequired": "Enter your opinion (required when rejecting)",
    "reasonPlaceholder": "Enter the rejection reason...",
    "transferToPlaceholder": "Select a transferee",
    "transferReasonPlaceholder": "Enter the transfer reason",
    "unknownType": "Unknown Type",
    "defaultProcessType": "Approval Process",
    "today": "Today",
    "yesterday": "Yesterday",
    "daysAgo": "{days} days ago",
    "resultApproved": "Approved",
    "resultRejected": "Rejected",
    "resultTransferred": "Transferred",
    "processTypes": {
      "contract": "Contract Approval",
      "purchase": "Procurement Approval",
      "lease": "Lease Approval",
      "contract_review": "Contract Review"
    },
    "contractTypes": {
      "contract": "Service Contract",
      "purchase": "Procurement Contract",
      "lease": "Lease Contract",
      "contract_review": "Contract Review"
    },
    "messages": {
      "approveSuccess": "Approved successfully",
      "rejectSuccess": "Rejected successfully",
      "transferSuccess": "Transferred successfully",
      "rejectReasonRequired": "Please enter the rejection reason",
      "transferToRequired": "Please select a transferee",
      "confirmApprove": "Are you sure you want to approve this request?",
      "confirmReject": "Are you sure you want to reject this request?",
      "confirmTransfer": "Are you sure you want to transfer to {name}?",
      "detailInDevelopment": "The detail view is under development"
    },
    "dialogs": {
      "approval": "Approval",
      "approvalDetail": "Approval Details",
      "transfer": "Transfer",
      "approveTitle": "Approve Request",
      "rejectTitle": "Reject Request"
    },
    "buttons": {
      "cancel": "Cancel",
      "confirm": "Confirm",
      "approve": "Approve",
      "approval": "Approve",
      "reject": "Reject",
      "detail": "Details",
      "viewDetail": "View Details",
      "close": "Close",
      "transferReview": "Transfer Review",
      "confirmApprove": "Confirm Approval",
      "confirmReject": "Confirm Rejection",
      "confirmTransfer": "Confirm Transfer"
    },
    "empty": {
      "todo": "No pending tasks",
      "done": "No processed tasks",
      "tasks": "No tasks",
      "transferred": "No transferred tasks"
    }
  }
};
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: approval
}, Symbol.toStringTag, { value: "Module" }));
const approvalMatrix = {
  "approvalMatrix": {
    "title": "Approval Matrix",
    "desc": "Configure approval chains by business type, amount range, organization and jurisdiction. Approvers are resolved automatically on submit; unmatched cases fall back to the department leader hierarchy.",
    "add": "Add Rule",
    "edit": "Edit Rule",
    "name": "Rule Name",
    "namePlaceholder": "Enter rule name",
    "nameRequired": "Rule name is required",
    "bizType": "Business Type",
    "bizTypePlaceholder": "Provided by the business; empty means any",
    "deptId": "Organization / Department",
    "deptPlaceholder": "Department ID; empty means any",
    "deptSummary": "Dept {id}",
    "anyBizType": "Any business",
    "anyDept": "Any department",
    "jurisdiction": "Jurisdiction / Region",
    "jurisdictionPlaceholder": "e.g. EU, US; empty means any",
    "anyJurisdiction": "Any jurisdiction",
    "amountMin": "Amount Min",
    "amountMax": "Amount Max",
    "amountPlaceholder": "Amount range",
    "anyAmount": "Any amount",
    "unlimited": "Unlimited",
    "amountRangeInvalid": "Amount min cannot be greater than amount max",
    "priority": "Priority",
    "priorityTip": "Smaller value wins",
    "condition": "Match Conditions",
    "nodes": "Approval Chain",
    "nodeCount": "Nodes",
    "addNode": "Add Node",
    "nodeSeq": "Seq",
    "approverType": "Approver Type",
    "approverValue": "Approver Identifier",
    "approverValuePlaceholder": "Role code or user ID",
    "displayName": "Display Name",
    "displayNamePlaceholder": "Optional",
    "typeRole": "Role",
    "typeUser": "User",
    "typeDeptLeader": "Dept Leader",
    "moveUp": "Move Up",
    "moveDown": "Move Down",
    "atLeastOneNode": "At least one approval node is required",
    "approverValueRequired": "Please enter a role code or user identifier",
    "createSuccess": "Rule created successfully",
    "updateSuccess": "Rule updated successfully",
    "deleteSuccess": "Rule deleted successfully",
    "statusUpdateSuccess": "Status updated",
    "deleteConfirm": 'Delete rule "{name}"?',
    "loadFailed": "Failed to load the approval matrix"
  }
};
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: approvalMatrix
}, Symbol.toStringTag, { value: "Module" }));
const auth = {
  "auth": {
    "login": "Sign in",
    "loginButton": "Sign In",
    "loggingIn": "Signing in...",
    "logout": "Sign out",
    "username": "Username",
    "password": "Password",
    "usernamePlaceholder": "Enter your username",
    "passwordPlaceholder": "Enter your password",
    "rememberMe": "Remember me",
    "forgotPassword": "Forgot password?",
    "welcomeBack": "Welcome back",
    "loginSubtitle": "Sign in to your account to continue",
    "captcha": "Verification code",
    "captchaPlaceholder": "Enter the verification code",
    "captchaRefresh": "Click to refresh",
    "captchaAlt": "Verification code",
    "demoLogin": "Try a quick demo",
    "demoLoggingIn": "Starting demo...",
    "usernamePasswordRequired": "Please enter your username and password",
    "captchaRequired": "Please enter the verification code",
    "loginSuccess": "Signed in successfully",
    "loginFailed": "Sign-in failed",
    "demoSuccess": "Demo mode activated",
    "demoFailed": "Demo account sign-in failed, please try again later",
    "sessionExpired": "Your session has expired. Please sign in again.",
    "brandName": "Enterprise Contract Management",
    "brandTitle": "Intelligent Contract Management Platform",
    "featureLifecycle": "Full contract lifecycle management",
    "featureApproval": "Flexible, configurable approval workflows",
    "featureAiRisk": "AI-powered risk analysis",
    "featureSecurity": "Enterprise-grade data security",
    "changePassword": "Change password",
    "oldPassword": "Current password",
    "newPassword": "New password",
    "confirmPassword": "Confirm password",
    "passwordMismatch": "The two passwords do not match",
    "passwordChanged": "Password changed successfully",
    "loginLogs": "Sign-in history"
  }
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: auth
}, Symbol.toStringTag, { value: "Module" }));
const clause = {
  "clause": {
    "title": "Clause Library",
    "desc": "Reusable contract clause assets with multilingual, jurisdiction tags and category search, ready for contracts and templates to reference.",
    "add": "New Clause",
    "edit": "Edit Clause",
    "copy": "Copy as New Version",
    "delete": "Delete",
    "refresh": "Refresh",
    "search": "Search",
    "reset": "Reset",
    "confirm": "Confirm",
    "cancel": "Cancel",
    "clauseNo": "Clause No.",
    "clauseNoPlaceholder": "e.g. LB-GDPR-001",
    "titleField": "Clause Title",
    "titlePlaceholder": "Enter the clause title",
    "content": "Clause Body",
    "contentPlaceholder": "Enter the clause body",
    "category": "Category",
    "allCategories": "All Categories",
    "uncategorized": "Uncategorized",
    "locale": "Language",
    "jurisdiction": "Jurisdiction",
    "status": "Status",
    "version": "Version",
    "tags": "Tags",
    "tagsPlaceholder": "Comma separated, e.g. confidentiality,compliance",
    "applicableTypes": "Applicable Types",
    "applicableTypesPlaceholder": "Comma separated business type tags (optional)",
    "remark": "Remark",
    "keywordPlaceholder": "Search no. / title / tags",
    "all": "All",
    "enabled": "Enabled",
    "disabled": "Disabled",
    "enabledLabel": "Enabled",
    "categoryManage": "Category Management",
    "addCategory": "New Category",
    "editCategory": "Edit Category",
    "categoryName": "Category Name",
    "categoryNamePlaceholder": "Enter the category name",
    "parentCategory": "Parent Category",
    "rootCategory": "Top Level",
    "sortOrder": "Order",
    "actions": "Actions",
    "empty": "No clauses",
    "loadFailed": "Failed to load clauses",
    "categoryLoadFailed": "Failed to load categories",
    "validation": {
      "clauseNoRequired": "Clause no. is required",
      "titleRequired": "Clause title is required",
      "contentRequired": "Clause body is required",
      "localeRequired": "Language is required",
      "categoryNameRequired": "Category name is required"
    },
    "message": {
      "createSuccess": "Clause created",
      "updateSuccess": "Clause updated",
      "deleteSuccess": "Clause deleted",
      "copySuccess": "Copied as a new version",
      "statusSuccess": "Status updated",
      "categoryCreateSuccess": "Category created",
      "categoryUpdateSuccess": "Category updated",
      "categoryDeleteSuccess": "Category deleted",
      "deleteConfirm": 'Delete clause "{name}"?',
      "categoryDeleteConfirm": 'Delete category "{name}"?',
      "warningTitle": "Notice"
    }
  }
};
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: clause
}, Symbol.toStringTag, { value: "Module" }));
const common = {
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "confirm": "Confirm",
    "delete": "Delete",
    "edit": "Edit",
    "add": "Add",
    "create": "Create",
    "search": "Search",
    "reset": "Reset",
    "submit": "Submit",
    "back": "Back",
    "loading": "Loading...",
    "success": "Success",
    "error": "Error",
    "warning": "Warning",
    "noData": "No data",
    "close": "Close",
    "view": "View",
    "viewDetails": "View details",
    "all": "All",
    "filter": "Filter",
    "actions": "Actions",
    "total": "Total",
    "export": "Export",
    "import": "Import",
    "refresh": "Refresh",
    "saveSuccess": "Saved successfully",
    "deleteSuccess": "Deleted successfully",
    "confirmDelete": "Delete",
    "operation": "Operation",
    "ok": "OK",
    "yes": "Yes",
    "no": "No",
    "tip": "Notice",
    "notice": "Notification",
    "detail": "Details",
    "status": "Status",
    "enabled": "Enabled",
    "disabled": "Disabled",
    "enable": "Enable",
    "disable": "Disable",
    "createSuccess": "Created successfully",
    "updateSuccess": "Updated successfully",
    "operationSuccess": "Operation completed successfully",
    "operationFailed": "Operation failed",
    "deleteConfirm": "Are you sure you want to delete this item? This action cannot be undone.",
    "deleteConfirmNamed": 'Are you sure you want to delete "{name}"? This action cannot be undone.',
    "submitConfirm": "Are you sure you want to submit?",
    "required": "Required",
    "optional": "Optional",
    "pleaseInput": "Please enter",
    "pleaseSelect": "Please select",
    "pleaseChoose": "Please select",
    "selectAll": "Select all",
    "clear": "Clear",
    "more": "More",
    "expand": "Expand",
    "collapse": "Collapse",
    "copy": "Copy",
    "copySuccess": "Copied",
    "download": "Download",
    "upload": "Upload",
    "preview": "Preview",
    "print": "Print",
    "sort": "Sort",
    "ascending": "Ascending",
    "descending": "Descending",
    "selectDate": "Select date",
    "startDate": "Start date",
    "endDate": "End date",
    "to": "to",
    "keyword": "Keyword",
    "remark": "Remarks",
    "description": "Description",
    "name": "Name",
    "code": "Code",
    "type": "Type",
    "order": "Order",
    "sortOrder": "Sort order",
    "createTime": "Created at",
    "updateTime": "Updated at",
    "creator": "Created by",
    "update": "Update",
    "updater": "Updated by",
    "lastUpdated": "Last updated",
    "noPermission": "You do not have permission to perform this action",
    "notFound": "The requested resource was not found",
    "serverError": "Internal server error. Please try again later.",
    "networkError": "Network error. Please check your connection.",
    "requestTimeout": "Request timed out. Please try again later.",
    "requestFailed": "Request failed",
    "loadFailed": "Failed to load",
    "retry": "Retry",
    "empty": "No data",
    "inputPlaceholder": "Please enter",
    "selectPlaceholder": "Please select",
    "processing": "Processing...",
    "unknown": "Unknown",
    "notSet": "Not set",
    "language": "Language",
    "theme": "Theme",
    "logout": "Sign out",
    "profile": "My profile",
    "fullscreen": "Full screen",
    "messages": "Messages",
    "notifications": "Notifications",
    "welcome": "Welcome",
    "unit": "Unit",
    "count": "Count",
    "page": "Page",
    "confirmAction": "Confirm action",
    "saveFailed": "Failed to save",
    "deleteFailed": "Failed to delete",
    "updateFailed": "Failed to update",
    "createFailed": "Failed to create",
    "selectRequired": "Please select {field}",
    "inputRequired": "Please enter {field}",
    "copyFailed": "Failed to copy",
    "addSuccess": "Added successfully",
    "noChanges": "No changes",
    "selected": "{count} selected",
    "clearSelection": "Clear selection"
  },
  "date": {
    "format": "YYYY-MM-DD",
    "timeFormat": "YYYY-MM-DD HH:mm:ss"
  }
};
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common
}, Symbol.toStringTag, { value: "Module" }));
const contract = {
  "contract": {
    "title": "Contract Title",
    "no": "Contract No.",
    "type": "Contract Type",
    "statusLabel": "Status",
    "partyA": "Party A",
    "partyB": "Party B",
    "amount": "Amount",
    "currency": "Currency",
    "startDate": "Start Date",
    "endDate": "End Date",
    "content": "Content",
    "draft": "Draft",
    "pending": "Pending Approval",
    "reviewing": "Under Review",
    "approved": "Approved",
    "rejected": "Rejected",
    "completed": "Completed",
    "archived": "Archived",
    "active": "In Effect",
    "listTitle": "Contracts",
    "listDesc": "Manage and track all enterprise legal agreements",
    "createNew": "New Contract",
    "total": "Total",
    "search": "Search contracts...",
    "filterStatus": "Status",
    "filterType": "Contract Type",
    "allStatus": "All Statuses",
    "allTypes": "All Types",
    "dateRange": "Date Range",
    "status": {
      "draft": "Draft",
      "pending": "Pending Approval",
      "reviewing": "Under Review",
      "approved": "Approved",
      "rejected": "Rejected",
      "completed": "Completed",
      "archived": "Archived",
      "active": "In Effect",
      "signed": "Signed",
      "executing": "In Progress",
      "terminated": "Terminated",
      "unknown": "Unknown"
    },
    "types": {
      "purchase": "Procurement Contract",
      "service": "Service Contract",
      "lease": "Lease Agreement",
      "labor": "Employment Contract",
      "other": "Other Contract"
    },
    "currencies": {
      "CNY": "Chinese Yuan",
      "USD": "US Dollar",
      "EUR": "Euro"
    },
    "list": {
      "searchBtn": "Search",
      "reset": "Reset",
      "exportExcel": "Export to Excel",
      "empty": "No contracts found",
      "showing": "Showing {start} to {end} of {total} entries",
      "perPage": "Show",
      "items": "per page",
      "prevPage": "Previous",
      "nextPage": "Next",
      "exportFileName": "contract-list_{date}"
    },
    "form": {
      "createTitle": "Create Contract",
      "editTitle": "Edit Contract",
      "fromTemplate": "From template: {name}",
      "savingDraft": "Saving...",
      "submitting": "Submitting...",
      "basicInfo": "Basic Information",
      "titlePlaceholder": "Enter the contract title",
      "selectType": "Select a contract type",
      "partyAPlaceholder": "Enter Party A's name",
      "partyBPlaceholder": "Enter Party B's name",
      "partyCOptional": "Party C (Optional)",
      "partyCPlaceholder": "Enter Party C's name, if applicable",
      "signDate": "Signing Date",
      "startDateLabel": "Contract Start Date",
      "endDateLabel": "Contract End Date",
      "workflow": "Approval Workflow",
      "noWorkflow": "No workflow",
      "workflowHelp": "Select the approval workflow to use after the contract is submitted",
      "legalApprover": "Legal Approver",
      "autoAssign": "Unassigned (auto-assign)",
      "legalDirector": "Legal Director",
      "legalSpecialist": "Legal Specialist",
      "legalApproverHelp": "Select a legal approver; the task will be assigned directly to this user",
      "attachments": "Contract Attachments",
      "uploadHint": "Click or drag files here to upload",
      "uploadFormats": "Supported formats: .docx, .doc, .pdf",
      "addMore": "Add more",
      "templateVariables": "Template Variables",
      "enterValue": "Enter a value"
    },
    "variables": {
      "projectName": "Project Name",
      "partyAName": "Party A Name",
      "partyBName": "Party B Name",
      "amount": "Contract Amount",
      "startDate": "Start Date",
      "endDate": "End Date"
    },
    "detail": {
      "basicInfo": "Basic Information",
      "contractContent": "Contract Content",
      "noContent": "No contract content available",
      "approvalProcess": "Approval Workflow",
      "pendingTask": "You have a pending approval task: {name}",
      "milestoneTab": "Milestones",
      "milestones": "Milestone Tracking",
      "totalMilestones": "Total Milestones",
      "inProgress": "In Progress",
      "plannedDateLabel": "Planned date:",
      "actualDateLabel": "Actual date:",
      "remarkLabel": "Remarks:",
      "noMilestones": "No milestones",
      "contractLabel": "Contract:",
      "currentTaskLabel": "Current task:",
      "partyC": "Party C",
      "contractTerm": "Contract Term",
      "dateRange": "{start} to {end}",
      "upload": "Upload",
      "approvalComment": "Approval Comments",
      "approvalCommentPlaceholder": "Enter approval comments (optional)",
      "rejectionReasonPlaceholder": "Enter the rejection reason (required)",
      "approveTitle": "Approve Contract",
      "rejectTitle": "Reject Contract",
      "confirmApprove": "Confirm Approval",
      "confirmReject": "Confirm Rejection",
      "editMilestone": "Edit Milestone",
      "addMilestone": "Add Milestone",
      "milestoneName": "Milestone Name",
      "milestoneNamePlaceholder": "Enter the milestone name",
      "plannedDate": "Planned Date",
      "selectPlannedDate": "Select planned date",
      "actualDate": "Actual Date",
      "selectActualDate": "Select actual date",
      "status": "Status",
      "remark": "Remarks",
      "remarkPlaceholder": "Enter remarks",
      "aiReviewHistory": "AI Review History",
      "aiReview": "AI Review",
      "focusPoints": "Focus points:",
      "issuesFound": "Issues found:",
      "issueCount": "{count}",
      "viewDetail": "View Details",
      "noAIReview": "No AI review records",
      "startAIReview": "Start AI Review",
      "attachments": "Contract Attachments",
      "noAttachments": "No attachments",
      "operationLogs": "Activity Log",
      "approvalProcessName": "Contract Approval Workflow",
      "approvalNode": "Approval Step {index}",
      "approvalNodeDefault": "Approval",
      "pendingHandler": "Pending",
      "milestoneStatus": {
        "pending": "Pending",
        "completed": "Completed",
        "delayed": "Delayed",
        "unknown": "Unknown"
      },
      "workflowStatus": {
        "running": "In Approval",
        "completed": "Completed",
        "rejected": "Rejected",
        "withdrawn": "Withdrawn",
        "unknown": "Unknown"
      },
      "risk": {
        "high": "High Risk",
        "medium": "Medium Risk",
        "low": "Low Risk",
        "unknown": "Unknown"
      }
    },
    "lifecycle": {
      "stages": {
        "draft": {
          "label": "Draft",
          "statusText": "Drafting",
          "description": "The contract is being drafted and has not been submitted for approval"
        },
        "pending": {
          "label": "Pending Approval",
          "statusText": "Awaiting Approval",
          "description": "The contract has been submitted and is awaiting the approver's review"
        },
        "reviewing": {
          "label": "Under Review",
          "statusText": "Under Review",
          "description": "The contract is in the approval process"
        },
        "approved": {
          "label": "Approved",
          "statusText": "Approved",
          "description": "The contract has been approved and is awaiting signature"
        },
        "signed": {
          "label": "Signed",
          "statusText": "Signed",
          "description": "The contract has been signed and is now in effect"
        },
        "executing": {
          "label": "In Progress",
          "statusText": "In Progress",
          "description": "The contract is being performed"
        },
        "completed": {
          "label": "Completed",
          "statusText": "Completed",
          "description": "The contract has been fully performed"
        },
        "archived": {
          "label": "Archived",
          "statusText": "Archived",
          "description": "The contract has been archived"
        }
      },
      "rejected": {
        "label": "Rejected",
        "statusText": "Rejected",
        "description": "The contract was not approved and has been rejected"
      }
    },
    "messages": {
      "loading": "Loading...",
      "generating": "Generating...",
      "listSeparator": ", ",
      "loadContractFailed": "Failed to load contract details",
      "deleteConfirm": 'Delete contract "{title}"?',
      "deleteConfirmTitle": "Confirm Delete",
      "deleteSuccess": "Deleted successfully",
      "deleteFailed": "Failed to delete",
      "noDataToExport": "No data available to export",
      "exportSuccess": "Exported successfully",
      "fileTooLarge": "The file size must not exceed 10 MB",
      "fileAdded": "File added successfully",
      "aiRecognized": "AI recognition complete. {count} fields were auto-filled",
      "aiDiffConfirm": "The following fields differ from the existing content: {fields}. Overwrite?",
      "confirmOverwriteTitle": "Confirm Overwrite",
      "overwrite": "Overwrite",
      "aiCancelled": "Cancelled; the existing content was retained",
      "aiFailed": "AI recognition failed. Please fill in the fields manually",
      "titleRequired": "Please enter the contract title",
      "templateVariableMissing": "Template variable: {label}",
      "requiredFields": "Please complete the following required fields: {fields}",
      "draftSaved": "Draft saved",
      "saveFailed": "Failed to save",
      "saveFailedDetail": "Failed to save: {message}",
      "unknownError": "Unknown error",
      "createFailed": "Failed to create the contract",
      "submitSuccess": "Submitted successfully; the approval workflow has been started",
      "submitFailed": "Submission failed",
      "templateContract": "Template Contract",
      "approvalSuccess": "Approved successfully",
      "rejected": "Rejected",
      "operationFailed": "Operation failed. Please try again",
      "milestoneNameRequired": "Please enter the milestone name",
      "milestoneUpdated": "Milestone updated successfully",
      "milestoneAdded": "Milestone added successfully",
      "milestoneDeleted": "Milestone deleted successfully",
      "deleteFailedRetry": "Deletion failed. Please try again",
      "submitApprovalSuccess": "Submitted for approval successfully",
      "submitApprovalFailed": "Failed to submit for approval. Please try again",
      "withdrawReason": "Withdrawn by user",
      "withdrawn": "Withdrawn",
      "withdrawFailed": "Failed to withdraw. Please try again",
      "contractCompleted": "Contract marked as completed",
      "contractArchived": "Contract archived",
      "uploadInDevelopment": "The upload feature is under development",
      "downloadStarted": "Downloading {name}"
    },
    "columns": {
      "title": "Contract Title",
      "no": "No.",
      "type": "Type",
      "partyA": "Party A",
      "partyB": "Party B",
      "amount": "Amount",
      "status": "Status",
      "startDate": "Start Date",
      "endDate": "End Date",
      "actions": "Actions"
    },
    "actions": {
      "view": "View",
      "edit": "Edit",
      "delete": "Delete",
      "submit": "Submit for Approval",
      "back": "Back",
      "saveDraft": "Save Draft",
      "cancel": "Cancel",
      "confirm": "Confirm",
      "approve": "Approve",
      "reject": "Reject",
      "withdraw": "Withdraw",
      "complete": "Mark as Completed",
      "archive": "Archive",
      "addMilestone": "Add Milestone",
      "download": "Download",
      "save": "Save",
      "add": "Add"
    }
  }
};
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: contract
}, Symbol.toStringTag, { value: "Module" }));
const currency = {
  "currency": {
    "title": "Currencies",
    "desc": "Configure supported currencies (code / symbol / decimal places / status)",
    "code": "Currency Code",
    "name": "Currency Name",
    "symbol": "Symbol",
    "decimals": "Decimal Places",
    "enabled": "Enabled",
    "disabled": "Disabled",
    "sortOrder": "Order",
    "add": "Add Currency",
    "edit": "Edit Currency",
    "codePlaceholder": "e.g. USD, EUR (ISO 4217)",
    "namePlaceholder": "Enter the currency name",
    "symbolPlaceholder": "e.g. $, €, ¥",
    "decimalsPlaceholder": "0-4",
    "enabledTip": "Only enabled currencies can be selected for contracts",
    "codeRequired": "Please enter the currency code",
    "codeFormat": "Currency code must be 3 uppercase letters (ISO 4217)",
    "nameRequired": "Please enter the currency name",
    "decimalsRequired": "Please enter the number of decimal places",
    "decimalsRange": "Decimal places must be between 0 and 4",
    "deleteConfirm": 'Are you sure you want to delete the currency "{code}"?',
    "deleteInUse": "This currency is in use and cannot be deleted",
    "createSuccess": "Currency created successfully",
    "updateSuccess": "Currency updated successfully",
    "deleteSuccess": "Currency deleted successfully",
    "loadFailed": "Failed to load currencies",
    "defaultCurrency": "Default currency",
    "selectCurrency": "Select a currency",
    "currency": "Currency"
  }
};
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: currency
}, Symbol.toStringTag, { value: "Module" }));
const dashboard = {
  "dashboard": {
    "title": "Dashboard",
    "desc": "Welcome back to the contract management platform. Here is your overview for today.",
    "welcome": "Good morning",
    "greeting": "Good morning, {name}",
    "userFallback": "User",
    "quickActions": "Quick Actions",
    "createContract": "New Contract",
    "fromTemplate": "Create from Template",
    "layoutConfig": "Layout Settings",
    "statistics": "Overview",
    "totalContracts": "Total Contracts",
    "pendingApproval": "Pending Approval",
    "approved": "Approved",
    "expiring": "Expiring Soon",
    "recentContracts": "Recent Contracts",
    "todoTasks": "My Tasks",
    "recentActivities": "Recent Activity",
    "shortcuts": "Quick Access",
    "templates": "Contract Templates",
    "aiReview": "AI Review",
    "reports": "Reports & Analytics",
    "workflow": "Workflow Design",
    "noTasks": "No pending tasks",
    "noContracts": "No recent contracts",
    "viewAll": "View All",
    "selectWidgets": "Select the widgets to display:",
    "restoreDefault": "Restore Defaults",
    "handleAction": "Handle",
    "contractTypeDistribution": "Contract Type Distribution",
    "statisticsReport": "Reports & Analytics",
    "processDesign": "Process Design",
    "expiryReminder": "Contract Expiry Reminders",
    "recentOperations": "Recent Activity",
    "dueDate": "Due date: {date}",
    "daysLeft": "In {days} days",
    "layoutSaved": "Layout settings saved",
    "layoutReset": "Default layout restored",
    "taskFallback": "Approval Task",
    "contractApprovalType": "Contract Approval",
    "logActionFallback": "Action",
    "widget": {
      "stats": "Statistics Cards",
      "todo": "My Tasks",
      "recentContracts": "Recent Contracts",
      "chart": "Type Distribution Chart",
      "shortcuts": "Quick Access",
      "reminder": "Expiry Reminders",
      "activity": "Recent Activity",
      "contractTodo": "Contract To-dos"
    },
    "status": {
      "draft": "Draft",
      "pending": "Pending Approval",
      "reviewing": "Under Review",
      "approved": "Approved",
      "rejected": "Rejected",
      "terminated": "Terminated",
      "completed": "Completed",
      "archived": "Archived"
    },
    "time": {
      "minutesAgo": "{count} minutes ago",
      "hoursAgo": "{count} hours ago",
      "daysAgo": "{count} days ago",
      "weeksAgo": "{count} weeks ago",
      "yesterday": "Yesterday"
    },
    "mock": {
      "todo1Title": "Software Development Services Agreement Approval",
      "todo1Type": "Service Contract",
      "todo2Title": "Office Equipment Purchase Contract Approval",
      "todo2Type": "Purchase Contract",
      "todo3Title": "Office Lease Contract Approval",
      "todo3Type": "Lease Contract",
      "contract1": "Software Development Services Agreement",
      "contract2": "Office Equipment Purchase Contract",
      "contract3": "Office Lease Contract",
      "typeService": "Service Contract",
      "typePurchase": "Purchase Contract",
      "typeLease": "Lease Contract",
      "typeLabor": "Labor Contract",
      "expiring1": "Office Lease Contract",
      "expiring2": "Equipment Maintenance Services Agreement",
      "expiring3": "Office Supplies Purchase Contract"
    }
  }
};
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dashboard
}, Symbol.toStringTag, { value: "Module" }));
const menu = {
  "menu": {
    "dashboard": "Dashboard",
    "contracts": "Contract Repository",
    "contractCreate": "New Contract",
    "contractDetail": "Contract Details",
    "contractEdit": "Edit Contract",
    "parties": "Counterparties",
    "reports": "Reports & Analytics",
    "reportDesigner": "Report Designer",
    "templates": "Contract Templates",
    "templateCreate": "New Template",
    "templateDetail": "Template Details",
    "templateEdit": "Edit Template",
    "approval": "Approval Center",
    "approvalTodo": "My Tasks",
    "approvalDone": "Completed",
    "approvalTasks": "My Requests",
    "approvalTasksAll": "All Tasks",
    "ai": "AI Assistant",
    "aiAssistant": "AI Assistant",
    "aiReview": "AI Review",
    "aiHistory": "Review History",
    "workflow": "Process Management",
    "workflowDesigner": "Process Designer",
    "workflowManage": "Process Definitions",
    "workflowBusinessFlow": "Business Processes",
    "workflowPermissions": "Permissions",
    "system": "System Management",
    "users": "Users",
    "roles": "Roles",
    "departments": "Departments",
    "menus": "Menus",
    "permissions": "Permissions",
    "posts": "Positions",
    "logs": "Logs",
    "config": "System Settings",
    "platform": "Platform",
    "dict": "Data Dictionary",
    "approvalMatrix": "Approval Matrix",
    "processMapping": "Process Mapping",
    "formDesigner": "Form Designer",
    "listConfigurator": "List Configurator",
    "settingsCenter": "Settings Center",
    "clauses": "Clause Library",
    "templateMgmt": "Template Management",
    "profile": "My Profile",
    "messages": "Messages",
    "support": "Help & Support",
    "settings": "Settings"
  }
};
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: menu
}, Symbol.toStringTag, { value: "Module" }));
const message = {
  "message": {
    "title": "Notifications",
    "markAllRead": "Mark All as Read",
    "deleteRead": "Delete Read",
    "unreadTag": "Unread",
    "markRead": "Mark as Read",
    "tabs": {
      "all": "All Messages",
      "unread": "Unread",
      "read": "Read"
    },
    "empty": {
      "all": "No messages",
      "unread": "No unread messages",
      "read": "No read messages"
    },
    "stats": {
      "unread": "Unread Messages",
      "read": "Read Messages",
      "total": "Total Messages"
    },
    "time": {
      "today": "Today {time}",
      "yesterday": "Yesterday {time}",
      "daysAgo": "{days} days ago"
    },
    "confirm": {
      "markAllRead": "Are you sure you want to mark all messages as read?",
      "delete": "Are you sure you want to delete this message?",
      "deleteRead": "Are you sure you want to delete all read messages?"
    },
    "messages": {
      "markReadSuccess": "Marked as read",
      "markReadFailed": "Failed to mark as read",
      "markAllReadSuccess": "All messages marked as read",
      "deleteSuccess": "Deleted successfully",
      "deleteFailed": "Failed to delete",
      "operationFailed": "Operation failed"
    }
  }
};
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: message
}, Symbol.toStringTag, { value: "Module" }));
const nav = {
  "nav": {
    "home": "Home",
    "dashboard": "Dashboard",
    "create": "Create",
    "edit": "Edit",
    "detail": "Details",
    "history": "History",
    "review": "Review",
    "language": "Language",
    "selectLanguage": "Select language",
    "theme": "Theme",
    "selectTheme": "Select theme",
    "themeSwitched": "Theme switched to {name}",
    "messages": "Messages",
    "profile": "My profile",
    "fullscreen": "Full screen",
    "exitFullscreen": "Exit full screen",
    "logout": "Sign out",
    "notifications": "Notifications",
    "search": "Search",
    "recentVisited": "Recently visited",
    "noRecent": "No recent visits",
    "collapseSidebar": "Collapse sidebar",
    "expandSidebar": "Expand sidebar",
    "breadcrumbHome": "Home",
    "switchToEnglish": "English",
    "switchToChinese": "中文",
    "languageChanged": "Language switched to {name}",
    "appName": "Contract Management",
    "notificationsTitle": "Notifications",
    "markAllRead": "Mark all as read",
    "noNewMessages": "No new notifications",
    "viewAllMessages": "View all messages",
    "administrator": "Administrator",
    "rolePermissions": "Roles & Permissions",
    "permissionAssign": "Assign Permissions",
    "organization": "Organization",
    "systemConfig": "System Configuration",
    "aiServiceConfig": "AI Service Configuration",
    "approvalRuleConfig": "Approval Rules Configuration",
    "fileStorageConfig": "File Storage Configuration",
    "notificationConfig": "Notification Configuration",
    "basicConfig": "General Configuration",
    "operationLogs": "Operation Logs",
    "processMonitor": "Process Monitoring",
    "processDesigner": "Process Designer",
    "businessFlowConfig": "Business Process Configuration",
    "operationPermissionDesign": "Operation-level Permission Design",
    "minutesAgo": "{count} minutes ago",
    "hoursAgo": "{count} hours ago",
    "yesterday": "Yesterday",
    "notificationApprovalTitle": "Contract Approval Reminder",
    "notificationApprovalContent": "You have contracts awaiting approval",
    "notificationExpiryTitle": "Contract Expiry Reminder",
    "notificationExpiryContent": "3 contracts are about to expire",
    "notificationSystemTitle": "System Notification",
    "notificationSystemContent": "The system will undergo maintenance tonight at 22:00"
  }
};
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nav
}, Symbol.toStringTag, { value: "Module" }));
const obligation = {
  obligation: {
    tab: "Obligations",
    title: "Obligations",
    add: "Add Obligation",
    edit: "Edit Obligation",
    empty: "No obligations yet",
    loading: "Loading...",
    refreshOverdue: "Refresh Overdue",
    refreshSuccess: "Overdue status refreshed, {count} record(s)",
    filter: {
      status: "Status",
      type: "Type",
      overdue: "Overdue",
      allStatus: "All Statuses",
      allType: "All Types",
      overdueOnly: "Overdue only",
      notOverdueOnly: "Not overdue only"
    },
    column: {
      type: "Type",
      title: "Title",
      responsible: "Owner",
      dueDate: "Due Date",
      status: "Status",
      remind: "Reminder",
      actions: "Actions"
    },
    remindText: "{days} days ahead",
    type: {
      PAYMENT: "Payment",
      DELIVERY: "Delivery",
      REPORT: "Report",
      COMPLIANCE: "Compliance",
      OTHER: "Other"
    },
    status: {
      PENDING: "Pending",
      IN_PROGRESS: "In Progress",
      DONE: "Done",
      OVERDUE: "Overdue",
      CANCELLED: "Cancelled"
    },
    recurrence: {
      NONE: "None",
      MONTHLY: "Monthly",
      QUARTERLY: "Quarterly",
      YEARLY: "Yearly"
    },
    party: {
      OURS: "Ours",
      THEIRS: "Counterparty",
      BOTH: "Both"
    },
    form: {
      type: "Obligation Type",
      title: "Title",
      description: "Description",
      responsibleParty: "Responsible Party",
      responsibleName: "Owner",
      startDate: "Start Date",
      dueDate: "Due Date",
      recurrence: "Recurrence",
      recurrenceCount: "Periods",
      remindDaysBefore: "Remind Days Before",
      titlePlaceholder: "Enter obligation title",
      descriptionPlaceholder: "Enter obligation description",
      responsibleNamePlaceholder: "Enter owner name",
      recurrenceCountPlaceholder: "Optional, blank means unlimited"
    },
    action: {
      edit: "Edit",
      delete: "Delete",
      complete: "Mark Done",
      cancel: "Cancel",
      reopen: "Reopen",
      save: "Save",
      confirm: "Confirm"
    },
    complete: {
      title: "Mark as Done",
      note: "Completion Note",
      notePlaceholder: "Enter completion note (optional)",
      confirm: "Confirm Done",
      generatedNext: "Next period obligation generated",
      done: "Obligation completed"
    },
    message: {
      created: "Obligation created",
      updated: "Obligation updated",
      deleted: "Obligation deleted",
      cancelled: "Obligation cancelled",
      reopened: "Obligation reopened",
      required: "Please fill in required fields",
      operationFailed: "Operation failed, please retry"
    },
    stats: {
      pending: "To Do",
      overdue: "Overdue",
      upcoming: "Upcoming",
      completed: "Completed"
    },
    todo: {
      title: "Contract To-dos",
      upcomingObligations: "Upcoming Obligations",
      overdueObligations: "Overdue Obligations",
      upcomingRenewals: "Expiring Contracts",
      empty: "No to-dos"
    }
  }
};
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: obligation
}, Symbol.toStringTag, { value: "Module" }));
const platform$2 = {
  "platform": {
    "dict": {
      "title": "Data Dictionary",
      "typeTab": "Dictionary Types",
      "dataTab": "Dictionary Entries",
      "addType": "Add Dictionary",
      "editType": "Edit Dictionary",
      "addData": "Add Entry",
      "editData": "Edit Entry",
      "name": "Dictionary Name",
      "code": "Dictionary Code",
      "type": "Dictionary Type",
      "label": "Display Label",
      "value": "Value",
      "confirmDeleteType": "Are you sure you want to delete this dictionary?",
      "confirmDeleteData": "Are you sure you want to delete this entry?",
      "selectTypeFirst": "Please select a dictionary type first"
    },
    "listConfigurator": {
      "title": "List Configurator",
      "savedToConsole": "List configuration saved to the console",
      "columnsTab": "Columns",
      "searchTab": "Search Criteria",
      "actionsTab": "Action Buttons",
      "configJson": "Configuration JSON",
      "addColumn": "Add Column",
      "newColumn": "New Column",
      "addSearchCondition": "Add Search Criterion",
      "searchCondition": "Search Criterion",
      "addAction": "Add Action",
      "icon": "Icon",
      "label": "Label",
      "fieldName": "Field Name",
      "sampleTitle": "Title",
      "sampleAmount": "Amount"
    },
    "actionType": {
      "primary": "Primary",
      "default": "Default",
      "danger": "Danger",
      "success": "Success"
    },
    "searchType": {
      "input": "Text Input",
      "select": "Dropdown",
      "date": "Date",
      "daterange": "Date Range",
      "number": "Number"
    },
    "fieldType": {
      "input": "Single-line Text",
      "textarea": "Multi-line Text",
      "number": "Number",
      "select": "Dropdown",
      "radio": "Single Choice",
      "checkbox": "Multiple Choice",
      "date": "Date",
      "datetime": "Date & Time",
      "currency": "Amount",
      "switch": "Switch"
    },
    "fieldConfig": {
      "title": "Field Properties",
      "fieldType": "Field Type",
      "fieldName": "Field Name",
      "label": "Label",
      "placeholder": "Placeholder",
      "required": "Required",
      "empty": "Select a field to configure"
    },
    "formCanvas": {
      "emptyTip": "Drag fields here from the left panel"
    },
    "designer": {
      "formName": "Form Name",
      "formCode": "Form Code",
      "fieldComponents": "Field Components",
      "formDesign": "Form Design",
      "emptyCanvas": "Drag fields here from the left panel",
      "fieldProperties": "Field Properties",
      "fieldKey": "Field Key",
      "fieldName": "Field Name",
      "fieldType": "Field Type",
      "placeholderHint": "Placeholder",
      "required": "Required",
      "defaultValue": "Default Value",
      "optionData": "Options",
      "optionsFormat": "Format: label1,value1\nlabel2,value2",
      "selectFieldToConfigure": "Select a field to configure",
      "formPreview": "Form Preview",
      "noFields": "Please add a field first",
      "formNameRequired": "Please enter a form name",
      "atLeastOneField": "Please add at least one field",
      "savedToConsole": "Form configuration saved to the console",
      "copySuffix": " (Copy)"
    },
    "settings": {
      "title": "Settings Center",
      "desc": "Manage platform-level parameters, dictionaries and notification templates in one place — no code changes required.",
      "dictUnavailable": "Dictionary component is unavailable",
      "tabs": {
        "config": "System Parameters",
        "dict": "Data Dictionary",
        "template": "Notification Templates"
      },
      "config": {
        "add": "Add Parameter",
        "edit": "Edit Parameter",
        "group": "Group",
        "allGroups": "All Groups",
        "groupPlaceholder": "Enter or select a group",
        "key": "Parameter Key",
        "name": "Parameter Name",
        "value": "Value",
        "valueType": "Value Type",
        "description": "Description",
        "builtin": "Built-in",
        "typeString": "String",
        "typeNumber": "Number",
        "typeBoolean": "Boolean",
        "typeJson": "JSON",
        "keyRequired": "Parameter key is required",
        "keyInvalid": "Only letters, digits, underscore, dot and hyphen are allowed",
        "keyExists": "Parameter key already exists",
        "nameRequired": "Parameter name is required",
        "valueRequired": "Parameter value is required",
        "numberInvalid": "Value must be a valid number",
        "booleanInvalid": "Value must be true or false",
        "jsonInvalid": "Value must be valid JSON",
        "valuePlaceholder": "Enter parameter value",
        "jsonPlaceholder": "Enter valid JSON",
        "createSuccess": "Parameter created successfully",
        "updateSuccess": "Parameter updated successfully",
        "deleteSuccess": "Parameter deleted successfully",
        "deleteConfirm": "Delete parameter {key}?",
        "builtinCannotDelete": "Built-in parameters cannot be deleted",
        "empty": "No system parameters",
        "loadFailed": "Failed to load system parameters"
      },
      "template": {
        "add": "Add Template",
        "edit": "Edit Template",
        "key": "Template Key",
        "keyPlaceholder": "e.g. approval.created",
        "locale": "Locale",
        "allLocales": "All Locales",
        "titleTemplate": "Title Template",
        "bodyTemplate": "Body Template",
        "titlePlaceholder": "e.g. Approval notification (supports placeholders like businessKey)",
        "bodyPlaceholder": "e.g. Hello businessKey, please review in time (businessKey is a placeholder)",
        "description": "Description",
        "status": "Status",
        "placeholders": "Placeholders",
        "noPlaceholders": "No placeholders used",
        "keyRequired": "Template key is required",
        "titleRequired": "Title template is required",
        "bodyRequired": "Body template is required",
        "localeRequired": "Please select a locale",
        "createSuccess": "Notification template created successfully",
        "updateSuccess": "Notification template updated successfully",
        "deleteSuccess": "Notification template deleted successfully",
        "deleteConfirm": "Delete template {key}?",
        "empty": "No notification templates",
        "loadFailed": "Failed to load notification templates",
        "preview": "Preview",
        "previewVariables": "Preview Variables (JSON)",
        "previewResult": "Rendered Result",
        "variablesInvalid": "Preview variables must be valid JSON",
        "previewFailed": "Failed to render preview"
      }
    }
  }
};
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: platform$2
}, Symbol.toStringTag, { value: "Module" }));
const preferences = {
  "preferences": {
    "title": "Localization Preferences",
    "desc": "Set your interface language, time zone and default currency",
    "language": "Interface language",
    "timezone": "Time zone",
    "defaultCurrency": "Default currency",
    "timezoneTip": "Lists, details and audit timestamps will be shown in this time zone",
    "currencyTip": "Currency pre-selected when creating a new contract",
    "saved": "Preferences saved",
    "saveFailed": "Failed to save preferences"
  }
};
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: preferences
}, Symbol.toStringTag, { value: "Module" }));
const processMapping = {
  "processMapping": {
    "title": "Process Mapping",
    "desc": "Map a business type to a deployed process definition with priority and a default mapping. Administrators can configure which process each business uses directly in the UI, without code changes.",
    "definitions": "Deployed Process Definitions",
    "definitionKey": "Process Definition Key",
    "definitionName": "Name",
    "version": "Version",
    "deployedStatus": "Deployment",
    "active": "Active",
    "suspended": "Suspended",
    "viewXml": "View XML",
    "activate": "Activate",
    "suspend": "Suspend",
    "activateSuccess": "Process definition activated",
    "suspendSuccess": "Process definition suspended",
    "definitionLoadFailed": "Failed to load process definitions",
    "emptyDefinitions": "No deployed process definitions",
    "mappings": "Business Mappings",
    "add": "Add Mapping",
    "edit": "Edit Mapping",
    "bizType": "Business Type",
    "bizTypePlaceholder": "Type identifier declared by the business, e.g. CONTRACT",
    "bizTypeRequired": "Business type is required",
    "name": "Mapping Name",
    "namePlaceholder": "Enter mapping name",
    "nameRequired": "Mapping name is required",
    "processDefinition": "Process Definition",
    "processDefinitionRequired": "Please select a process definition",
    "selectProcessDefinition": "Select a deployed process definition",
    "notDeployed": "Not deployed",
    "defaultFlag": "Default Mapping",
    "isDefault": "Default",
    "setDefault": "Set Default",
    "setDefaultSuccess": "Set as the default mapping",
    "defaultConflict": "Only one default mapping is allowed per business type",
    "priority": "Priority",
    "priorityTip": "Smaller value wins",
    "statusUpdateSuccess": "Status updated",
    "createSuccess": "Mapping created successfully",
    "updateSuccess": "Mapping updated successfully",
    "deleteSuccess": "Mapping deleted successfully",
    "deleteConfirm": 'Delete mapping "{name}"?',
    "loadFailed": "Failed to load process mappings",
    "emptyMappings": 'No business mappings yet. Click "Add Mapping" to configure one.',
    "xmlTitle": "BPMN XML Preview",
    "xmlEmpty": "No XML content available"
  }
};
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: processMapping
}, Symbol.toStringTag, { value: "Module" }));
const profile = {
  "profile": {
    "title": "My Profile",
    "desc": "Manage your personal information and account settings",
    "basicInfo": "Basic Information",
    "personalInfo": "Personal Information",
    "editProfile": "Edit Profile",
    "changeAvatar": "Change Avatar",
    "chooseAvatar": "Choose an Avatar",
    "avatarAlt": "Avatar",
    "avatarOptionAlt": "Avatar option",
    "username": "Username",
    "realName": "Full Name",
    "email": "Email",
    "phone": "Mobile Number",
    "mobile": "Mobile",
    "role": "Role",
    "department": "Department",
    "defaultDepartment": "R&D Department",
    "securitySettings": "Security Settings",
    "loginPassword": "Sign-in Password",
    "loginPasswordDesc": "Change your password regularly to keep your account secure",
    "changePasswordBtn": "Change Password",
    "bindPhone": "Linked Mobile",
    "boundPhone": "Linked: {phone}",
    "notBound": "Not linked",
    "modify": "Change",
    "logoutSection": "Sign Out",
    "logoutDesc": "Sign out of your account securely",
    "workStats": "Work Statistics",
    "pendingApproval": "Pending Approval",
    "approved": "Approved",
    "myCreated": "Created by Me",
    "recentOperations": "Recent Activity",
    "noOperations": "No recent activity",
    "saveSuccess": "Saved successfully",
    "changePasswordInProgress": "Password change is under development",
    "changePhoneInProgress": "Mobile number change is under development",
    "confirmLogout": "Are you sure you want to sign out?",
    "tabInfo": "Basic Information",
    "tabPassword": "Change Password",
    "tabLogs": "Sign-in History",
    "changePasswordTitle": "Change Password",
    "currentPassword": "Current Password",
    "newPassword": "New Password",
    "confirmPassword": "Confirm Password",
    "placeholderCurrentPassword": "Enter your current password",
    "placeholderNewPassword": "Enter your new password",
    "placeholderConfirmPassword": "Re-enter your new password",
    "confirmChange": "Update Password",
    "loginTime": "Sign-in Time",
    "ipAddress": "IP Address",
    "loginLocation": "Location",
    "device": "Device",
    "browser": "Browser",
    "success": "Success",
    "failed": "Failed",
    "personalSettings": "Personal Settings",
    "uiTheme": "Interface Theme",
    "uiThemeDesc": "Choose your preferred appearance",
    "lightMode": "Light Mode",
    "darkMode": "Dark Mode",
    "uiLanguage": "Interface Language",
    "uiLanguageDesc": "Choose the display language",
    "langZhCN": "Chinese (Simplified)",
    "langZhTW": "Chinese (Traditional)",
    "langEnUS": "English",
    "messageNotify": "Message Notifications",
    "messageNotifyDesc": "Receive system message notifications",
    "emailNotify": "Email Notifications",
    "emailNotifyDesc": "Receive notifications by email",
    "roleAdmin": "Administrator",
    "roleLegal": "Legal",
    "roleBusiness": "Business",
    "roleOperator": "Operator",
    "roleUser": "Standard User",
    "roleDemo": "Preview User",
    "roleDefault": "User",
    "passwordMismatch": "The two passwords do not match",
    "oldPasswordRequired": "Please enter your current password",
    "newPasswordRequired": "Please enter your new password",
    "passwordLength": "Password must be 6-20 characters",
    "confirmPasswordRequired": "Please re-enter your new password",
    "passwordChanged": "Password changed successfully. Please sign in again.",
    "passwordChangeFailed": "Failed to change password",
    "themeUpdated": "Theme settings updated",
    "languageChanged": "Language switched",
    "activityCreated": 'Created contract "Software Development Services Agreement"',
    "activityApproved": "Approved purchase contract",
    "activityUploaded": "Uploaded contract attachment",
    "timeTwoHoursAgo": "2 hours ago",
    "timeYesterday": "Yesterday",
    "timeThreeDaysAgo": "3 days ago",
    "locationShanghai": "Shanghai, China",
    "locationBeijing": "Beijing, China",
    "locationShenzhen": "Shenzhen, China",
    "browserWechat": "WeChat Browser"
  }
};
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: profile
}, Symbol.toStringTag, { value: "Module" }));
const renewal = {
  renewal: {
    tab: "Renewal",
    title: "Renewal",
    add: "Add Renewal",
    edit: "Edit Renewal",
    empty: "No renewal info yet",
    loading: "Loading...",
    execute: "Execute Renewal",
    column: {
      renewalType: "Renewal Type",
      expiryDate: "Contract Expiry",
      remindDaysBefore: "Remind Days",
      status: "Status",
      newExpiryDate: "New Expiry",
      actions: "Actions"
    },
    type: {
      AUTO: "Auto Renew",
      MANUAL: "Manual Renew",
      NONE: "No Renewal"
    },
    status: {
      PENDING: "Pending",
      IN_PROGRESS: "Negotiating",
      RENEWED: "Renewed",
      EXPIRED: "Expired",
      NOT_RENEWING: "Not Renewing"
    },
    form: {
      renewalType: "Renewal Type",
      expiryDate: "Contract Expiry",
      remindDaysBefore: "Remind Days Before",
      status: "Renewal Status",
      newExpiryDate: "New Expiry",
      remark: "Remark",
      remarkPlaceholder: "Enter remark"
    },
    execute: {
      title: "Execute Renewal",
      newExpiryDate: "New Expiry",
      remark: "Remark",
      remarkPlaceholder: "Enter renewal note",
      confirm: "Confirm Renewal",
      confirmText: "Execute the renewal? This updates the new expiry date and records history.",
      success: "Renewal executed",
      required: "Please select the new expiry date",
      afterCurrent: "New expiry date must be later than the current expiry date"
    },
    history: {
      title: "Renewal History",
      action: "Action",
      oldExpiryDate: "Old Expiry",
      newExpiryDate: "New Expiry",
      remark: "Remark",
      operatedAt: "Operated At",
      empty: "No renewal history"
    },
    action: {
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      cancel: "Cancel"
    },
    message: {
      created: "Renewal created",
      updated: "Renewal updated",
      deleted: "Renewal deleted",
      required: "Please fill in required fields",
      operationFailed: "Operation failed, please retry"
    },
    stats: {
      pending: "Pending",
      upcoming: "Upcoming",
      renewed: "Renewed",
      expired: "Expired"
    }
  }
};
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: renewal
}, Symbol.toStringTag, { value: "Module" }));
const report = {
  "reports": {
    "title": "Reports Center",
    "desc": "Contract Statistics and Analysis",
    "totalContracts": "Total Contracts",
    "totalAmount": "Total Amount",
    "pendingCount": "Pending Approval",
    "expiringCount": "Expiring Soon",
    "dateRange": "Date Range",
    "startDate": "Start Date",
    "endDate": "End Date",
    "thisWeek": "This Week",
    "thisMonth": "This Month",
    "thisQuarter": "This Quarter",
    "thisYear": "This Year",
    "all": "All",
    "lastWeek": "Last Week",
    "lastMonth": "Last Month",
    "lastQuarter": "Last Quarter",
    "statusDistribution": "Contract Status Distribution",
    "typeDistribution": "Contract Type Distribution",
    "trend": "Contract Trend",
    "departmentStats": "Department Statistics",
    "departmentStatistics": "Department Contract Count",
    "approvalEfficiency": "Approval Efficiency Analysis",
    "avgApprovalTime": "Avg. Approval Time",
    "todayApproved": "Today Approved",
    "weekApproved": "Week Approved",
    "approvalRate": "Approval Rate",
    "export": "Export Report",
    "exportSuccess": "Report exported successfully",
    "exportError": "Report export failed",
    "fetchError": "Failed to fetch data",
    "status": {
      "completed": "Completed",
      "pending": "Pending",
      "reviewing": "Reviewing",
      "draft": "Draft",
      "rejected": "Rejected"
    },
    "type": {
      "purchase": "Purchase Contract",
      "service": "Service Contract",
      "rent": "Rent Contract",
      "labor": "Labor Contract",
      "other": "Other"
    },
    "chart": {
      "months": {
        "m1": "Jan",
        "m2": "Feb",
        "m3": "Mar",
        "m4": "Apr",
        "m5": "May",
        "m6": "Jun",
        "m7": "Jul",
        "m8": "Aug",
        "m9": "Sep",
        "m10": "Oct",
        "m11": "Nov",
        "m12": "Dec"
      }
    },
    "dashboard": {
      "designReport": "Design Report",
      "days": "{days} days"
    },
    "designer": {
      "back": "Back",
      "preview": "Preview",
      "save": "Save",
      "chartComponents": "Chart Components",
      "dataSource": "Data Source",
      "selectDataSource": "Select a data source",
      "reportName": "Report Name",
      "reportNamePlaceholder": "Enter report name",
      "untitledReport": "Untitled Report",
      "newReport": "New Report",
      "chartConfig": "Chart Settings",
      "reportProperties": "Report Properties",
      "chartTitle": "Chart Title",
      "chartTitlePlaceholder": "Enter chart title",
      "chartType": "Chart Type",
      "dataField": "Data Field",
      "selectDataField": "Select a data field",
      "labelField": "Label Field",
      "selectLabelField": "Select a label field",
      "refreshData": "Refresh Data",
      "refreshSuccess": "Data refreshed successfully",
      "refreshError": "Failed to refresh data",
      "createdAt": "Created At",
      "availableDataSources": "Available Data Sources",
      "previewTitle": "Report Preview",
      "editChart": "Edit Chart",
      "addChart": "Add Chart",
      "cancel": "Cancel",
      "confirm": "Confirm",
      "clickToConfigure": "Click to configure a data source",
      "dragHint": "Drag chart components here from the left panel",
      "supportedCharts": "Supports bar, line, and pie charts",
      "unknown": "Unknown",
      "deleteConfirm": "Are you sure you want to delete this chart?",
      "tip": "Notice",
      "deleteSuccess": "Deleted successfully",
      "addChartFirst": "Please add a chart component first",
      "reportNameRequired": "Please enter a report name",
      "saveSuccess": "Saved successfully",
      "saveError": "Failed to save",
      "chartTypes": {
        "bar": "Bar Chart",
        "line": "Line Chart",
        "pie": "Pie Chart"
      },
      "dataSourceNames": {
        "contractStatus": "Contract Status Distribution",
        "contractType": "Contract Type Distribution",
        "contractTrend": "Contract Trend",
        "departmentStat": "Department Statistics",
        "contractAmount": "Contract Amount Statistics"
      },
      "dataSourceDesc": {
        "contractStatus": "Contract count by status",
        "contractType": "Contract count by type",
        "contractTrend": "Monthly contract volume trend",
        "departmentStat": "Contract count by department",
        "contractAmount": "Contract amount statistics"
      },
      "field": {
        "status": "Status",
        "count": "Count",
        "type": "Type",
        "month": "Month",
        "department": "Department",
        "amount": "Amount"
      }
    }
  }
};
const __vite_glob_0_19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: report
}, Symbol.toStringTag, { value: "Module" }));
const reportCurrency = {
  "reports": {
    "currencyBreakdown": "Amount by Currency",
    "currencyBreakdownTip": "Different currencies are never summed; each is shown separately",
    "contractCountShort": "{count} contracts",
    "currencyNoData": "No amount data"
  }
};
const __vite_glob_0_20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: reportCurrency
}, Symbol.toStringTag, { value: "Module" }));
const system = {
  "system": {
    "user": "User Management",
    "role": "Role Management",
    "department": "Department Management",
    "config": {
      "title": "System Configuration",
      "desc": "System parameters",
      "general": "General Settings",
      "security": "Security Settings",
      "notification": "Notification Settings",
      "pageDesc": "Manage global system settings and parameters",
      "saveConfig": "Save Configuration",
      "saveSuccess": "Configuration saved successfully",
      "resetSuccess": "Configuration has been reset",
      "on": "On",
      "off": "Off",
      "unitMinutes": "minutes",
      "unitChars": "characters",
      "unitDays": "days",
      "maintenance": "System Maintenance",
      "tab": {
        "ai": "AI Service",
        "approval": "Approval Rules",
        "file": "File Storage"
      },
      "theme": {
        "title": "Theme Settings",
        "desc": "Customize the system appearance and display",
        "interfaceTheme": "Interface Theme",
        "light": "Light",
        "dark": "Dark",
        "auto": "Follow System",
        "primaryColor": "Primary Color",
        "sidebar": "Sidebar",
        "collapse": "Collapse",
        "expand": "Expand",
        "colorBlue": "Blue",
        "colorCyan": "Cyan",
        "colorGreen": "Green",
        "colorOrange": "Orange",
        "colorRed": "Red",
        "colorPurple": "Purple"
      },
      "locale": {
        "title": "Language & Region",
        "desc": "Configure the interface language and localization options",
        "interfaceLanguage": "Interface Language",
        "zhCN": "Chinese (Simplified)",
        "zhTW": "Chinese (Traditional)",
        "timezone": "Time Zone",
        "tzShanghai": "China Standard Time (UTC+8)",
        "tzTokyo": "Japan Standard Time (UTC+9)",
        "tzNewYork": "US Eastern Time (UTC-5)",
        "dateFormat": "Date Format",
        "switchedZh": "Language switched to Chinese",
        "switchedEn": "Language switched to English"
      },
      "loginSecurity": {
        "title": "Login Security",
        "desc": "Control user sign-in and session management",
        "sessionTimeout": "Session Timeout",
        "passwordMinLength": "Minimum Password Length",
        "passwordComplexity": "Password Complexity",
        "loginLock": "Account Lockout",
        "loginLockHint": "Account is locked after 5 consecutive failed sign-in attempts",
        "forcePasswordReset": "Force Password Reset",
        "forcePasswordResetHint": "Password must be reset after 90 days"
      },
      "permissionControl": {
        "title": "Access Control",
        "desc": "Configure user permissions and access control policies",
        "defaultRole": "Default User Role",
        "roleUser": "Standard User",
        "roleOperator": "Operator",
        "roleAdmin": "Administrator",
        "ipWhitelist": "IP Allowlist",
        "twoFactor": "Two-Factor Authentication",
        "auditLog": "Audit Log"
      },
      "notificationSettings": {
        "title": "Notifications",
        "desc": "Configure how system notifications are delivered",
        "inApp": "In-App Messages",
        "email": "Email Notifications",
        "sms": "SMS Notifications",
        "approvalReminder": "Approval Reminders",
        "contractExpiry": "Contract Expiry Reminders"
      },
      "mail": {
        "title": "Email Settings",
        "desc": "Configure the mail server and delivery parameters",
        "smtpHost": "SMTP Server",
        "smtpPort": "SMTP Port",
        "smtpFrom": "Sender Address",
        "username": "Username",
        "usernamePlaceholder": "SMTP username",
        "password": "Password",
        "passwordPlaceholder": "SMTP password",
        "testEmail": "Send Test Email",
        "incomplete": "Please complete the email configuration",
        "testSent": "Test email sent. Please check your inbox."
      },
      "systemParams": {
        "title": "System Parameters",
        "desc": "Configure system runtime parameters",
        "systemName": "System Name",
        "systemNamePlaceholder": "Contract Management System",
        "maxUploadSize": "Maximum Upload Size",
        "dataRetentionDays": "Data Retention Period",
        "debugMode": "Enable Debug Mode"
      },
      "systemInfo": {
        "title": "System Information",
        "desc": "View the system version and runtime status",
        "version": "System Version",
        "buildTime": "Build Time",
        "frontend": "Frontend Framework",
        "nodeVersion": "Node Version",
        "serverStatus": "Server Status",
        "running": "Running normally",
        "lastUpdated": "Last Updated"
      },
      "ai": {
        "apiUrl": "AI Service URL",
        "apiUrlTip": "URL of an Ollama or other OpenAI-compatible AI service",
        "apiKey": "API Key",
        "defaultModel": "Default Model",
        "timeout": "Timeout (seconds)",
        "save": "Save Configuration"
      },
      "approval": {
        "timeoutHours": "Approval Timeout (hours)",
        "timeoutHoursTip": "A reminder is sent when a task remains unprocessed beyond this time",
        "reminderInterval": "Reminder Interval (hours)",
        "reminderIntervalTip": "Interval between reminder notifications",
        "maxRejectCount": "Maximum Rejections",
        "rejectAction": "Post-Rejection Action",
        "rejectActionBackToDraft": "Return to Draft",
        "rejectActionBackToApplicant": "Return to Applicant",
        "save": "Save Configuration"
      },
      "file": {
        "maxSize": "Maximum File Size (MB)",
        "allowedTypes": "Allowed File Types",
        "allowedTypesTip": "Separate multiple types with commas, e.g. doc,docx,pdf,jpg,png",
        "storagePath": "Storage Path",
        "storagePathTip": "Server path where files are stored",
        "save": "Save Configuration"
      }
    },
    "logs": {
      "title": "Operation Logs",
      "desc": "View system operation records",
      "operation": "Operation",
      "operator": "Operator",
      "ip": "IP Address",
      "time": "Time",
      "module": "Module",
      "pageDesc": "View system operation records and audit logs",
      "exportLog": "Export Logs",
      "totalLogs": "Total Logs",
      "todayLogs": "Today's Logs",
      "errorLogs": "Error Logs",
      "searchPlaceholder": "Search by operator or operation content...",
      "allModules": "All Modules",
      "moduleContract": "Contract Management",
      "moduleTemplate": "Template Management",
      "moduleApproval": "Approval Management",
      "moduleSystem": "System Management",
      "moduleAuth": "Authentication",
      "allActions": "All Actions",
      "actionCreate": "Create",
      "actionEdit": "Edit",
      "actionDelete": "Delete",
      "actionApprove": "Approve",
      "actionLogin": "Sign In",
      "actionLogout": "Sign Out",
      "actionExport": "Export",
      "actionImport": "Import",
      "allStatus": "All Statuses",
      "statusSuccess": "Success",
      "statusFailed": "Failed",
      "actionType": "Action Type",
      "content": "Details",
      "noExportData": "No data available to export",
      "exportFileName": "operation-logs_{date}.csv",
      "exportSuccess": "Successfully exported {count} log records"
    },
    "theme": "Theme",
    "title": "System Management",
    "desc": "Configure system parameters",
    "users": {
      "title": "User Management",
      "desc": "Manage system user accounts",
      "add": "Add User",
      "edit": "Edit User",
      "username": "Username",
      "realName": "Name",
      "email": "Email",
      "phone": "Phone",
      "department": "Department",
      "role": "Role",
      "status": "Status",
      "enabled": "Enabled",
      "disabled": "Disabled",
      "createTime": "Created At",
      "user": "User",
      "totalUsers": "Total Users",
      "activeUsers": "Active Users",
      "disabledUsers": "Disabled Users",
      "admins": "Administrators",
      "searchPlaceholder": "Search by username, name, or email...",
      "mobile": "Mobile",
      "usernamePlaceholder": "Please enter a username",
      "realNamePlaceholder": "Please enter a name",
      "emailPlaceholder": "Please enter an email address",
      "mobilePlaceholder": "Please enter a mobile number",
      "usernameRequired": "Please enter a username",
      "realNameRequired": "Please enter a name",
      "emailInvalid": "Please enter a valid email address",
      "totalRecords": "{total} records in total",
      "deleteConfirm": 'Delete user "{name}"?'
    },
    "roles": {
      "title": "Role Management",
      "desc": "Manage system roles",
      "add": "Add Role",
      "edit": "Edit Role",
      "name": "Role Name",
      "code": "Role Code",
      "description": "Description",
      "permissions": "Permissions",
      "users": "Users",
      "pageDesc": "Manage roles and permission configuration",
      "totalRoles": "Total Roles",
      "activeRoles": "Active Roles",
      "userCountLabel": "Users",
      "userCount": "User Count",
      "namePlaceholder": "Please enter a role name",
      "codePlaceholder": "Please enter a role code",
      "descriptionPlaceholder": "Please enter a description",
      "currentRole": "Current role: {name}",
      "permView": "View",
      "permCreate": "Create",
      "permUpdate": "Edit",
      "permDelete": "Delete",
      "deleteConfirm": 'Delete role "{name}"?',
      "fillRequired": "Please complete the required fields",
      "loadPermissionsFailed": "Failed to load permission data",
      "permissionSaveSuccess": "Permissions saved successfully",
      "permissionSaveFailed": "Failed to save permissions",
      "dataScope": {
        "all": "All Data",
        "dept": "Own Department",
        "deptAndChildren": "Own Department and Sub-departments",
        "self": "Own Data Only",
        "custom": "Custom Departments"
      }
    },
    "rolePermissions": {
      "title": "Permission Assignment - {role}",
      "menuPermissions": "Menu Permissions",
      "buttonPermissions": "Button Permissions",
      "dataScope": "Data Scope",
      "specifyDepartments": "Specify Departments",
      "saveSuccess": "Permissions assigned successfully"
    },
    "departments": {
      "title": "Department Management",
      "desc": "Organization structure management",
      "add": "Add Department",
      "edit": "Edit Department",
      "name": "Department Name",
      "code": "Department Code",
      "parent": "Parent Department",
      "manager": "Manager",
      "order": "Order",
      "pageDesc": "Manage the company organization structure and department information",
      "orgStructure": "Organization Structure",
      "peopleCount": "{count} people",
      "addChild": "Add Sub-department",
      "leader": "Department Head",
      "memberCount": "Members",
      "phone": "Contact Phone",
      "members": "Department Members",
      "addMember": "Add Member",
      "selectHint": "Select a department to view details",
      "namePlaceholder": "Please enter a department name",
      "codePlaceholder": "Please enter a department code",
      "parentPlaceholder": "Please select a parent department",
      "leaderPlaceholder": "Please enter the department head",
      "phonePlaceholder": "Please enter a contact phone number",
      "descriptionPlaceholder": "Please enter a description",
      "deleteChildrenFirst": "Please delete the sub-departments first",
      "deleteConfirm": 'Delete department "{name}"? This action cannot be undone.',
      "nameCodeRequired": "Please enter the department name and code",
      "selectDeptFirst": "Please select a department first",
      "addMemberDev": "The add member feature is under development",
      "memberRemoved": "Member {name} has been removed"
    },
    "menus": {
      "title": "Menu Management",
      "desc": "Configure system menus",
      "pageDesc": "Manage the system menu structure and permissions",
      "addRoot": "Add Root Menu",
      "name": "Menu Name",
      "type": "Menu Type",
      "typePage": "Page",
      "typeButton": "Button",
      "routePath": "Route Path",
      "componentPath": "Component Path",
      "moveUp": "Move Up",
      "moveDown": "Move Down",
      "addChild": "Add Sub-menu",
      "add": "Add Menu",
      "edit": "Edit Menu",
      "parent": "Parent Menu",
      "parentPlaceholder": "Please select a parent menu",
      "namePlaceholder": "Please enter a menu name",
      "pathPlaceholder": "Please enter the route path, e.g. /system/users",
      "componentPlaceholder": "Please enter the component path, e.g. system/users",
      "permission": "Permission Code",
      "permissionPlaceholder": "Please enter the permission code, e.g. system:user:add",
      "icon": "Icon",
      "iconPlaceholder": "Click to select an icon",
      "selectIcon": "Select Icon",
      "currentMenu": "Current menu: {name}",
      "permissionCode": "Permission Code",
      "permView": "View",
      "permAdd": "Create",
      "permEdit": "Edit",
      "permDelete": "Delete",
      "permExport": "Export",
      "nameRequired": "Please enter a menu name",
      "pathRequired": "Please enter the route path",
      "permissionRequired": "Please enter the permission code",
      "deleteConfirm": 'Delete menu "{name}"?',
      "deleteConfirmWithChildren": 'Delete menu "{name}"? This menu has sub-menus, which will also be deleted.',
      "enabledMsg": "Menu enabled",
      "disabledMsg": "Menu disabled",
      "movedUp": 'Menu "{name}" moved up',
      "movedDown": 'Menu "{name}" moved down',
      "selectPermissionRequired": "Please select at least one permission",
      "permissionSaveSuccess": "Permission configuration saved successfully",
      "pathRequiredPage": "A route path is required for page-type menus",
      "permissionRequiredButton": "A permission code is required for button-type menus"
    },
    "permissions": {
      "title": "Permission Management",
      "pageDesc": "Configure role menu permissions, user role assignments, and menu permission assignments",
      "tabRoleMenu": "Role Menu Permissions",
      "tabUserRole": "User Role Assignment",
      "tabMenuPermission": "Menu Permission Assignment",
      "roleList": "Roles",
      "roleMenuTitle": "{name} - Menu Permissions",
      "selectRole": "Please select a role",
      "saveConfig": "Save Configuration",
      "permView": "View",
      "permCreate": "Create",
      "permUpdate": "Edit",
      "permDelete": "Delete",
      "selectRoleHint": "Select a role on the left to configure permissions",
      "searchUserPlaceholder": "Search by user name or username",
      "userRoleTitle": "{name} - Role Assignment",
      "selectUser": "Please select a user",
      "saveAssignment": "Save Assignment",
      "selectUserHint": "Select a user on the left to assign roles",
      "menuList": "Menus",
      "typePage": "Page",
      "typeButton": "Button",
      "menuPermissionTitle": "{name} - Permission Configuration",
      "selectMenu": "Please select a menu",
      "menuName": "Menu Name",
      "menuType": "Menu Type",
      "routePath": "Route Path",
      "componentPath": "Component Path",
      "permissionCode": "Permission Code",
      "rolePermissions": "Role Permissions",
      "role": "Role",
      "permission": "Permission",
      "noPermission": "No permissions",
      "selectMenuHint": "Select a menu on the left to view and configure permissions",
      "editRolePermission": "Edit Role Permissions",
      "saveRoleMenusSuccess": "Permission configuration saved successfully",
      "saveUserRolesSuccess": "User role assignment saved successfully",
      "rolePermissionUpdated": "Role permissions updated successfully"
    },
    "posts": {
      "title": "Position Management",
      "add": "Add Position",
      "name": "Position Name",
      "code": "Position Code",
      "addDev": "The add position feature is under development",
      "editDev": "The edit position feature is under development",
      "deleteConfirm": "Delete this position?"
    }
  },
  "dept": {
    "tech": "R&D Department",
    "legal": "Legal Department",
    "finance": "Finance Department",
    "hr": "HR Department",
    "marketing": "Marketing Department"
  },
  "role": {
    "admin": "System Administrator",
    "user": "Standard User",
    "legal": "Legal Counsel",
    "manager": "Department Manager"
  }
};
const __vite_glob_0_21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: system
}, Symbol.toStringTag, { value: "Module" }));
const template = {
  "template": {
    "title": "Contract Templates",
    "listTitle": "Contract Templates",
    "listDesc": "Manage company standard contract templates",
    "createNew": "Create Template",
    "editTitle": "Edit Template",
    "search": "Search templates...",
    "filterCategory": "All Categories",
    "categories": {
      "all": "All Categories",
      "purchase": "Purchase Contract",
      "service": "Service Contract",
      "rental": "Rental Contract",
      "labor": "Labor Contract",
      "other": "Other Contract"
    },
    "form": {
      "name": "Template Name",
      "namePlaceholder": "Enter template name",
      "category": "Category",
      "categoryPlaceholder": "Select a category",
      "description": "Description",
      "descriptionPlaceholder": "Enter template description",
      "content": "Content",
      "contentPlaceholder": "Enter template content...",
      "contentExample": "Enter template content...\nExample:\n{'{{'}project_name{'}}'} Software Development Contract\n\nParty A (Client): {'{{'}party_a{'}}'}\nParty B (Contractor): {'{{'}party_b{'}}'}\n\n1. Project Scope\nThe subject matter of this Contract is the development work commissioned by Party A to Party B with respect to {'{{'}project_name{'}}'}...\n\n2. Contract Amount\nThe total contract amount is RMB {'{{'}amount{'}}'} in words...",
      "contentTip": "Use the {'{{'}variable{'}}'} format to define variables",
      "basicInfo": "Basic Information",
      "variables": "Template Variables",
      "addVariable": "Add Variable",
      "varName": "Variable Name",
      "varNamePlaceholder": "e.g. {'{{'}party_a{'}}'}",
      "varLabel": "Display Name",
      "varLabelPlaceholder": "e.g. Party A Name",
      "varType": "Type",
      "varDefault": "Default Value",
      "varDefaultPlaceholder": "Default value (optional)",
      "varAction": "Actions",
      "noVariables": "No variables defined",
      "noVariablesTip": `Click "Add Variable" or use the {'{{'}variable{'}}'} format directly in the content`,
      "varTypes": {
        "text": "Text",
        "number": "Number",
        "date": "Date",
        "amount": "Amount"
      },
      "attachment": "Template Attachment",
      "attachmentTip": "Upload a Word template file for users to download",
      "uploadPlaceholder": "Click or drag to upload a Word file",
      "uploadFormat": "Supports .docx and .doc formats",
      "publishSettings": "Publish Settings",
      "saveDraft": "Save Draft",
      "savePublish": "Save & Publish",
      "status": "Template Status",
      "draft": "Draft",
      "published": "Published"
    },
    "detail": {
      "preview": "Template Preview",
      "noContent": "No Content Preview",
      "noContentTip": "Please download the template file to view the full content",
      "showPreview": "Fill Variables to Preview",
      "hidePreview": "Close Preview",
      "fillVariables": "Fill in Variables to Generate a Preview",
      "refreshPreview": "Refresh Preview",
      "attachment": "Attachment",
      "noAttachment": "No Attachment",
      "templateVariables": "Template Variables",
      "noVariables": "No Variables",
      "varTip": "Required when creating a contract",
      "operationLog": "Activity Log",
      "download": "Download Template",
      "useTemplate": "Create Contract from Template",
      "updatedAt": "Updated at"
    },
    "actions": {
      "view": "View",
      "edit": "Edit",
      "delete": "Delete",
      "use": "Use Template"
    },
    "messages": {
      "createSuccess": "Template created successfully",
      "updateSuccess": "Template updated successfully",
      "deleteSuccess": "Template deleted successfully",
      "deleteConfirm": 'Are you sure you want to delete the template "{name}"?',
      "useConfirm": 'Are you sure you want to create a contract from "{name}"?',
      "saveDraft": "Draft saved successfully",
      "publishSuccess": "Template saved and published successfully",
      "fileUploadSuccess": "File uploaded successfully",
      "invalidFile": "Please upload a Word file",
      "nameRequired": "Please enter the template name",
      "categoryRequired": "Please select a template category"
    },
    "empty": {
      "title": "No Templates",
      "desc": "Create your first template"
    },
    "samples": {
      "varLabels": {
        "projectName": "Project Name",
        "partyA": "Party A Name",
        "partyB": "Party B Name",
        "amount": "Contract Amount",
        "amountChinese": "Amount in Words",
        "startDate": "Start Date",
        "endDate": "End Date"
      },
      "defaults": {
        "projectName": "XX System"
      },
      "list": {
        "swDevName": "Software Development Services Contract",
        "swDevDesc": "Service contract template for software development projects",
        "officePurchaseName": "Office Equipment Purchase Contract",
        "officePurchaseDesc": "Contract template for office equipment procurement",
        "officeRentalName": "Office Lease Contract",
        "officeRentalDesc": "Contract template for office space leasing",
        "laborName": "Employment Contract Template",
        "laborDesc": "Employment contract template for new employee onboarding",
        "frameworkName": "Procurement Framework Agreement",
        "frameworkDesc": "Framework agreement for long-term procurement cooperation",
        "consultingName": "Consulting Services Contract",
        "consultingDesc": "Contract template for consulting services"
      },
      "edit": {
        "name": "Software Development Services Contract",
        "description": "Service contract template for software development projects",
        "content": "{'{{'}project_name{'}}'} Software Development Contract\n\nParty A (Client): {'{{'}party_a{'}}'}\nParty B (Contractor): {'{{'}party_b{'}}'}\n\n1. Project Scope\nThe subject matter of this Contract is the development work commissioned by Party A to Party B with respect to {'{{'}project_name{'}}'}."
      },
      "detail": {
        "name": "Software Development Services Contract",
        "description": "Service contract template for software development projects, covering project scope, deliverables, payment terms and other clauses",
        "content": "<h3>Chapter 1 Project Scope</h3><p>The subject matter of this Contract is the software system development commissioned by Party A to Party B, including requirements analysis, system design, coding, testing and deployment.</p><h3>Chapter 2 Contract Amount</h3><p>The total contract amount is RMB <strong>{'{{'}amount{'}}'}</strong> (in words: <strong>{'{{'}amount_chinese{'}}'}</strong>).</p><h3>Chapter 3 Payment Terms</h3><p>Party A shall pay Party B in three installments:</p><p>1. Within 5 business days after the Contract is signed, 30% of the contract amount as an advance payment;</p><p>2. Within 5 business days after the system goes live and passes acceptance, 50% of the contract amount;</p><p>3. Within 5 business days after the warranty period expires, the remaining 20%.</p><h3>Chapter 4 Rights and Obligations of Both Parties</h3><p><strong>Party A's rights and obligations:</strong></p><p>1. Pay the contract amount on time;</p><p>2. Cooperate with Party B in requirements confirmation and acceptance;</p><p>3. Provide necessary project coordinators.</p><p><strong>Party B's rights and obligations:</strong></p><p>1. Complete the software development work as agreed in the Contract;</p><p>2. Ensure that software quality meets industry standards;</p><p>3. Provide necessary technical documentation and training.</p>",
        "fileName": "Software Development Services Contract Template.docx",
        "logCreate": "Template created",
        "logUpload": "Attachment uploaded",
        "logUpdate": "Content updated",
        "logUserZhang": "Zhang San, Legal Department",
        "logUserLi": "Li Si, Legal Department"
      }
    }
  }
};
const __vite_glob_0_22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: template
}, Symbol.toStringTag, { value: "Module" }));
const templateMgmt = {
  templateMgmt: {
    title: "Template Management",
    desc: "Maintain master templates and locale variants: at most one enabled variant per locale, view and roll back history, and fall back to the master baseline when no enabled variant matches.",
    addMaster: "New master template",
    editMaster: "Edit master template",
    deleteMaster: "Delete master template",
    addVariant: "New variant",
    editVariant: "Edit variant",
    deleteVariant: "Delete variant",
    history: "History",
    refresh: "Refresh",
    search: "Search",
    reset: "Reset",
    confirm: "OK",
    cancel: "Cancel",
    close: "Close",
    keywordPlaceholder: "Search code / name / category",
    code: "Template code",
    codePlaceholder: "e.g. TPL-NDA-STD",
    name: "Template name",
    namePlaceholder: "Enter template name",
    category: "Category",
    categoryPlaceholder: "Optional, e.g. NDA",
    baselineTitle: "Baseline title",
    baselineContent: "Baseline content",
    baselineVersion: "Baseline version",
    version: "Version",
    status: "Status",
    remark: "Remark",
    enabled: "Enabled",
    disabled: "Disabled",
    draft: "Draft",
    all: "All",
    locale: "Locale",
    variantTitle: "Variant title",
    variantContent: "Variant content",
    variantTitlePlaceholder: "Enter the title for this locale",
    variantContentPlaceholder: "Enter the content for this locale",
    changeNote: "Change note",
    changeNotePlaceholder: "Optional, describe this change",
    updateTime: "Updated at",
    actions: "Actions",
    mastersEmpty: "No master templates",
    variantsTitle: "Locale variants",
    variantsEmpty: "No variants for this master template",
    selectMasterHint: "Select a master template on the left first",
    enable: "Enable",
    disable: "Disable",
    setDraft: "Set as draft",
    resolverTitle: "Resolve preview",
    resolverDesc: "Pick a locale to see which content is finally used; if no enabled variant exists it falls back to the master baseline.",
    resolverAction: "Resolve",
    resolverLocale: "Target locale",
    resolverSource: "Content source",
    resolverSourceVariant: "Locale variant",
    resolverSourceBaseline: "Master baseline",
    resolverFallbackYes: "No enabled variant for this locale, fell back to the master baseline",
    resolverFallbackNo: "Matched an enabled variant for this locale",
    resolverContent: "Final content",
    resolverVersion: "Content version",
    historyTitle: "Version history",
    historyEmpty: "No version history",
    historyVersion: "Version",
    historyChangeType: "Change type",
    historyChangeNote: "Change note",
    historyOperatedBy: "Operator",
    historyOperatedTime: "Operated at",
    historyView: "View",
    historyRollback: "Roll back",
    historyContentTitle: "Version content",
    historyCurrent: "Current",
    historyRollbackConfirm: "Roll back to version v{version}? This creates a new version; history records are never modified.",
    validation: {
      codeRequired: "Template code is required",
      nameRequired: "Template name is required",
      localeRequired: "Locale is required",
      titleRequired: "Variant title is required",
      contentRequired: "Variant content is required"
    },
    message: {
      createMasterSuccess: "Master template created",
      updateMasterSuccess: "Master template updated",
      deleteMasterSuccess: "Master template deleted",
      masterStatusSuccess: "Master template status updated",
      createVariantSuccess: "Variant created",
      updateVariantSuccess: "Variant updated",
      deleteVariantSuccess: "Variant deleted",
      variantStatusSuccess: "Variant status updated",
      rollbackSuccess: "Rolled back as a new version",
      deleteMasterConfirm: 'Delete master template "{name}"? All its locale variants will be deleted too.',
      deleteVariantConfirm: 'Delete variant "{name}"?',
      warningTitle: "Notice",
      loadMastersFailed: "Failed to load master templates",
      loadVariantsFailed: "Failed to load locale variants",
      loadHistoryFailed: "Failed to load version history",
      resolveFailed: "Resolve failed",
      selectMasterFirst: "Select a master template first"
    }
  }
};
const __vite_glob_0_23 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: templateMgmt
}, Symbol.toStringTag, { value: "Module" }));
const workflow = {
  "workflow": {
    "title": "Workflow",
    "desc": "Process design and management",
    "designer": "Process Designer",
    "permissions": "Permission Configuration",
    "instances": "Process Instances",
    "nodeTypes": {
      "start": "Start",
      "end": "End",
      "approval": "Approval",
      "condition": "Condition",
      "parallel": "Parallel",
      "startNode": "Start Node",
      "approvalNode": "Approval Node",
      "counterSignNode": "Counter-sign Node",
      "orSignNode": "Or-sign Node",
      "conditionNode": "Condition Node",
      "gatewayNode": "Gateway Node",
      "endNode": "End Node",
      "gateway": "Gateway"
    },
    "messages": {
      "status": "Status",
      "enabled": "Enabled",
      "disabled": "Disabled",
      "edit": "Edit",
      "delete": "Delete",
      "view": "View",
      "copy": "Copy",
      "detail": "Details",
      "pause": "Suspend",
      "terminate": "Terminate",
      "submit": "Submit",
      "cancel": "Cancel",
      "confirm": "Confirm",
      "save": "Save",
      "back": "Back",
      "actions": "Actions",
      "description": "Description",
      "prompt": "Notice",
      "warning": "Warning",
      "notConfigured": "Not configured",
      "saveSuccess": "Saved successfully",
      "addSuccess": "Added successfully",
      "saveFailed": "Failed to save",
      "createSuccess": "Created successfully",
      "deleteSuccess": "Deleted successfully",
      "deleteFailed": "Failed to delete",
      "submitSuccess": "Submitted successfully",
      "submitFailed": "Failed to submit",
      "operationFailed": "Operation failed"
    },
    "sampleUsers": {
      "zhang": "Alex Chen",
      "li": "Brian Lee",
      "wang": "Chris Wang",
      "zhao": "Daniel Zhao"
    },
    "sampleRoles": {
      "deptManager": "Department Manager",
      "financeManager": "Finance Manager",
      "generalManager": "General Manager",
      "legal": "Legal Counsel"
    },
    "manage": {
      "title": "Process Management",
      "createProcess": "New Process",
      "definitions": "Process Definitions",
      "searchDefinitionPlaceholder": "Search by process name or key",
      "processName": "Process Name",
      "processKey": "Process Key",
      "version": "Version",
      "suspended": "Suspended",
      "active": "Active",
      "activate": "Activate",
      "deploymentTime": "Deployed At",
      "suspend": "Suspend",
      "instances": "Process Instances",
      "searchInstancePlaceholder": "Search by process key or business key",
      "instanceId": "Instance ID",
      "businessKey": "Business Key",
      "instanceName": "Instance Name",
      "paused": "Suspended",
      "running": "Running",
      "startTime": "Started At",
      "myTasks": "My Tasks",
      "searchTaskPlaceholder": "Search by task name",
      "taskName": "Task Name",
      "taskDescription": "Task Description",
      "assignee": "Assignee",
      "createTime": "Created At",
      "dueDate": "Due Date",
      "claim": "Claim",
      "handle": "Process",
      "monitor": "Process Monitoring",
      "completed": "Completed",
      "terminated": "Terminated",
      "runningProcesses": "Running Processes",
      "history": "History",
      "searchHistoryPlaceholder": "Search by business key",
      "inProgress": "In Progress",
      "endTime": "Ended At",
      "duration": "Duration",
      "tasks": "Tasks",
      "instanceDetailTitle": "Process Instance Details",
      "processDefinitionId": "Process Definition ID",
      "processVariables": "Process Variables",
      "variableName": "Variable Name",
      "variableValue": "Variable Value",
      "currentTasks": "Current Tasks",
      "completeTaskTitle": "Complete Task",
      "approvalComment": "Approval Comment",
      "approvalCommentPlaceholder": "Enter your approval comment",
      "approvalResult": "Approval Result",
      "approve": "Approve",
      "reject": "Reject",
      "rejected": "Rejected",
      "historyTasksTitle": "Task History",
      "completionStatus": "Completion Status",
      "copyConfirm": "Are you sure you want to copy this process?",
      "copySuccess": "Copied successfully",
      "copyFailed": "Failed to copy",
      "activateSuccess": "Activated successfully",
      "activateFailed": "Failed to activate",
      "suspendSuccess": "Suspended successfully",
      "deleteProcessConfirm": "Are you sure you want to delete this process? This action cannot be undone.",
      "loadDetailFailed": "Failed to load details",
      "pauseSuccess": "Suspended successfully",
      "pauseFailed": "Failed to suspend",
      "terminateConfirm": "Are you sure you want to terminate this process instance?",
      "terminateSuccess": "Terminated successfully",
      "terminateFailed": "Failed to terminate",
      "claimSuccess": "Claimed successfully",
      "claimFailed": "Failed to claim",
      "loadHistoryTasksFailed": "Failed to load task history",
      "durationDaysHours": "{days}d {hours}h",
      "durationHoursMinutes": "{hours}h {minutes}m",
      "durationMinutesSeconds": "{minutes}m {seconds}s",
      "durationSeconds": "{seconds}s"
    },
    "businessFlow": {
      "title": "Business Flow Configuration",
      "alertTitle": "About Business Flow Configuration",
      "alertDesc": "Configure the approval process for each business type here. When a business event triggers approval, the system automatically selects the matching process template based on this configuration.",
      "initDefault": "Initialize Common Businesses",
      "addBusiness": "Add Business",
      "businessKey": "Business Key",
      "businessName": "Business Name",
      "relatedProcess": "Linked Process",
      "processVersion": "Process Version",
      "editTitle": "Edit Business Configuration",
      "addTitle": "Add Business Configuration",
      "businessKeyPlaceholder": "e.g. contract_approval",
      "businessKeyTip": "Unique identifier used when calling from code",
      "businessNamePlaceholder": "e.g. Contract Approval",
      "descriptionPlaceholder": "Business description",
      "selectProcess": "Select a process",
      "selectProcessTip": "Select the approval process for this business",
      "processVariables": "Process Variables",
      "processVariablesPlaceholder": '{"key": "value"} (optional)',
      "processVariablesTip": "Default variables used when the process starts, in JSON format",
      "businessKeyRequired": "Please enter the business key",
      "businessKeyPattern": "Only lowercase letters, digits and underscores are allowed",
      "businessNameRequired": "Please enter the business name",
      "processRequired": "Please select a linked process",
      "initConfirm": "Common business type configurations will be created automatically (existing ones will not be affected). Continue?",
      "initConfirmTitle": "Initialization Confirmation",
      "initSuccess": "Added {count} business type configuration(s)",
      "disable": "Disable",
      "enable": "Enable",
      "disableConfirm": "Are you sure you want to disable this business configuration?",
      "enableConfirm": "Are you sure you want to enable this business configuration?",
      "disableSuccess": "Disabled successfully",
      "enableSuccess": "Enabled successfully",
      "deleteConfirm": "Are you sure you want to delete this business configuration?",
      "defaultTypes": {
        "contractApproval": {
          "name": "Contract Approval",
          "description": "Approval process before a contract is signed"
        },
        "contractTemplateApproval": {
          "name": "Contract Template Approval",
          "description": "Approval process for contract templates"
        },
        "contractRenewalApproval": {
          "name": "Contract Renewal Approval",
          "description": "Approval process for renewing an expiring contract"
        },
        "contractTerminationApproval": {
          "name": "Contract Termination Approval",
          "description": "Approval process for early contract termination"
        },
        "purchaseApproval": {
          "name": "Purchase Approval",
          "description": "Approval process for purchase requests"
        },
        "paymentApproval": {
          "name": "Payment Approval",
          "description": "Approval process for payment requests"
        },
        "expenseApproval": {
          "name": "Expense Reimbursement Approval",
          "description": "Approval process for expense reimbursement requests"
        },
        "leaveApproval": {
          "name": "Leave Approval",
          "description": "Approval process for employee leave requests"
        },
        "overtimeApproval": {
          "name": "Overtime Approval",
          "description": "Approval process for employee overtime requests"
        }
      }
    },
    "designer": {
      "processNamePlaceholder": "Enter the process name",
      "processKeyPlaceholder": "Process Key",
      "preview": "Preview",
      "publish": "Publish",
      "nodePalette": "Node Components",
      "nodeConfig": "Node Configuration",
      "edgeConfig": "Connection Configuration",
      "nodeType": "Node Type",
      "nodeName": "Node Name",
      "nodeNamePlaceholder": "Enter the node name",
      "approver": "Approver",
      "specifyUser": "Specific User",
      "specifyRole": "Specific Role",
      "selectApprover": "Select Approver",
      "selectApproverPlaceholder": "Please select an approver",
      "selectRole": "Select Role",
      "selectRolePlaceholder": "Please select a role",
      "deadline": "Approval Deadline",
      "daysPlaceholder": "Days",
      "days": "day(s)",
      "gatewayType": "Gateway Type",
      "selectGatewayTypePlaceholder": "Please select a gateway type",
      "gatewayExclusive": "Exclusive Gateway",
      "gatewayParallel": "Parallel Gateway",
      "gatewayInclusive": "Inclusive Gateway",
      "gatewayDescription": "Gateway Description",
      "gatewayDescriptionPlaceholder": "Enter the gateway description",
      "conditionType": "Condition Type",
      "selectConditionTypePlaceholder": "Please select a condition type",
      "conditionAmount": "Amount Condition",
      "conditionContractType": "Type Condition",
      "conditionCustom": "Custom Condition",
      "amountOperator": "Amount Operator",
      "selectPlaceholder": "Please select",
      "opGt": "Greater than",
      "opGte": "Greater than or equal to",
      "opLt": "Less than",
      "opLte": "Less than or equal to",
      "opEq": "Equal to",
      "opNe": "Not equal to",
      "amountThreshold": "Amount Threshold",
      "contractType": "Contract Type",
      "selectContractTypePlaceholder": "Please select a contract type",
      "contractPurchase": "Purchase Contract",
      "contractSale": "Sales Contract",
      "contractService": "Service Contract",
      "contractRent": "Lease Contract",
      "conditionExpression": "Condition Expression",
      "conditionExpressionPlaceholder": "e.g. amount > 100000",
      "conditionDescription": "Condition Description",
      "conditionDescriptionPlaceholder": "Enter the condition description",
      "startNodeId": "Start Node ID",
      "startNodeIdPlaceholder": "Start node identifier",
      "descriptionPlaceholder": "Enter a description",
      "endNodeId": "End Node ID",
      "endNodeIdPlaceholder": "End node identifier",
      "endResult": "End Result",
      "selectEndResultPlaceholder": "Please select an end result",
      "endApproved": "Approved",
      "endRejected": "Rejected",
      "endCancelled": "Cancelled",
      "deleteNode": "Delete Node",
      "edgeName": "Connection Name",
      "edgeNamePlaceholder": "Enter the connection name",
      "conditionNone": "Unconditional",
      "expression": "Expression",
      "operator": "Operator",
      "amount": "Amount",
      "deleteEdge": "Delete Connection",
      "emptyTip": "Click a node or connection to view its configuration",
      "previewTitle": "Process Preview",
      "defaultFlow": "Default Flow",
      "unknown": "Unknown",
      "newProcess": "New Process",
      "deleteNodeConfirm": "Are you sure you want to delete this node?",
      "deleteEdgeConfirm": "Are you sure you want to delete this connection?",
      "processNameRequired": "Please enter the process name",
      "deploying": "Deploying process...",
      "publishSuccess": "Published successfully. The process has been deployed to the Flowable engine.",
      "publishUncertain": "Publishing completed, but the deployment result could not be confirmed.",
      "deployFailedDraft": "Deployment to the engine failed. The process will be saved as a draft."
    },
    "permissions": {
      "title": "Operation-Level Permission Design",
      "subtitle": "Configure operation permissions for each role and control user access to functional modules",
      "roleList": "Roles",
      "addRole": "Add Role",
      "configTitle": "Permission Configuration - {name}",
      "selectRolePlaceholder": "Select a role",
      "saveConfig": "Save Configuration",
      "emptyTip": "Select a role to configure its permissions",
      "saveSuccess": "Permission configuration saved successfully",
      "roles": {
        "admin": {
          "name": "System Administrator",
          "type": "Super Administrator"
        },
        "legal": {
          "name": "Legal Specialist",
          "type": "Business Role"
        },
        "business": {
          "name": "Business User",
          "type": "Business Role"
        },
        "approver": {
          "name": "Approver",
          "type": "Business Role"
        },
        "staff": {
          "name": "Employee",
          "type": "Standard Role"
        }
      },
      "modules": {
        "contract": {
          "name": "Contract Management",
          "view": "View Contracts",
          "create": "Create Contracts",
          "edit": "Edit Contracts",
          "delete": "Delete Contracts",
          "export": "Export Contracts"
        },
        "approval": {
          "name": "Approval Management",
          "view": "View Approvals",
          "approve": "Approve",
          "reject": "Reject",
          "delegate": "Delegate Approval"
        },
        "ai": {
          "name": "AI Review",
          "review": "AI Review",
          "history": "Review History",
          "export": "Export Reports"
        },
        "template": {
          "name": "Template Management",
          "view": "View Templates",
          "create": "Create Templates",
          "edit": "Edit Templates",
          "delete": "Delete Templates"
        },
        "system": {
          "name": "System Management",
          "user": "User Management",
          "role": "Role Management",
          "menu": "Menu Management",
          "log": "Log Management"
        },
        "workflow": {
          "name": "Process Design",
          "design": "Process Design",
          "publish": "Publish Process",
          "monitor": "Process Monitoring"
        }
      }
    },
    "propertyPanel": {
      "basicInfo": "Basic Information",
      "idPlaceholder": "Generated automatically",
      "name": "Name",
      "namePlaceholder": "Enter a name",
      "descriptionPlaceholder": "Enter a description",
      "taskConfig": "Task Configuration",
      "taskType": "Task Type",
      "selectTaskType": "Please select a task type",
      "userTask": "User Task",
      "serviceTask": "Service Task",
      "scriptTask": "Script Task",
      "businessRuleTask": "Business Rule Task",
      "assigneeType": "Assignee Type",
      "specifyUser": "Specific User",
      "specifyRole": "Specific Role",
      "expression": "Expression",
      "selectUser": "Select User",
      "selectUserPlaceholder": "Please select a user",
      "selectRole": "Select Role",
      "selectRolePlaceholder": "Please select a role",
      "assigneeExpressionTip": "Supported variables: ${initiator}, ${manager}, ${dept}",
      "multiInstanceConfig": "Multi-Instance Configuration",
      "multiInstanceType": "Multi-Instance Type",
      "none": "None",
      "parallel": "Parallel",
      "sequential": "Sequential",
      "collection": "Collection",
      "elementVariable": "Element Variable",
      "completionCondition": "Completion Condition",
      "builtInVariablesTip": "Built-in variables: nrOfInstances, nrOfActiveInstances, nrOfCompletedInstances",
      "implementationType": "Implementation Type",
      "javaClass": "Java Class",
      "delegateExpression": "Delegate Expression",
      "scriptFormat": "Script Format",
      "scriptContent": "Script Content",
      "resultVariable": "Result Variable",
      "otherConfig": "Other Configuration",
      "priority": "Priority",
      "dueDate": "Due Date",
      "dueDatePlaceholder": "P3D (3 days) or ${dueDate}",
      "dueDateTip": "ISO 8601 format: P3D (3 days), PT8H (8 hours)",
      "formKey": "Form Key",
      "gatewayConfig": "Gateway Configuration",
      "gatewayType": "Gateway Type",
      "selectGatewayType": "Please select a gateway type",
      "gatewayExclusive": "Exclusive Gateway (XOR)",
      "gatewayExclusiveDesc": "Only one outgoing path is taken",
      "gatewayParallel": "Parallel Gateway (AND)",
      "gatewayParallelDesc": "All outgoing paths are taken simultaneously",
      "gatewayInclusive": "Inclusive Gateway (OR)",
      "gatewayInclusiveDesc": "One or more outgoing paths are taken",
      "gatewayEvent": "Event Gateway",
      "gatewayEventDesc": "The path is selected based on events",
      "defaultFlow": "Default Flow",
      "selectDefaultFlow": "Please select a default flow",
      "defaultFlowTip": "The path taken when none of the conditions are met",
      "flowConfig": "Connection Configuration",
      "conditionType": "Condition Type",
      "conditionNone": "Unconditional",
      "script": "Script",
      "conditionExpression": "Condition Expression",
      "conditionExpressionTip": "Supported variables: ${amount}, ${type}, ${status}",
      "conditionScript": "Condition Script",
      "eventConfig": "Event Configuration",
      "eventType": "Event Type",
      "selectEventType": "Please select an event type",
      "timerEvent": "Timer Event",
      "messageEvent": "Message Event",
      "signalEvent": "Signal Event",
      "errorEvent": "Error Event",
      "terminateEvent": "Terminate Event",
      "timerType": "Timer Type",
      "timeDate": "Specific Date",
      "timeDuration": "Duration",
      "timeCycle": "Recurring Cycle",
      "timerValue": "Timer Expression",
      "timerValuePlaceholder": "P3D or ${deadline}",
      "timerValueTip": "ISO 8601 format: 2024-12-31T23:59:59, P3D, R5/P1D",
      "messageName": "Message Name",
      "messageNamePlaceholder": "Enter the message name",
      "signalName": "Signal Name",
      "signalNamePlaceholder": "Enter the signal name",
      "errorCode": "Error Code",
      "errorCodePlaceholder": "Enter the error code",
      "executionListeners": "Execution Listeners",
      "addListener": "Add Listener",
      "configureListener": "Configure Execution Listener",
      "eventStart": "Start",
      "eventEnd": "End",
      "eventTake": "Take",
      "extensions": "Extension Properties",
      "attrName": "Property Name",
      "attrValue": "Property Value",
      "addAttribute": "Add Property",
      "elementStartEvent": "Start Event",
      "elementEndEvent": "End Event",
      "elementUserTask": "User Task",
      "elementServiceTask": "Service Task",
      "elementScriptTask": "Script Task",
      "elementExclusiveGateway": "Exclusive Gateway",
      "elementParallelGateway": "Parallel Gateway",
      "elementInclusiveGateway": "Inclusive Gateway",
      "elementSequenceFlow": "Sequence Flow",
      "elementIntermediateCatchEvent": "Intermediate Catch Event",
      "elementBoundaryEvent": "Boundary Event",
      "elementDefault": "Element Properties",
      "nameRequired": "Please enter a name",
      "nameLength": "Length must be between 2 and 50 characters",
      "taskTypeRequired": "Please select a task type"
    },
    "bpmnDesigner": {
      "processNamePlaceholder": "Process Name",
      "saved": "Saved",
      "undo": "Undo (Ctrl+Z)",
      "redo": "Redo (Ctrl+Y)",
      "zoomOut": "Zoom Out",
      "zoomIn": "Zoom In",
      "fitCanvas": "Fit to Canvas",
      "fit": "Fit",
      "alignLeft": "Align Left",
      "alignCenter": "Align Center",
      "alignRight": "Align Right",
      "alignTop": "Align Top",
      "alignBottom": "Align Bottom",
      "validate": "Validate",
      "preview": "Preview",
      "save": "Save",
      "deploy": "Deploy",
      "searchNodePlaceholder": "Search nodes",
      "groupEvents": "Start / End Events",
      "groupTasks": "Tasks",
      "groupGateways": "Gateways",
      "groupIntermediate": "Intermediate Events",
      "groupBoundary": "Boundary Events",
      "groupContainers": "Containers",
      "quickTemplates": "Quick Templates",
      "tmplSimple": "Simple Approval",
      "tmplTwoLevel": "Two-Level Approval",
      "tmplThreeLevel": "Three-Level Approval",
      "tmplParallel": "Parallel Approval",
      "tmplExclusive": "Conditional Branch",
      "properties": "Properties",
      "basicInfo": "Basic Information",
      "assigneeConfig": "Assignee Settings",
      "formConfig": "Form Configuration",
      "conditionConfig": "Transition Conditions",
      "multiInstanceConfig": "Multi-Instance Settings",
      "listeners": "Execution Listeners",
      "extensions": "Extension Properties",
      "nodeId": "Node ID",
      "nodeName": "Node Name",
      "nodeType": "Node Type",
      "approvalType": "Approval Type",
      "specifyUser": "Specific User",
      "specifyRole": "Specific Role",
      "deptManager": "Department Manager",
      "initiatorSelf": "Initiator",
      "formField": "Form Field",
      "processExpression": "Process Expression",
      "approver": "Approver",
      "selectApprover": "Select Approver",
      "approverRole": "Approver Role",
      "selectRole": "Select Role",
      "selectFormField": "Select Form Field",
      "approverField": "Approver Field",
      "deptManagerField": "Department Manager Field",
      "expression": "Expression",
      "expressionPlaceholder": "e.g. ${approver}",
      "formType": "Form Type",
      "innerForm": "Built-in Form",
      "outerForm": "Linked Form",
      "selectForm": "Select Form",
      "selectRelatedForm": "Select a linked form",
      "formContract": "Contract Approval Form",
      "formLeave": "Leave Request Form",
      "formExpense": "Expense Reimbursement Form",
      "formFields": "Form Fields",
      "addField": "+ Add Field",
      "conditionType": "Condition Type",
      "script": "Script",
      "conditionExpression": "Condition Expression",
      "conditionScript": "Condition Script",
      "conditionEditor": "Condition Editor",
      "multiInstanceType": "Counter-sign Type",
      "none": "None",
      "parallelSign": "Parallel Counter-sign",
      "sequentialSign": "Sequential Counter-sign",
      "completionCondition": "Completion Condition",
      "completionConditionPlaceholder": "e.g. ${nrOfCompletedInstances/nrOfInstances >= 0.5}",
      "collectionVariable": "Collection Variable",
      "collectionVariablePlaceholder": "e.g. assigneeList",
      "elementVariable": "Element Variable",
      "elementVariablePlaceholder": "e.g. assignee",
      "delete": "Delete",
      "addListener": "+ Add Listener",
      "attrName": "Property Name",
      "attrValue": "Property Value",
      "addAttribute": "+ Add Property",
      "selectNode": "Please select a node",
      "xmlPreviewTitle": "BPMN XML Preview",
      "copy": "Copy",
      "download": "Download",
      "validateTitle": "Process Validation Result",
      "validatePassed": "Validation passed",
      "validatePassedSubtitle": "The process definition complies with the BPMN specification",
      "validateProblems": "The following issues were found",
      "addListenerTitle": "Add Execution Listener",
      "eventType": "Event Type",
      "selectEvent": "Select event",
      "eventStart": "Start",
      "eventEnd": "End",
      "eventExecution": "Take",
      "listenerClass": "Listener Class",
      "formFieldDev": "The form field selector is under development",
      "alignDev": "The alignment feature is under development",
      "validationStartRequired": "The process requires at least one start event",
      "validationEndRequired": "The process requires at least one end event",
      "validationNoIncoming": 'Node "{name}" has no incoming connection',
      "validationNoOutgoing": 'Node "{name}" has no outgoing connection',
      "copied": "Copied to clipboard",
      "saveFailed": "Failed to save: ",
      "deploySuccess": "Deployed successfully",
      "deployFailed": "Failed to deploy: ",
      "unnamedProcess": "Unnamed Process",
      "newProcess": "New Process",
      "startEventName": "Start",
      "endEventName": "End",
      "deptApproval": "Department Approval",
      "gmApproval": "General Manager Approval",
      "financeApproval": "Finance Approval",
      "legalApproval": "Legal Approval",
      "parallelSplit": "Parallel Split",
      "parallelJoin": "Parallel Join",
      "submitApplication": "Submit Application",
      "amountDecision": "Amount Decision",
      "amountLe": "Amount ≤ 10000",
      "amountGt": "Amount > 10000",
      "fieldApplicant": "Applicant",
      "fieldDept": "Requesting Department",
      "fieldTime": "Request Time",
      "elementSequenceFlow": "Sequence Flow",
      "nodes": {
        "startEvent": "Start Event",
        "endEvent": "End Event",
        "endTerminate": "Terminate End",
        "endCancel": "Cancel End",
        "userTask": "User Task",
        "serviceTask": "Service Task",
        "scriptTask": "Script Task",
        "businessRule": "Business Rule",
        "manualTask": "Manual Task",
        "receiveTask": "Receive Task",
        "sendTask": "Send Task",
        "exclusiveGateway": "Exclusive Gateway",
        "parallelGateway": "Parallel Gateway",
        "inclusiveGateway": "Inclusive Gateway",
        "eventGateway": "Event Gateway",
        "intermediateTimer": "Timer",
        "intermediateMessage": "Message Event",
        "intermediateSignal": "Signal Event",
        "boundaryTimer": "Boundary Timer",
        "boundaryMessage": "Boundary Message",
        "boundaryError": "Boundary Error",
        "boundarySignal": "Boundary Signal",
        "subProcess": "Sub-process",
        "eventSubProcess": "Event Sub-process",
        "callActivity": "Call Activity",
        "transaction": "Transaction"
      }
    }
  }
};
const __vite_glob_0_24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: workflow
}, Symbol.toStringTag, { value: "Module" }));
const modules = /* @__PURE__ */ Object.assign({ "./ai.js": __vite_glob_0_0, "./aiErrors.js": __vite_glob_0_1, "./approval.js": __vite_glob_0_2, "./approvalMatrix.js": __vite_glob_0_3, "./auth.js": __vite_glob_0_4, "./clause.js": __vite_glob_0_5, "./common.js": __vite_glob_0_6, "./contract.js": __vite_glob_0_7, "./currency.js": __vite_glob_0_8, "./dashboard.js": __vite_glob_0_9, "./menu.js": __vite_glob_0_10, "./message.js": __vite_glob_0_11, "./nav.js": __vite_glob_0_12, "./obligation.js": __vite_glob_0_13, "./platform.js": __vite_glob_0_14, "./preferences.js": __vite_glob_0_15, "./processMapping.js": __vite_glob_0_16, "./profile.js": __vite_glob_0_17, "./renewal.js": __vite_glob_0_18, "./report.js": __vite_glob_0_19, "./reportCurrency.js": __vite_glob_0_20, "./system.js": __vite_glob_0_21, "./template.js": __vite_glob_0_22, "./templateMgmt.js": __vite_glob_0_23, "./workflow.js": __vite_glob_0_24 });
const enUS = mergeLocaleModules(modules);
/*! Element Plus v2.13.5 */
var zh_cn_default = {
  name: "zh-cn",
  el: {
    breadcrumb: { label: "面包屑" },
    colorpicker: {
      confirm: "确定",
      clear: "清空",
      defaultLabel: "颜色选择器",
      description: "当前颜色 {color}，按 Enter 键选择新颜色",
      alphaLabel: "选择透明度的值",
      alphaDescription: "透明度 {alpha}, 当前颜色 {color}",
      hueLabel: "选择色相值",
      hueDescription: "色相 {hue}, 当前颜色 {color}",
      svLabel: "选择饱和度与明度的值",
      svDescription: "饱和度 {saturation}, 明度 {brightness}, 当前颜色 {color}",
      predefineDescription: "选择 {value} 作为颜色"
    },
    datepicker: {
      now: "此刻",
      today: "今天",
      cancel: "取消",
      clear: "清空",
      confirm: "确定",
      dateTablePrompt: "使用方向键与 Enter 键可选择日期",
      monthTablePrompt: "使用方向键与 Enter 键可选择月份",
      yearTablePrompt: "使用方向键与 Enter 键可选择年份",
      selectedDate: "已选日期",
      selectDate: "选择日期",
      selectTime: "选择时间",
      startDate: "开始日期",
      startTime: "开始时间",
      endDate: "结束日期",
      endTime: "结束时间",
      prevYear: "前一年",
      nextYear: "后一年",
      prevMonth: "上个月",
      nextMonth: "下个月",
      year: "年",
      month1: "1 月",
      month2: "2 月",
      month3: "3 月",
      month4: "4 月",
      month5: "5 月",
      month6: "6 月",
      month7: "7 月",
      month8: "8 月",
      month9: "9 月",
      month10: "10 月",
      month11: "11 月",
      month12: "12 月",
      weeks: {
        sun: "日",
        mon: "一",
        tue: "二",
        wed: "三",
        thu: "四",
        fri: "五",
        sat: "六"
      },
      weeksFull: {
        sun: "星期日",
        mon: "星期一",
        tue: "星期二",
        wed: "星期三",
        thu: "星期四",
        fri: "星期五",
        sat: "星期六"
      },
      months: {
        jan: "一月",
        feb: "二月",
        mar: "三月",
        apr: "四月",
        may: "五月",
        jun: "六月",
        jul: "七月",
        aug: "八月",
        sep: "九月",
        oct: "十月",
        nov: "十一月",
        dec: "十二月"
      }
    },
    inputNumber: {
      decrease: "减少数值",
      increase: "增加数值"
    },
    select: {
      loading: "加载中",
      noMatch: "无匹配数据",
      noData: "无数据",
      placeholder: "请选择"
    },
    mention: { loading: "加载中" },
    dropdown: { toggleDropdown: "切换下拉选项" },
    cascader: {
      noMatch: "无匹配数据",
      loading: "加载中",
      placeholder: "请选择",
      noData: "暂无数据"
    },
    pagination: {
      goto: "前往",
      pagesize: "条/页",
      total: "共 {total} 条",
      pageClassifier: "页",
      page: "页",
      prev: "上一页",
      next: "下一页",
      currentPage: "第 {pager} 页",
      prevPages: "向前 {pager} 页",
      nextPages: "向后 {pager} 页",
      deprecationWarning: "你使用了一些已被废弃的用法，请参考 el-pagination 的官方文档"
    },
    dialog: { close: "关闭此对话框" },
    drawer: { close: "关闭此对话框" },
    messagebox: {
      title: "提示",
      confirm: "确定",
      cancel: "取消",
      error: "输入的数据不合法!",
      close: "关闭此对话框"
    },
    upload: {
      deleteTip: "按 Delete 键可删除",
      delete: "删除",
      preview: "查看图片",
      continue: "继续上传"
    },
    slider: {
      defaultLabel: "滑块介于 {min} 至 {max}",
      defaultRangeStartLabel: "选择起始值",
      defaultRangeEndLabel: "选择结束值"
    },
    table: {
      emptyText: "暂无数据",
      confirmFilter: "筛选",
      resetFilter: "重置",
      clearFilter: "全部",
      sumText: "合计",
      selectAllLabel: "选择所有行",
      selectRowLabel: "选择当前行",
      expandRowLabel: "展开当前行",
      collapseRowLabel: "收起当前行",
      sortLabel: "按 {column} 排序",
      filterLabel: "按 {column} 过滤"
    },
    tag: { close: "关闭此标签" },
    tour: {
      next: "下一步",
      previous: "上一步",
      finish: "结束导览",
      close: "关闭此对话框"
    },
    tree: { emptyText: "暂无数据" },
    transfer: {
      noMatch: "无匹配数据",
      noData: "无数据",
      titles: ["列表 1", "列表 2"],
      filterPlaceholder: "请输入搜索内容",
      noCheckedFormat: "共 {total} 项",
      hasCheckedFormat: "已选 {checked}/{total} 项"
    },
    image: { error: "加载失败" },
    pageHeader: { title: "返回" },
    popconfirm: {
      confirmButtonText: "确定",
      cancelButtonText: "取消"
    },
    carousel: {
      leftArrow: "上一张幻灯片",
      rightArrow: "下一张幻灯片",
      indicator: "幻灯片切换至索引 {index}"
    }
  }
};
/*! Element Plus v2.13.5 */
var en_default = {
  name: "en",
  el: {
    breadcrumb: { label: "Breadcrumb" },
    colorpicker: {
      confirm: "OK",
      clear: "Clear",
      defaultLabel: "color picker",
      description: "current color is {color}. press enter to select a new color.",
      alphaLabel: "pick alpha value",
      alphaDescription: "alpha {alpha}, current color is {color}",
      hueLabel: "pick hue value",
      hueDescription: "hue {hue}, current color is {color}",
      svLabel: "pick saturation and brightness value",
      svDescription: "saturation {saturation}, brightness {brightness}, current color is {color}",
      predefineDescription: "select {value} as the color"
    },
    datepicker: {
      now: "Now",
      today: "Today",
      cancel: "Cancel",
      clear: "Clear",
      confirm: "OK",
      dateTablePrompt: "Use the arrow keys and enter to select the day of the month",
      monthTablePrompt: "Use the arrow keys and enter to select the month",
      yearTablePrompt: "Use the arrow keys and enter to select the year",
      selectedDate: "Selected date",
      selectDate: "Select date",
      selectTime: "Select time",
      startDate: "Start Date",
      startTime: "Start Time",
      endDate: "End Date",
      endTime: "End Time",
      prevYear: "Previous Year",
      nextYear: "Next Year",
      prevMonth: "Previous Month",
      nextMonth: "Next Month",
      year: "",
      month1: "January",
      month2: "February",
      month3: "March",
      month4: "April",
      month5: "May",
      month6: "June",
      month7: "July",
      month8: "August",
      month9: "September",
      month10: "October",
      month11: "November",
      month12: "December",
      weeks: {
        sun: "Sun",
        mon: "Mon",
        tue: "Tue",
        wed: "Wed",
        thu: "Thu",
        fri: "Fri",
        sat: "Sat"
      },
      weeksFull: {
        sun: "Sunday",
        mon: "Monday",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday"
      },
      months: {
        jan: "Jan",
        feb: "Feb",
        mar: "Mar",
        apr: "Apr",
        may: "May",
        jun: "Jun",
        jul: "Jul",
        aug: "Aug",
        sep: "Sep",
        oct: "Oct",
        nov: "Nov",
        dec: "Dec"
      }
    },
    inputNumber: {
      decrease: "decrease number",
      increase: "increase number"
    },
    select: {
      loading: "Loading",
      noMatch: "No matching data",
      noData: "No data",
      placeholder: "Select"
    },
    mention: { loading: "Loading" },
    dropdown: { toggleDropdown: "Toggle Dropdown" },
    cascader: {
      noMatch: "No matching data",
      loading: "Loading",
      placeholder: "Select",
      noData: "No data"
    },
    pagination: {
      goto: "Go to",
      pagesize: "/page",
      total: "Total {total}",
      pageClassifier: "",
      page: "Page",
      prev: "Go to previous page",
      next: "Go to next page",
      currentPage: "page {pager}",
      prevPages: "Previous {pager} pages",
      nextPages: "Next {pager} pages",
      deprecationWarning: "Deprecated usages detected, please refer to the el-pagination documentation for more details"
    },
    dialog: { close: "Close this dialog" },
    drawer: { close: "Close this dialog" },
    messagebox: {
      title: "Message",
      confirm: "OK",
      cancel: "Cancel",
      error: "Illegal input",
      close: "Close this dialog"
    },
    upload: {
      deleteTip: "press delete to remove",
      delete: "Delete",
      preview: "Preview",
      continue: "Continue"
    },
    slider: {
      defaultLabel: "slider between {min} and {max}",
      defaultRangeStartLabel: "pick start value",
      defaultRangeEndLabel: "pick end value"
    },
    table: {
      emptyText: "No Data",
      confirmFilter: "Confirm",
      resetFilter: "Reset",
      clearFilter: "All",
      sumText: "Sum",
      selectAllLabel: "Select all rows",
      selectRowLabel: "Select this row",
      expandRowLabel: "Expand this row",
      collapseRowLabel: "Collapse this row",
      sortLabel: "Sort by {column}",
      filterLabel: "Filter by {column}"
    },
    tag: { close: "Close this tag" },
    tour: {
      next: "Next",
      previous: "Previous",
      finish: "Finish",
      close: "Close this dialog"
    },
    tree: { emptyText: "No Data" },
    transfer: {
      noMatch: "No matching data",
      noData: "No data",
      titles: ["List 1", "List 2"],
      filterPlaceholder: "Enter keyword",
      noCheckedFormat: "{total} items",
      hasCheckedFormat: "{checked}/{total} checked"
    },
    image: { error: "FAILED" },
    pageHeader: { title: "Back" },
    popconfirm: {
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    },
    carousel: {
      leftArrow: "Carousel arrow left",
      rightArrow: "Carousel arrow right",
      indicator: "Carousel switch to index {index}"
    }
  }
};
const DEFAULT_LOCALE = "zh-CN";
const FALLBACK_LOCALE = "zh-CN";
const messages = {
  "zh-CN": zhCN,
  "en-US": enUS
};
const LOCALES = [
  { value: "zh-CN", label: "简体中文", shortLabel: "中文" },
  { value: "en-US", label: "English", shortLabel: "EN" }
];
const elementLocales = {
  "zh-CN": zh_cn_default,
  "en-US": en_default
};
function normalizeLocale(value) {
  if (!value) return DEFAULT_LOCALE;
  const raw = String(value).replace("_", "-");
  if (messages[raw]) return raw;
  const lower = raw.toLowerCase();
  if (lower.startsWith("zh")) return "zh-CN";
  if (lower.startsWith("en")) return "en-US";
  return DEFAULT_LOCALE;
}
function getElementLocale(locale2) {
  return elementLocales[locale2] || elementLocales[FALLBACK_LOCALE];
}
const savedLocale = normalizeLocale(
  typeof localStorage !== "undefined" ? localStorage.getItem("locale") : DEFAULT_LOCALE
);
const datetimeFormats = {
  "zh-CN": {
    short: { year: "numeric", month: "2-digit", day: "2-digit" },
    long: { year: "numeric", month: "long", day: "numeric", weekday: "long" }
  },
  "en-US": {
    short: { year: "numeric", month: "2-digit", day: "2-digit" },
    long: { year: "numeric", month: "long", day: "numeric", weekday: "long" }
  }
};
const numberFormats = {
  "zh-CN": {
    decimal: { style: "decimal", minimumFractionDigits: 2, maximumFractionDigits: 2 },
    integer: { style: "decimal", maximumFractionDigits: 0 }
  },
  "en-US": {
    decimal: { style: "decimal", minimumFractionDigits: 2, maximumFractionDigits: 2 },
    integer: { style: "decimal", maximumFractionDigits: 0 }
  }
};
const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: savedLocale,
  fallbackLocale: FALLBACK_LOCALE,
  messages,
  datetimeFormats,
  numberFormats
});
const FALLBACK_CURRENCIES = [
  { code: "CNY", name: "人民币", symbol: "¥", decimals: 2, enabled: true },
  { code: "USD", name: "美元", symbol: "$", decimals: 2, enabled: true },
  { code: "EUR", name: "欧元", symbol: "€", decimals: 2, enabled: true },
  { code: "GBP", name: "英镑", symbol: "£", decimals: 2, enabled: true },
  { code: "JPY", name: "日元", symbol: "¥", decimals: 0, enabled: true },
  { code: "HKD", name: "港币", symbol: "HK$", decimals: 2, enabled: true },
  { code: "SGD", name: "新加坡元", symbol: "S$", decimals: 2, enabled: true },
  { code: "AUD", name: "澳元", symbol: "A$", decimals: 2, enabled: true }
];
function formatCurrency(amount, currencyCode, locale2 = "zh-CN", options = {}) {
  if (amount === null || amount === void 0 || amount === "") return "-";
  const value = Number(amount);
  if (Number.isNaN(value)) return "-";
  const code = (currencyCode || "CNY").toUpperCase();
  const decimals = options.decimals;
  try {
    return new Intl.NumberFormat(locale2, {
      style: "currency",
      currency: code,
      currencyDisplay: options.currencyDisplay || "symbol",
      minimumFractionDigits: decimals !== void 0 ? decimals : 2,
      maximumFractionDigits: decimals !== void 0 ? decimals : 2
    }).format(value);
  } catch (e2) {
    return `${code} ${value.toFixed(decimals !== void 0 ? decimals : 2)}`;
  }
}
function formatNumber(value, locale2 = "zh-CN", options = {}) {
  if (value === null || value === void 0 || value === "") return "-";
  const num = Number(value);
  if (Number.isNaN(num)) return "-";
  return new Intl.NumberFormat(locale2, options).format(num);
}
function parseDate(input) {
  if (!input) return null;
  if (input instanceof Date) return input;
  const normalized = String(input).replace(" ", "T");
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}
function formatDateTime(input, options = {}) {
  const date = parseDate(input);
  if (!date) return "-";
  const locale2 = options.locale || "zh-CN";
  const type = options.type || "datetime";
  const withSeconds = options.withSeconds !== false;
  const base = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  };
  if (type === "date") {
    return new Intl.DateTimeFormat(locale2, base).format(date);
  }
  if (type === "time") {
    const timeOnly = withSeconds ? { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false } : { hour: "2-digit", minute: "2-digit", hour12: false };
    const timeOptions = { ...timeOnly, timeZone: options.timezone || void 0 };
    try {
      return new Intl.DateTimeFormat(locale2, timeOptions).format(date);
    } catch (e2) {
      delete timeOptions.timeZone;
      return new Intl.DateTimeFormat(locale2, timeOptions).format(date);
    }
  }
  const timePart = withSeconds ? { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false } : { hour: "2-digit", minute: "2-digit", hour12: false };
  const formatOptions = { ...base, ...timePart, timeZone: options.timezone || void 0 };
  try {
    return new Intl.DateTimeFormat(locale2, formatOptions).format(date);
  } catch (e2) {
    delete formatOptions.timeZone;
    return new Intl.DateTimeFormat(locale2, formatOptions).format(date);
  }
}
const COMMON_TIMEZONES = [
  "UTC",
  "Asia/Shanghai",
  "Asia/Hong_Kong",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Asia/Dubai",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Australia/Sydney"
];
function getBrowserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch (e2) {
    return "UTC";
  }
}
function bind(fn, thisArg) {
  return function wrap() {
    return fn.apply(thisArg, arguments);
  };
}
const { toString } = Object.prototype;
const { getPrototypeOf } = Object;
const { iterator, toStringTag } = Symbol;
const kindOf = /* @__PURE__ */ ((cache) => (thing) => {
  const str = toString.call(thing);
  return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null));
const kindOfTest = (type) => {
  type = type.toLowerCase();
  return (thing) => kindOf(thing) === type;
};
const typeOfTest = (type) => (thing) => typeof thing === type;
const { isArray } = Array;
const isUndefined = typeOfTest("undefined");
function isBuffer(val) {
  return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$1(val.constructor.isBuffer) && val.constructor.isBuffer(val);
}
const isArrayBuffer = kindOfTest("ArrayBuffer");
function isArrayBufferView(val) {
  let result;
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
    result = ArrayBuffer.isView(val);
  } else {
    result = val && val.buffer && isArrayBuffer(val.buffer);
  }
  return result;
}
const isString = typeOfTest("string");
const isFunction$1 = typeOfTest("function");
const isNumber = typeOfTest("number");
const isObject = (thing) => thing !== null && typeof thing === "object";
const isBoolean = (thing) => thing === true || thing === false;
const isPlainObject = (val) => {
  if (kindOf(val) !== "object") {
    return false;
  }
  const prototype2 = getPrototypeOf(val);
  return (prototype2 === null || prototype2 === Object.prototype || Object.getPrototypeOf(prototype2) === null) && !(toStringTag in val) && !(iterator in val);
};
const isEmptyObject = (val) => {
  if (!isObject(val) || isBuffer(val)) {
    return false;
  }
  try {
    return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
  } catch (e2) {
    return false;
  }
};
const isDate = kindOfTest("Date");
const isFile = kindOfTest("File");
const isReactNativeBlob = (value) => {
  return !!(value && typeof value.uri !== "undefined");
};
const isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
const isBlob = kindOfTest("Blob");
const isFileList = kindOfTest("FileList");
const isStream = (val) => isObject(val) && isFunction$1(val.pipe);
function getGlobal() {
  if (typeof globalThis !== "undefined") return globalThis;
  if (typeof self !== "undefined") return self;
  if (typeof window !== "undefined") return window;
  if (typeof global !== "undefined") return global;
  return {};
}
const G = getGlobal();
const FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
const isFormData = (thing) => {
  let kind;
  return thing && (FormDataCtor && thing instanceof FormDataCtor || isFunction$1(thing.append) && ((kind = kindOf(thing)) === "formdata" || // detect form-data instance
  kind === "object" && isFunction$1(thing.toString) && thing.toString() === "[object FormData]"));
};
const isURLSearchParams = kindOfTest("URLSearchParams");
const [isReadableStream, isRequest, isResponse, isHeaders] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(kindOfTest);
const trim = (str) => {
  return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
};
function forEach(obj, fn, { allOwnKeys = false } = {}) {
  if (obj === null || typeof obj === "undefined") {
    return;
  }
  let i2;
  let l2;
  if (typeof obj !== "object") {
    obj = [obj];
  }
  if (isArray(obj)) {
    for (i2 = 0, l2 = obj.length; i2 < l2; i2++) {
      fn.call(null, obj[i2], i2, obj);
    }
  } else {
    if (isBuffer(obj)) {
      return;
    }
    const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
    const len = keys.length;
    let key;
    for (i2 = 0; i2 < len; i2++) {
      key = keys[i2];
      fn.call(null, obj[key], key, obj);
    }
  }
}
function findKey(obj, key) {
  if (isBuffer(obj)) {
    return null;
  }
  key = key.toLowerCase();
  const keys = Object.keys(obj);
  let i2 = keys.length;
  let _key;
  while (i2-- > 0) {
    _key = keys[i2];
    if (key === _key.toLowerCase()) {
      return _key;
    }
  }
  return null;
}
const _global = (() => {
  if (typeof globalThis !== "undefined") return globalThis;
  return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
})();
const isContextDefined = (context) => !isUndefined(context) && context !== _global;
function merge() {
  const { caseless, skipUndefined } = isContextDefined(this) && this || {};
  const result = {};
  const assignValue = (val, key) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      return;
    }
    const targetKey = caseless && findKey(result, key) || key;
    if (isPlainObject(result[targetKey]) && isPlainObject(val)) {
      result[targetKey] = merge(result[targetKey], val);
    } else if (isPlainObject(val)) {
      result[targetKey] = merge({}, val);
    } else if (isArray(val)) {
      result[targetKey] = val.slice();
    } else if (!skipUndefined || !isUndefined(val)) {
      result[targetKey] = val;
    }
  };
  for (let i2 = 0, l2 = arguments.length; i2 < l2; i2++) {
    arguments[i2] && forEach(arguments[i2], assignValue);
  }
  return result;
}
const extend$1 = (a, b, thisArg, { allOwnKeys } = {}) => {
  forEach(
    b,
    (val, key) => {
      if (thisArg && isFunction$1(val)) {
        Object.defineProperty(a, key, {
          value: bind(val, thisArg),
          writable: true,
          enumerable: true,
          configurable: true
        });
      } else {
        Object.defineProperty(a, key, {
          value: val,
          writable: true,
          enumerable: true,
          configurable: true
        });
      }
    },
    { allOwnKeys }
  );
  return a;
};
const stripBOM = (content) => {
  if (content.charCodeAt(0) === 65279) {
    content = content.slice(1);
  }
  return content;
};
const inherits = (constructor, superConstructor, props, descriptors) => {
  constructor.prototype = Object.create(superConstructor.prototype, descriptors);
  Object.defineProperty(constructor.prototype, "constructor", {
    value: constructor,
    writable: true,
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(constructor, "super", {
    value: superConstructor.prototype
  });
  props && Object.assign(constructor.prototype, props);
};
const toFlatObject = (sourceObj, destObj, filter2, propFilter) => {
  let props;
  let i2;
  let prop;
  const merged = {};
  destObj = destObj || {};
  if (sourceObj == null) return destObj;
  do {
    props = Object.getOwnPropertyNames(sourceObj);
    i2 = props.length;
    while (i2-- > 0) {
      prop = props[i2];
      if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
        destObj[prop] = sourceObj[prop];
        merged[prop] = true;
      }
    }
    sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
  } while (sourceObj && (!filter2 || filter2(sourceObj, destObj)) && sourceObj !== Object.prototype);
  return destObj;
};
const endsWith = (str, searchString, position) => {
  str = String(str);
  if (position === void 0 || position > str.length) {
    position = str.length;
  }
  position -= searchString.length;
  const lastIndex = str.indexOf(searchString, position);
  return lastIndex !== -1 && lastIndex === position;
};
const toArray = (thing) => {
  if (!thing) return null;
  if (isArray(thing)) return thing;
  let i2 = thing.length;
  if (!isNumber(i2)) return null;
  const arr = new Array(i2);
  while (i2-- > 0) {
    arr[i2] = thing[i2];
  }
  return arr;
};
const isTypedArray = /* @__PURE__ */ ((TypedArray) => {
  return (thing) => {
    return TypedArray && thing instanceof TypedArray;
  };
})(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
const forEachEntry = (obj, fn) => {
  const generator = obj && obj[iterator];
  const _iterator = generator.call(obj);
  let result;
  while ((result = _iterator.next()) && !result.done) {
    const pair = result.value;
    fn.call(obj, pair[0], pair[1]);
  }
};
const matchAll = (regExp, str) => {
  let matches2;
  const arr = [];
  while ((matches2 = regExp.exec(str)) !== null) {
    arr.push(matches2);
  }
  return arr;
};
const isHTMLForm = kindOfTest("HTMLFormElement");
const toCamelCase = (str) => {
  return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m2, p1, p2) {
    return p1.toUpperCase() + p2;
  });
};
const hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
const isRegExp = kindOfTest("RegExp");
const reduceDescriptors = (obj, reducer) => {
  const descriptors = Object.getOwnPropertyDescriptors(obj);
  const reducedDescriptors = {};
  forEach(descriptors, (descriptor, name) => {
    let ret;
    if ((ret = reducer(descriptor, name, obj)) !== false) {
      reducedDescriptors[name] = ret || descriptor;
    }
  });
  Object.defineProperties(obj, reducedDescriptors);
};
const freezeMethods = (obj) => {
  reduceDescriptors(obj, (descriptor, name) => {
    if (isFunction$1(obj) && ["arguments", "caller", "callee"].indexOf(name) !== -1) {
      return false;
    }
    const value = obj[name];
    if (!isFunction$1(value)) return;
    descriptor.enumerable = false;
    if ("writable" in descriptor) {
      descriptor.writable = false;
      return;
    }
    if (!descriptor.set) {
      descriptor.set = () => {
        throw Error("Can not rewrite read-only method '" + name + "'");
      };
    }
  });
};
const toObjectSet = (arrayOrString, delimiter) => {
  const obj = {};
  const define = (arr) => {
    arr.forEach((value) => {
      obj[value] = true;
    });
  };
  isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
  return obj;
};
const noop = () => {
};
const toFiniteNumber = (value, defaultValue) => {
  return value != null && Number.isFinite(value = +value) ? value : defaultValue;
};
function isSpecCompliantForm(thing) {
  return !!(thing && isFunction$1(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
}
const toJSONObject = (obj) => {
  const stack2 = new Array(10);
  const visit = (source, i2) => {
    if (isObject(source)) {
      if (stack2.indexOf(source) >= 0) {
        return;
      }
      if (isBuffer(source)) {
        return source;
      }
      if (!("toJSON" in source)) {
        stack2[i2] = source;
        const target = isArray(source) ? [] : {};
        forEach(source, (value, key) => {
          const reducedValue = visit(value, i2 + 1);
          !isUndefined(reducedValue) && (target[key] = reducedValue);
        });
        stack2[i2] = void 0;
        return target;
      }
    }
    return source;
  };
  return visit(obj, 0);
};
const isAsyncFn = kindOfTest("AsyncFunction");
const isThenable = (thing) => thing && (isObject(thing) || isFunction$1(thing)) && isFunction$1(thing.then) && isFunction$1(thing.catch);
const _setImmediate = ((setImmediateSupported, postMessageSupported) => {
  if (setImmediateSupported) {
    return setImmediate;
  }
  return postMessageSupported ? ((token, callbacks) => {
    _global.addEventListener(
      "message",
      ({ source, data }) => {
        if (source === _global && data === token) {
          callbacks.length && callbacks.shift()();
        }
      },
      false
    );
    return (cb) => {
      callbacks.push(cb);
      _global.postMessage(token, "*");
    };
  })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
})(typeof setImmediate === "function", isFunction$1(_global.postMessage));
const asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
const isIterable = (thing) => thing != null && isFunction$1(thing[iterator]);
const utils$1 = {
  isArray,
  isArrayBuffer,
  isBuffer,
  isFormData,
  isArrayBufferView,
  isString,
  isNumber,
  isBoolean,
  isObject,
  isPlainObject,
  isEmptyObject,
  isReadableStream,
  isRequest,
  isResponse,
  isHeaders,
  isUndefined,
  isDate,
  isFile,
  isReactNativeBlob,
  isReactNative,
  isBlob,
  isRegExp,
  isFunction: isFunction$1,
  isStream,
  isURLSearchParams,
  isTypedArray,
  isFileList,
  forEach,
  merge,
  extend: extend$1,
  trim,
  stripBOM,
  inherits,
  toFlatObject,
  kindOf,
  kindOfTest,
  endsWith,
  toArray,
  forEachEntry,
  matchAll,
  isHTMLForm,
  hasOwnProperty,
  hasOwnProp: hasOwnProperty,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors,
  freezeMethods,
  toObjectSet,
  toCamelCase,
  noop,
  toFiniteNumber,
  findKey,
  global: _global,
  isContextDefined,
  isSpecCompliantForm,
  toJSONObject,
  isAsyncFn,
  isThenable,
  setImmediate: _setImmediate,
  asap,
  isIterable
};
let AxiosError$1 = class AxiosError extends Error {
  static from(error, code, config, request2, response, customProps) {
    const axiosError = new AxiosError(error.message, code || error.code, config, request2, response);
    axiosError.cause = error;
    axiosError.name = error.name;
    if (error.status != null && axiosError.status == null) {
      axiosError.status = error.status;
    }
    customProps && Object.assign(axiosError, customProps);
    return axiosError;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(message2, code, config, request2, response) {
    super(message2);
    Object.defineProperty(this, "message", {
      value: message2,
      enumerable: true,
      writable: true,
      configurable: true
    });
    this.name = "AxiosError";
    this.isAxiosError = true;
    code && (this.code = code);
    config && (this.config = config);
    request2 && (this.request = request2);
    if (response) {
      this.response = response;
      this.status = response.status;
    }
  }
  toJSON() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: utils$1.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
AxiosError$1.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
AxiosError$1.ERR_BAD_OPTION = "ERR_BAD_OPTION";
AxiosError$1.ECONNABORTED = "ECONNABORTED";
AxiosError$1.ETIMEDOUT = "ETIMEDOUT";
AxiosError$1.ERR_NETWORK = "ERR_NETWORK";
AxiosError$1.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
AxiosError$1.ERR_DEPRECATED = "ERR_DEPRECATED";
AxiosError$1.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
AxiosError$1.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
AxiosError$1.ERR_CANCELED = "ERR_CANCELED";
AxiosError$1.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
AxiosError$1.ERR_INVALID_URL = "ERR_INVALID_URL";
const httpAdapter = null;
function isVisitable(thing) {
  return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
}
function removeBrackets(key) {
  return utils$1.endsWith(key, "[]") ? key.slice(0, -2) : key;
}
function renderKey(path, key, dots) {
  if (!path) return key;
  return path.concat(key).map(function each(token, i2) {
    token = removeBrackets(token);
    return !dots && i2 ? "[" + token + "]" : token;
  }).join(dots ? "." : "");
}
function isFlatArray(arr) {
  return utils$1.isArray(arr) && !arr.some(isVisitable);
}
const predicates = utils$1.toFlatObject(utils$1, {}, null, function filter(prop) {
  return /^is[A-Z]/.test(prop);
});
function toFormData$1(obj, formData, options) {
  if (!utils$1.isObject(obj)) {
    throw new TypeError("target must be an object");
  }
  formData = formData || new FormData();
  options = utils$1.toFlatObject(
    options,
    {
      metaTokens: true,
      dots: false,
      indexes: false
    },
    false,
    function defined(option2, source) {
      return !utils$1.isUndefined(source[option2]);
    }
  );
  const metaTokens = options.metaTokens;
  const visitor = options.visitor || defaultVisitor;
  const dots = options.dots;
  const indexes = options.indexes;
  const _Blob = options.Blob || typeof Blob !== "undefined" && Blob;
  const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
  if (!utils$1.isFunction(visitor)) {
    throw new TypeError("visitor must be a function");
  }
  function convertValue(value) {
    if (value === null) return "";
    if (utils$1.isDate(value)) {
      return value.toISOString();
    }
    if (utils$1.isBoolean(value)) {
      return value.toString();
    }
    if (!useBlob && utils$1.isBlob(value)) {
      throw new AxiosError$1("Blob is not supported. Use a Buffer instead.");
    }
    if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
      return useBlob && typeof Blob === "function" ? new Blob([value]) : Buffer.from(value);
    }
    return value;
  }
  function defaultVisitor(value, key, path) {
    let arr = value;
    if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }
    if (value && !path && typeof value === "object") {
      if (utils$1.endsWith(key, "{}")) {
        key = metaTokens ? key : key.slice(0, -2);
        value = JSON.stringify(value);
      } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) && (arr = utils$1.toArray(value))) {
        key = removeBrackets(key);
        arr.forEach(function each(el, index2) {
          !(utils$1.isUndefined(el) || el === null) && formData.append(
            // eslint-disable-next-line no-nested-ternary
            indexes === true ? renderKey([key], index2, dots) : indexes === null ? key : key + "[]",
            convertValue(el)
          );
        });
        return false;
      }
    }
    if (isVisitable(value)) {
      return true;
    }
    formData.append(renderKey(path, key, dots), convertValue(value));
    return false;
  }
  const stack2 = [];
  const exposedHelpers = Object.assign(predicates, {
    defaultVisitor,
    convertValue,
    isVisitable
  });
  function build(value, path) {
    if (utils$1.isUndefined(value)) return;
    if (stack2.indexOf(value) !== -1) {
      throw Error("Circular reference detected in " + path.join("."));
    }
    stack2.push(value);
    utils$1.forEach(value, function each(el, key) {
      const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(formData, el, utils$1.isString(key) ? key.trim() : key, path, exposedHelpers);
      if (result === true) {
        build(el, path ? path.concat(key) : [key]);
      }
    });
    stack2.pop();
  }
  if (!utils$1.isObject(obj)) {
    throw new TypeError("data must be an object");
  }
  build(obj);
  return formData;
}
function encode$1(str) {
  const charMap = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(str).replace(/[!'()~]|%20|%00/g, function replacer(match) {
    return charMap[match];
  });
}
function AxiosURLSearchParams(params, options) {
  this._pairs = [];
  params && toFormData$1(params, this, options);
}
const prototype = AxiosURLSearchParams.prototype;
prototype.append = function append(name, value) {
  this._pairs.push([name, value]);
};
prototype.toString = function toString2(encoder) {
  const _encode = encoder ? function(value) {
    return encoder.call(this, value, encode$1);
  } : encode$1;
  return this._pairs.map(function each(pair) {
    return _encode(pair[0]) + "=" + _encode(pair[1]);
  }, "").join("&");
};
function encode(val) {
  return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function buildURL(url, params, options) {
  if (!params) {
    return url;
  }
  const _encode = options && options.encode || encode;
  const _options = utils$1.isFunction(options) ? {
    serialize: options
  } : options;
  const serializeFn = _options && _options.serialize;
  let serializedParams;
  if (serializeFn) {
    serializedParams = serializeFn(params, _options);
  } else {
    serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
  }
  if (serializedParams) {
    const hashmarkIndex = url.indexOf("#");
    if (hashmarkIndex !== -1) {
      url = url.slice(0, hashmarkIndex);
    }
    url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
  }
  return url;
}
class InterceptorManager {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(fulfilled, rejected, options) {
    this.handlers.push({
      fulfilled,
      rejected,
      synchronous: options ? options.synchronous : false,
      runWhen: options ? options.runWhen : null
    });
    return this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(id) {
    if (this.handlers[id]) {
      this.handlers[id] = null;
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    if (this.handlers) {
      this.handlers = [];
    }
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(fn) {
    utils$1.forEach(this.handlers, function forEachHandler(h) {
      if (h !== null) {
        fn(h);
      }
    });
  }
}
const transitionalDefaults = {
  silentJSONParsing: true,
  forcedJSONParsing: true,
  clarifyTimeoutError: false,
  legacyInterceptorReqResOrdering: true
};
const URLSearchParams$1 = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams;
const FormData$1 = typeof FormData !== "undefined" ? FormData : null;
const Blob$1 = typeof Blob !== "undefined" ? Blob : null;
const platform$1 = {
  isBrowser: true,
  classes: {
    URLSearchParams: URLSearchParams$1,
    FormData: FormData$1,
    Blob: Blob$1
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
};
const hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
const _navigator = typeof navigator === "object" && navigator || void 0;
const hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
const hasStandardBrowserWebWorkerEnv = (() => {
  return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
  self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
})();
const origin = hasBrowserEnv && window.location.href || "http://localhost";
const utils = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv,
  hasStandardBrowserEnv,
  hasStandardBrowserWebWorkerEnv,
  navigator: _navigator,
  origin
}, Symbol.toStringTag, { value: "Module" }));
const platform = {
  ...utils,
  ...platform$1
};
function toURLEncodedForm(data, options) {
  return toFormData$1(data, new platform.classes.URLSearchParams(), {
    visitor: function(value, key, path, helpers) {
      if (platform.isNode && utils$1.isBuffer(value)) {
        this.append(key, value.toString("base64"));
        return false;
      }
      return helpers.defaultVisitor.apply(this, arguments);
    },
    ...options
  });
}
function parsePropPath(name) {
  return utils$1.matchAll(/\w+|\[(\w*)]/g, name).map((match) => {
    return match[0] === "[]" ? "" : match[1] || match[0];
  });
}
function arrayToObject(arr) {
  const obj = {};
  const keys = Object.keys(arr);
  let i2;
  const len = keys.length;
  let key;
  for (i2 = 0; i2 < len; i2++) {
    key = keys[i2];
    obj[key] = arr[key];
  }
  return obj;
}
function formDataToJSON(formData) {
  function buildPath(path, value, target, index2) {
    let name = path[index2++];
    if (name === "__proto__") return true;
    const isNumericKey = Number.isFinite(+name);
    const isLast = index2 >= path.length;
    name = !name && utils$1.isArray(target) ? target.length : name;
    if (isLast) {
      if (utils$1.hasOwnProp(target, name)) {
        target[name] = [target[name], value];
      } else {
        target[name] = value;
      }
      return !isNumericKey;
    }
    if (!target[name] || !utils$1.isObject(target[name])) {
      target[name] = [];
    }
    const result = buildPath(path, value, target[name], index2);
    if (result && utils$1.isArray(target[name])) {
      target[name] = arrayToObject(target[name]);
    }
    return !isNumericKey;
  }
  if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
    const obj = {};
    utils$1.forEachEntry(formData, (name, value) => {
      buildPath(parsePropPath(name), value, obj, 0);
    });
    return obj;
  }
  return null;
}
function stringifySafely(rawValue, parser, encoder) {
  if (utils$1.isString(rawValue)) {
    try {
      (parser || JSON.parse)(rawValue);
      return utils$1.trim(rawValue);
    } catch (e2) {
      if (e2.name !== "SyntaxError") {
        throw e2;
      }
    }
  }
  return (encoder || JSON.stringify)(rawValue);
}
const defaults$1 = {
  transitional: transitionalDefaults,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function transformRequest(data, headers) {
      const contentType = headers.getContentType() || "";
      const hasJSONContentType = contentType.indexOf("application/json") > -1;
      const isObjectPayload = utils$1.isObject(data);
      if (isObjectPayload && utils$1.isHTMLForm(data)) {
        data = new FormData(data);
      }
      const isFormData2 = utils$1.isFormData(data);
      if (isFormData2) {
        return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
      }
      if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (utils$1.isArrayBufferView(data)) {
        return data.buffer;
      }
      if (utils$1.isURLSearchParams(data)) {
        headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
        return data.toString();
      }
      let isFileList2;
      if (isObjectPayload) {
        if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
          return toURLEncodedForm(data, this.formSerializer).toString();
        }
        if ((isFileList2 = utils$1.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
          const _FormData = this.env && this.env.FormData;
          return toFormData$1(
            isFileList2 ? { "files[]": data } : data,
            _FormData && new _FormData(),
            this.formSerializer
          );
        }
      }
      if (isObjectPayload || hasJSONContentType) {
        headers.setContentType("application/json", false);
        return stringifySafely(data);
      }
      return data;
    }
  ],
  transformResponse: [
    function transformResponse(data) {
      const transitional2 = this.transitional || defaults$1.transitional;
      const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
      const JSONRequested = this.responseType === "json";
      if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (data && utils$1.isString(data) && (forcedJSONParsing && !this.responseType || JSONRequested)) {
        const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
        const strictJSONParsing = !silentJSONParsing && JSONRequested;
        try {
          return JSON.parse(data, this.parseReviver);
        } catch (e2) {
          if (strictJSONParsing) {
            if (e2.name === "SyntaxError") {
              throw AxiosError$1.from(e2, AxiosError$1.ERR_BAD_RESPONSE, this, null, this.response);
            }
            throw e2;
          }
        }
      }
      return data;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: platform.classes.FormData,
    Blob: platform.classes.Blob
  },
  validateStatus: function validateStatus(status) {
    return status >= 200 && status < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
utils$1.forEach(["delete", "get", "head", "post", "put", "patch"], (method) => {
  defaults$1.headers[method] = {};
});
const ignoreDuplicateOf = utils$1.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]);
const parseHeaders = (rawHeaders) => {
  const parsed = {};
  let key;
  let val;
  let i2;
  rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
    i2 = line.indexOf(":");
    key = line.substring(0, i2).trim().toLowerCase();
    val = line.substring(i2 + 1).trim();
    if (!key || parsed[key] && ignoreDuplicateOf[key]) {
      return;
    }
    if (key === "set-cookie") {
      if (parsed[key]) {
        parsed[key].push(val);
      } else {
        parsed[key] = [val];
      }
    } else {
      parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
    }
  });
  return parsed;
};
const $internals = Symbol("internals");
function normalizeHeader(header) {
  return header && String(header).trim().toLowerCase();
}
function normalizeValue(value) {
  if (value === false || value == null) {
    return value;
  }
  return utils$1.isArray(value) ? value.map(normalizeValue) : String(value);
}
function parseTokens(str) {
  const tokens = /* @__PURE__ */ Object.create(null);
  const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let match;
  while (match = tokensRE.exec(str)) {
    tokens[match[1]] = match[2];
  }
  return tokens;
}
const isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
  if (utils$1.isFunction(filter2)) {
    return filter2.call(this, value, header);
  }
  if (isHeaderNameFilter) {
    value = header;
  }
  if (!utils$1.isString(value)) return;
  if (utils$1.isString(filter2)) {
    return value.indexOf(filter2) !== -1;
  }
  if (utils$1.isRegExp(filter2)) {
    return filter2.test(value);
  }
}
function formatHeader(header) {
  return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
    return char.toUpperCase() + str;
  });
}
function buildAccessors(obj, header) {
  const accessorName = utils$1.toCamelCase(" " + header);
  ["get", "set", "has"].forEach((methodName) => {
    Object.defineProperty(obj, methodName + accessorName, {
      value: function(arg1, arg2, arg3) {
        return this[methodName].call(this, header, arg1, arg2, arg3);
      },
      configurable: true
    });
  });
}
let AxiosHeaders$1 = class AxiosHeaders {
  constructor(headers) {
    headers && this.set(headers);
  }
  set(header, valueOrRewrite, rewrite) {
    const self2 = this;
    function setHeader(_value, _header, _rewrite) {
      const lHeader = normalizeHeader(_header);
      if (!lHeader) {
        throw new Error("header name must be a non-empty string");
      }
      const key = utils$1.findKey(self2, lHeader);
      if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
        self2[key || _header] = normalizeValue(_value);
      }
    }
    const setHeaders = (headers, _rewrite) => utils$1.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
    if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
      setHeaders(header, valueOrRewrite);
    } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
      setHeaders(parseHeaders(header), valueOrRewrite);
    } else if (utils$1.isObject(header) && utils$1.isIterable(header)) {
      let obj = {}, dest, key;
      for (const entry of header) {
        if (!utils$1.isArray(entry)) {
          throw TypeError("Object iterator must return a key-value pair");
        }
        obj[key = entry[0]] = (dest = obj[key]) ? utils$1.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]] : entry[1];
      }
      setHeaders(obj, valueOrRewrite);
    } else {
      header != null && setHeader(valueOrRewrite, header, rewrite);
    }
    return this;
  }
  get(header, parser) {
    header = normalizeHeader(header);
    if (header) {
      const key = utils$1.findKey(this, header);
      if (key) {
        const value = this[key];
        if (!parser) {
          return value;
        }
        if (parser === true) {
          return parseTokens(value);
        }
        if (utils$1.isFunction(parser)) {
          return parser.call(this, value, key);
        }
        if (utils$1.isRegExp(parser)) {
          return parser.exec(value);
        }
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(header, matcher) {
    header = normalizeHeader(header);
    if (header) {
      const key = utils$1.findKey(this, header);
      return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
    }
    return false;
  }
  delete(header, matcher) {
    const self2 = this;
    let deleted = false;
    function deleteHeader(_header) {
      _header = normalizeHeader(_header);
      if (_header) {
        const key = utils$1.findKey(self2, _header);
        if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
          delete self2[key];
          deleted = true;
        }
      }
    }
    if (utils$1.isArray(header)) {
      header.forEach(deleteHeader);
    } else {
      deleteHeader(header);
    }
    return deleted;
  }
  clear(matcher) {
    const keys = Object.keys(this);
    let i2 = keys.length;
    let deleted = false;
    while (i2--) {
      const key = keys[i2];
      if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
        delete this[key];
        deleted = true;
      }
    }
    return deleted;
  }
  normalize(format) {
    const self2 = this;
    const headers = {};
    utils$1.forEach(this, (value, header) => {
      const key = utils$1.findKey(headers, header);
      if (key) {
        self2[key] = normalizeValue(value);
        delete self2[header];
        return;
      }
      const normalized = format ? formatHeader(header) : String(header).trim();
      if (normalized !== header) {
        delete self2[header];
      }
      self2[normalized] = normalizeValue(value);
      headers[normalized] = true;
    });
    return this;
  }
  concat(...targets) {
    return this.constructor.concat(this, ...targets);
  }
  toJSON(asStrings) {
    const obj = /* @__PURE__ */ Object.create(null);
    utils$1.forEach(this, (value, header) => {
      value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(", ") : value);
    });
    return obj;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(thing) {
    return thing instanceof this ? thing : new this(thing);
  }
  static concat(first, ...targets) {
    const computed2 = new this(first);
    targets.forEach((target) => computed2.set(target));
    return computed2;
  }
  static accessor(header) {
    const internals = this[$internals] = this[$internals] = {
      accessors: {}
    };
    const accessors = internals.accessors;
    const prototype2 = this.prototype;
    function defineAccessor(_header) {
      const lHeader = normalizeHeader(_header);
      if (!accessors[lHeader]) {
        buildAccessors(prototype2, _header);
        accessors[lHeader] = true;
      }
    }
    utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
    return this;
  }
};
AxiosHeaders$1.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
utils$1.reduceDescriptors(AxiosHeaders$1.prototype, ({ value }, key) => {
  let mapped = key[0].toUpperCase() + key.slice(1);
  return {
    get: () => value,
    set(headerValue) {
      this[mapped] = headerValue;
    }
  };
});
utils$1.freezeMethods(AxiosHeaders$1);
function transformData(fns, response) {
  const config = this || defaults$1;
  const context = response || config;
  const headers = AxiosHeaders$1.from(context.headers);
  let data = context.data;
  utils$1.forEach(fns, function transform2(fn) {
    data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
  });
  headers.normalize();
  return data;
}
function isCancel$1(value) {
  return !!(value && value.__CANCEL__);
}
let CanceledError$1 = class CanceledError extends AxiosError$1 {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(message2, config, request2) {
    super(message2 == null ? "canceled" : message2, AxiosError$1.ERR_CANCELED, config, request2);
    this.name = "CanceledError";
    this.__CANCEL__ = true;
  }
};
function settle(resolve, reject, response) {
  const validateStatus2 = response.config.validateStatus;
  if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
    resolve(response);
  } else {
    reject(
      new AxiosError$1(
        "Request failed with status code " + response.status,
        [AxiosError$1.ERR_BAD_REQUEST, AxiosError$1.ERR_BAD_RESPONSE][Math.floor(response.status / 100) - 4],
        response.config,
        response.request,
        response
      )
    );
  }
}
function parseProtocol(url) {
  const match = /^([-+\w]{1,25})(:?\/\/|:)/.exec(url);
  return match && match[1] || "";
}
function speedometer(samplesCount, min) {
  samplesCount = samplesCount || 10;
  const bytes = new Array(samplesCount);
  const timestamps = new Array(samplesCount);
  let head = 0;
  let tail = 0;
  let firstSampleTS;
  min = min !== void 0 ? min : 1e3;
  return function push(chunkLength) {
    const now = Date.now();
    const startedAt = timestamps[tail];
    if (!firstSampleTS) {
      firstSampleTS = now;
    }
    bytes[head] = chunkLength;
    timestamps[head] = now;
    let i2 = tail;
    let bytesCount = 0;
    while (i2 !== head) {
      bytesCount += bytes[i2++];
      i2 = i2 % samplesCount;
    }
    head = (head + 1) % samplesCount;
    if (head === tail) {
      tail = (tail + 1) % samplesCount;
    }
    if (now - firstSampleTS < min) {
      return;
    }
    const passed = startedAt && now - startedAt;
    return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
  };
}
function throttle$1(fn, freq) {
  let timestamp = 0;
  let threshold = 1e3 / freq;
  let lastArgs;
  let timer;
  const invoke = (args, now = Date.now()) => {
    timestamp = now;
    lastArgs = null;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    fn(...args);
  };
  const throttled = (...args) => {
    const now = Date.now();
    const passed = now - timestamp;
    if (passed >= threshold) {
      invoke(args, now);
    } else {
      lastArgs = args;
      if (!timer) {
        timer = setTimeout(() => {
          timer = null;
          invoke(lastArgs);
        }, threshold - passed);
      }
    }
  };
  const flush = () => lastArgs && invoke(lastArgs);
  return [throttled, flush];
}
const progressEventReducer = (listener, isDownloadStream, freq = 3) => {
  let bytesNotified = 0;
  const _speedometer = speedometer(50, 250);
  return throttle$1((e2) => {
    const loaded = e2.loaded;
    const total = e2.lengthComputable ? e2.total : void 0;
    const progressBytes = loaded - bytesNotified;
    const rate = _speedometer(progressBytes);
    const inRange = loaded <= total;
    bytesNotified = loaded;
    const data = {
      loaded,
      total,
      progress: total ? loaded / total : void 0,
      bytes: progressBytes,
      rate: rate ? rate : void 0,
      estimated: rate && total && inRange ? (total - loaded) / rate : void 0,
      event: e2,
      lengthComputable: total != null,
      [isDownloadStream ? "download" : "upload"]: true
    };
    listener(data);
  }, freq);
};
const progressEventDecorator = (total, throttled) => {
  const lengthComputable = total != null;
  return [
    (loaded) => throttled[0]({
      lengthComputable,
      total,
      loaded
    }),
    throttled[1]
  ];
};
const asyncDecorator = (fn) => (...args) => utils$1.asap(() => fn(...args));
const isURLSameOrigin = platform.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2, isMSIE) => (url) => {
  url = new URL(url, platform.origin);
  return origin2.protocol === url.protocol && origin2.host === url.host && (isMSIE || origin2.port === url.port);
})(
  new URL(platform.origin),
  platform.navigator && /(msie|trident)/i.test(platform.navigator.userAgent)
) : () => true;
const cookies = platform.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(name, value, expires, path, domain, secure, sameSite) {
      if (typeof document === "undefined") return;
      const cookie = [`${name}=${encodeURIComponent(value)}`];
      if (utils$1.isNumber(expires)) {
        cookie.push(`expires=${new Date(expires).toUTCString()}`);
      }
      if (utils$1.isString(path)) {
        cookie.push(`path=${path}`);
      }
      if (utils$1.isString(domain)) {
        cookie.push(`domain=${domain}`);
      }
      if (secure === true) {
        cookie.push("secure");
      }
      if (utils$1.isString(sameSite)) {
        cookie.push(`SameSite=${sameSite}`);
      }
      document.cookie = cookie.join("; ");
    },
    read(name) {
      if (typeof document === "undefined") return null;
      const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return match ? decodeURIComponent(match[1]) : null;
    },
    remove(name) {
      this.write(name, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function isAbsoluteURL(url) {
  if (typeof url !== "string") {
    return false;
  }
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
}
function combineURLs(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/?\/$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
}
function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls) {
  let isRelativeUrl = !isAbsoluteURL(requestedURL);
  if (baseURL && (isRelativeUrl || allowAbsoluteUrls == false)) {
    return combineURLs(baseURL, requestedURL);
  }
  return requestedURL;
}
const headersToObject = (thing) => thing instanceof AxiosHeaders$1 ? { ...thing } : thing;
function mergeConfig$1(config1, config2) {
  config2 = config2 || {};
  const config = {};
  function getMergedValue(target, source, prop, caseless) {
    if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
      return utils$1.merge.call({ caseless }, target, source);
    } else if (utils$1.isPlainObject(source)) {
      return utils$1.merge({}, source);
    } else if (utils$1.isArray(source)) {
      return source.slice();
    }
    return source;
  }
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!utils$1.isUndefined(a)) {
      return getMergedValue(void 0, a, prop, caseless);
    }
  }
  function valueFromConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(void 0, b);
    }
  }
  function defaultToConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(void 0, b);
    } else if (!utils$1.isUndefined(a)) {
      return getMergedValue(void 0, a);
    }
  }
  function mergeDirectKeys(a, b, prop) {
    if (prop in config2) {
      return getMergedValue(a, b);
    } else if (prop in config1) {
      return getMergedValue(void 0, a);
    }
  }
  const mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
  };
  utils$1.forEach(Object.keys({ ...config1, ...config2 }), function computeConfigValue(prop) {
    if (prop === "__proto__" || prop === "constructor" || prop === "prototype") return;
    const merge2 = utils$1.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
    const configValue = merge2(config1[prop], config2[prop], prop);
    utils$1.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
  });
  return config;
}
const resolveConfig = (config) => {
  const newConfig = mergeConfig$1({}, config);
  let { data, withXSRFToken, xsrfHeaderName, xsrfCookieName, headers, auth: auth2 } = newConfig;
  newConfig.headers = headers = AxiosHeaders$1.from(headers);
  newConfig.url = buildURL(
    buildFullPath(newConfig.baseURL, newConfig.url, newConfig.allowAbsoluteUrls),
    config.params,
    config.paramsSerializer
  );
  if (auth2) {
    headers.set(
      "Authorization",
      "Basic " + btoa(
        (auth2.username || "") + ":" + (auth2.password ? unescape(encodeURIComponent(auth2.password)) : "")
      )
    );
  }
  if (utils$1.isFormData(data)) {
    if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv) {
      headers.setContentType(void 0);
    } else if (utils$1.isFunction(data.getHeaders)) {
      const formHeaders = data.getHeaders();
      const allowedHeaders = ["content-type", "content-length"];
      Object.entries(formHeaders).forEach(([key, val]) => {
        if (allowedHeaders.includes(key.toLowerCase())) {
          headers.set(key, val);
        }
      });
    }
  }
  if (platform.hasStandardBrowserEnv) {
    withXSRFToken && utils$1.isFunction(withXSRFToken) && (withXSRFToken = withXSRFToken(newConfig));
    if (withXSRFToken || withXSRFToken !== false && isURLSameOrigin(newConfig.url)) {
      const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies.read(xsrfCookieName);
      if (xsrfValue) {
        headers.set(xsrfHeaderName, xsrfValue);
      }
    }
  }
  return newConfig;
};
const isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
const xhrAdapter = isXHRAdapterSupported && function(config) {
  return new Promise(function dispatchXhrRequest(resolve, reject) {
    const _config = resolveConfig(config);
    let requestData = _config.data;
    const requestHeaders = AxiosHeaders$1.from(_config.headers).normalize();
    let { responseType, onUploadProgress, onDownloadProgress } = _config;
    let onCanceled;
    let uploadThrottled, downloadThrottled;
    let flushUpload, flushDownload;
    function done() {
      flushUpload && flushUpload();
      flushDownload && flushDownload();
      _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
      _config.signal && _config.signal.removeEventListener("abort", onCanceled);
    }
    let request2 = new XMLHttpRequest();
    request2.open(_config.method.toUpperCase(), _config.url, true);
    request2.timeout = _config.timeout;
    function onloadend() {
      if (!request2) {
        return;
      }
      const responseHeaders = AxiosHeaders$1.from(
        "getAllResponseHeaders" in request2 && request2.getAllResponseHeaders()
      );
      const responseData = !responseType || responseType === "text" || responseType === "json" ? request2.responseText : request2.response;
      const response = {
        data: responseData,
        status: request2.status,
        statusText: request2.statusText,
        headers: responseHeaders,
        config,
        request: request2
      };
      settle(
        function _resolve(value) {
          resolve(value);
          done();
        },
        function _reject(err) {
          reject(err);
          done();
        },
        response
      );
      request2 = null;
    }
    if ("onloadend" in request2) {
      request2.onloadend = onloadend;
    } else {
      request2.onreadystatechange = function handleLoad() {
        if (!request2 || request2.readyState !== 4) {
          return;
        }
        if (request2.status === 0 && !(request2.responseURL && request2.responseURL.indexOf("file:") === 0)) {
          return;
        }
        setTimeout(onloadend);
      };
    }
    request2.onabort = function handleAbort() {
      if (!request2) {
        return;
      }
      reject(new AxiosError$1("Request aborted", AxiosError$1.ECONNABORTED, config, request2));
      request2 = null;
    };
    request2.onerror = function handleError(event) {
      const msg = event && event.message ? event.message : "Network Error";
      const err = new AxiosError$1(msg, AxiosError$1.ERR_NETWORK, config, request2);
      err.event = event || null;
      reject(err);
      request2 = null;
    };
    request2.ontimeout = function handleTimeout() {
      let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
      const transitional2 = _config.transitional || transitionalDefaults;
      if (_config.timeoutErrorMessage) {
        timeoutErrorMessage = _config.timeoutErrorMessage;
      }
      reject(
        new AxiosError$1(
          timeoutErrorMessage,
          transitional2.clarifyTimeoutError ? AxiosError$1.ETIMEDOUT : AxiosError$1.ECONNABORTED,
          config,
          request2
        )
      );
      request2 = null;
    };
    requestData === void 0 && requestHeaders.setContentType(null);
    if ("setRequestHeader" in request2) {
      utils$1.forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
        request2.setRequestHeader(key, val);
      });
    }
    if (!utils$1.isUndefined(_config.withCredentials)) {
      request2.withCredentials = !!_config.withCredentials;
    }
    if (responseType && responseType !== "json") {
      request2.responseType = _config.responseType;
    }
    if (onDownloadProgress) {
      [downloadThrottled, flushDownload] = progressEventReducer(onDownloadProgress, true);
      request2.addEventListener("progress", downloadThrottled);
    }
    if (onUploadProgress && request2.upload) {
      [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
      request2.upload.addEventListener("progress", uploadThrottled);
      request2.upload.addEventListener("loadend", flushUpload);
    }
    if (_config.cancelToken || _config.signal) {
      onCanceled = (cancel) => {
        if (!request2) {
          return;
        }
        reject(!cancel || cancel.type ? new CanceledError$1(null, config, request2) : cancel);
        request2.abort();
        request2 = null;
      };
      _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
      if (_config.signal) {
        _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
      }
    }
    const protocol = parseProtocol(_config.url);
    if (protocol && platform.protocols.indexOf(protocol) === -1) {
      reject(
        new AxiosError$1(
          "Unsupported protocol " + protocol + ":",
          AxiosError$1.ERR_BAD_REQUEST,
          config
        )
      );
      return;
    }
    request2.send(requestData || null);
  });
};
const composeSignals = (signals, timeout) => {
  const { length } = signals = signals ? signals.filter(Boolean) : [];
  if (timeout || length) {
    let controller = new AbortController();
    let aborted;
    const onabort = function(reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(
          err instanceof AxiosError$1 ? err : new CanceledError$1(err instanceof Error ? err.message : err)
        );
      }
    };
    let timer = timeout && setTimeout(() => {
      timer = null;
      onabort(new AxiosError$1(`timeout of ${timeout}ms exceeded`, AxiosError$1.ETIMEDOUT));
    }, timeout);
    const unsubscribe = () => {
      if (signals) {
        timer && clearTimeout(timer);
        timer = null;
        signals.forEach((signal2) => {
          signal2.unsubscribe ? signal2.unsubscribe(onabort) : signal2.removeEventListener("abort", onabort);
        });
        signals = null;
      }
    };
    signals.forEach((signal2) => signal2.addEventListener("abort", onabort));
    const { signal } = controller;
    signal.unsubscribe = () => utils$1.asap(unsubscribe);
    return signal;
  }
};
const streamChunk = function* (chunk, chunkSize) {
  let len = chunk.byteLength;
  if (len < chunkSize) {
    yield chunk;
    return;
  }
  let pos = 0;
  let end;
  while (pos < len) {
    end = pos + chunkSize;
    yield chunk.slice(pos, end);
    pos = end;
  }
};
const readBytes = async function* (iterable, chunkSize) {
  for await (const chunk of readStream(iterable)) {
    yield* streamChunk(chunk, chunkSize);
  }
};
const readStream = async function* (stream) {
  if (stream[Symbol.asyncIterator]) {
    yield* stream;
    return;
  }
  const reader = stream.getReader();
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      yield value;
    }
  } finally {
    await reader.cancel();
  }
};
const trackStream = (stream, chunkSize, onProgress, onFinish) => {
  const iterator2 = readBytes(stream, chunkSize);
  let bytes = 0;
  let done;
  let _onFinish = (e2) => {
    if (!done) {
      done = true;
      onFinish && onFinish(e2);
    }
  };
  return new ReadableStream(
    {
      async pull(controller) {
        try {
          const { done: done2, value } = await iterator2.next();
          if (done2) {
            _onFinish();
            controller.close();
            return;
          }
          let len = value.byteLength;
          if (onProgress) {
            let loadedBytes = bytes += len;
            onProgress(loadedBytes);
          }
          controller.enqueue(new Uint8Array(value));
        } catch (err) {
          _onFinish(err);
          throw err;
        }
      },
      cancel(reason) {
        _onFinish(reason);
        return iterator2.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
};
const DEFAULT_CHUNK_SIZE = 64 * 1024;
const { isFunction } = utils$1;
const globalFetchAPI = (({ Request, Response }) => ({
  Request,
  Response
}))(utils$1.global);
const { ReadableStream: ReadableStream$1, TextEncoder } = utils$1.global;
const test = (fn, ...args) => {
  try {
    return !!fn(...args);
  } catch (e2) {
    return false;
  }
};
const factory = (env) => {
  env = utils$1.merge.call(
    {
      skipUndefined: true
    },
    globalFetchAPI,
    env
  );
  const { fetch: envFetch, Request, Response } = env;
  const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === "function";
  const isRequestSupported = isFunction(Request);
  const isResponseSupported = isFunction(Response);
  if (!isFetchSupported) {
    return false;
  }
  const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream$1);
  const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
  const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
    let duplexAccessed = false;
    const hasContentType = new Request(platform.origin, {
      body: new ReadableStream$1(),
      method: "POST",
      get duplex() {
        duplexAccessed = true;
        return "half";
      }
    }).headers.has("Content-Type");
    return duplexAccessed && !hasContentType;
  });
  const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => utils$1.isReadableStream(new Response("").body));
  const resolvers = {
    stream: supportsResponseStream && ((res) => res.body)
  };
  isFetchSupported && (() => {
    ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
      !resolvers[type] && (resolvers[type] = (res, config) => {
        let method = res && res[type];
        if (method) {
          return method.call(res);
        }
        throw new AxiosError$1(
          `Response type '${type}' is not supported`,
          AxiosError$1.ERR_NOT_SUPPORT,
          config
        );
      });
    });
  })();
  const getBodyLength = async (body) => {
    if (body == null) {
      return 0;
    }
    if (utils$1.isBlob(body)) {
      return body.size;
    }
    if (utils$1.isSpecCompliantForm(body)) {
      const _request = new Request(platform.origin, {
        method: "POST",
        body
      });
      return (await _request.arrayBuffer()).byteLength;
    }
    if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
      return body.byteLength;
    }
    if (utils$1.isURLSearchParams(body)) {
      body = body + "";
    }
    if (utils$1.isString(body)) {
      return (await encodeText(body)).byteLength;
    }
  };
  const resolveBodyLength = async (headers, body) => {
    const length = utils$1.toFiniteNumber(headers.getContentLength());
    return length == null ? getBodyLength(body) : length;
  };
  return async (config) => {
    let {
      url,
      method,
      data,
      signal,
      cancelToken,
      timeout,
      onDownloadProgress,
      onUploadProgress,
      responseType,
      headers,
      withCredentials = "same-origin",
      fetchOptions
    } = resolveConfig(config);
    let _fetch = envFetch || fetch;
    responseType = responseType ? (responseType + "").toLowerCase() : "text";
    let composedSignal = composeSignals(
      [signal, cancelToken && cancelToken.toAbortSignal()],
      timeout
    );
    let request2 = null;
    const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
      composedSignal.unsubscribe();
    });
    let requestContentLength;
    try {
      if (onUploadProgress && supportsRequestStream && method !== "get" && method !== "head" && (requestContentLength = await resolveBodyLength(headers, data)) !== 0) {
        let _request = new Request(url, {
          method: "POST",
          body: data,
          duplex: "half"
        });
        let contentTypeHeader;
        if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
          headers.setContentType(contentTypeHeader);
        }
        if (_request.body) {
          const [onProgress, flush] = progressEventDecorator(
            requestContentLength,
            progressEventReducer(asyncDecorator(onUploadProgress))
          );
          data = trackStream(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
        }
      }
      if (!utils$1.isString(withCredentials)) {
        withCredentials = withCredentials ? "include" : "omit";
      }
      const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
      const resolvedOptions = {
        ...fetchOptions,
        signal: composedSignal,
        method: method.toUpperCase(),
        headers: headers.normalize().toJSON(),
        body: data,
        duplex: "half",
        credentials: isCredentialsSupported ? withCredentials : void 0
      };
      request2 = isRequestSupported && new Request(url, resolvedOptions);
      let response = await (isRequestSupported ? _fetch(request2, fetchOptions) : _fetch(url, resolvedOptions));
      const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
      if (supportsResponseStream && (onDownloadProgress || isStreamResponse && unsubscribe)) {
        const options = {};
        ["status", "statusText", "headers"].forEach((prop) => {
          options[prop] = response[prop];
        });
        const responseContentLength = utils$1.toFiniteNumber(response.headers.get("content-length"));
        const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
          responseContentLength,
          progressEventReducer(asyncDecorator(onDownloadProgress), true)
        ) || [];
        response = new Response(
          trackStream(response.body, DEFAULT_CHUNK_SIZE, onProgress, () => {
            flush && flush();
            unsubscribe && unsubscribe();
          }),
          options
        );
      }
      responseType = responseType || "text";
      let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || "text"](
        response,
        config
      );
      !isStreamResponse && unsubscribe && unsubscribe();
      return await new Promise((resolve, reject) => {
        settle(resolve, reject, {
          data: responseData,
          headers: AxiosHeaders$1.from(response.headers),
          status: response.status,
          statusText: response.statusText,
          config,
          request: request2
        });
      });
    } catch (err) {
      unsubscribe && unsubscribe();
      if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
        throw Object.assign(
          new AxiosError$1(
            "Network Error",
            AxiosError$1.ERR_NETWORK,
            config,
            request2,
            err && err.response
          ),
          {
            cause: err.cause || err
          }
        );
      }
      throw AxiosError$1.from(err, err && err.code, config, request2, err && err.response);
    }
  };
};
const seedCache = /* @__PURE__ */ new Map();
const getFetch = (config) => {
  let env = config && config.env || {};
  const { fetch: fetch2, Request, Response } = env;
  const seeds = [Request, Response, fetch2];
  let len = seeds.length, i2 = len, seed, target, map = seedCache;
  while (i2--) {
    seed = seeds[i2];
    target = map.get(seed);
    target === void 0 && map.set(seed, target = i2 ? /* @__PURE__ */ new Map() : factory(env));
    map = target;
  }
  return target;
};
getFetch();
const knownAdapters = {
  http: httpAdapter,
  xhr: xhrAdapter,
  fetch: {
    get: getFetch
  }
};
utils$1.forEach(knownAdapters, (fn, value) => {
  if (fn) {
    try {
      Object.defineProperty(fn, "name", { value });
    } catch (e2) {
    }
    Object.defineProperty(fn, "adapterName", { value });
  }
});
const renderReason = (reason) => `- ${reason}`;
const isResolvedHandle = (adapter) => utils$1.isFunction(adapter) || adapter === null || adapter === false;
function getAdapter$1(adapters2, config) {
  adapters2 = utils$1.isArray(adapters2) ? adapters2 : [adapters2];
  const { length } = adapters2;
  let nameOrAdapter;
  let adapter;
  const rejectedReasons = {};
  for (let i2 = 0; i2 < length; i2++) {
    nameOrAdapter = adapters2[i2];
    let id;
    adapter = nameOrAdapter;
    if (!isResolvedHandle(nameOrAdapter)) {
      adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
      if (adapter === void 0) {
        throw new AxiosError$1(`Unknown adapter '${id}'`);
      }
    }
    if (adapter && (utils$1.isFunction(adapter) || (adapter = adapter.get(config)))) {
      break;
    }
    rejectedReasons[id || "#" + i2] = adapter;
  }
  if (!adapter) {
    const reasons = Object.entries(rejectedReasons).map(
      ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
    );
    let s2 = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
    throw new AxiosError$1(
      `There is no suitable adapter to dispatch the request ` + s2,
      "ERR_NOT_SUPPORT"
    );
  }
  return adapter;
}
const adapters = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: getAdapter$1,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: knownAdapters
};
function throwIfCancellationRequested(config) {
  if (config.cancelToken) {
    config.cancelToken.throwIfRequested();
  }
  if (config.signal && config.signal.aborted) {
    throw new CanceledError$1(null, config);
  }
}
function dispatchRequest(config) {
  throwIfCancellationRequested(config);
  config.headers = AxiosHeaders$1.from(config.headers);
  config.data = transformData.call(config, config.transformRequest);
  if (["post", "put", "patch"].indexOf(config.method) !== -1) {
    config.headers.setContentType("application/x-www-form-urlencoded", false);
  }
  const adapter = adapters.getAdapter(config.adapter || defaults$1.adapter, config);
  return adapter(config).then(
    function onAdapterResolution(response) {
      throwIfCancellationRequested(config);
      response.data = transformData.call(config, config.transformResponse, response);
      response.headers = AxiosHeaders$1.from(response.headers);
      return response;
    },
    function onAdapterRejection(reason) {
      if (!isCancel$1(reason)) {
        throwIfCancellationRequested(config);
        if (reason && reason.response) {
          reason.response.data = transformData.call(
            config,
            config.transformResponse,
            reason.response
          );
          reason.response.headers = AxiosHeaders$1.from(reason.response.headers);
        }
      }
      return Promise.reject(reason);
    }
  );
}
const VERSION$1 = "1.13.6";
const validators$1 = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i2) => {
  validators$1[type] = function validator2(thing) {
    return typeof thing === type || "a" + (i2 < 1 ? "n " : " ") + type;
  };
});
const deprecatedWarnings = {};
validators$1.transitional = function transitional(validator2, version2, message2) {
  function formatMessage(opt, desc) {
    return "[Axios v" + VERSION$1 + "] Transitional option '" + opt + "'" + desc + (message2 ? ". " + message2 : "");
  }
  return (value, opt, opts) => {
    if (validator2 === false) {
      throw new AxiosError$1(
        formatMessage(opt, " has been removed" + (version2 ? " in " + version2 : "")),
        AxiosError$1.ERR_DEPRECATED
      );
    }
    if (version2 && !deprecatedWarnings[opt]) {
      deprecatedWarnings[opt] = true;
      console.warn(
        formatMessage(
          opt,
          " has been deprecated since v" + version2 + " and will be removed in the near future"
        )
      );
    }
    return validator2 ? validator2(value, opt, opts) : true;
  };
};
validators$1.spelling = function spelling(correctSpelling) {
  return (value, opt) => {
    console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
    return true;
  };
};
function assertOptions(options, schema, allowUnknown) {
  if (typeof options !== "object") {
    throw new AxiosError$1("options must be an object", AxiosError$1.ERR_BAD_OPTION_VALUE);
  }
  const keys = Object.keys(options);
  let i2 = keys.length;
  while (i2-- > 0) {
    const opt = keys[i2];
    const validator2 = schema[opt];
    if (validator2) {
      const value = options[opt];
      const result = value === void 0 || validator2(value, opt, options);
      if (result !== true) {
        throw new AxiosError$1(
          "option " + opt + " must be " + result,
          AxiosError$1.ERR_BAD_OPTION_VALUE
        );
      }
      continue;
    }
    if (allowUnknown !== true) {
      throw new AxiosError$1("Unknown option " + opt, AxiosError$1.ERR_BAD_OPTION);
    }
  }
}
const validator = {
  assertOptions,
  validators: validators$1
};
const validators = validator.validators;
let Axios$1 = class Axios {
  constructor(instanceConfig) {
    this.defaults = instanceConfig || {};
    this.interceptors = {
      request: new InterceptorManager(),
      response: new InterceptorManager()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(configOrUrl, config) {
    try {
      return await this._request(configOrUrl, config);
    } catch (err) {
      if (err instanceof Error) {
        let dummy = {};
        Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
        const stack2 = dummy.stack ? dummy.stack.replace(/^.+\n/, "") : "";
        try {
          if (!err.stack) {
            err.stack = stack2;
          } else if (stack2 && !String(err.stack).endsWith(stack2.replace(/^.+\n.+\n/, ""))) {
            err.stack += "\n" + stack2;
          }
        } catch (e2) {
        }
      }
      throw err;
    }
  }
  _request(configOrUrl, config) {
    if (typeof configOrUrl === "string") {
      config = config || {};
      config.url = configOrUrl;
    } else {
      config = configOrUrl || {};
    }
    config = mergeConfig$1(this.defaults, config);
    const { transitional: transitional2, paramsSerializer, headers } = config;
    if (transitional2 !== void 0) {
      validator.assertOptions(
        transitional2,
        {
          silentJSONParsing: validators.transitional(validators.boolean),
          forcedJSONParsing: validators.transitional(validators.boolean),
          clarifyTimeoutError: validators.transitional(validators.boolean),
          legacyInterceptorReqResOrdering: validators.transitional(validators.boolean)
        },
        false
      );
    }
    if (paramsSerializer != null) {
      if (utils$1.isFunction(paramsSerializer)) {
        config.paramsSerializer = {
          serialize: paramsSerializer
        };
      } else {
        validator.assertOptions(
          paramsSerializer,
          {
            encode: validators.function,
            serialize: validators.function
          },
          true
        );
      }
    }
    if (config.allowAbsoluteUrls !== void 0) ;
    else if (this.defaults.allowAbsoluteUrls !== void 0) {
      config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
    } else {
      config.allowAbsoluteUrls = true;
    }
    validator.assertOptions(
      config,
      {
        baseUrl: validators.spelling("baseURL"),
        withXsrfToken: validators.spelling("withXSRFToken")
      },
      true
    );
    config.method = (config.method || this.defaults.method || "get").toLowerCase();
    let contextHeaders = headers && utils$1.merge(headers.common, headers[config.method]);
    headers && utils$1.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (method) => {
      delete headers[method];
    });
    config.headers = AxiosHeaders$1.concat(contextHeaders, headers);
    const requestInterceptorChain = [];
    let synchronousRequestInterceptors = true;
    this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
      if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
        return;
      }
      synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
      const transitional3 = config.transitional || transitionalDefaults;
      const legacyInterceptorReqResOrdering = transitional3 && transitional3.legacyInterceptorReqResOrdering;
      if (legacyInterceptorReqResOrdering) {
        requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
      } else {
        requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      }
    });
    const responseInterceptorChain = [];
    this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
      responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
    });
    let promise;
    let i2 = 0;
    let len;
    if (!synchronousRequestInterceptors) {
      const chain = [dispatchRequest.bind(this), void 0];
      chain.unshift(...requestInterceptorChain);
      chain.push(...responseInterceptorChain);
      len = chain.length;
      promise = Promise.resolve(config);
      while (i2 < len) {
        promise = promise.then(chain[i2++], chain[i2++]);
      }
      return promise;
    }
    len = requestInterceptorChain.length;
    let newConfig = config;
    while (i2 < len) {
      const onFulfilled = requestInterceptorChain[i2++];
      const onRejected = requestInterceptorChain[i2++];
      try {
        newConfig = onFulfilled(newConfig);
      } catch (error) {
        onRejected.call(this, error);
        break;
      }
    }
    try {
      promise = dispatchRequest.call(this, newConfig);
    } catch (error) {
      return Promise.reject(error);
    }
    i2 = 0;
    len = responseInterceptorChain.length;
    while (i2 < len) {
      promise = promise.then(responseInterceptorChain[i2++], responseInterceptorChain[i2++]);
    }
    return promise;
  }
  getUri(config) {
    config = mergeConfig$1(this.defaults, config);
    const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls);
    return buildURL(fullPath, config.params, config.paramsSerializer);
  }
};
utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
  Axios$1.prototype[method] = function(url, config) {
    return this.request(
      mergeConfig$1(config || {}, {
        method,
        url,
        data: (config || {}).data
      })
    );
  };
});
utils$1.forEach(["post", "put", "patch"], function forEachMethodWithData(method) {
  function generateHTTPMethod(isForm) {
    return function httpMethod(url, data, config) {
      return this.request(
        mergeConfig$1(config || {}, {
          method,
          headers: isForm ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url,
          data
        })
      );
    };
  }
  Axios$1.prototype[method] = generateHTTPMethod();
  Axios$1.prototype[method + "Form"] = generateHTTPMethod(true);
});
let CancelToken$1 = class CancelToken {
  constructor(executor) {
    if (typeof executor !== "function") {
      throw new TypeError("executor must be a function.");
    }
    let resolvePromise;
    this.promise = new Promise(function promiseExecutor(resolve) {
      resolvePromise = resolve;
    });
    const token = this;
    this.promise.then((cancel) => {
      if (!token._listeners) return;
      let i2 = token._listeners.length;
      while (i2-- > 0) {
        token._listeners[i2](cancel);
      }
      token._listeners = null;
    });
    this.promise.then = (onfulfilled) => {
      let _resolve;
      const promise = new Promise((resolve) => {
        token.subscribe(resolve);
        _resolve = resolve;
      }).then(onfulfilled);
      promise.cancel = function reject() {
        token.unsubscribe(_resolve);
      };
      return promise;
    };
    executor(function cancel(message2, config, request2) {
      if (token.reason) {
        return;
      }
      token.reason = new CanceledError$1(message2, config, request2);
      resolvePromise(token.reason);
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason) {
      throw this.reason;
    }
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(listener) {
    if (this.reason) {
      listener(this.reason);
      return;
    }
    if (this._listeners) {
      this._listeners.push(listener);
    } else {
      this._listeners = [listener];
    }
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(listener) {
    if (!this._listeners) {
      return;
    }
    const index2 = this._listeners.indexOf(listener);
    if (index2 !== -1) {
      this._listeners.splice(index2, 1);
    }
  }
  toAbortSignal() {
    const controller = new AbortController();
    const abort = (err) => {
      controller.abort(err);
    };
    this.subscribe(abort);
    controller.signal.unsubscribe = () => this.unsubscribe(abort);
    return controller.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let cancel;
    const token = new CancelToken(function executor(c2) {
      cancel = c2;
    });
    return {
      token,
      cancel
    };
  }
};
function spread$1(callback) {
  return function wrap(arr) {
    return callback.apply(null, arr);
  };
}
function isAxiosError$1(payload) {
  return utils$1.isObject(payload) && payload.isAxiosError === true;
}
const HttpStatusCode$1 = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(HttpStatusCode$1).forEach(([key, value]) => {
  HttpStatusCode$1[value] = key;
});
function createInstance(defaultConfig) {
  const context = new Axios$1(defaultConfig);
  const instance = bind(Axios$1.prototype.request, context);
  utils$1.extend(instance, Axios$1.prototype, context, { allOwnKeys: true });
  utils$1.extend(instance, context, null, { allOwnKeys: true });
  instance.create = function create(instanceConfig) {
    return createInstance(mergeConfig$1(defaultConfig, instanceConfig));
  };
  return instance;
}
const axios = createInstance(defaults$1);
axios.Axios = Axios$1;
axios.CanceledError = CanceledError$1;
axios.CancelToken = CancelToken$1;
axios.isCancel = isCancel$1;
axios.VERSION = VERSION$1;
axios.toFormData = toFormData$1;
axios.AxiosError = AxiosError$1;
axios.Cancel = axios.CanceledError;
axios.all = function all(promises) {
  return Promise.all(promises);
};
axios.spread = spread$1;
axios.isAxiosError = isAxiosError$1;
axios.mergeConfig = mergeConfig$1;
axios.AxiosHeaders = AxiosHeaders$1;
axios.formToJSON = (thing) => formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
axios.getAdapter = adapters.getAdapter;
axios.HttpStatusCode = HttpStatusCode$1;
axios.default = axios;
const {
  Axios: Axios2,
  AxiosError: AxiosError2,
  CanceledError: CanceledError2,
  isCancel,
  CancelToken: CancelToken2,
  VERSION,
  all: all2,
  Cancel,
  isAxiosError,
  spread,
  toFormData,
  AxiosHeaders: AxiosHeaders2,
  HttpStatusCode,
  formToJSON,
  getAdapter,
  mergeConfig
} = axios;
const scriptRel = "modulepreload";
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen$2 = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p2) => Promise.resolve(p2).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen$2) return;
        seen$2[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e2 = new Event("vite:preloadError", {
      cancelable: true
    });
    e2.payload = err;
    window.dispatchEvent(e2);
    if (!e2.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const request = axios.create({
  baseURL: "/api",
  timeout: 1e4
});
request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);
const login = (data) => request.post("/auth/login", data);
const logout = () => request.post("/auth/logout");
const getCurrentUser = () => request.get("/auth/current");
const changePassword = (data) => request.post("/auth/password", data);
const getLoginLogs = (params) => request.get("/auth/login-logs", { params });
const getCaptcha = () => request.get("/auth/captcha");
const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") || "");
  const userInfo = ref((() => {
    try {
      const item = localStorage.getItem("userInfo");
      const info = item ? JSON.parse(item) : {};
      return {
        ...info,
        menus: info.menus || [],
        permissions: info.permissions || [],
        dataScope: info.dataScope || 1,
        dataDeptIds: info.dataDeptIds || [],
        deptId: info.deptId || null
      };
    } catch (e2) {
      return {
        menus: [],
        permissions: []
      };
    }
  })());
  const isLoggedIn = computed(() => !!token.value);
  async function login$1(username, password) {
    const res = await login({ username, password });
    const responseData = res.data || res;
    if (!responseData || !responseData.token) {
      throw new Error("登录失败：服务端未返回有效令牌");
    }
    token.value = responseData.token;
    const userData = responseData.user || {};
    const fullUserInfo = {
      ...userData,
      menus: userData.menus || [],
      permissions: userData.permissions || []
    };
    userInfo.value = fullUserInfo;
    localStorage.setItem("token", responseData.token);
    localStorage.setItem("userInfo", JSON.stringify(fullUserInfo));
    applyLocalePreferences(fullUserInfo);
    return res;
  }
  function applyLocalePreferences(info) {
    if (!info || typeof info !== "object") return;
    if (!info.locale && !info.timezone && !info.defaultCurrency) return;
    __vitePreload(async () => {
      const { useLocaleStore: useLocaleStore2 } = await Promise.resolve().then(() => locale);
      return { useLocaleStore: useLocaleStore2 };
    }, true ? void 0 : void 0).then(({ useLocaleStore: useLocaleStore2 }) => {
      useLocaleStore2().applyUserPreferences({
        locale: info.locale,
        timezone: info.timezone,
        defaultCurrency: info.defaultCurrency
      });
    }).catch(() => {
    });
  }
  function transformBackendMenus(backendMenus) {
    if (!backendMenus || !Array.isArray(backendMenus)) {
      return [];
    }
    return backendMenus.map((menu2) => {
      const transformed = {
        path: menu2.path || menu2.url || "",
        name: menu2.name || menu2.title || "",
        meta: {
          title: menu2.title || menu2.name || "",
          icon: menu2.icon || ""
        }
      };
      if (menu2.children && menu2.children.length > 0) {
        transformed.children = transformBackendMenus(menu2.children);
      }
      return transformed;
    });
  }
  async function fetchUserFullInfo() {
    try {
      const res = await getCurrentUser();
      const resData = res.data || res;
      const menus = transformBackendMenus(resData.menus || []);
      const fullInfo = {
        ...userInfo.value,
        role: resData.role,
        roleId: resData.roleId,
        dataScope: resData.dataScope || 1,
        dataDeptIds: resData.dataDeptIds || [],
        locale: resData.locale || userInfo.value.locale,
        timezone: resData.timezone || userInfo.value.timezone,
        defaultCurrency: resData.defaultCurrency || userInfo.value.defaultCurrency,
        menus,
        permissions: resData.permissions || []
      };
      userInfo.value = fullInfo;
      localStorage.setItem("userInfo", JSON.stringify(fullInfo));
      applyLocalePreferences(fullInfo);
    } catch (error) {
      console.warn("获取用户完整信息失败:", error);
    }
  }
  async function logout$1() {
    try {
      await logout();
    } catch (e2) {
    }
    token.value = "";
    userInfo.value = {};
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
  }
  function setUserInfo(info) {
    userInfo.value = info;
    localStorage.setItem("userInfo", JSON.stringify(info));
  }
  function setPermissions(permissions) {
    userInfo.value.permissions = permissions;
    localStorage.setItem("userInfo", JSON.stringify(userInfo.value));
  }
  function setDataScope(dataScope, deptIds) {
    userInfo.value.dataScope = dataScope;
    userInfo.value.dataDeptIds = deptIds;
    localStorage.setItem("userInfo", JSON.stringify(userInfo.value));
  }
  return {
    token,
    userInfo,
    isLoggedIn,
    login: login$1,
    logout: logout$1,
    setUserInfo,
    setPermissions,
    setDataScope,
    fetchUserFullInfo
  };
});
const translate = (key, fallback) => {
  const result = i18n.global.t(key);
  return result === key && fallback ? fallback : result;
};
const service = axios.create({
  baseURL: "/api",
  timeout: 3e4,
  headers: {
    "Content-Type": "application/json"
  }
});
service.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    if (authStore.token) {
      config.headers["Authorization"] = `Bearer ${authStore.token}`;
    }
    config.headers["Accept-Language"] = i18n.global.locale.value || "zh-CN";
    return config;
  },
  (error) => {
    console.error("请求错误:", error);
    return Promise.reject(error);
  }
);
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (response.config.responseType === "blob" || response.config.responseType === "arraybuffer") {
      return response;
    }
    if (res.success !== void 0) {
      if (res.success) {
        return res.data !== void 0 ? res.data : res;
      } else {
        const msg = res.message || translate("common.requestFailed", "请求失败");
        ElMessage.error(msg);
        return Promise.reject(new Error(msg));
      }
    }
    return res;
  },
  (error) => {
    var _a;
    console.error("响应错误:", error);
    if (error.response) {
      const status = error.response.status;
      const authStore = useAuthStore();
      switch (status) {
        case 401:
          ElMessage.error(translate("auth.sessionExpired", "登录已过期，请重新登录"));
          authStore.logout();
          window.location.href = "/login";
          break;
        case 403:
          ElMessage.error(translate("common.noPermission", "没有权限执行此操作"));
          break;
        case 404:
          ElMessage.error(translate("common.notFound", "请求的资源不存在"));
          break;
        case 500:
          ElMessage.error(translate("common.serverError", "服务器内部错误"));
          break;
        default:
          ElMessage.error(((_a = error.response.data) == null ? void 0 : _a.message) || translate("common.requestFailed", "请求失败"));
      }
    } else if (error.code === "ECONNABORTED") {
      ElMessage.error(translate("common.requestTimeout", "请求超时，请稍后重试"));
    } else {
      ElMessage.error(translate("common.networkError", "网络错误，请检查网络连接"));
    }
    return Promise.reject(error);
  }
);
const getCurrencies = (params) => service.get("/system/currencies", { params });
const getEnabledCurrencies = () => service.get("/system/currencies/enabled");
const createCurrency = (data) => service.post("/system/currencies", data);
const updateCurrency = (id, data) => service.put("/system/currencies/" + id, data);
const deleteCurrency = (id) => service.delete("/system/currencies/" + id);
const updateUserPreferences = (data) => service.put("/system/profile/preferences", data);
const getApprovalMatrixRules = (params) => service.get("/platform/approval-matrix", { params });
const createApprovalMatrixRule = (data) => service.post("/platform/approval-matrix", data);
const updateApprovalMatrixRule = (id, data) => service.put("/platform/approval-matrix/" + id, data);
const updateApprovalMatrixStatus = (id, status) => service.put("/platform/approval-matrix/" + id + "/status", { status });
const deleteApprovalMatrixRule = (id) => service.delete("/platform/approval-matrix/" + id);
const getSettingConfigs = (params) => service.get("/platform/settings/configs", { params });
const getSettingConfigGroups = () => service.get("/platform/settings/configs/groups");
const createSettingConfig = (data) => service.post("/platform/settings/configs", data);
const updateSettingConfig = (id, data) => service.put("/platform/settings/configs/" + id, data);
const deleteSettingConfig = (id) => service.delete("/platform/settings/configs/" + id);
const getNotificationTemplates = (params) => service.get("/platform/settings/templates", { params });
const createNotificationTemplate = (data) => service.post("/platform/settings/templates", data);
const updateNotificationTemplate = (id, data) => service.put("/platform/settings/templates/" + id, data);
const deleteNotificationTemplate = (id) => service.delete("/platform/settings/templates/" + id);
const renderNotificationTemplate = (data) => service.post("/platform/settings/templates/render", data);
const getProcessDefinitions = () => service.get("/platform/process/definitions");
const getProcessDefinitionBpmnXml = (processDefinitionId) => service.get("/platform/process/definitions/" + encodeURIComponent(processDefinitionId) + "/bpmn-xml");
const suspendProcessDefinition = (processDefinitionId) => service.post("/platform/process/definitions/" + encodeURIComponent(processDefinitionId) + "/suspend");
const activateProcessDefinition = (processDefinitionId) => service.post("/platform/process/definitions/" + encodeURIComponent(processDefinitionId) + "/activate");
const getProcessMappings = () => service.get("/platform/process/mappings");
const createProcessMapping = (data) => service.post("/platform/process/mappings", data);
const updateProcessMapping = (id, data) => service.put("/platform/process/mappings/" + id, data);
const deleteProcessMapping = (id) => service.delete("/platform/process/mappings/" + id);
const updateProcessMappingStatus = (id, status) => service.put("/platform/process/mappings/" + id + "/status", { status });
const setProcessMappingDefault = (id) => service.put("/platform/process/mappings/" + id + "/default");
const getClauses = (params) => service.get("/platform/clauses", { params });
const createClause = (data) => service.post("/platform/clauses", data);
const updateClause = (id, data) => service.put("/platform/clauses/" + id, data);
const updateClauseStatus = (id, status) => service.put("/platform/clauses/" + id + "/status", { status });
const copyClause = (id) => service.post("/platform/clauses/" + id + "/copy");
const deleteClause = (id) => service.delete("/platform/clauses/" + id);
const getClauseCategories = () => service.get("/platform/clause-categories");
const createClauseCategory = (data) => service.post("/platform/clause-categories", data);
const updateClauseCategory = (id, data) => service.put("/platform/clause-categories/" + id, data);
const deleteClauseCategory = (id) => service.delete("/platform/clause-categories/" + id);
const getTemplateMasters = (params) => service.get("/platform/templates", { params });
const createTemplateMaster = (data) => service.post("/platform/templates", data);
const updateTemplateMaster = (id, data) => service.put("/platform/templates/" + id, data);
const updateTemplateMasterStatus = (id, status) => service.put("/platform/templates/" + id + "/status", { status });
const deleteTemplateMaster = (id) => service.delete("/platform/templates/" + id);
const getTemplateVariants = (templateId) => service.get("/platform/templates/" + templateId + "/variants");
const createTemplateVariant = (templateId, data) => service.post("/platform/templates/" + templateId + "/variants", data);
const resolveTemplate = (templateId, locale2) => service.get("/platform/templates/" + templateId + "/resolve", { params: { locale: locale2 } });
const updateTemplateVariant = (id, data) => service.put("/platform/template-variants/" + id, data);
const updateTemplateVariantStatus = (id, status) => service.put("/platform/template-variants/" + id + "/status", { status });
const deleteTemplateVariant = (id) => service.delete("/platform/template-variants/" + id);
const getTemplateVariantVersions = (id) => service.get("/platform/template-variants/" + id + "/versions");
const rollbackTemplateVariant = (id, versionNo) => service.post("/platform/template-variants/" + id + "/versions/" + versionNo + "/rollback");
const LOCALE_KEY = "locale";
const TIMEZONE_KEY = "timezone";
const CURRENCY_KEY = "defaultCurrency";
function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e2) {
    return fallback;
  }
}
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e2) {
  }
}
const useLocaleStore = defineStore("locale", () => {
  const locale2 = ref(normalizeLocale(readStorage(LOCALE_KEY, DEFAULT_LOCALE)));
  const timezone = ref(readStorage(TIMEZONE_KEY, getBrowserTimezone()));
  const defaultCurrency = ref((readStorage(CURRENCY_KEY, "CNY") || "CNY").toUpperCase());
  const currencies = ref([]);
  const currenciesLoaded = ref(false);
  const elementLocale = computed(() => getElementLocale(locale2.value));
  const availableLocales = LOCALES;
  function applyLocale(next) {
    const normalized = normalizeLocale(next);
    locale2.value = normalized;
    i18n.global.locale.value = normalized;
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", normalized);
    }
  }
  function setLocale(next) {
    applyLocale(next);
    writeStorage(LOCALE_KEY, locale2.value);
    syncPreferences();
  }
  function setTimezone(next) {
    timezone.value = next || getBrowserTimezone();
    writeStorage(TIMEZONE_KEY, timezone.value);
    syncPreferences();
  }
  function setDefaultCurrency(next) {
    defaultCurrency.value = (next || "CNY").toUpperCase();
    writeStorage(CURRENCY_KEY, defaultCurrency.value);
    syncPreferences();
  }
  function applyUserPreferences(prefs = {}) {
    if (!prefs) return;
    const nextLocale = prefs.locale || prefs.language;
    if (nextLocale && normalizeLocale(nextLocale) !== locale2.value) {
      applyLocale(nextLocale);
      writeStorage(LOCALE_KEY, locale2.value);
    }
    if (prefs.timezone) {
      timezone.value = prefs.timezone;
      writeStorage(TIMEZONE_KEY, timezone.value);
    }
    if (prefs.defaultCurrency) {
      defaultCurrency.value = String(prefs.defaultCurrency).toUpperCase();
      writeStorage(CURRENCY_KEY, defaultCurrency.value);
    }
  }
  async function syncPreferences() {
    try {
      const authStore = useAuthStore();
      if (!authStore.token) return;
      await updateUserPreferences({
        locale: locale2.value,
        timezone: timezone.value,
        defaultCurrency: defaultCurrency.value
      });
    } catch (e2) {
    }
  }
  async function loadCurrencies(force = false) {
    if (currenciesLoaded.value && !force) return currencies.value;
    try {
      const data = await getEnabledCurrencies();
      const list = Array.isArray(data) ? data : data && data.content || [];
      if (list.length) {
        currencies.value = list;
        currenciesLoaded.value = true;
      }
    } catch (e2) {
    }
    return currencies.value;
  }
  function init() {
    applyLocale(locale2.value);
  }
  return {
    locale: locale2,
    timezone,
    defaultCurrency,
    currencies,
    elementLocale,
    availableLocales,
    applyLocale,
    setLocale,
    setTimezone,
    setDefaultCurrency,
    applyUserPreferences,
    syncPreferences,
    loadCurrencies,
    init
  };
});
const locale = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FALLBACK_LOCALE,
  useLocaleStore
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main = {
  __name: "App",
  setup(__props) {
    const themeStore = useThemeStore();
    const localeStore = useLocaleStore();
    onMounted(() => {
      themeStore.initTheme();
      localeStore.init();
    });
    return (_ctx, _cache) => {
      const _component_router_view = resolveComponent("router-view");
      const _component_el_config_provider = resolveComponent("el-config-provider");
      return openBlock(), createBlock(_component_el_config_provider, {
        locale: unref(localeStore).elementLocale
      }, {
        default: withCtx(() => [
          createBaseVNode("div", {
            id: "app",
            class: normalizeClass({ dark: unref(themeStore).isDark })
          }, [
            createVNode(_component_router_view)
          ], 2)
        ]),
        _: 1
      }, 8, ["locale"]);
    };
  }
};
const routes = [
  // 登录页 - 不需要认证
  {
    path: "/login",
    name: "Login",
    component: () => __vitePreload(() => import("./index-DKqY9axf.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0),
    meta: { requiresAuth: false }
  },
  // 主布局页 - 需要认证
  {
    path: "/",
    component: () => __vitePreload(() => import("./index-B-Os13AJ.js"), true ? __vite__mapDeps([5,1,2,3,6]) : void 0),
    redirect: "/dashboard",
    meta: { requiresAuth: true },
    children: [
      // ==================== 核心业务路由 ====================
      // 工作台
      {
        path: "dashboard",
        name: "Dashboard",
        component: () => __vitePreload(() => import("./index-U8FktxXm.js"), true ? __vite__mapDeps([7,1,2,8,9,3,10]) : void 0),
        meta: { title: "menu.dashboard" }
      },
      // 个人中心
      {
        path: "profile",
        name: "Profile",
        component: () => __vitePreload(() => import("./index--D4GVLJb.js"), true ? __vite__mapDeps([11,1,2,3,12]) : void 0),
        meta: { title: "menu.profile" }
      },
      // 消息通知
      {
        path: "messages",
        name: "MessageList",
        component: () => __vitePreload(() => import("./list-C0rFOcIJ.js"), true ? __vite__mapDeps([13,1,2,3,14]) : void 0),
        meta: { title: "menu.messages" }
      },
      // ==================== 合同模块 ====================
      {
        path: "contracts",
        name: "ContractList",
        component: () => __vitePreload(() => import("./list-BWlMR6N9.js"), true ? __vite__mapDeps([15,1,2,8,3,16]) : void 0),
        meta: { title: "menu.contracts" }
      },
      {
        path: "contracts/create",
        name: "ContractCreate",
        component: () => __vitePreload(() => import("./edit-BdkxRr-g.js"), true ? __vite__mapDeps([17,1,2,18,19,8,3,20]) : void 0),
        meta: { title: "contract.create" }
      },
      {
        path: "contracts/:id",
        name: "ContractDetail",
        component: () => __vitePreload(() => import("./detail-CGbOgQtd.js"), true ? __vite__mapDeps([21,1,2,3,8,22,9,23,24]) : void 0),
        meta: { title: "contract.detail" }
      },
      {
        path: "contracts/:id/edit",
        name: "ContractEdit",
        component: () => __vitePreload(() => import("./edit-BdkxRr-g.js"), true ? __vite__mapDeps([17,1,2,18,19,8,3,20]) : void 0),
        meta: { title: "contract.edit" }
      },
      // ==================== 合同模板 ====================
      {
        path: "templates",
        name: "TemplateList",
        component: () => __vitePreload(() => import("./list-D5zJ9uQ6.js"), true ? __vite__mapDeps([25,1,2,19,3,26]) : void 0),
        meta: { title: "menu.templates" }
      },
      {
        path: "templates/create",
        name: "TemplateCreate",
        component: () => __vitePreload(() => import("./edit-CQQCu3M1.js"), true ? __vite__mapDeps([27,1,2,3,28]) : void 0),
        meta: { title: "template.create" }
      },
      {
        path: "templates/:id",
        name: "TemplateDetail",
        component: () => __vitePreload(() => import("./detail-D3IpN2-2.js"), true ? __vite__mapDeps([29,1,2,19,3,30]) : void 0),
        meta: { title: "template.detail" }
      },
      {
        path: "templates/:id/edit",
        name: "TemplateEdit",
        component: () => __vitePreload(() => import("./edit-CQQCu3M1.js"), true ? __vite__mapDeps([27,1,2,3,28]) : void 0),
        meta: { title: "template.edit" }
      },
      // ==================== 审批中心 ====================
      {
        path: "approval",
        redirect: "/approval/todo"
      },
      {
        path: "approval/todo",
        name: "ApprovalTodo",
        component: () => __vitePreload(() => import("./todo-BumsG55g.js"), true ? __vite__mapDeps([31,1,2,9,18,23,3,32]) : void 0),
        meta: { title: "approval.todo" }
      },
      {
        path: "approval/done",
        name: "ApprovalDone",
        component: () => __vitePreload(() => import("./done-CKFBxh6R.js"), true ? __vite__mapDeps([33,1,2,9,23,3,34]) : void 0),
        meta: { title: "approval.done" }
      },
      {
        path: "approval/tasks",
        name: "ApprovalTasks",
        component: () => __vitePreload(() => import("./tasks-FSAOGAps.js"), true ? __vite__mapDeps([35,1,2,9,23,3,36]) : void 0),
        meta: { title: "approval.tasks" }
      },
      // ==================== AI助手 ====================
      {
        path: "ai",
        redirect: "/ai/review"
      },
      {
        path: "ai/review",
        name: "AIReview",
        component: () => __vitePreload(() => import("./review-C58u7ZVe.js"), true ? __vite__mapDeps([37,1,2,22,3,38]) : void 0),
        meta: { title: "ai.review" }
      },
      {
        path: "ai/history",
        name: "AIHistory",
        component: () => __vitePreload(() => import("./history-DXY6WTqV.js"), true ? __vite__mapDeps([39,1,2,22,3,40]) : void 0),
        meta: { title: "ai.history" }
      },
      // ==================== 统计报表 ====================
      {
        path: "reports",
        name: "ReportDashboard",
        component: () => __vitePreload(() => import("./dashboard-SWg7wLBB.js"), true ? __vite__mapDeps([41,1,2,42,3,43]) : void 0),
        meta: { title: "menu.reports" }
      },
      {
        path: "reports/designer",
        name: "ReportDesigner",
        component: () => __vitePreload(() => import("./designer-CWWUdz7e.js"), true ? __vite__mapDeps([44,1,2,42,3,45]) : void 0),
        meta: { title: "menu.reportDesigner" }
      },
      {
        path: "reports/designer/:id",
        name: "ReportDesignerEdit",
        component: () => __vitePreload(() => import("./designer-CWWUdz7e.js"), true ? __vite__mapDeps([44,1,2,42,3,45]) : void 0),
        meta: { title: "menu.reportDesigner" }
      },
      // ==================== 系统管理 ====================
      {
        path: "system",
        redirect: "/system/users"
      },
      {
        path: "system/users",
        name: "SystemUsers",
        component: () => __vitePreload(() => import("./users-_K7wVfQK.js"), true ? __vite__mapDeps([46,1,2,47,3,48]) : void 0),
        meta: { title: "system.user" }
      },
      {
        path: "system/roles",
        name: "SystemRoles",
        component: () => __vitePreload(() => import("./roles-B8K0ebMy.js"), true ? __vite__mapDeps([49,1,2,47,3,50]) : void 0),
        meta: { title: "system.role" }
      },
      {
        path: "system/departments",
        name: "SystemDepartments",
        component: () => __vitePreload(() => import("./departments-CtI8DMkR.js"), true ? __vite__mapDeps([51,1,2,47,3,52]) : void 0),
        meta: { title: "system.department" }
      },
      {
        path: "system/menus",
        name: "SystemMenus",
        component: () => __vitePreload(() => import("./menus-HtQSVSH4.js"), true ? __vite__mapDeps([53,1,2,47,3,54]) : void 0),
        meta: { title: "system.menu", permission: "system:menu" }
      },
      {
        path: "system/permissions",
        name: "SystemPermissions",
        component: () => __vitePreload(() => import("./permissions-CZIShMPx.js"), true ? __vite__mapDeps([55,1,2,47,3,56]) : void 0),
        meta: { title: "menu.permissions", permission: "system:permission" }
      },
      {
        path: "system/logs",
        name: "SystemLogs",
        component: () => __vitePreload(() => import("./logs-CEQgtr9m.js"), true ? __vite__mapDeps([57,1,2,47,3,58]) : void 0),
        meta: { title: "system.logs" }
      },
      {
        path: "system/config",
        name: "SystemConfig",
        component: () => __vitePreload(() => import("./config-DvZYAbHP.js"), true ? __vite__mapDeps([59,1,2,3,60]) : void 0),
        meta: { title: "system.config" }
      },
      {
        path: "system/posts",
        name: "SystemPosts",
        component: () => __vitePreload(() => import("./posts-_kmIiugz.js"), true ? __vite__mapDeps([61,1,2,3,62]) : void 0),
        meta: { title: "menu.posts", permission: "system:post" }
      },
      // ==================== 流程管理 ====================
      {
        path: "workflow",
        redirect: "/workflow/designer"
      },
      {
        path: "workflow/manage",
        name: "WorkflowManage",
        component: () => __vitePreload(() => import("./manage-ti8S5low.js"), true ? __vite__mapDeps([63,1,2,18,3,64]) : void 0),
        meta: { title: "menu.workflow" }
      },
      {
        path: "workflow/designer",
        name: "WorkflowDesigner",
        component: () => __vitePreload(() => import("./bpmn-designer-CBI6yr0f.js"), true ? __vite__mapDeps([65,1,2,18,3,66]) : void 0),
        meta: { title: "workflow.designer" }
      },
      {
        path: "workflow/designer/:id",
        name: "WorkflowDesignerEdit",
        component: () => __vitePreload(() => import("./bpmn-designer-CBI6yr0f.js"), true ? __vite__mapDeps([65,1,2,18,3,66]) : void 0),
        meta: { title: "workflow.designer" }
      },
      {
        path: "workflow/business-flow",
        name: "WorkflowBusinessFlow",
        component: () => __vitePreload(() => import("./business-flow-m6y6V9JI.js"), true ? __vite__mapDeps([67,1,2,18,3,68]) : void 0),
        meta: { title: "menu.workflowBusinessFlow" }
      },
      // ==================== 平台管理 ====================
      {
        path: "platform",
        redirect: "/platform/dict"
      },
      {
        path: "platform/dict",
        name: "PlatformDict",
        component: () => __vitePreload(() => import("./dict-manager-BvHnNE5Y.js"), true ? __vite__mapDeps([69,2,1,3,70]) : void 0),
        meta: { title: "menu.dict" }
      },
      {
        path: "platform/settings",
        name: "PlatformSettings",
        component: () => __vitePreload(() => import("./settings-6EQsNSC3.js"), true ? __vite__mapDeps([71,1,2,3,69,70,72]) : void 0),
        meta: { title: "menu.settingsCenter" }
      },
      {
        path: "platform/form-designer",
        name: "PlatformFormDesigner",
        component: () => __vitePreload(() => import("./form-designer-CT_-vQVg.js").then((n) => n.f), true ? __vite__mapDeps([73,1,74,3,75]) : void 0),
        meta: { title: "menu.formDesigner" }
      },
      {
        path: "platform/approval-matrix",
        name: "PlatformApprovalMatrix",
        component: () => __vitePreload(() => import("./ApprovalMatrixManager-BNW-1pvx.js"), true ? __vite__mapDeps([76,1,2,3,77]) : void 0),
        meta: { title: "menu.approvalMatrix" }
      },
      {
        path: "platform/process-mapping",
        name: "PlatformProcessMapping",
        component: () => __vitePreload(() => import("./ProcessMappingManager-MVu7qIBq.js"), true ? __vite__mapDeps([78,1,2,3,79]) : void 0),
        meta: { title: "menu.processMapping" }
      },
      {
        path: "platform/clauses",
        name: "PlatformClauses",
        component: () => __vitePreload(() => import("./ClauseLibrary-CkTaA3_U.js"), true ? __vite__mapDeps([80,1,2,3,81]) : void 0),
        meta: { title: "menu.clauses" }
      },
      {
        path: "platform/templates",
        name: "PlatformTemplates",
        component: () => __vitePreload(() => import("./TemplateManagement-CvrHhZIr.js"), true ? __vite__mapDeps([82,1,2,3,83]) : void 0),
        meta: { title: "menu.templateMgmt" }
      }
    ]
  }
];
const router = createRouter({
  history: createWebHistory(),
  routes
});
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next("/login");
  } else if (to.path === "/login" && authStore.isLoggedIn) {
    next("/");
  } else if (to.meta.permission) {
    const userPermissions = authStore.userInfo.permissions || [];
    const hasPermission2 = userPermissions.includes("*") || (Array.isArray(to.meta.permission) ? to.meta.permission.some((perm) => userPermissions.includes(perm)) : userPermissions.includes(to.meta.permission));
    if (hasPermission2) {
      next();
    } else {
      next("/");
    }
  } else {
    next();
  }
});
const themes = {
  // Vue插件安装方法
  install(app2) {
    app2.use(element_plus_default);
  }
};
const hasPermission = (el, binding) => {
  const authStore = useAuthStore();
  const { permissions } = authStore.userInfo || {};
  const requiredPermissions = Array.isArray(binding.value) ? binding.value : [binding.value];
  const hasAny = requiredPermissions.some(
    (perm) => (permissions == null ? void 0 : permissions.includes(perm)) || (permissions == null ? void 0 : permissions.includes("*"))
  );
  if (!hasAny && el.parentNode) {
    el.parentNode.removeChild(el);
  }
};
const vPermission = {
  mounted(el, binding) {
    hasPermission(el, binding);
  },
  updated(el, binding) {
    hasPermission(el, binding);
  }
};
const m$1 = /* @__PURE__ */ defineComponent({
  name: "EIcon",
  __name: "icon",
  props: {
    name: {},
    prefix: { default: "" }
  },
  setup(o2) {
    const e2 = o2, s2 = computed(() => {
      let n = e2.name;
      if (e2.name.startsWith("icon--")) {
        const t2 = e2.name.split("--");
        t2.length > 1 && (n += ` icon--${t2[1]}`);
      }
      return `${e2.prefix}${n}`;
    });
    return (n, t2) => (openBlock(), createElementBlock("span", {
      class: normalizeClass(["iconfont", s2.value])
    }, null, 2));
  }
});
const o = { class: "text-$ep-primary text-10 flex min-h-40 items-center justify-center p-4" }, f$2 = /* @__PURE__ */ defineComponent({
  __name: "baseLoader",
  setup(s2) {
    return (i2, m2) => (openBlock(), createElementBlock("div", o, [
      createVNode(unref(m$1), {
        class: "relative",
        name: "icon--epic--bars-scale-fade"
      })
    ]));
  }
});
var vuedraggable_umd$1 = { exports: {} };
var vue = { exports: {} };
var vue_cjs_prod = {};
/**
* @vue/compiler-core v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const FRAGMENT = /* @__PURE__ */ Symbol(``);
const TELEPORT = /* @__PURE__ */ Symbol(``);
const SUSPENSE = /* @__PURE__ */ Symbol(``);
const KEEP_ALIVE = /* @__PURE__ */ Symbol(``);
const BASE_TRANSITION = /* @__PURE__ */ Symbol(
  ``
);
const OPEN_BLOCK = /* @__PURE__ */ Symbol(``);
const CREATE_BLOCK = /* @__PURE__ */ Symbol(``);
const CREATE_ELEMENT_BLOCK = /* @__PURE__ */ Symbol(
  ``
);
const CREATE_VNODE = /* @__PURE__ */ Symbol(``);
const CREATE_ELEMENT_VNODE = /* @__PURE__ */ Symbol(
  ``
);
const CREATE_COMMENT = /* @__PURE__ */ Symbol(
  ``
);
const CREATE_TEXT = /* @__PURE__ */ Symbol(
  ``
);
const CREATE_STATIC = /* @__PURE__ */ Symbol(
  ``
);
const RESOLVE_COMPONENT = /* @__PURE__ */ Symbol(
  ``
);
const RESOLVE_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol(
  ``
);
const RESOLVE_DIRECTIVE = /* @__PURE__ */ Symbol(
  ``
);
const RESOLVE_FILTER = /* @__PURE__ */ Symbol(
  ``
);
const WITH_DIRECTIVES = /* @__PURE__ */ Symbol(
  ``
);
const RENDER_LIST = /* @__PURE__ */ Symbol(``);
const RENDER_SLOT = /* @__PURE__ */ Symbol(``);
const CREATE_SLOTS = /* @__PURE__ */ Symbol(``);
const TO_DISPLAY_STRING = /* @__PURE__ */ Symbol(
  ``
);
const MERGE_PROPS = /* @__PURE__ */ Symbol(``);
const NORMALIZE_CLASS = /* @__PURE__ */ Symbol(
  ``
);
const NORMALIZE_STYLE = /* @__PURE__ */ Symbol(
  ``
);
const NORMALIZE_PROPS = /* @__PURE__ */ Symbol(
  ``
);
const GUARD_REACTIVE_PROPS = /* @__PURE__ */ Symbol(
  ``
);
const TO_HANDLERS = /* @__PURE__ */ Symbol(``);
const CAMELIZE = /* @__PURE__ */ Symbol(``);
const CAPITALIZE = /* @__PURE__ */ Symbol(``);
const TO_HANDLER_KEY = /* @__PURE__ */ Symbol(
  ``
);
const SET_BLOCK_TRACKING = /* @__PURE__ */ Symbol(
  ``
);
const PUSH_SCOPE_ID = /* @__PURE__ */ Symbol(``);
const POP_SCOPE_ID = /* @__PURE__ */ Symbol(``);
const WITH_CTX = /* @__PURE__ */ Symbol(``);
const UNREF = /* @__PURE__ */ Symbol(``);
const IS_REF = /* @__PURE__ */ Symbol(``);
const WITH_MEMO = /* @__PURE__ */ Symbol(``);
const IS_MEMO_SAME = /* @__PURE__ */ Symbol(``);
const helperNameMap = {
  [FRAGMENT]: `Fragment`,
  [TELEPORT]: `Teleport`,
  [SUSPENSE]: `Suspense`,
  [KEEP_ALIVE]: `KeepAlive`,
  [BASE_TRANSITION]: `BaseTransition`,
  [OPEN_BLOCK]: `openBlock`,
  [CREATE_BLOCK]: `createBlock`,
  [CREATE_ELEMENT_BLOCK]: `createElementBlock`,
  [CREATE_VNODE]: `createVNode`,
  [CREATE_ELEMENT_VNODE]: `createElementVNode`,
  [CREATE_COMMENT]: `createCommentVNode`,
  [CREATE_TEXT]: `createTextVNode`,
  [CREATE_STATIC]: `createStaticVNode`,
  [RESOLVE_COMPONENT]: `resolveComponent`,
  [RESOLVE_DYNAMIC_COMPONENT]: `resolveDynamicComponent`,
  [RESOLVE_DIRECTIVE]: `resolveDirective`,
  [RESOLVE_FILTER]: `resolveFilter`,
  [WITH_DIRECTIVES]: `withDirectives`,
  [RENDER_LIST]: `renderList`,
  [RENDER_SLOT]: `renderSlot`,
  [CREATE_SLOTS]: `createSlots`,
  [TO_DISPLAY_STRING]: `toDisplayString`,
  [MERGE_PROPS]: `mergeProps`,
  [NORMALIZE_CLASS]: `normalizeClass`,
  [NORMALIZE_STYLE]: `normalizeStyle`,
  [NORMALIZE_PROPS]: `normalizeProps`,
  [GUARD_REACTIVE_PROPS]: `guardReactiveProps`,
  [TO_HANDLERS]: `toHandlers`,
  [CAMELIZE]: `camelize`,
  [CAPITALIZE]: `capitalize`,
  [TO_HANDLER_KEY]: `toHandlerKey`,
  [SET_BLOCK_TRACKING]: `setBlockTracking`,
  [PUSH_SCOPE_ID]: `pushScopeId`,
  [POP_SCOPE_ID]: `popScopeId`,
  [WITH_CTX]: `withCtx`,
  [UNREF]: `unref`,
  [IS_REF]: `isRef`,
  [WITH_MEMO]: `withMemo`,
  [IS_MEMO_SAME]: `isMemoSame`
};
function registerRuntimeHelpers(helpers) {
  Object.getOwnPropertySymbols(helpers).forEach((s2) => {
    helperNameMap[s2] = helpers[s2];
  });
}
const Namespaces = {
  "HTML": 0,
  "0": "HTML",
  "SVG": 1,
  "1": "SVG",
  "MATH_ML": 2,
  "2": "MATH_ML"
};
const NodeTypes = {
  "ROOT": 0,
  "0": "ROOT",
  "ELEMENT": 1,
  "1": "ELEMENT",
  "TEXT": 2,
  "2": "TEXT",
  "COMMENT": 3,
  "3": "COMMENT",
  "SIMPLE_EXPRESSION": 4,
  "4": "SIMPLE_EXPRESSION",
  "INTERPOLATION": 5,
  "5": "INTERPOLATION",
  "ATTRIBUTE": 6,
  "6": "ATTRIBUTE",
  "DIRECTIVE": 7,
  "7": "DIRECTIVE",
  "COMPOUND_EXPRESSION": 8,
  "8": "COMPOUND_EXPRESSION",
  "IF": 9,
  "9": "IF",
  "IF_BRANCH": 10,
  "10": "IF_BRANCH",
  "FOR": 11,
  "11": "FOR",
  "TEXT_CALL": 12,
  "12": "TEXT_CALL",
  "VNODE_CALL": 13,
  "13": "VNODE_CALL",
  "JS_CALL_EXPRESSION": 14,
  "14": "JS_CALL_EXPRESSION",
  "JS_OBJECT_EXPRESSION": 15,
  "15": "JS_OBJECT_EXPRESSION",
  "JS_PROPERTY": 16,
  "16": "JS_PROPERTY",
  "JS_ARRAY_EXPRESSION": 17,
  "17": "JS_ARRAY_EXPRESSION",
  "JS_FUNCTION_EXPRESSION": 18,
  "18": "JS_FUNCTION_EXPRESSION",
  "JS_CONDITIONAL_EXPRESSION": 19,
  "19": "JS_CONDITIONAL_EXPRESSION",
  "JS_CACHE_EXPRESSION": 20,
  "20": "JS_CACHE_EXPRESSION",
  "JS_BLOCK_STATEMENT": 21,
  "21": "JS_BLOCK_STATEMENT",
  "JS_TEMPLATE_LITERAL": 22,
  "22": "JS_TEMPLATE_LITERAL",
  "JS_IF_STATEMENT": 23,
  "23": "JS_IF_STATEMENT",
  "JS_ASSIGNMENT_EXPRESSION": 24,
  "24": "JS_ASSIGNMENT_EXPRESSION",
  "JS_SEQUENCE_EXPRESSION": 25,
  "25": "JS_SEQUENCE_EXPRESSION",
  "JS_RETURN_STATEMENT": 26,
  "26": "JS_RETURN_STATEMENT"
};
const ElementTypes = {
  "ELEMENT": 0,
  "0": "ELEMENT",
  "COMPONENT": 1,
  "1": "COMPONENT",
  "SLOT": 2,
  "2": "SLOT",
  "TEMPLATE": 3,
  "3": "TEMPLATE"
};
const ConstantTypes = {
  "NOT_CONSTANT": 0,
  "0": "NOT_CONSTANT",
  "CAN_SKIP_PATCH": 1,
  "1": "CAN_SKIP_PATCH",
  "CAN_CACHE": 2,
  "2": "CAN_CACHE",
  "CAN_STRINGIFY": 3,
  "3": "CAN_STRINGIFY"
};
const locStub = {
  start: { line: 1, column: 1, offset: 0 },
  end: { line: 1, column: 1, offset: 0 },
  source: ""
};
function createRoot(children, source = "") {
  return {
    type: 0,
    source,
    children,
    helpers: /* @__PURE__ */ new Set(),
    components: [],
    directives: [],
    hoists: [],
    imports: [],
    cached: [],
    temps: 0,
    codegenNode: void 0,
    loc: locStub
  };
}
function createVNodeCall(context, tag, props, children, patchFlag, dynamicProps, directives, isBlock = false, disableTracking = false, isComponent2 = false, loc = locStub) {
  if (context) {
    if (isBlock) {
      context.helper(OPEN_BLOCK);
      context.helper(getVNodeBlockHelper(context.inSSR, isComponent2));
    } else {
      context.helper(getVNodeHelper(context.inSSR, isComponent2));
    }
    if (directives) {
      context.helper(WITH_DIRECTIVES);
    }
  }
  return {
    type: 13,
    tag,
    props,
    children,
    patchFlag,
    dynamicProps,
    directives,
    isBlock,
    disableTracking,
    isComponent: isComponent2,
    loc
  };
}
function createArrayExpression(elements, loc = locStub) {
  return {
    type: 17,
    loc,
    elements
  };
}
function createObjectExpression(properties, loc = locStub) {
  return {
    type: 15,
    loc,
    properties
  };
}
function createObjectProperty(key, value) {
  return {
    type: 16,
    loc: locStub,
    key: isString$1(key) ? createSimpleExpression(key, true) : key,
    value
  };
}
function createSimpleExpression(content, isStatic = false, loc = locStub, constType = 0) {
  return {
    type: 4,
    loc,
    content,
    isStatic,
    constType: isStatic ? 3 : constType
  };
}
function createInterpolation(content, loc) {
  return {
    type: 5,
    loc,
    content: isString$1(content) ? createSimpleExpression(content, false, loc) : content
  };
}
function createCompoundExpression(children, loc = locStub) {
  return {
    type: 8,
    loc,
    children
  };
}
function createCallExpression(callee, args = [], loc = locStub) {
  return {
    type: 14,
    loc,
    callee,
    arguments: args
  };
}
function createFunctionExpression(params, returns = void 0, newline = false, isSlot = false, loc = locStub) {
  return {
    type: 18,
    params,
    returns,
    newline,
    isSlot,
    loc
  };
}
function createConditionalExpression(test2, consequent, alternate, newline = true) {
  return {
    type: 19,
    test: test2,
    consequent,
    alternate,
    newline,
    loc: locStub
  };
}
function createCacheExpression(index2, value, needPauseTracking = false, inVOnce = false) {
  return {
    type: 20,
    index: index2,
    value,
    needPauseTracking,
    inVOnce,
    needArraySpread: false,
    loc: locStub
  };
}
function createBlockStatement(body) {
  return {
    type: 21,
    body,
    loc: locStub
  };
}
function createTemplateLiteral(elements) {
  return {
    type: 22,
    elements,
    loc: locStub
  };
}
function createIfStatement(test2, consequent, alternate) {
  return {
    type: 23,
    test: test2,
    consequent,
    alternate,
    loc: locStub
  };
}
function createAssignmentExpression(left, right) {
  return {
    type: 24,
    left,
    right,
    loc: locStub
  };
}
function createSequenceExpression(expressions) {
  return {
    type: 25,
    expressions,
    loc: locStub
  };
}
function createReturnStatement(returns) {
  return {
    type: 26,
    returns,
    loc: locStub
  };
}
function getVNodeHelper(ssr, isComponent2) {
  return ssr || isComponent2 ? CREATE_VNODE : CREATE_ELEMENT_VNODE;
}
function getVNodeBlockHelper(ssr, isComponent2) {
  return ssr || isComponent2 ? CREATE_BLOCK : CREATE_ELEMENT_BLOCK;
}
function convertToBlock(node, { helper, removeHelper, inSSR }) {
  if (!node.isBlock) {
    node.isBlock = true;
    removeHelper(getVNodeHelper(inSSR, node.isComponent));
    helper(OPEN_BLOCK);
    helper(getVNodeBlockHelper(inSSR, node.isComponent));
  }
}
const defaultDelimitersOpen = new Uint8Array([123, 123]);
const defaultDelimitersClose = new Uint8Array([125, 125]);
function isTagStartChar(c2) {
  return c2 >= 97 && c2 <= 122 || c2 >= 65 && c2 <= 90;
}
function isWhitespace(c2) {
  return c2 === 32 || c2 === 10 || c2 === 9 || c2 === 12 || c2 === 13;
}
function isEndOfTagSection(c2) {
  return c2 === 47 || c2 === 62 || isWhitespace(c2);
}
function toCharCodes(str) {
  const ret = new Uint8Array(str.length);
  for (let i2 = 0; i2 < str.length; i2++) {
    ret[i2] = str.charCodeAt(i2);
  }
  return ret;
}
const Sequences = {
  Cdata: new Uint8Array([67, 68, 65, 84, 65, 91]),
  // CDATA[
  CdataEnd: new Uint8Array([93, 93, 62]),
  // ]]>
  CommentEnd: new Uint8Array([45, 45, 62]),
  // `-->`
  ScriptEnd: new Uint8Array([60, 47, 115, 99, 114, 105, 112, 116]),
  // `<\/script`
  StyleEnd: new Uint8Array([60, 47, 115, 116, 121, 108, 101]),
  // `</style`
  TitleEnd: new Uint8Array([60, 47, 116, 105, 116, 108, 101]),
  // `</title`
  TextareaEnd: new Uint8Array([
    60,
    47,
    116,
    101,
    120,
    116,
    97,
    114,
    101,
    97
  ])
  // `</textarea
};
class Tokenizer {
  constructor(stack2, cbs) {
    this.stack = stack2;
    this.cbs = cbs;
    this.state = 1;
    this.buffer = "";
    this.sectionStart = 0;
    this.index = 0;
    this.entityStart = 0;
    this.baseState = 1;
    this.inRCDATA = false;
    this.inXML = false;
    this.inVPre = false;
    this.newlines = [];
    this.mode = 0;
    this.delimiterOpen = defaultDelimitersOpen;
    this.delimiterClose = defaultDelimitersClose;
    this.delimiterIndex = -1;
    this.currentSequence = void 0;
    this.sequenceIndex = 0;
  }
  get inSFCRoot() {
    return this.mode === 2 && this.stack.length === 0;
  }
  reset() {
    this.state = 1;
    this.mode = 0;
    this.buffer = "";
    this.sectionStart = 0;
    this.index = 0;
    this.baseState = 1;
    this.inRCDATA = false;
    this.currentSequence = void 0;
    this.newlines.length = 0;
    this.delimiterOpen = defaultDelimitersOpen;
    this.delimiterClose = defaultDelimitersClose;
  }
  /**
   * Generate Position object with line / column information using recorded
   * newline positions. We know the index is always going to be an already
   * processed index, so all the newlines up to this index should have been
   * recorded.
   */
  getPos(index2) {
    let line = 1;
    let column = index2 + 1;
    const length = this.newlines.length;
    let j = -1;
    if (length > 100) {
      let l2 = -1;
      let r = length;
      while (l2 + 1 < r) {
        const m2 = l2 + r >>> 1;
        this.newlines[m2] < index2 ? l2 = m2 : r = m2;
      }
      j = l2;
    } else {
      for (let i2 = length - 1; i2 >= 0; i2--) {
        if (index2 > this.newlines[i2]) {
          j = i2;
          break;
        }
      }
    }
    if (j >= 0) {
      line = j + 2;
      column = index2 - this.newlines[j];
    }
    return {
      column,
      line,
      offset: index2
    };
  }
  peek() {
    return this.buffer.charCodeAt(this.index + 1);
  }
  stateText(c2) {
    if (c2 === 60) {
      if (this.index > this.sectionStart) {
        this.cbs.ontext(this.sectionStart, this.index);
      }
      this.state = 5;
      this.sectionStart = this.index;
    } else if (!this.inVPre && c2 === this.delimiterOpen[0]) {
      this.state = 2;
      this.delimiterIndex = 0;
      this.stateInterpolationOpen(c2);
    }
  }
  stateInterpolationOpen(c2) {
    if (c2 === this.delimiterOpen[this.delimiterIndex]) {
      if (this.delimiterIndex === this.delimiterOpen.length - 1) {
        const start = this.index + 1 - this.delimiterOpen.length;
        if (start > this.sectionStart) {
          this.cbs.ontext(this.sectionStart, start);
        }
        this.state = 3;
        this.sectionStart = start;
      } else {
        this.delimiterIndex++;
      }
    } else if (this.inRCDATA) {
      this.state = 32;
      this.stateInRCDATA(c2);
    } else {
      this.state = 1;
      this.stateText(c2);
    }
  }
  stateInterpolation(c2) {
    if (c2 === this.delimiterClose[0]) {
      this.state = 4;
      this.delimiterIndex = 0;
      this.stateInterpolationClose(c2);
    }
  }
  stateInterpolationClose(c2) {
    if (c2 === this.delimiterClose[this.delimiterIndex]) {
      if (this.delimiterIndex === this.delimiterClose.length - 1) {
        this.cbs.oninterpolation(this.sectionStart, this.index + 1);
        if (this.inRCDATA) {
          this.state = 32;
        } else {
          this.state = 1;
        }
        this.sectionStart = this.index + 1;
      } else {
        this.delimiterIndex++;
      }
    } else {
      this.state = 3;
      this.stateInterpolation(c2);
    }
  }
  stateSpecialStartSequence(c2) {
    const isEnd = this.sequenceIndex === this.currentSequence.length;
    const isMatch = isEnd ? (
      // If we are at the end of the sequence, make sure the tag name has ended
      isEndOfTagSection(c2)
    ) : (
      // Otherwise, do a case-insensitive comparison
      (c2 | 32) === this.currentSequence[this.sequenceIndex]
    );
    if (!isMatch) {
      this.inRCDATA = false;
    } else if (!isEnd) {
      this.sequenceIndex++;
      return;
    }
    this.sequenceIndex = 0;
    this.state = 6;
    this.stateInTagName(c2);
  }
  /** Look for an end tag. For <title> and <textarea>, also decode entities. */
  stateInRCDATA(c2) {
    if (this.sequenceIndex === this.currentSequence.length) {
      if (c2 === 62 || isWhitespace(c2)) {
        const endOfText = this.index - this.currentSequence.length;
        if (this.sectionStart < endOfText) {
          const actualIndex = this.index;
          this.index = endOfText;
          this.cbs.ontext(this.sectionStart, endOfText);
          this.index = actualIndex;
        }
        this.sectionStart = endOfText + 2;
        this.stateInClosingTagName(c2);
        this.inRCDATA = false;
        return;
      }
      this.sequenceIndex = 0;
    }
    if ((c2 | 32) === this.currentSequence[this.sequenceIndex]) {
      this.sequenceIndex += 1;
    } else if (this.sequenceIndex === 0) {
      if (this.currentSequence === Sequences.TitleEnd || this.currentSequence === Sequences.TextareaEnd && !this.inSFCRoot) {
        if (!this.inVPre && c2 === this.delimiterOpen[0]) {
          this.state = 2;
          this.delimiterIndex = 0;
          this.stateInterpolationOpen(c2);
        }
      } else if (this.fastForwardTo(60)) {
        this.sequenceIndex = 1;
      }
    } else {
      this.sequenceIndex = Number(c2 === 60);
    }
  }
  stateCDATASequence(c2) {
    if (c2 === Sequences.Cdata[this.sequenceIndex]) {
      if (++this.sequenceIndex === Sequences.Cdata.length) {
        this.state = 28;
        this.currentSequence = Sequences.CdataEnd;
        this.sequenceIndex = 0;
        this.sectionStart = this.index + 1;
      }
    } else {
      this.sequenceIndex = 0;
      this.state = 23;
      this.stateInDeclaration(c2);
    }
  }
  /**
   * When we wait for one specific character, we can speed things up
   * by skipping through the buffer until we find it.
   *
   * @returns Whether the character was found.
   */
  fastForwardTo(c2) {
    while (++this.index < this.buffer.length) {
      const cc = this.buffer.charCodeAt(this.index);
      if (cc === 10) {
        this.newlines.push(this.index);
      }
      if (cc === c2) {
        return true;
      }
    }
    this.index = this.buffer.length - 1;
    return false;
  }
  /**
   * Comments and CDATA end with `-->` and `]]>`.
   *
   * Their common qualities are:
   * - Their end sequences have a distinct character they start with.
   * - That character is then repeated, so we have to check multiple repeats.
   * - All characters but the start character of the sequence can be skipped.
   */
  stateInCommentLike(c2) {
    if (c2 === this.currentSequence[this.sequenceIndex]) {
      if (++this.sequenceIndex === this.currentSequence.length) {
        if (this.currentSequence === Sequences.CdataEnd) {
          this.cbs.oncdata(this.sectionStart, this.index - 2);
        } else {
          this.cbs.oncomment(this.sectionStart, this.index - 2);
        }
        this.sequenceIndex = 0;
        this.sectionStart = this.index + 1;
        this.state = 1;
      }
    } else if (this.sequenceIndex === 0) {
      if (this.fastForwardTo(this.currentSequence[0])) {
        this.sequenceIndex = 1;
      }
    } else if (c2 !== this.currentSequence[this.sequenceIndex - 1]) {
      this.sequenceIndex = 0;
    }
  }
  startSpecial(sequence, offset) {
    this.enterRCDATA(sequence, offset);
    this.state = 31;
  }
  enterRCDATA(sequence, offset) {
    this.inRCDATA = true;
    this.currentSequence = sequence;
    this.sequenceIndex = offset;
  }
  stateBeforeTagName(c2) {
    if (c2 === 33) {
      this.state = 22;
      this.sectionStart = this.index + 1;
    } else if (c2 === 63) {
      this.state = 24;
      this.sectionStart = this.index + 1;
    } else if (isTagStartChar(c2)) {
      this.sectionStart = this.index;
      if (this.mode === 0) {
        this.state = 6;
      } else if (this.inSFCRoot) {
        this.state = 34;
      } else if (!this.inXML) {
        if (c2 === 116) {
          this.state = 30;
        } else {
          this.state = c2 === 115 ? 29 : 6;
        }
      } else {
        this.state = 6;
      }
    } else if (c2 === 47) {
      this.state = 8;
    } else {
      this.state = 1;
      this.stateText(c2);
    }
  }
  stateInTagName(c2) {
    if (isEndOfTagSection(c2)) {
      this.handleTagName(c2);
    }
  }
  stateInSFCRootTagName(c2) {
    if (isEndOfTagSection(c2)) {
      const tag = this.buffer.slice(this.sectionStart, this.index);
      if (tag !== "template") {
        this.enterRCDATA(toCharCodes(`</` + tag), 0);
      }
      this.handleTagName(c2);
    }
  }
  handleTagName(c2) {
    this.cbs.onopentagname(this.sectionStart, this.index);
    this.sectionStart = -1;
    this.state = 11;
    this.stateBeforeAttrName(c2);
  }
  stateBeforeClosingTagName(c2) {
    if (isWhitespace(c2)) ;
    else if (c2 === 62) {
      this.state = 1;
      this.sectionStart = this.index + 1;
    } else {
      this.state = isTagStartChar(c2) ? 9 : 27;
      this.sectionStart = this.index;
    }
  }
  stateInClosingTagName(c2) {
    if (c2 === 62 || isWhitespace(c2)) {
      this.cbs.onclosetag(this.sectionStart, this.index);
      this.sectionStart = -1;
      this.state = 10;
      this.stateAfterClosingTagName(c2);
    }
  }
  stateAfterClosingTagName(c2) {
    if (c2 === 62) {
      this.state = 1;
      this.sectionStart = this.index + 1;
    }
  }
  stateBeforeAttrName(c2) {
    if (c2 === 62) {
      this.cbs.onopentagend(this.index);
      if (this.inRCDATA) {
        this.state = 32;
      } else {
        this.state = 1;
      }
      this.sectionStart = this.index + 1;
    } else if (c2 === 47) {
      this.state = 7;
    } else if (c2 === 60 && this.peek() === 47) {
      this.cbs.onopentagend(this.index);
      this.state = 5;
      this.sectionStart = this.index;
    } else if (!isWhitespace(c2)) {
      this.handleAttrStart(c2);
    }
  }
  handleAttrStart(c2) {
    if (c2 === 118 && this.peek() === 45) {
      this.state = 13;
      this.sectionStart = this.index;
    } else if (c2 === 46 || c2 === 58 || c2 === 64 || c2 === 35) {
      this.cbs.ondirname(this.index, this.index + 1);
      this.state = 14;
      this.sectionStart = this.index + 1;
    } else {
      this.state = 12;
      this.sectionStart = this.index;
    }
  }
  stateInSelfClosingTag(c2) {
    if (c2 === 62) {
      this.cbs.onselfclosingtag(this.index);
      this.state = 1;
      this.sectionStart = this.index + 1;
      this.inRCDATA = false;
    } else if (!isWhitespace(c2)) {
      this.state = 11;
      this.stateBeforeAttrName(c2);
    }
  }
  stateInAttrName(c2) {
    if (c2 === 61 || isEndOfTagSection(c2)) {
      this.cbs.onattribname(this.sectionStart, this.index);
      this.handleAttrNameEnd(c2);
    }
  }
  stateInDirName(c2) {
    if (c2 === 61 || isEndOfTagSection(c2)) {
      this.cbs.ondirname(this.sectionStart, this.index);
      this.handleAttrNameEnd(c2);
    } else if (c2 === 58) {
      this.cbs.ondirname(this.sectionStart, this.index);
      this.state = 14;
      this.sectionStart = this.index + 1;
    } else if (c2 === 46) {
      this.cbs.ondirname(this.sectionStart, this.index);
      this.state = 16;
      this.sectionStart = this.index + 1;
    }
  }
  stateInDirArg(c2) {
    if (c2 === 61 || isEndOfTagSection(c2)) {
      this.cbs.ondirarg(this.sectionStart, this.index);
      this.handleAttrNameEnd(c2);
    } else if (c2 === 91) {
      this.state = 15;
    } else if (c2 === 46) {
      this.cbs.ondirarg(this.sectionStart, this.index);
      this.state = 16;
      this.sectionStart = this.index + 1;
    }
  }
  stateInDynamicDirArg(c2) {
    if (c2 === 93) {
      this.state = 14;
    } else if (c2 === 61 || isEndOfTagSection(c2)) {
      this.cbs.ondirarg(this.sectionStart, this.index + 1);
      this.handleAttrNameEnd(c2);
    }
  }
  stateInDirModifier(c2) {
    if (c2 === 61 || isEndOfTagSection(c2)) {
      this.cbs.ondirmodifier(this.sectionStart, this.index);
      this.handleAttrNameEnd(c2);
    } else if (c2 === 46) {
      this.cbs.ondirmodifier(this.sectionStart, this.index);
      this.sectionStart = this.index + 1;
    }
  }
  handleAttrNameEnd(c2) {
    this.sectionStart = this.index;
    this.state = 17;
    this.cbs.onattribnameend(this.index);
    this.stateAfterAttrName(c2);
  }
  stateAfterAttrName(c2) {
    if (c2 === 61) {
      this.state = 18;
    } else if (c2 === 47 || c2 === 62) {
      this.cbs.onattribend(0, this.sectionStart);
      this.sectionStart = -1;
      this.state = 11;
      this.stateBeforeAttrName(c2);
    } else if (!isWhitespace(c2)) {
      this.cbs.onattribend(0, this.sectionStart);
      this.handleAttrStart(c2);
    }
  }
  stateBeforeAttrValue(c2) {
    if (c2 === 34) {
      this.state = 19;
      this.sectionStart = this.index + 1;
    } else if (c2 === 39) {
      this.state = 20;
      this.sectionStart = this.index + 1;
    } else if (!isWhitespace(c2)) {
      this.sectionStart = this.index;
      this.state = 21;
      this.stateInAttrValueNoQuotes(c2);
    }
  }
  handleInAttrValue(c2, quote) {
    if (c2 === quote || this.fastForwardTo(quote)) {
      this.cbs.onattribdata(this.sectionStart, this.index);
      this.sectionStart = -1;
      this.cbs.onattribend(
        quote === 34 ? 3 : 2,
        this.index + 1
      );
      this.state = 11;
    }
  }
  stateInAttrValueDoubleQuotes(c2) {
    this.handleInAttrValue(c2, 34);
  }
  stateInAttrValueSingleQuotes(c2) {
    this.handleInAttrValue(c2, 39);
  }
  stateInAttrValueNoQuotes(c2) {
    if (isWhitespace(c2) || c2 === 62) {
      this.cbs.onattribdata(this.sectionStart, this.index);
      this.sectionStart = -1;
      this.cbs.onattribend(1, this.index);
      this.state = 11;
      this.stateBeforeAttrName(c2);
    } else if (c2 === 39 || c2 === 60 || c2 === 61 || c2 === 96) {
      this.cbs.onerr(
        18,
        this.index
      );
    } else ;
  }
  stateBeforeDeclaration(c2) {
    if (c2 === 91) {
      this.state = 26;
      this.sequenceIndex = 0;
    } else {
      this.state = c2 === 45 ? 25 : 23;
    }
  }
  stateInDeclaration(c2) {
    if (c2 === 62 || this.fastForwardTo(62)) {
      this.state = 1;
      this.sectionStart = this.index + 1;
    }
  }
  stateInProcessingInstruction(c2) {
    if (c2 === 62 || this.fastForwardTo(62)) {
      this.cbs.onprocessinginstruction(this.sectionStart, this.index);
      this.state = 1;
      this.sectionStart = this.index + 1;
    }
  }
  stateBeforeComment(c2) {
    if (c2 === 45) {
      this.state = 28;
      this.currentSequence = Sequences.CommentEnd;
      this.sequenceIndex = 2;
      this.sectionStart = this.index + 1;
    } else {
      this.state = 23;
    }
  }
  stateInSpecialComment(c2) {
    if (c2 === 62 || this.fastForwardTo(62)) {
      this.cbs.oncomment(this.sectionStart, this.index);
      this.state = 1;
      this.sectionStart = this.index + 1;
    }
  }
  stateBeforeSpecialS(c2) {
    if (c2 === Sequences.ScriptEnd[3]) {
      this.startSpecial(Sequences.ScriptEnd, 4);
    } else if (c2 === Sequences.StyleEnd[3]) {
      this.startSpecial(Sequences.StyleEnd, 4);
    } else {
      this.state = 6;
      this.stateInTagName(c2);
    }
  }
  stateBeforeSpecialT(c2) {
    if (c2 === Sequences.TitleEnd[3]) {
      this.startSpecial(Sequences.TitleEnd, 4);
    } else if (c2 === Sequences.TextareaEnd[3]) {
      this.startSpecial(Sequences.TextareaEnd, 4);
    } else {
      this.state = 6;
      this.stateInTagName(c2);
    }
  }
  startEntity() {
  }
  stateInEntity() {
  }
  /**
   * Iterates through the buffer, calling the function corresponding to the current state.
   *
   * States that are more likely to be hit are higher up, as a performance improvement.
   */
  parse(input) {
    this.buffer = input;
    while (this.index < this.buffer.length) {
      const c2 = this.buffer.charCodeAt(this.index);
      if (c2 === 10 && this.state !== 33) {
        this.newlines.push(this.index);
      }
      switch (this.state) {
        case 1: {
          this.stateText(c2);
          break;
        }
        case 2: {
          this.stateInterpolationOpen(c2);
          break;
        }
        case 3: {
          this.stateInterpolation(c2);
          break;
        }
        case 4: {
          this.stateInterpolationClose(c2);
          break;
        }
        case 31: {
          this.stateSpecialStartSequence(c2);
          break;
        }
        case 32: {
          this.stateInRCDATA(c2);
          break;
        }
        case 26: {
          this.stateCDATASequence(c2);
          break;
        }
        case 19: {
          this.stateInAttrValueDoubleQuotes(c2);
          break;
        }
        case 12: {
          this.stateInAttrName(c2);
          break;
        }
        case 13: {
          this.stateInDirName(c2);
          break;
        }
        case 14: {
          this.stateInDirArg(c2);
          break;
        }
        case 15: {
          this.stateInDynamicDirArg(c2);
          break;
        }
        case 16: {
          this.stateInDirModifier(c2);
          break;
        }
        case 28: {
          this.stateInCommentLike(c2);
          break;
        }
        case 27: {
          this.stateInSpecialComment(c2);
          break;
        }
        case 11: {
          this.stateBeforeAttrName(c2);
          break;
        }
        case 6: {
          this.stateInTagName(c2);
          break;
        }
        case 34: {
          this.stateInSFCRootTagName(c2);
          break;
        }
        case 9: {
          this.stateInClosingTagName(c2);
          break;
        }
        case 5: {
          this.stateBeforeTagName(c2);
          break;
        }
        case 17: {
          this.stateAfterAttrName(c2);
          break;
        }
        case 20: {
          this.stateInAttrValueSingleQuotes(c2);
          break;
        }
        case 18: {
          this.stateBeforeAttrValue(c2);
          break;
        }
        case 8: {
          this.stateBeforeClosingTagName(c2);
          break;
        }
        case 10: {
          this.stateAfterClosingTagName(c2);
          break;
        }
        case 29: {
          this.stateBeforeSpecialS(c2);
          break;
        }
        case 30: {
          this.stateBeforeSpecialT(c2);
          break;
        }
        case 21: {
          this.stateInAttrValueNoQuotes(c2);
          break;
        }
        case 7: {
          this.stateInSelfClosingTag(c2);
          break;
        }
        case 23: {
          this.stateInDeclaration(c2);
          break;
        }
        case 22: {
          this.stateBeforeDeclaration(c2);
          break;
        }
        case 25: {
          this.stateBeforeComment(c2);
          break;
        }
        case 24: {
          this.stateInProcessingInstruction(c2);
          break;
        }
        case 33: {
          this.stateInEntity();
          break;
        }
      }
      this.index++;
    }
    this.cleanup();
    this.finish();
  }
  /**
   * Remove data that has already been consumed from the buffer.
   */
  cleanup() {
    if (this.sectionStart !== this.index) {
      if (this.state === 1 || this.state === 32 && this.sequenceIndex === 0) {
        this.cbs.ontext(this.sectionStart, this.index);
        this.sectionStart = this.index;
      } else if (this.state === 19 || this.state === 20 || this.state === 21) {
        this.cbs.onattribdata(this.sectionStart, this.index);
        this.sectionStart = this.index;
      }
    }
  }
  finish() {
    this.handleTrailingData();
    this.cbs.onend();
  }
  /** Handle any trailing data. */
  handleTrailingData() {
    const endIndex = this.buffer.length;
    if (this.sectionStart >= endIndex) {
      return;
    }
    if (this.state === 28) {
      if (this.currentSequence === Sequences.CdataEnd) {
        this.cbs.oncdata(this.sectionStart, endIndex);
      } else {
        this.cbs.oncomment(this.sectionStart, endIndex);
      }
    } else if (this.state === 6 || this.state === 11 || this.state === 18 || this.state === 17 || this.state === 12 || this.state === 13 || this.state === 14 || this.state === 15 || this.state === 16 || this.state === 20 || this.state === 19 || this.state === 21 || this.state === 9) ;
    else {
      this.cbs.ontext(this.sectionStart, endIndex);
    }
  }
  emitCodePoint(cp, consumed) {
  }
}
const CompilerDeprecationTypes = {
  "COMPILER_IS_ON_ELEMENT": "COMPILER_IS_ON_ELEMENT",
  "COMPILER_V_BIND_SYNC": "COMPILER_V_BIND_SYNC",
  "COMPILER_V_BIND_OBJECT_ORDER": "COMPILER_V_BIND_OBJECT_ORDER",
  "COMPILER_V_ON_NATIVE": "COMPILER_V_ON_NATIVE",
  "COMPILER_V_IF_V_FOR_PRECEDENCE": "COMPILER_V_IF_V_FOR_PRECEDENCE",
  "COMPILER_NATIVE_TEMPLATE": "COMPILER_NATIVE_TEMPLATE",
  "COMPILER_INLINE_TEMPLATE": "COMPILER_INLINE_TEMPLATE",
  "COMPILER_FILTERS": "COMPILER_FILTERS"
};
const deprecationData = {
  ["COMPILER_IS_ON_ELEMENT"]: {
    message: `Platform-native elements with "is" prop will no longer be treated as components in Vue 3 unless the "is" value is explicitly prefixed with "vue:".`,
    link: `https://v3-migration.vuejs.org/breaking-changes/custom-elements-interop.html`
  },
  ["COMPILER_V_BIND_SYNC"]: {
    message: (key) => `.sync modifier for v-bind has been removed. Use v-model with argument instead. \`v-bind:${key}.sync\` should be changed to \`v-model:${key}\`.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/v-model.html`
  },
  ["COMPILER_V_BIND_OBJECT_ORDER"]: {
    message: `v-bind="obj" usage is now order sensitive and behaves like JavaScript object spread: it will now overwrite an existing non-mergeable attribute that appears before v-bind in the case of conflict. To retain 2.x behavior, move v-bind to make it the first attribute. You can also suppress this warning if the usage is intended.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/v-bind.html`
  },
  ["COMPILER_V_ON_NATIVE"]: {
    message: `.native modifier for v-on has been removed as is no longer necessary.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed.html`
  },
  ["COMPILER_V_IF_V_FOR_PRECEDENCE"]: {
    message: `v-if / v-for precedence when used on the same element has changed in Vue 3: v-if now takes higher precedence and will no longer have access to v-for scope variables. It is best to avoid the ambiguity with <template> tags or use a computed property that filters v-for data source.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/v-if-v-for.html`
  },
  ["COMPILER_NATIVE_TEMPLATE"]: {
    message: `<template> with no special directives will render as a native template element instead of its inner content in Vue 3.`
  },
  ["COMPILER_INLINE_TEMPLATE"]: {
    message: `"inline-template" has been removed in Vue 3.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/inline-template-attribute.html`
  },
  ["COMPILER_FILTERS"]: {
    message: `filters have been removed in Vue 3. The "|" symbol will be treated as native JavaScript bitwise OR operator. Use method calls or computed properties instead.`,
    link: `https://v3-migration.vuejs.org/breaking-changes/filters.html`
  }
};
function getCompatValue(key, { compatConfig }) {
  const value = compatConfig && compatConfig[key];
  if (key === "MODE") {
    return value || 3;
  } else {
    return value;
  }
}
function isCompatEnabled(key, context) {
  const mode = getCompatValue("MODE", context);
  const value = getCompatValue(key, context);
  return mode === 3 ? value === true : value !== false;
}
function checkCompatEnabled(key, context, loc, ...args) {
  const enabled = isCompatEnabled(key, context);
  return enabled;
}
function warnDeprecation(key, context, loc, ...args) {
  const val = getCompatValue(key, context);
  if (val === "suppress-warning") {
    return;
  }
  const { message: message2, link } = deprecationData[key];
  const msg = `(deprecation ${key}) ${typeof message2 === "function" ? message2(...args) : message2}${link ? `
  Details: ${link}` : ``}`;
  const err = new SyntaxError(msg);
  err.code = key;
  if (loc) err.loc = loc;
  context.onWarn(err);
}
function defaultOnError(error) {
  throw error;
}
function defaultOnWarn(msg) {
}
function createCompilerError(code, loc, messages2, additionalMessage) {
  const msg = `https://vuejs.org/error-reference/#compiler-${code}`;
  const error = new SyntaxError(String(msg));
  error.code = code;
  error.loc = loc;
  return error;
}
const ErrorCodes = {
  "ABRUPT_CLOSING_OF_EMPTY_COMMENT": 0,
  "0": "ABRUPT_CLOSING_OF_EMPTY_COMMENT",
  "CDATA_IN_HTML_CONTENT": 1,
  "1": "CDATA_IN_HTML_CONTENT",
  "DUPLICATE_ATTRIBUTE": 2,
  "2": "DUPLICATE_ATTRIBUTE",
  "END_TAG_WITH_ATTRIBUTES": 3,
  "3": "END_TAG_WITH_ATTRIBUTES",
  "END_TAG_WITH_TRAILING_SOLIDUS": 4,
  "4": "END_TAG_WITH_TRAILING_SOLIDUS",
  "EOF_BEFORE_TAG_NAME": 5,
  "5": "EOF_BEFORE_TAG_NAME",
  "EOF_IN_CDATA": 6,
  "6": "EOF_IN_CDATA",
  "EOF_IN_COMMENT": 7,
  "7": "EOF_IN_COMMENT",
  "EOF_IN_SCRIPT_HTML_COMMENT_LIKE_TEXT": 8,
  "8": "EOF_IN_SCRIPT_HTML_COMMENT_LIKE_TEXT",
  "EOF_IN_TAG": 9,
  "9": "EOF_IN_TAG",
  "INCORRECTLY_CLOSED_COMMENT": 10,
  "10": "INCORRECTLY_CLOSED_COMMENT",
  "INCORRECTLY_OPENED_COMMENT": 11,
  "11": "INCORRECTLY_OPENED_COMMENT",
  "INVALID_FIRST_CHARACTER_OF_TAG_NAME": 12,
  "12": "INVALID_FIRST_CHARACTER_OF_TAG_NAME",
  "MISSING_ATTRIBUTE_VALUE": 13,
  "13": "MISSING_ATTRIBUTE_VALUE",
  "MISSING_END_TAG_NAME": 14,
  "14": "MISSING_END_TAG_NAME",
  "MISSING_WHITESPACE_BETWEEN_ATTRIBUTES": 15,
  "15": "MISSING_WHITESPACE_BETWEEN_ATTRIBUTES",
  "NESTED_COMMENT": 16,
  "16": "NESTED_COMMENT",
  "UNEXPECTED_CHARACTER_IN_ATTRIBUTE_NAME": 17,
  "17": "UNEXPECTED_CHARACTER_IN_ATTRIBUTE_NAME",
  "UNEXPECTED_CHARACTER_IN_UNQUOTED_ATTRIBUTE_VALUE": 18,
  "18": "UNEXPECTED_CHARACTER_IN_UNQUOTED_ATTRIBUTE_VALUE",
  "UNEXPECTED_EQUALS_SIGN_BEFORE_ATTRIBUTE_NAME": 19,
  "19": "UNEXPECTED_EQUALS_SIGN_BEFORE_ATTRIBUTE_NAME",
  "UNEXPECTED_NULL_CHARACTER": 20,
  "20": "UNEXPECTED_NULL_CHARACTER",
  "UNEXPECTED_QUESTION_MARK_INSTEAD_OF_TAG_NAME": 21,
  "21": "UNEXPECTED_QUESTION_MARK_INSTEAD_OF_TAG_NAME",
  "UNEXPECTED_SOLIDUS_IN_TAG": 22,
  "22": "UNEXPECTED_SOLIDUS_IN_TAG",
  "X_INVALID_END_TAG": 23,
  "23": "X_INVALID_END_TAG",
  "X_MISSING_END_TAG": 24,
  "24": "X_MISSING_END_TAG",
  "X_MISSING_INTERPOLATION_END": 25,
  "25": "X_MISSING_INTERPOLATION_END",
  "X_MISSING_DIRECTIVE_NAME": 26,
  "26": "X_MISSING_DIRECTIVE_NAME",
  "X_MISSING_DYNAMIC_DIRECTIVE_ARGUMENT_END": 27,
  "27": "X_MISSING_DYNAMIC_DIRECTIVE_ARGUMENT_END",
  "X_V_IF_NO_EXPRESSION": 28,
  "28": "X_V_IF_NO_EXPRESSION",
  "X_V_IF_SAME_KEY": 29,
  "29": "X_V_IF_SAME_KEY",
  "X_V_ELSE_NO_ADJACENT_IF": 30,
  "30": "X_V_ELSE_NO_ADJACENT_IF",
  "X_V_FOR_NO_EXPRESSION": 31,
  "31": "X_V_FOR_NO_EXPRESSION",
  "X_V_FOR_MALFORMED_EXPRESSION": 32,
  "32": "X_V_FOR_MALFORMED_EXPRESSION",
  "X_V_FOR_TEMPLATE_KEY_PLACEMENT": 33,
  "33": "X_V_FOR_TEMPLATE_KEY_PLACEMENT",
  "X_V_BIND_NO_EXPRESSION": 34,
  "34": "X_V_BIND_NO_EXPRESSION",
  "X_V_ON_NO_EXPRESSION": 35,
  "35": "X_V_ON_NO_EXPRESSION",
  "X_V_SLOT_UNEXPECTED_DIRECTIVE_ON_SLOT_OUTLET": 36,
  "36": "X_V_SLOT_UNEXPECTED_DIRECTIVE_ON_SLOT_OUTLET",
  "X_V_SLOT_MIXED_SLOT_USAGE": 37,
  "37": "X_V_SLOT_MIXED_SLOT_USAGE",
  "X_V_SLOT_DUPLICATE_SLOT_NAMES": 38,
  "38": "X_V_SLOT_DUPLICATE_SLOT_NAMES",
  "X_V_SLOT_EXTRANEOUS_DEFAULT_SLOT_CHILDREN": 39,
  "39": "X_V_SLOT_EXTRANEOUS_DEFAULT_SLOT_CHILDREN",
  "X_V_SLOT_MISPLACED": 40,
  "40": "X_V_SLOT_MISPLACED",
  "X_V_MODEL_NO_EXPRESSION": 41,
  "41": "X_V_MODEL_NO_EXPRESSION",
  "X_V_MODEL_MALFORMED_EXPRESSION": 42,
  "42": "X_V_MODEL_MALFORMED_EXPRESSION",
  "X_V_MODEL_ON_SCOPE_VARIABLE": 43,
  "43": "X_V_MODEL_ON_SCOPE_VARIABLE",
  "X_V_MODEL_ON_PROPS": 44,
  "44": "X_V_MODEL_ON_PROPS",
  "X_V_MODEL_ON_CONST": 45,
  "45": "X_V_MODEL_ON_CONST",
  "X_INVALID_EXPRESSION": 46,
  "46": "X_INVALID_EXPRESSION",
  "X_KEEP_ALIVE_INVALID_CHILDREN": 47,
  "47": "X_KEEP_ALIVE_INVALID_CHILDREN",
  "X_PREFIX_ID_NOT_SUPPORTED": 48,
  "48": "X_PREFIX_ID_NOT_SUPPORTED",
  "X_MODULE_MODE_NOT_SUPPORTED": 49,
  "49": "X_MODULE_MODE_NOT_SUPPORTED",
  "X_CACHE_HANDLER_NOT_SUPPORTED": 50,
  "50": "X_CACHE_HANDLER_NOT_SUPPORTED",
  "X_SCOPE_ID_NOT_SUPPORTED": 51,
  "51": "X_SCOPE_ID_NOT_SUPPORTED",
  "X_VNODE_HOOKS": 52,
  "52": "X_VNODE_HOOKS",
  "X_V_BIND_INVALID_SAME_NAME_ARGUMENT": 53,
  "53": "X_V_BIND_INVALID_SAME_NAME_ARGUMENT",
  "__EXTEND_POINT__": 54,
  "54": "__EXTEND_POINT__"
};
const errorMessages = {
  // parse errors
  [0]: "Illegal comment.",
  [1]: "CDATA section is allowed only in XML context.",
  [2]: "Duplicate attribute.",
  [3]: "End tag cannot have attributes.",
  [4]: "Illegal '/' in tags.",
  [5]: "Unexpected EOF in tag.",
  [6]: "Unexpected EOF in CDATA section.",
  [7]: "Unexpected EOF in comment.",
  [8]: "Unexpected EOF in script.",
  [9]: "Unexpected EOF in tag.",
  [10]: "Incorrectly closed comment.",
  [11]: "Incorrectly opened comment.",
  [12]: "Illegal tag name. Use '&lt;' to print '<'.",
  [13]: "Attribute value was expected.",
  [14]: "End tag name was expected.",
  [15]: "Whitespace was expected.",
  [16]: "Unexpected '<!--' in comment.",
  [17]: `Attribute name cannot contain U+0022 ("), U+0027 ('), and U+003C (<).`,
  [18]: "Unquoted attribute value cannot contain U+0022 (\"), U+0027 ('), U+003C (<), U+003D (=), and U+0060 (`).",
  [19]: "Attribute name cannot start with '='.",
  [21]: "'<?' is allowed only in XML context.",
  [20]: `Unexpected null character.`,
  [22]: "Illegal '/' in tags.",
  // Vue-specific parse errors
  [23]: "Invalid end tag.",
  [24]: "Element is missing end tag.",
  [25]: "Interpolation end sign was not found.",
  [27]: "End bracket for dynamic directive argument was not found. Note that dynamic directive argument cannot contain spaces.",
  [26]: "Legal directive name was expected.",
  // transform errors
  [28]: `v-if/v-else-if is missing expression.`,
  [29]: `v-if/else branches must use unique keys.`,
  [30]: `v-else/v-else-if has no adjacent v-if or v-else-if.`,
  [31]: `v-for is missing expression.`,
  [32]: `v-for has invalid expression.`,
  [33]: `<template v-for> key should be placed on the <template> tag.`,
  [34]: `v-bind is missing expression.`,
  [53]: `v-bind with same-name shorthand only allows static argument.`,
  [35]: `v-on is missing expression.`,
  [36]: `Unexpected custom directive on <slot> outlet.`,
  [37]: `Mixed v-slot usage on both the component and nested <template>. When there are multiple named slots, all slots should use <template> syntax to avoid scope ambiguity.`,
  [38]: `Duplicate slot names found. `,
  [39]: `Extraneous children found when component already has explicitly named default slot. These children will be ignored.`,
  [40]: `v-slot can only be used on components or <template> tags.`,
  [41]: `v-model is missing expression.`,
  [42]: `v-model value must be a valid JavaScript member expression.`,
  [43]: `v-model cannot be used on v-for or v-slot scope variables because they are not writable.`,
  [44]: `v-model cannot be used on a prop, because local prop bindings are not writable.
Use a v-bind binding combined with a v-on listener that emits update:x event instead.`,
  [45]: `v-model cannot be used on a const binding because it is not writable.`,
  [46]: `Error parsing JavaScript expression: `,
  [47]: `<KeepAlive> expects exactly one child component.`,
  [52]: `@vnode-* hooks in templates are no longer supported. Use the vue: prefix instead. For example, @vnode-mounted should be changed to @vue:mounted. @vnode-* hooks support has been removed in 3.4.`,
  // generic errors
  [48]: `"prefixIdentifiers" option is not supported in this build of compiler.`,
  [49]: `ES module mode is not supported in this build of compiler.`,
  [50]: `"cacheHandlers" option is only supported when the "prefixIdentifiers" option is enabled.`,
  [51]: `"scopeId" option is only supported in module mode.`,
  // just to fulfill types
  [54]: ``
};
function walkIdentifiers(root, onIdentifier, includeAll = false, parentStack = [], knownIds = /* @__PURE__ */ Object.create(null)) {
  {
    return;
  }
}
function isReferencedIdentifier(id, parent, parentStack) {
  {
    return false;
  }
}
function isInDestructureAssignment(parent, parentStack) {
  if (parent && (parent.type === "ObjectProperty" || parent.type === "ArrayPattern")) {
    let i2 = parentStack.length;
    while (i2--) {
      const p2 = parentStack[i2];
      if (p2.type === "AssignmentExpression") {
        return true;
      } else if (p2.type !== "ObjectProperty" && !p2.type.endsWith("Pattern")) {
        break;
      }
    }
  }
  return false;
}
function isInNewExpression(parentStack) {
  let i2 = parentStack.length;
  while (i2--) {
    const p2 = parentStack[i2];
    if (p2.type === "NewExpression") {
      return true;
    } else if (p2.type !== "MemberExpression") {
      break;
    }
  }
  return false;
}
function walkFunctionParams(node, onIdent) {
  for (const p2 of node.params) {
    for (const id of extractIdentifiers(p2)) {
      onIdent(id);
    }
  }
}
function walkBlockDeclarations(block, onIdent) {
  const body = block.type === "SwitchCase" ? block.consequent : block.body;
  for (const stmt of body) {
    if (stmt.type === "VariableDeclaration") {
      if (stmt.declare) continue;
      for (const decl of stmt.declarations) {
        for (const id of extractIdentifiers(decl.id)) {
          onIdent(id);
        }
      }
    } else if (stmt.type === "FunctionDeclaration" || stmt.type === "ClassDeclaration") {
      if (stmt.declare || !stmt.id) continue;
      onIdent(stmt.id);
    } else if (isForStatement(stmt)) {
      walkForStatement(stmt, true, onIdent);
    } else if (stmt.type === "SwitchStatement") {
      walkSwitchStatement(stmt, true, onIdent);
    }
  }
}
function isForStatement(stmt) {
  return stmt.type === "ForOfStatement" || stmt.type === "ForInStatement" || stmt.type === "ForStatement";
}
function walkForStatement(stmt, isVar, onIdent) {
  const variable = stmt.type === "ForStatement" ? stmt.init : stmt.left;
  if (variable && variable.type === "VariableDeclaration" && (variable.kind === "var" ? isVar : !isVar)) {
    for (const decl of variable.declarations) {
      for (const id of extractIdentifiers(decl.id)) {
        onIdent(id);
      }
    }
  }
}
function walkSwitchStatement(stmt, isVar, onIdent) {
  for (const cs of stmt.cases) {
    for (const stmt2 of cs.consequent) {
      if (stmt2.type === "VariableDeclaration" && (stmt2.kind === "var" ? isVar : !isVar)) {
        for (const decl of stmt2.declarations) {
          for (const id of extractIdentifiers(decl.id)) {
            onIdent(id);
          }
        }
      }
    }
    walkBlockDeclarations(cs, onIdent);
  }
}
function extractIdentifiers(param, nodes = []) {
  switch (param.type) {
    case "Identifier":
      nodes.push(param);
      break;
    case "MemberExpression":
      let object = param;
      while (object.type === "MemberExpression") {
        object = object.object;
      }
      nodes.push(object);
      break;
    case "ObjectPattern":
      for (const prop of param.properties) {
        if (prop.type === "RestElement") {
          extractIdentifiers(prop.argument, nodes);
        } else {
          extractIdentifiers(prop.value, nodes);
        }
      }
      break;
    case "ArrayPattern":
      param.elements.forEach((element) => {
        if (element) extractIdentifiers(element, nodes);
      });
      break;
    case "RestElement":
      extractIdentifiers(param.argument, nodes);
      break;
    case "AssignmentPattern":
      extractIdentifiers(param.left, nodes);
      break;
  }
  return nodes;
}
const isFunctionType = (node) => {
  return /Function(?:Expression|Declaration)$|Method$/.test(node.type);
};
const isStaticProperty = (node) => node && (node.type === "ObjectProperty" || node.type === "ObjectMethod") && !node.computed;
const isStaticPropertyKey = (node, parent) => isStaticProperty(parent) && parent.key === node;
const TS_NODE_TYPES = [
  "TSAsExpression",
  // foo as number
  "TSTypeAssertion",
  // (<number>foo)
  "TSNonNullExpression",
  // foo!
  "TSInstantiationExpression",
  // foo<string>
  "TSSatisfiesExpression"
  // foo satisfies T
];
function unwrapTSNode(node) {
  if (TS_NODE_TYPES.includes(node.type)) {
    return unwrapTSNode(node.expression);
  } else {
    return node;
  }
}
const isStaticExp = (p2) => p2.type === 4 && p2.isStatic;
function isCoreComponent(tag) {
  switch (tag) {
    case "Teleport":
    case "teleport":
      return TELEPORT;
    case "Suspense":
    case "suspense":
      return SUSPENSE;
    case "KeepAlive":
    case "keep-alive":
      return KEEP_ALIVE;
    case "BaseTransition":
    case "base-transition":
      return BASE_TRANSITION;
  }
}
const nonIdentifierRE = /^$|^\d|[^\$\w\xA0-\uFFFF]/;
const isSimpleIdentifier = (name) => !nonIdentifierRE.test(name);
const validFirstIdentCharRE = /[A-Za-z_$\xA0-\uFFFF]/;
const validIdentCharRE = /[\.\?\w$\xA0-\uFFFF]/;
const whitespaceRE = /\s+[.[]\s*|\s*[.[]\s+/g;
const getExpSource = (exp) => exp.type === 4 ? exp.content : exp.loc.source;
const isMemberExpressionBrowser = (exp) => {
  const path = getExpSource(exp).trim().replace(whitespaceRE, (s2) => s2.trim());
  let state = 0;
  let stateStack = [];
  let currentOpenBracketCount = 0;
  let currentOpenParensCount = 0;
  let currentStringType = null;
  for (let i2 = 0; i2 < path.length; i2++) {
    const char = path.charAt(i2);
    switch (state) {
      case 0:
        if (char === "[") {
          stateStack.push(state);
          state = 1;
          currentOpenBracketCount++;
        } else if (char === "(") {
          stateStack.push(state);
          state = 2;
          currentOpenParensCount++;
        } else if (!(i2 === 0 ? validFirstIdentCharRE : validIdentCharRE).test(char)) {
          return false;
        }
        break;
      case 1:
        if (char === `'` || char === `"` || char === "`") {
          stateStack.push(state);
          state = 3;
          currentStringType = char;
        } else if (char === `[`) {
          currentOpenBracketCount++;
        } else if (char === `]`) {
          if (!--currentOpenBracketCount) {
            state = stateStack.pop();
          }
        }
        break;
      case 2:
        if (char === `'` || char === `"` || char === "`") {
          stateStack.push(state);
          state = 3;
          currentStringType = char;
        } else if (char === `(`) {
          currentOpenParensCount++;
        } else if (char === `)`) {
          if (i2 === path.length - 1) {
            return false;
          }
          if (!--currentOpenParensCount) {
            state = stateStack.pop();
          }
        }
        break;
      case 3:
        if (char === currentStringType) {
          state = stateStack.pop();
          currentStringType = null;
        }
        break;
    }
  }
  return !currentOpenBracketCount && !currentOpenParensCount;
};
const isMemberExpressionNode = NOOP;
const isMemberExpression = isMemberExpressionBrowser;
const fnExpRE = /^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/;
const isFnExpressionBrowser = (exp) => fnExpRE.test(getExpSource(exp));
const isFnExpressionNode = NOOP;
const isFnExpression = isFnExpressionBrowser;
function advancePositionWithClone(pos, source, numberOfCharacters = source.length) {
  return advancePositionWithMutation(
    {
      offset: pos.offset,
      line: pos.line,
      column: pos.column
    },
    source,
    numberOfCharacters
  );
}
function advancePositionWithMutation(pos, source, numberOfCharacters = source.length) {
  let linesCount = 0;
  let lastNewLinePos = -1;
  for (let i2 = 0; i2 < numberOfCharacters; i2++) {
    if (source.charCodeAt(i2) === 10) {
      linesCount++;
      lastNewLinePos = i2;
    }
  }
  pos.offset += numberOfCharacters;
  pos.line += linesCount;
  pos.column = lastNewLinePos === -1 ? pos.column + numberOfCharacters : numberOfCharacters - lastNewLinePos;
  return pos;
}
function assert(condition, msg) {
  if (!condition) {
    throw new Error(msg || `unexpected compiler condition`);
  }
}
function findDir(node, name, allowEmpty = false) {
  for (let i2 = 0; i2 < node.props.length; i2++) {
    const p2 = node.props[i2];
    if (p2.type === 7 && (allowEmpty || p2.exp) && (isString$1(name) ? p2.name === name : name.test(p2.name))) {
      return p2;
    }
  }
}
function findProp(node, name, dynamicOnly = false, allowEmpty = false) {
  for (let i2 = 0; i2 < node.props.length; i2++) {
    const p2 = node.props[i2];
    if (p2.type === 6) {
      if (dynamicOnly) continue;
      if (p2.name === name && (p2.value || allowEmpty)) {
        return p2;
      }
    } else if (p2.name === "bind" && (p2.exp || allowEmpty) && isStaticArgOf(p2.arg, name)) {
      return p2;
    }
  }
}
function isStaticArgOf(arg, name) {
  return !!(arg && isStaticExp(arg) && arg.content === name);
}
function hasDynamicKeyVBind(node) {
  return node.props.some(
    (p2) => p2.type === 7 && p2.name === "bind" && (!p2.arg || // v-bind="obj"
    p2.arg.type !== 4 || // v-bind:[_ctx.foo]
    !p2.arg.isStatic)
    // v-bind:[foo]
  );
}
function isText$1(node) {
  return node.type === 5 || node.type === 2;
}
function isVPre(p2) {
  return p2.type === 7 && p2.name === "pre";
}
function isVSlot(p2) {
  return p2.type === 7 && p2.name === "slot";
}
function isTemplateNode(node) {
  return node.type === 1 && node.tagType === 3;
}
function isSlotOutlet(node) {
  return node.type === 1 && node.tagType === 2;
}
const propsHelperSet = /* @__PURE__ */ new Set([NORMALIZE_PROPS, GUARD_REACTIVE_PROPS]);
function getUnnormalizedProps(props, callPath = []) {
  if (props && !isString$1(props) && props.type === 14) {
    const callee = props.callee;
    if (!isString$1(callee) && propsHelperSet.has(callee)) {
      return getUnnormalizedProps(
        props.arguments[0],
        callPath.concat(props)
      );
    }
  }
  return [props, callPath];
}
function injectProp(node, prop, context) {
  let propsWithInjection;
  let props = node.type === 13 ? node.props : node.arguments[2];
  let callPath = [];
  let parentCall;
  if (props && !isString$1(props) && props.type === 14) {
    const ret = getUnnormalizedProps(props);
    props = ret[0];
    callPath = ret[1];
    parentCall = callPath[callPath.length - 1];
  }
  if (props == null || isString$1(props)) {
    propsWithInjection = createObjectExpression([prop]);
  } else if (props.type === 14) {
    const first = props.arguments[0];
    if (!isString$1(first) && first.type === 15) {
      if (!hasProp(prop, first)) {
        first.properties.unshift(prop);
      }
    } else {
      if (props.callee === TO_HANDLERS) {
        propsWithInjection = createCallExpression(context.helper(MERGE_PROPS), [
          createObjectExpression([prop]),
          props
        ]);
      } else {
        props.arguments.unshift(createObjectExpression([prop]));
      }
    }
    !propsWithInjection && (propsWithInjection = props);
  } else if (props.type === 15) {
    if (!hasProp(prop, props)) {
      props.properties.unshift(prop);
    }
    propsWithInjection = props;
  } else {
    propsWithInjection = createCallExpression(context.helper(MERGE_PROPS), [
      createObjectExpression([prop]),
      props
    ]);
    if (parentCall && parentCall.callee === GUARD_REACTIVE_PROPS) {
      parentCall = callPath[callPath.length - 2];
    }
  }
  if (node.type === 13) {
    if (parentCall) {
      parentCall.arguments[0] = propsWithInjection;
    } else {
      node.props = propsWithInjection;
    }
  } else {
    if (parentCall) {
      parentCall.arguments[0] = propsWithInjection;
    } else {
      node.arguments[2] = propsWithInjection;
    }
  }
}
function hasProp(prop, props) {
  let result = false;
  if (prop.key.type === 4) {
    const propKeyName = prop.key.content;
    result = props.properties.some(
      (p2) => p2.key.type === 4 && p2.key.content === propKeyName
    );
  }
  return result;
}
function toValidAssetId(name, type) {
  return `_${type}_${name.replace(/[^\w]/g, (searchValue, replaceValue) => {
    return searchValue === "-" ? "_" : name.charCodeAt(replaceValue).toString();
  })}`;
}
function hasScopeRef(node, ids) {
  if (!node || Object.keys(ids).length === 0) {
    return false;
  }
  switch (node.type) {
    case 1:
      for (let i2 = 0; i2 < node.props.length; i2++) {
        const p2 = node.props[i2];
        if (p2.type === 7 && (hasScopeRef(p2.arg, ids) || hasScopeRef(p2.exp, ids))) {
          return true;
        }
      }
      return node.children.some((c2) => hasScopeRef(c2, ids));
    case 11:
      if (hasScopeRef(node.source, ids)) {
        return true;
      }
      return node.children.some((c2) => hasScopeRef(c2, ids));
    case 9:
      return node.branches.some((b) => hasScopeRef(b, ids));
    case 10:
      if (hasScopeRef(node.condition, ids)) {
        return true;
      }
      return node.children.some((c2) => hasScopeRef(c2, ids));
    case 4:
      return !node.isStatic && isSimpleIdentifier(node.content) && !!ids[node.content];
    case 8:
      return node.children.some((c2) => isObject$1(c2) && hasScopeRef(c2, ids));
    case 5:
    case 12:
      return hasScopeRef(node.content, ids);
    case 2:
    case 3:
    case 20:
      return false;
    default:
      return false;
  }
}
function getMemoedVNodeCall(node) {
  if (node.type === 14 && node.callee === WITH_MEMO) {
    return node.arguments[1].returns;
  } else {
    return node;
  }
}
const forAliasRE = /([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;
function isAllWhitespace(str) {
  for (let i2 = 0; i2 < str.length; i2++) {
    if (!isWhitespace(str.charCodeAt(i2))) {
      return false;
    }
  }
  return true;
}
function isWhitespaceText(node) {
  return node.type === 2 && isAllWhitespace(node.content) || node.type === 12 && isWhitespaceText(node.content);
}
function isCommentOrWhitespace(node) {
  return node.type === 3 || isWhitespaceText(node);
}
const defaultParserOptions = {
  parseMode: "base",
  ns: 0,
  delimiters: [`{{`, `}}`],
  getNamespace: () => 0,
  isVoidTag: NO,
  isPreTag: NO,
  isIgnoreNewlineTag: NO,
  isCustomElement: NO,
  onError: defaultOnError,
  onWarn: defaultOnWarn,
  comments: false,
  prefixIdentifiers: false
};
let currentOptions = defaultParserOptions;
let currentRoot = null;
let currentInput = "";
let currentOpenTag = null;
let currentProp = null;
let currentAttrValue = "";
let currentAttrStartIndex = -1;
let currentAttrEndIndex = -1;
let inPre = 0;
let inVPre = false;
let currentVPreBoundary = null;
const stack = [];
const tokenizer = new Tokenizer(stack, {
  onerr: emitError,
  ontext(start, end) {
    onText(getSlice(start, end), start, end);
  },
  ontextentity(char, start, end) {
    onText(char, start, end);
  },
  oninterpolation(start, end) {
    if (inVPre) {
      return onText(getSlice(start, end), start, end);
    }
    let innerStart = start + tokenizer.delimiterOpen.length;
    let innerEnd = end - tokenizer.delimiterClose.length;
    while (isWhitespace(currentInput.charCodeAt(innerStart))) {
      innerStart++;
    }
    while (isWhitespace(currentInput.charCodeAt(innerEnd - 1))) {
      innerEnd--;
    }
    let exp = getSlice(innerStart, innerEnd);
    if (exp.includes("&")) {
      {
        exp = currentOptions.decodeEntities(exp, false);
      }
    }
    addNode({
      type: 5,
      content: createExp(exp, false, getLoc(innerStart, innerEnd)),
      loc: getLoc(start, end)
    });
  },
  onopentagname(start, end) {
    const name = getSlice(start, end);
    currentOpenTag = {
      type: 1,
      tag: name,
      ns: currentOptions.getNamespace(name, stack[0], currentOptions.ns),
      tagType: 0,
      // will be refined on tag close
      props: [],
      children: [],
      loc: getLoc(start - 1, end),
      codegenNode: void 0
    };
  },
  onopentagend(end) {
    endOpenTag(end);
  },
  onclosetag(start, end) {
    const name = getSlice(start, end);
    if (!currentOptions.isVoidTag(name)) {
      let found = false;
      for (let i2 = 0; i2 < stack.length; i2++) {
        const e2 = stack[i2];
        if (e2.tag.toLowerCase() === name.toLowerCase()) {
          found = true;
          if (i2 > 0) {
            emitError(24, stack[0].loc.start.offset);
          }
          for (let j = 0; j <= i2; j++) {
            const el = stack.shift();
            onCloseTag(el, end, j < i2);
          }
          break;
        }
      }
      if (!found) {
        emitError(23, backTrack(start, 60));
      }
    }
  },
  onselfclosingtag(end) {
    const name = currentOpenTag.tag;
    currentOpenTag.isSelfClosing = true;
    endOpenTag(end);
    if (stack[0] && stack[0].tag === name) {
      onCloseTag(stack.shift(), end);
    }
  },
  onattribname(start, end) {
    currentProp = {
      type: 6,
      name: getSlice(start, end),
      nameLoc: getLoc(start, end),
      value: void 0,
      loc: getLoc(start)
    };
  },
  ondirname(start, end) {
    const raw = getSlice(start, end);
    const name = raw === "." || raw === ":" ? "bind" : raw === "@" ? "on" : raw === "#" ? "slot" : raw.slice(2);
    if (!inVPre && name === "") {
      emitError(26, start);
    }
    if (inVPre || name === "") {
      currentProp = {
        type: 6,
        name: raw,
        nameLoc: getLoc(start, end),
        value: void 0,
        loc: getLoc(start)
      };
    } else {
      currentProp = {
        type: 7,
        name,
        rawName: raw,
        exp: void 0,
        arg: void 0,
        modifiers: raw === "." ? [createSimpleExpression("prop")] : [],
        loc: getLoc(start)
      };
      if (name === "pre") {
        inVPre = tokenizer.inVPre = true;
        currentVPreBoundary = currentOpenTag;
        const props = currentOpenTag.props;
        for (let i2 = 0; i2 < props.length; i2++) {
          if (props[i2].type === 7) {
            props[i2] = dirToAttr(props[i2]);
          }
        }
      }
    }
  },
  ondirarg(start, end) {
    if (start === end) return;
    const arg = getSlice(start, end);
    if (inVPre && !isVPre(currentProp)) {
      currentProp.name += arg;
      setLocEnd(currentProp.nameLoc, end);
    } else {
      const isStatic = arg[0] !== `[`;
      currentProp.arg = createExp(
        isStatic ? arg : arg.slice(1, -1),
        isStatic,
        getLoc(start, end),
        isStatic ? 3 : 0
      );
    }
  },
  ondirmodifier(start, end) {
    const mod = getSlice(start, end);
    if (inVPre && !isVPre(currentProp)) {
      currentProp.name += "." + mod;
      setLocEnd(currentProp.nameLoc, end);
    } else if (currentProp.name === "slot") {
      const arg = currentProp.arg;
      if (arg) {
        arg.content += "." + mod;
        setLocEnd(arg.loc, end);
      }
    } else {
      const exp = createSimpleExpression(mod, true, getLoc(start, end));
      currentProp.modifiers.push(exp);
    }
  },
  onattribdata(start, end) {
    currentAttrValue += getSlice(start, end);
    if (currentAttrStartIndex < 0) currentAttrStartIndex = start;
    currentAttrEndIndex = end;
  },
  onattribentity(char, start, end) {
    currentAttrValue += char;
    if (currentAttrStartIndex < 0) currentAttrStartIndex = start;
    currentAttrEndIndex = end;
  },
  onattribnameend(end) {
    const start = currentProp.loc.start.offset;
    const name = getSlice(start, end);
    if (currentProp.type === 7) {
      currentProp.rawName = name;
    }
    if (currentOpenTag.props.some(
      (p2) => (p2.type === 7 ? p2.rawName : p2.name) === name
    )) {
      emitError(2, start);
    }
  },
  onattribend(quote, end) {
    if (currentOpenTag && currentProp) {
      setLocEnd(currentProp.loc, end);
      if (quote !== 0) {
        if (currentAttrValue.includes("&")) {
          currentAttrValue = currentOptions.decodeEntities(
            currentAttrValue,
            true
          );
        }
        if (currentProp.type === 6) {
          if (currentProp.name === "class") {
            currentAttrValue = condense(currentAttrValue).trim();
          }
          if (quote === 1 && !currentAttrValue) {
            emitError(13, end);
          }
          currentProp.value = {
            type: 2,
            content: currentAttrValue,
            loc: quote === 1 ? getLoc(currentAttrStartIndex, currentAttrEndIndex) : getLoc(currentAttrStartIndex - 1, currentAttrEndIndex + 1)
          };
          if (tokenizer.inSFCRoot && currentOpenTag.tag === "template" && currentProp.name === "lang" && currentAttrValue && currentAttrValue !== "html") {
            tokenizer.enterRCDATA(toCharCodes(`</template`), 0);
          }
        } else {
          let expParseMode = 0;
          currentProp.exp = createExp(
            currentAttrValue,
            false,
            getLoc(currentAttrStartIndex, currentAttrEndIndex),
            0,
            expParseMode
          );
          if (currentProp.name === "for") {
            currentProp.forParseResult = parseForExpression(currentProp.exp);
          }
          let syncIndex = -1;
          if (currentProp.name === "bind" && (syncIndex = currentProp.modifiers.findIndex(
            (mod) => mod.content === "sync"
          )) > -1 && checkCompatEnabled(
            "COMPILER_V_BIND_SYNC",
            currentOptions,
            currentProp.loc,
            currentProp.arg.loc.source
          )) {
            currentProp.name = "model";
            currentProp.modifiers.splice(syncIndex, 1);
          }
        }
      }
      if (currentProp.type !== 7 || currentProp.name !== "pre") {
        currentOpenTag.props.push(currentProp);
      }
    }
    currentAttrValue = "";
    currentAttrStartIndex = currentAttrEndIndex = -1;
  },
  oncomment(start, end) {
    if (currentOptions.comments) {
      addNode({
        type: 3,
        content: getSlice(start, end),
        loc: getLoc(start - 4, end + 3)
      });
    }
  },
  onend() {
    const end = currentInput.length;
    for (let index2 = 0; index2 < stack.length; index2++) {
      onCloseTag(stack[index2], end - 1);
      emitError(24, stack[index2].loc.start.offset);
    }
  },
  oncdata(start, end) {
    if (stack[0].ns !== 0) {
      onText(getSlice(start, end), start, end);
    } else {
      emitError(1, start - 9);
    }
  },
  onprocessinginstruction(start) {
    if ((stack[0] ? stack[0].ns : currentOptions.ns) === 0) {
      emitError(
        21,
        start - 1
      );
    }
  }
});
const forIteratorRE = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/;
const stripParensRE = /^\(|\)$/g;
function parseForExpression(input) {
  const loc = input.loc;
  const exp = input.content;
  const inMatch = exp.match(forAliasRE);
  if (!inMatch) return;
  const [, LHS, RHS] = inMatch;
  const createAliasExpression = (content, offset, asParam = false) => {
    const start = loc.start.offset + offset;
    const end = start + content.length;
    return createExp(
      content,
      false,
      getLoc(start, end),
      0,
      asParam ? 1 : 0
      /* Normal */
    );
  };
  const result = {
    source: createAliasExpression(RHS.trim(), exp.indexOf(RHS, LHS.length)),
    value: void 0,
    key: void 0,
    index: void 0,
    finalized: false
  };
  let valueContent = LHS.trim().replace(stripParensRE, "").trim();
  const trimmedOffset = LHS.indexOf(valueContent);
  const iteratorMatch = valueContent.match(forIteratorRE);
  if (iteratorMatch) {
    valueContent = valueContent.replace(forIteratorRE, "").trim();
    const keyContent = iteratorMatch[1].trim();
    let keyOffset;
    if (keyContent) {
      keyOffset = exp.indexOf(keyContent, trimmedOffset + valueContent.length);
      result.key = createAliasExpression(keyContent, keyOffset, true);
    }
    if (iteratorMatch[2]) {
      const indexContent = iteratorMatch[2].trim();
      if (indexContent) {
        result.index = createAliasExpression(
          indexContent,
          exp.indexOf(
            indexContent,
            result.key ? keyOffset + keyContent.length : trimmedOffset + valueContent.length
          ),
          true
        );
      }
    }
  }
  if (valueContent) {
    result.value = createAliasExpression(valueContent, trimmedOffset, true);
  }
  return result;
}
function getSlice(start, end) {
  return currentInput.slice(start, end);
}
function endOpenTag(end) {
  if (tokenizer.inSFCRoot) {
    currentOpenTag.innerLoc = getLoc(end + 1, end + 1);
  }
  addNode(currentOpenTag);
  const { tag, ns } = currentOpenTag;
  if (ns === 0 && currentOptions.isPreTag(tag)) {
    inPre++;
  }
  if (currentOptions.isVoidTag(tag)) {
    onCloseTag(currentOpenTag, end);
  } else {
    stack.unshift(currentOpenTag);
    if (ns === 1 || ns === 2) {
      tokenizer.inXML = true;
    }
  }
  currentOpenTag = null;
}
function onText(content, start, end) {
  {
    const tag = stack[0] && stack[0].tag;
    if (tag !== "script" && tag !== "style" && content.includes("&")) {
      content = currentOptions.decodeEntities(content, false);
    }
  }
  const parent = stack[0] || currentRoot;
  const lastNode = parent.children[parent.children.length - 1];
  if (lastNode && lastNode.type === 2) {
    lastNode.content += content;
    setLocEnd(lastNode.loc, end);
  } else {
    parent.children.push({
      type: 2,
      content,
      loc: getLoc(start, end)
    });
  }
}
function onCloseTag(el, end, isImplied = false) {
  if (isImplied) {
    setLocEnd(el.loc, backTrack(end, 60));
  } else {
    setLocEnd(el.loc, lookAhead(end, 62) + 1);
  }
  if (tokenizer.inSFCRoot) {
    if (el.children.length) {
      el.innerLoc.end = extend$2({}, el.children[el.children.length - 1].loc.end);
    } else {
      el.innerLoc.end = extend$2({}, el.innerLoc.start);
    }
    el.innerLoc.source = getSlice(
      el.innerLoc.start.offset,
      el.innerLoc.end.offset
    );
  }
  const { tag, ns, children } = el;
  if (!inVPre) {
    if (tag === "slot") {
      el.tagType = 2;
    } else if (isFragmentTemplate(el)) {
      el.tagType = 3;
    } else if (isComponent(el)) {
      el.tagType = 1;
    }
  }
  if (!tokenizer.inRCDATA) {
    el.children = condenseWhitespace(children);
  }
  if (ns === 0 && currentOptions.isIgnoreNewlineTag(tag)) {
    const first = children[0];
    if (first && first.type === 2) {
      first.content = first.content.replace(/^\r?\n/, "");
    }
  }
  if (ns === 0 && currentOptions.isPreTag(tag)) {
    inPre--;
  }
  if (currentVPreBoundary === el) {
    inVPre = tokenizer.inVPre = false;
    currentVPreBoundary = null;
  }
  if (tokenizer.inXML && (stack[0] ? stack[0].ns : currentOptions.ns) === 0) {
    tokenizer.inXML = false;
  }
  {
    const props = el.props;
    if (!tokenizer.inSFCRoot && isCompatEnabled(
      "COMPILER_NATIVE_TEMPLATE",
      currentOptions
    ) && el.tag === "template" && !isFragmentTemplate(el)) {
      const parent = stack[0] || currentRoot;
      const index2 = parent.children.indexOf(el);
      parent.children.splice(index2, 1, ...el.children);
    }
    const inlineTemplateProp = props.find(
      (p2) => p2.type === 6 && p2.name === "inline-template"
    );
    if (inlineTemplateProp && checkCompatEnabled(
      "COMPILER_INLINE_TEMPLATE",
      currentOptions,
      inlineTemplateProp.loc
    ) && el.children.length) {
      inlineTemplateProp.value = {
        type: 2,
        content: getSlice(
          el.children[0].loc.start.offset,
          el.children[el.children.length - 1].loc.end.offset
        ),
        loc: inlineTemplateProp.loc
      };
    }
  }
}
function lookAhead(index2, c2) {
  let i2 = index2;
  while (currentInput.charCodeAt(i2) !== c2 && i2 < currentInput.length - 1) i2++;
  return i2;
}
function backTrack(index2, c2) {
  let i2 = index2;
  while (currentInput.charCodeAt(i2) !== c2 && i2 >= 0) i2--;
  return i2;
}
const specialTemplateDir = /* @__PURE__ */ new Set(["if", "else", "else-if", "for", "slot"]);
function isFragmentTemplate({ tag, props }) {
  if (tag === "template") {
    for (let i2 = 0; i2 < props.length; i2++) {
      if (props[i2].type === 7 && specialTemplateDir.has(props[i2].name)) {
        return true;
      }
    }
  }
  return false;
}
function isComponent({ tag, props }) {
  if (currentOptions.isCustomElement(tag)) {
    return false;
  }
  if (tag === "component" || isUpperCase(tag.charCodeAt(0)) || isCoreComponent(tag) || currentOptions.isBuiltInComponent && currentOptions.isBuiltInComponent(tag) || currentOptions.isNativeTag && !currentOptions.isNativeTag(tag)) {
    return true;
  }
  for (let i2 = 0; i2 < props.length; i2++) {
    const p2 = props[i2];
    if (p2.type === 6) {
      if (p2.name === "is" && p2.value) {
        if (p2.value.content.startsWith("vue:")) {
          return true;
        } else if (checkCompatEnabled(
          "COMPILER_IS_ON_ELEMENT",
          currentOptions,
          p2.loc
        )) {
          return true;
        }
      }
    } else if (
      // :is on plain element - only treat as component in compat mode
      p2.name === "bind" && isStaticArgOf(p2.arg, "is") && checkCompatEnabled(
        "COMPILER_IS_ON_ELEMENT",
        currentOptions,
        p2.loc
      )
    ) {
      return true;
    }
  }
  return false;
}
function isUpperCase(c2) {
  return c2 > 64 && c2 < 91;
}
const windowsNewlineRE = /\r\n/g;
function condenseWhitespace(nodes) {
  const shouldCondense = currentOptions.whitespace !== "preserve";
  let removedWhitespace = false;
  for (let i2 = 0; i2 < nodes.length; i2++) {
    const node = nodes[i2];
    if (node.type === 2) {
      if (!inPre) {
        if (isAllWhitespace(node.content)) {
          const prev = nodes[i2 - 1] && nodes[i2 - 1].type;
          const next = nodes[i2 + 1] && nodes[i2 + 1].type;
          if (!prev || !next || shouldCondense && (prev === 3 && (next === 3 || next === 1) || prev === 1 && (next === 3 || next === 1 && hasNewlineChar(node.content)))) {
            removedWhitespace = true;
            nodes[i2] = null;
          } else {
            node.content = " ";
          }
        } else if (shouldCondense) {
          node.content = condense(node.content);
        }
      } else {
        node.content = node.content.replace(windowsNewlineRE, "\n");
      }
    }
  }
  return removedWhitespace ? nodes.filter(Boolean) : nodes;
}
function hasNewlineChar(str) {
  for (let i2 = 0; i2 < str.length; i2++) {
    const c2 = str.charCodeAt(i2);
    if (c2 === 10 || c2 === 13) {
      return true;
    }
  }
  return false;
}
function condense(str) {
  let ret = "";
  let prevCharIsWhitespace = false;
  for (let i2 = 0; i2 < str.length; i2++) {
    if (isWhitespace(str.charCodeAt(i2))) {
      if (!prevCharIsWhitespace) {
        ret += " ";
        prevCharIsWhitespace = true;
      }
    } else {
      ret += str[i2];
      prevCharIsWhitespace = false;
    }
  }
  return ret;
}
function addNode(node) {
  (stack[0] || currentRoot).children.push(node);
}
function getLoc(start, end) {
  return {
    start: tokenizer.getPos(start),
    // @ts-expect-error allow late attachment
    end: end == null ? end : tokenizer.getPos(end),
    // @ts-expect-error allow late attachment
    source: end == null ? end : getSlice(start, end)
  };
}
function cloneLoc(loc) {
  return getLoc(loc.start.offset, loc.end.offset);
}
function setLocEnd(loc, end) {
  loc.end = tokenizer.getPos(end);
  loc.source = getSlice(loc.start.offset, end);
}
function dirToAttr(dir) {
  const attr = {
    type: 6,
    name: dir.rawName,
    nameLoc: getLoc(
      dir.loc.start.offset,
      dir.loc.start.offset + dir.rawName.length
    ),
    value: void 0,
    loc: dir.loc
  };
  if (dir.exp) {
    const loc = dir.exp.loc;
    if (loc.end.offset < dir.loc.end.offset) {
      loc.start.offset--;
      loc.start.column--;
      loc.end.offset++;
      loc.end.column++;
    }
    attr.value = {
      type: 2,
      content: dir.exp.content,
      loc
    };
  }
  return attr;
}
function createExp(content, isStatic = false, loc, constType = 0, parseMode = 0) {
  const exp = createSimpleExpression(content, isStatic, loc, constType);
  return exp;
}
function emitError(code, index2, message2) {
  currentOptions.onError(
    createCompilerError(code, getLoc(index2, index2))
  );
}
function reset() {
  tokenizer.reset();
  currentOpenTag = null;
  currentProp = null;
  currentAttrValue = "";
  currentAttrStartIndex = -1;
  currentAttrEndIndex = -1;
  stack.length = 0;
}
function baseParse(input, options) {
  reset();
  currentInput = input;
  currentOptions = extend$2({}, defaultParserOptions);
  if (options) {
    let key;
    for (key in options) {
      if (options[key] != null) {
        currentOptions[key] = options[key];
      }
    }
  }
  tokenizer.mode = currentOptions.parseMode === "html" ? 1 : currentOptions.parseMode === "sfc" ? 2 : 0;
  tokenizer.inXML = currentOptions.ns === 1 || currentOptions.ns === 2;
  const delimiters = options && options.delimiters;
  if (delimiters) {
    tokenizer.delimiterOpen = toCharCodes(delimiters[0]);
    tokenizer.delimiterClose = toCharCodes(delimiters[1]);
  }
  const root = currentRoot = createRoot([], input);
  tokenizer.parse(currentInput);
  root.loc = getLoc(0, input.length);
  root.children = condenseWhitespace(root.children);
  currentRoot = null;
  return root;
}
function cacheStatic(root, context) {
  walk(
    root,
    void 0,
    context,
    // Root node is unfortunately non-hoistable due to potential parent
    // fallthrough attributes.
    !!getSingleElementRoot(root)
  );
}
function getSingleElementRoot(root) {
  const children = root.children.filter((x2) => x2.type !== 3);
  return children.length === 1 && children[0].type === 1 && !isSlotOutlet(children[0]) ? children[0] : null;
}
function walk(node, parent, context, doNotHoistNode = false, inFor = false) {
  const { children } = node;
  const toCache = [];
  for (let i2 = 0; i2 < children.length; i2++) {
    const child = children[i2];
    if (child.type === 1 && child.tagType === 0) {
      const constantType = doNotHoistNode ? 0 : getConstantType(child, context);
      if (constantType > 0) {
        if (constantType >= 2) {
          child.codegenNode.patchFlag = -1;
          toCache.push(child);
          continue;
        }
      } else {
        const codegenNode = child.codegenNode;
        if (codegenNode.type === 13) {
          const flag = codegenNode.patchFlag;
          if ((flag === void 0 || flag === 512 || flag === 1) && getGeneratedPropsConstantType(child, context) >= 2) {
            const props = getNodeProps(child);
            if (props) {
              codegenNode.props = context.hoist(props);
            }
          }
          if (codegenNode.dynamicProps) {
            codegenNode.dynamicProps = context.hoist(codegenNode.dynamicProps);
          }
        }
      }
    } else if (child.type === 12) {
      const constantType = doNotHoistNode ? 0 : getConstantType(child, context);
      if (constantType >= 2) {
        if (child.codegenNode.type === 14 && child.codegenNode.arguments.length > 0) {
          child.codegenNode.arguments.push(
            `-1`
          );
        }
        toCache.push(child);
        continue;
      }
    }
    if (child.type === 1) {
      const isComponent2 = child.tagType === 1;
      if (isComponent2) {
        context.scopes.vSlot++;
      }
      walk(child, node, context, false, inFor);
      if (isComponent2) {
        context.scopes.vSlot--;
      }
    } else if (child.type === 11) {
      walk(child, node, context, child.children.length === 1, true);
    } else if (child.type === 9) {
      for (let i22 = 0; i22 < child.branches.length; i22++) {
        walk(
          child.branches[i22],
          node,
          context,
          child.branches[i22].children.length === 1,
          inFor
        );
      }
    }
  }
  let cachedAsArray = false;
  if (toCache.length === children.length && node.type === 1) {
    if (node.tagType === 0 && node.codegenNode && node.codegenNode.type === 13 && isArray$1(node.codegenNode.children)) {
      node.codegenNode.children = getCacheExpression(
        createArrayExpression(node.codegenNode.children)
      );
      cachedAsArray = true;
    } else if (node.tagType === 1 && node.codegenNode && node.codegenNode.type === 13 && node.codegenNode.children && !isArray$1(node.codegenNode.children) && node.codegenNode.children.type === 15) {
      const slot = getSlotNode(node.codegenNode, "default");
      if (slot) {
        slot.returns = getCacheExpression(
          createArrayExpression(slot.returns)
        );
        cachedAsArray = true;
      }
    } else if (node.tagType === 3 && parent && parent.type === 1 && parent.tagType === 1 && parent.codegenNode && parent.codegenNode.type === 13 && parent.codegenNode.children && !isArray$1(parent.codegenNode.children) && parent.codegenNode.children.type === 15) {
      const slotName = findDir(node, "slot", true);
      const slot = slotName && slotName.arg && getSlotNode(parent.codegenNode, slotName.arg);
      if (slot) {
        slot.returns = getCacheExpression(
          createArrayExpression(slot.returns)
        );
        cachedAsArray = true;
      }
    }
  }
  if (!cachedAsArray) {
    for (const child of toCache) {
      child.codegenNode = context.cache(child.codegenNode);
    }
  }
  function getCacheExpression(value) {
    const exp = context.cache(value);
    exp.needArraySpread = true;
    return exp;
  }
  function getSlotNode(node2, name) {
    if (node2.children && !isArray$1(node2.children) && node2.children.type === 15) {
      const slot = node2.children.properties.find(
        (p2) => p2.key === name || p2.key.content === name
      );
      return slot && slot.value;
    }
  }
  if (toCache.length && context.transformHoist) {
    context.transformHoist(children, context, node);
  }
}
function getConstantType(node, context) {
  const { constantCache } = context;
  switch (node.type) {
    case 1:
      if (node.tagType !== 0) {
        return 0;
      }
      const cached = constantCache.get(node);
      if (cached !== void 0) {
        return cached;
      }
      const codegenNode = node.codegenNode;
      if (codegenNode.type !== 13) {
        return 0;
      }
      if (codegenNode.isBlock && node.tag !== "svg" && node.tag !== "foreignObject" && node.tag !== "math") {
        return 0;
      }
      if (codegenNode.patchFlag === void 0) {
        let returnType2 = 3;
        const generatedPropsType = getGeneratedPropsConstantType(node, context);
        if (generatedPropsType === 0) {
          constantCache.set(node, 0);
          return 0;
        }
        if (generatedPropsType < returnType2) {
          returnType2 = generatedPropsType;
        }
        for (let i2 = 0; i2 < node.children.length; i2++) {
          const childType = getConstantType(node.children[i2], context);
          if (childType === 0) {
            constantCache.set(node, 0);
            return 0;
          }
          if (childType < returnType2) {
            returnType2 = childType;
          }
        }
        if (returnType2 > 1) {
          for (let i2 = 0; i2 < node.props.length; i2++) {
            const p2 = node.props[i2];
            if (p2.type === 7 && p2.name === "bind" && p2.exp) {
              const expType = getConstantType(p2.exp, context);
              if (expType === 0) {
                constantCache.set(node, 0);
                return 0;
              }
              if (expType < returnType2) {
                returnType2 = expType;
              }
            }
          }
        }
        if (codegenNode.isBlock) {
          for (let i2 = 0; i2 < node.props.length; i2++) {
            const p2 = node.props[i2];
            if (p2.type === 7) {
              constantCache.set(node, 0);
              return 0;
            }
          }
          context.removeHelper(OPEN_BLOCK);
          context.removeHelper(
            getVNodeBlockHelper(context.inSSR, codegenNode.isComponent)
          );
          codegenNode.isBlock = false;
          context.helper(getVNodeHelper(context.inSSR, codegenNode.isComponent));
        }
        constantCache.set(node, returnType2);
        return returnType2;
      } else {
        constantCache.set(node, 0);
        return 0;
      }
    case 2:
    case 3:
      return 3;
    case 9:
    case 11:
    case 10:
      return 0;
    case 5:
    case 12:
      return getConstantType(node.content, context);
    case 4:
      return node.constType;
    case 8:
      let returnType = 3;
      for (let i2 = 0; i2 < node.children.length; i2++) {
        const child = node.children[i2];
        if (isString$1(child) || isSymbol(child)) {
          continue;
        }
        const childType = getConstantType(child, context);
        if (childType === 0) {
          return 0;
        } else if (childType < returnType) {
          returnType = childType;
        }
      }
      return returnType;
    case 20:
      return 2;
    default:
      return 0;
  }
}
const allowHoistedHelperSet = /* @__PURE__ */ new Set([
  NORMALIZE_CLASS,
  NORMALIZE_STYLE,
  NORMALIZE_PROPS,
  GUARD_REACTIVE_PROPS
]);
function getConstantTypeOfHelperCall(value, context) {
  if (value.type === 14 && !isString$1(value.callee) && allowHoistedHelperSet.has(value.callee)) {
    const arg = value.arguments[0];
    if (arg.type === 4) {
      return getConstantType(arg, context);
    } else if (arg.type === 14) {
      return getConstantTypeOfHelperCall(arg, context);
    }
  }
  return 0;
}
function getGeneratedPropsConstantType(node, context) {
  let returnType = 3;
  const props = getNodeProps(node);
  if (props && props.type === 15) {
    const { properties } = props;
    for (let i2 = 0; i2 < properties.length; i2++) {
      const { key, value } = properties[i2];
      const keyType = getConstantType(key, context);
      if (keyType === 0) {
        return keyType;
      }
      if (keyType < returnType) {
        returnType = keyType;
      }
      let valueType;
      if (value.type === 4) {
        valueType = getConstantType(value, context);
      } else if (value.type === 14) {
        valueType = getConstantTypeOfHelperCall(value, context);
      } else {
        valueType = 0;
      }
      if (valueType === 0) {
        return valueType;
      }
      if (valueType < returnType) {
        returnType = valueType;
      }
    }
  }
  return returnType;
}
function getNodeProps(node) {
  const codegenNode = node.codegenNode;
  if (codegenNode.type === 13) {
    return codegenNode.props;
  }
}
function createTransformContext(root, {
  filename = "",
  prefixIdentifiers = false,
  hoistStatic = false,
  hmr = false,
  cacheHandlers = false,
  nodeTransforms = [],
  directiveTransforms = {},
  transformHoist = null,
  isBuiltInComponent = NOOP,
  isCustomElement = NOOP,
  expressionPlugins = [],
  scopeId = null,
  slotted = true,
  ssr = false,
  inSSR = false,
  ssrCssVars = ``,
  bindingMetadata = EMPTY_OBJ,
  inline = false,
  isTS = false,
  onError = defaultOnError,
  onWarn = defaultOnWarn,
  compatConfig
}) {
  const nameMatch = filename.replace(/\?.*$/, "").match(/([^/\\]+)\.\w+$/);
  const context = {
    // options
    filename,
    selfName: nameMatch && capitalize(camelize(nameMatch[1])),
    prefixIdentifiers,
    hoistStatic,
    hmr,
    cacheHandlers,
    nodeTransforms,
    directiveTransforms,
    transformHoist,
    isBuiltInComponent,
    isCustomElement,
    expressionPlugins,
    scopeId,
    slotted,
    ssr,
    inSSR,
    ssrCssVars,
    bindingMetadata,
    inline,
    isTS,
    onError,
    onWarn,
    compatConfig,
    // state
    root,
    helpers: /* @__PURE__ */ new Map(),
    components: /* @__PURE__ */ new Set(),
    directives: /* @__PURE__ */ new Set(),
    hoists: [],
    imports: [],
    cached: [],
    constantCache: /* @__PURE__ */ new WeakMap(),
    temps: 0,
    identifiers: /* @__PURE__ */ Object.create(null),
    scopes: {
      vFor: 0,
      vSlot: 0,
      vPre: 0,
      vOnce: 0
    },
    parent: null,
    grandParent: null,
    currentNode: root,
    childIndex: 0,
    inVOnce: false,
    // methods
    helper(name) {
      const count = context.helpers.get(name) || 0;
      context.helpers.set(name, count + 1);
      return name;
    },
    removeHelper(name) {
      const count = context.helpers.get(name);
      if (count) {
        const currentCount = count - 1;
        if (!currentCount) {
          context.helpers.delete(name);
        } else {
          context.helpers.set(name, currentCount);
        }
      }
    },
    helperString(name) {
      return `_${helperNameMap[context.helper(name)]}`;
    },
    replaceNode(node) {
      context.parent.children[context.childIndex] = context.currentNode = node;
    },
    removeNode(node) {
      const list = context.parent.children;
      const removalIndex = node ? list.indexOf(node) : context.currentNode ? context.childIndex : -1;
      if (!node || node === context.currentNode) {
        context.currentNode = null;
        context.onNodeRemoved();
      } else {
        if (context.childIndex > removalIndex) {
          context.childIndex--;
          context.onNodeRemoved();
        }
      }
      context.parent.children.splice(removalIndex, 1);
    },
    onNodeRemoved: NOOP,
    addIdentifiers(exp) {
    },
    removeIdentifiers(exp) {
    },
    hoist(exp) {
      if (isString$1(exp)) exp = createSimpleExpression(exp);
      context.hoists.push(exp);
      const identifier = createSimpleExpression(
        `_hoisted_${context.hoists.length}`,
        false,
        exp.loc,
        2
      );
      identifier.hoisted = exp;
      return identifier;
    },
    cache(exp, isVNode = false, inVOnce = false) {
      const cacheExp = createCacheExpression(
        context.cached.length,
        exp,
        isVNode,
        inVOnce
      );
      context.cached.push(cacheExp);
      return cacheExp;
    }
  };
  {
    context.filters = /* @__PURE__ */ new Set();
  }
  return context;
}
function transform(root, options) {
  const context = createTransformContext(root, options);
  traverseNode(root, context);
  if (options.hoistStatic) {
    cacheStatic(root, context);
  }
  if (!options.ssr) {
    createRootCodegen(root, context);
  }
  root.helpers = /* @__PURE__ */ new Set([...context.helpers.keys()]);
  root.components = [...context.components];
  root.directives = [...context.directives];
  root.imports = context.imports;
  root.hoists = context.hoists;
  root.temps = context.temps;
  root.cached = context.cached;
  root.transformed = true;
  {
    root.filters = [...context.filters];
  }
}
function createRootCodegen(root, context) {
  const { helper } = context;
  const { children } = root;
  if (children.length === 1) {
    const singleElementRootChild = getSingleElementRoot(root);
    if (singleElementRootChild && singleElementRootChild.codegenNode) {
      const codegenNode = singleElementRootChild.codegenNode;
      if (codegenNode.type === 13) {
        convertToBlock(codegenNode, context);
      }
      root.codegenNode = codegenNode;
    } else {
      root.codegenNode = children[0];
    }
  } else if (children.length > 1) {
    let patchFlag = 64;
    root.codegenNode = createVNodeCall(
      context,
      helper(FRAGMENT),
      void 0,
      root.children,
      patchFlag,
      void 0,
      void 0,
      true,
      void 0,
      false
    );
  } else ;
}
function traverseChildren(parent, context) {
  let i2 = 0;
  const nodeRemoved = () => {
    i2--;
  };
  for (; i2 < parent.children.length; i2++) {
    const child = parent.children[i2];
    if (isString$1(child)) continue;
    context.grandParent = context.parent;
    context.parent = parent;
    context.childIndex = i2;
    context.onNodeRemoved = nodeRemoved;
    traverseNode(child, context);
  }
}
function traverseNode(node, context) {
  context.currentNode = node;
  const { nodeTransforms } = context;
  const exitFns = [];
  for (let i22 = 0; i22 < nodeTransforms.length; i22++) {
    const onExit = nodeTransforms[i22](node, context);
    if (onExit) {
      if (isArray$1(onExit)) {
        exitFns.push(...onExit);
      } else {
        exitFns.push(onExit);
      }
    }
    if (!context.currentNode) {
      return;
    } else {
      node = context.currentNode;
    }
  }
  switch (node.type) {
    case 3:
      if (!context.ssr) {
        context.helper(CREATE_COMMENT);
      }
      break;
    case 5:
      if (!context.ssr) {
        context.helper(TO_DISPLAY_STRING);
      }
      break;
    // for container types, further traverse downwards
    case 9:
      for (let i22 = 0; i22 < node.branches.length; i22++) {
        traverseNode(node.branches[i22], context);
      }
      break;
    case 10:
    case 11:
    case 1:
    case 0:
      traverseChildren(node, context);
      break;
  }
  context.currentNode = node;
  let i2 = exitFns.length;
  while (i2--) {
    exitFns[i2]();
  }
}
function createStructuralDirectiveTransform(name, fn) {
  const matches2 = isString$1(name) ? (n) => n === name : (n) => name.test(n);
  return (node, context) => {
    if (node.type === 1) {
      const { props } = node;
      if (node.tagType === 3 && props.some(isVSlot)) {
        return;
      }
      const exitFns = [];
      for (let i2 = 0; i2 < props.length; i2++) {
        const prop = props[i2];
        if (prop.type === 7 && matches2(prop.name)) {
          props.splice(i2, 1);
          i2--;
          const onExit = fn(node, prop, context);
          if (onExit) exitFns.push(onExit);
        }
      }
      return exitFns;
    }
  };
}
const PURE_ANNOTATION = `/*@__PURE__*/`;
const aliasHelper = (s2) => `${helperNameMap[s2]}: _${helperNameMap[s2]}`;
function createCodegenContext(ast, {
  mode = "function",
  prefixIdentifiers = mode === "module",
  sourceMap = false,
  filename = `template.vue.html`,
  scopeId = null,
  optimizeImports = false,
  runtimeGlobalName = `Vue`,
  runtimeModuleName = `vue`,
  ssrRuntimeModuleName = "vue/server-renderer",
  ssr = false,
  isTS = false,
  inSSR = false
}) {
  const context = {
    mode,
    prefixIdentifiers,
    sourceMap,
    filename,
    scopeId,
    optimizeImports,
    runtimeGlobalName,
    runtimeModuleName,
    ssrRuntimeModuleName,
    ssr,
    isTS,
    inSSR,
    source: ast.source,
    code: ``,
    column: 1,
    line: 1,
    offset: 0,
    indentLevel: 0,
    pure: false,
    map: void 0,
    helper(key) {
      return `_${helperNameMap[key]}`;
    },
    push(code, newlineIndex = -2, node) {
      context.code += code;
    },
    indent() {
      newline(++context.indentLevel);
    },
    deindent(withoutNewLine = false) {
      if (withoutNewLine) {
        --context.indentLevel;
      } else {
        newline(--context.indentLevel);
      }
    },
    newline() {
      newline(context.indentLevel);
    }
  };
  function newline(n) {
    context.push(
      "\n" + `  `.repeat(n),
      0
      /* Start */
    );
  }
  return context;
}
function generate(ast, options = {}) {
  const context = createCodegenContext(ast, options);
  if (options.onContextCreated) options.onContextCreated(context);
  const {
    mode,
    push,
    prefixIdentifiers,
    indent,
    deindent,
    newline,
    scopeId,
    ssr
  } = context;
  const helpers = Array.from(ast.helpers);
  const hasHelpers = helpers.length > 0;
  const useWithBlock = !prefixIdentifiers && mode !== "module";
  const preambleContext = context;
  {
    genFunctionPreamble(ast, preambleContext);
  }
  const functionName = ssr ? `ssrRender` : `render`;
  const args = ssr ? ["_ctx", "_push", "_parent", "_attrs"] : ["_ctx", "_cache"];
  const signature = args.join(", ");
  {
    push(`function ${functionName}(${signature}) {`);
  }
  indent();
  if (useWithBlock) {
    push(`with (_ctx) {`);
    indent();
    if (hasHelpers) {
      push(
        `const { ${helpers.map(aliasHelper).join(", ")} } = _Vue
`,
        -1
        /* End */
      );
      newline();
    }
  }
  if (ast.components.length) {
    genAssets(ast.components, "component", context);
    if (ast.directives.length || ast.temps > 0) {
      newline();
    }
  }
  if (ast.directives.length) {
    genAssets(ast.directives, "directive", context);
    if (ast.temps > 0) {
      newline();
    }
  }
  if (ast.filters && ast.filters.length) {
    newline();
    genAssets(ast.filters, "filter", context);
    newline();
  }
  if (ast.temps > 0) {
    push(`let `);
    for (let i2 = 0; i2 < ast.temps; i2++) {
      push(`${i2 > 0 ? `, ` : ``}_temp${i2}`);
    }
  }
  if (ast.components.length || ast.directives.length || ast.temps) {
    push(
      `
`,
      0
      /* Start */
    );
    newline();
  }
  if (!ssr) {
    push(`return `);
  }
  if (ast.codegenNode) {
    genNode(ast.codegenNode, context);
  } else {
    push(`null`);
  }
  if (useWithBlock) {
    deindent();
    push(`}`);
  }
  deindent();
  push(`}`);
  return {
    ast,
    code: context.code,
    preamble: ``,
    map: context.map ? context.map.toJSON() : void 0
  };
}
function genFunctionPreamble(ast, context) {
  const {
    ssr,
    prefixIdentifiers,
    push,
    newline,
    runtimeModuleName,
    runtimeGlobalName,
    ssrRuntimeModuleName
  } = context;
  const VueBinding = runtimeGlobalName;
  const helpers = Array.from(ast.helpers);
  if (helpers.length > 0) {
    {
      push(
        `const _Vue = ${VueBinding}
`,
        -1
        /* End */
      );
      if (ast.hoists.length) {
        const staticHelpers = [
          CREATE_VNODE,
          CREATE_ELEMENT_VNODE,
          CREATE_COMMENT,
          CREATE_TEXT,
          CREATE_STATIC
        ].filter((helper) => helpers.includes(helper)).map(aliasHelper).join(", ");
        push(
          `const { ${staticHelpers} } = _Vue
`,
          -1
          /* End */
        );
      }
    }
  }
  genHoists(ast.hoists, context);
  newline();
  push(`return `);
}
function genAssets(assets, type, { helper, push, newline, isTS }) {
  const resolver = helper(
    type === "filter" ? RESOLVE_FILTER : type === "component" ? RESOLVE_COMPONENT : RESOLVE_DIRECTIVE
  );
  for (let i2 = 0; i2 < assets.length; i2++) {
    let id = assets[i2];
    const maybeSelfReference = id.endsWith("__self");
    if (maybeSelfReference) {
      id = id.slice(0, -6);
    }
    push(
      `const ${toValidAssetId(id, type)} = ${resolver}(${JSON.stringify(id)}${maybeSelfReference ? `, true` : ``})${isTS ? `!` : ``}`
    );
    if (i2 < assets.length - 1) {
      newline();
    }
  }
}
function genHoists(hoists, context) {
  if (!hoists.length) {
    return;
  }
  context.pure = true;
  const { push, newline } = context;
  newline();
  for (let i2 = 0; i2 < hoists.length; i2++) {
    const exp = hoists[i2];
    if (exp) {
      push(`const _hoisted_${i2 + 1} = `);
      genNode(exp, context);
      newline();
    }
  }
  context.pure = false;
}
function genNodeListAsArray(nodes, context) {
  const multilines = nodes.length > 3 || false;
  context.push(`[`);
  multilines && context.indent();
  genNodeList(nodes, context, multilines);
  multilines && context.deindent();
  context.push(`]`);
}
function genNodeList(nodes, context, multilines = false, comma = true) {
  const { push, newline } = context;
  for (let i2 = 0; i2 < nodes.length; i2++) {
    const node = nodes[i2];
    if (isString$1(node)) {
      push(
        node,
        -3
        /* Unknown */
      );
    } else if (isArray$1(node)) {
      genNodeListAsArray(node, context);
    } else {
      genNode(node, context);
    }
    if (i2 < nodes.length - 1) {
      if (multilines) {
        comma && push(",");
        newline();
      } else {
        comma && push(", ");
      }
    }
  }
}
function genNode(node, context) {
  if (isString$1(node)) {
    context.push(
      node,
      -3
      /* Unknown */
    );
    return;
  }
  if (isSymbol(node)) {
    context.push(context.helper(node));
    return;
  }
  switch (node.type) {
    case 1:
    case 9:
    case 11:
      genNode(node.codegenNode, context);
      break;
    case 2:
      genText(node, context);
      break;
    case 4:
      genExpression(node, context);
      break;
    case 5:
      genInterpolation(node, context);
      break;
    case 12:
      genNode(node.codegenNode, context);
      break;
    case 8:
      genCompoundExpression(node, context);
      break;
    case 3:
      genComment(node, context);
      break;
    case 13:
      genVNodeCall(node, context);
      break;
    case 14:
      genCallExpression(node, context);
      break;
    case 15:
      genObjectExpression(node, context);
      break;
    case 17:
      genArrayExpression(node, context);
      break;
    case 18:
      genFunctionExpression(node, context);
      break;
    case 19:
      genConditionalExpression(node, context);
      break;
    case 20:
      genCacheExpression(node, context);
      break;
    case 21:
      genNodeList(node.body, context, true, false);
      break;
  }
}
function genText(node, context) {
  context.push(JSON.stringify(node.content), -3, node);
}
function genExpression(node, context) {
  const { content, isStatic } = node;
  context.push(
    isStatic ? JSON.stringify(content) : content,
    -3,
    node
  );
}
function genInterpolation(node, context) {
  const { push, helper, pure } = context;
  if (pure) push(PURE_ANNOTATION);
  push(`${helper(TO_DISPLAY_STRING)}(`);
  genNode(node.content, context);
  push(`)`);
}
function genCompoundExpression(node, context) {
  for (let i2 = 0; i2 < node.children.length; i2++) {
    const child = node.children[i2];
    if (isString$1(child)) {
      context.push(
        child,
        -3
        /* Unknown */
      );
    } else {
      genNode(child, context);
    }
  }
}
function genExpressionAsPropertyKey(node, context) {
  const { push } = context;
  if (node.type === 8) {
    push(`[`);
    genCompoundExpression(node, context);
    push(`]`);
  } else if (node.isStatic) {
    const text = isSimpleIdentifier(node.content) ? node.content : JSON.stringify(node.content);
    push(text, -2, node);
  } else {
    push(`[${node.content}]`, -3, node);
  }
}
function genComment(node, context) {
  const { push, helper, pure } = context;
  if (pure) {
    push(PURE_ANNOTATION);
  }
  push(
    `${helper(CREATE_COMMENT)}(${JSON.stringify(node.content)})`,
    -3,
    node
  );
}
function genVNodeCall(node, context) {
  const { push, helper, pure } = context;
  const {
    tag,
    props,
    children,
    patchFlag,
    dynamicProps,
    directives,
    isBlock,
    disableTracking,
    isComponent: isComponent2
  } = node;
  let patchFlagString;
  if (patchFlag) {
    {
      patchFlagString = String(patchFlag);
    }
  }
  if (directives) {
    push(helper(WITH_DIRECTIVES) + `(`);
  }
  if (isBlock) {
    push(`(${helper(OPEN_BLOCK)}(${disableTracking ? `true` : ``}), `);
  }
  if (pure) {
    push(PURE_ANNOTATION);
  }
  const callHelper = isBlock ? getVNodeBlockHelper(context.inSSR, isComponent2) : getVNodeHelper(context.inSSR, isComponent2);
  push(helper(callHelper) + `(`, -2, node);
  genNodeList(
    genNullableArgs([tag, props, children, patchFlagString, dynamicProps]),
    context
  );
  push(`)`);
  if (isBlock) {
    push(`)`);
  }
  if (directives) {
    push(`, `);
    genNode(directives, context);
    push(`)`);
  }
}
function genNullableArgs(args) {
  let i2 = args.length;
  while (i2--) {
    if (args[i2] != null) break;
  }
  return args.slice(0, i2 + 1).map((arg) => arg || `null`);
}
function genCallExpression(node, context) {
  const { push, helper, pure } = context;
  const callee = isString$1(node.callee) ? node.callee : helper(node.callee);
  if (pure) {
    push(PURE_ANNOTATION);
  }
  push(callee + `(`, -2, node);
  genNodeList(node.arguments, context);
  push(`)`);
}
function genObjectExpression(node, context) {
  const { push, indent, deindent, newline } = context;
  const { properties } = node;
  if (!properties.length) {
    push(`{}`, -2, node);
    return;
  }
  const multilines = properties.length > 1 || false;
  push(multilines ? `{` : `{ `);
  multilines && indent();
  for (let i2 = 0; i2 < properties.length; i2++) {
    const { key, value } = properties[i2];
    genExpressionAsPropertyKey(key, context);
    push(`: `);
    genNode(value, context);
    if (i2 < properties.length - 1) {
      push(`,`);
      newline();
    }
  }
  multilines && deindent();
  push(multilines ? `}` : ` }`);
}
function genArrayExpression(node, context) {
  genNodeListAsArray(node.elements, context);
}
function genFunctionExpression(node, context) {
  const { push, indent, deindent } = context;
  const { params, returns, body, newline, isSlot } = node;
  if (isSlot) {
    push(`_${helperNameMap[WITH_CTX]}(`);
  }
  push(`(`, -2, node);
  if (isArray$1(params)) {
    genNodeList(params, context);
  } else if (params) {
    genNode(params, context);
  }
  push(`) => `);
  if (newline || body) {
    push(`{`);
    indent();
  }
  if (returns) {
    if (newline) {
      push(`return `);
    }
    if (isArray$1(returns)) {
      genNodeListAsArray(returns, context);
    } else {
      genNode(returns, context);
    }
  } else if (body) {
    genNode(body, context);
  }
  if (newline || body) {
    deindent();
    push(`}`);
  }
  if (isSlot) {
    if (node.isNonScopedSlot) {
      push(`, undefined, true`);
    }
    push(`)`);
  }
}
function genConditionalExpression(node, context) {
  const { test: test2, consequent, alternate, newline: needNewline } = node;
  const { push, indent, deindent, newline } = context;
  if (test2.type === 4) {
    const needsParens = !isSimpleIdentifier(test2.content);
    needsParens && push(`(`);
    genExpression(test2, context);
    needsParens && push(`)`);
  } else {
    push(`(`);
    genNode(test2, context);
    push(`)`);
  }
  needNewline && indent();
  context.indentLevel++;
  needNewline || push(` `);
  push(`? `);
  genNode(consequent, context);
  context.indentLevel--;
  needNewline && newline();
  needNewline || push(` `);
  push(`: `);
  const isNested = alternate.type === 19;
  if (!isNested) {
    context.indentLevel++;
  }
  genNode(alternate, context);
  if (!isNested) {
    context.indentLevel--;
  }
  needNewline && deindent(
    true
    /* without newline */
  );
}
function genCacheExpression(node, context) {
  const { push, helper, indent, deindent, newline } = context;
  const { needPauseTracking, needArraySpread } = node;
  if (needArraySpread) {
    push(`[...(`);
  }
  push(`_cache[${node.index}] || (`);
  if (needPauseTracking) {
    indent();
    push(`${helper(SET_BLOCK_TRACKING)}(-1`);
    if (node.inVOnce) push(`, true`);
    push(`),`);
    newline();
    push(`(`);
  }
  push(`_cache[${node.index}] = `);
  genNode(node.value, context);
  if (needPauseTracking) {
    push(`).cacheIndex = ${node.index},`);
    newline();
    push(`${helper(SET_BLOCK_TRACKING)}(1),`);
    newline();
    push(`_cache[${node.index}]`);
    deindent();
  }
  push(`)`);
  if (needArraySpread) {
    push(`)]`);
  }
}
new RegExp(
  "\\b" + "arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b") + "\\b"
);
const transformExpression = (node, context) => {
  if (node.type === 5) {
    node.content = processExpression(
      node.content,
      context
    );
  } else if (node.type === 1) {
    const memo = findDir(node, "memo");
    for (let i2 = 0; i2 < node.props.length; i2++) {
      const dir = node.props[i2];
      if (dir.type === 7 && dir.name !== "for") {
        const exp = dir.exp;
        const arg = dir.arg;
        if (exp && exp.type === 4 && !(dir.name === "on" && arg) && // key has been processed in transformFor(vMemo + vFor)
        !(memo && arg && arg.type === 4 && arg.content === "key")) {
          dir.exp = processExpression(
            exp,
            context,
            // slot args must be processed as function params
            dir.name === "slot"
          );
        }
        if (arg && arg.type === 4 && !arg.isStatic) {
          dir.arg = processExpression(arg, context);
        }
      }
    }
  }
};
function processExpression(node, context, asParams = false, asRawStatements = false, localVars = Object.create(context.identifiers)) {
  {
    return node;
  }
}
function stringifyExpression(exp) {
  if (isString$1(exp)) {
    return exp;
  } else if (exp.type === 4) {
    return exp.content;
  } else {
    return exp.children.map(stringifyExpression).join("");
  }
}
const transformIf = createStructuralDirectiveTransform(
  /^(?:if|else|else-if)$/,
  (node, dir, context) => {
    return processIf(node, dir, context, (ifNode, branch, isRoot) => {
      const siblings = context.parent.children;
      let i2 = siblings.indexOf(ifNode);
      let key = 0;
      while (i2-- >= 0) {
        const sibling = siblings[i2];
        if (sibling && sibling.type === 9) {
          key += sibling.branches.length;
        }
      }
      return () => {
        if (isRoot) {
          ifNode.codegenNode = createCodegenNodeForBranch(
            branch,
            key,
            context
          );
        } else {
          const parentCondition = getParentCondition(ifNode.codegenNode);
          parentCondition.alternate = createCodegenNodeForBranch(
            branch,
            key + ifNode.branches.length - 1,
            context
          );
        }
      };
    });
  }
);
function processIf(node, dir, context, processCodegen) {
  if (dir.name !== "else" && (!dir.exp || !dir.exp.content.trim())) {
    const loc = dir.exp ? dir.exp.loc : node.loc;
    context.onError(
      createCompilerError(28, dir.loc)
    );
    dir.exp = createSimpleExpression(`true`, false, loc);
  }
  if (dir.name === "if") {
    const branch = createIfBranch(node, dir);
    const ifNode = {
      type: 9,
      loc: cloneLoc(node.loc),
      branches: [branch]
    };
    context.replaceNode(ifNode);
    if (processCodegen) {
      return processCodegen(ifNode, branch, true);
    }
  } else {
    const siblings = context.parent.children;
    let i2 = siblings.indexOf(node);
    while (i2-- >= -1) {
      const sibling = siblings[i2];
      if (sibling && isCommentOrWhitespace(sibling)) {
        context.removeNode(sibling);
        continue;
      }
      if (sibling && sibling.type === 9) {
        if ((dir.name === "else-if" || dir.name === "else") && sibling.branches[sibling.branches.length - 1].condition === void 0) {
          context.onError(
            createCompilerError(30, node.loc)
          );
        }
        context.removeNode();
        const branch = createIfBranch(node, dir);
        sibling.branches.push(branch);
        const onExit = processCodegen && processCodegen(sibling, branch, false);
        traverseNode(branch, context);
        if (onExit) onExit();
        context.currentNode = null;
      } else {
        context.onError(
          createCompilerError(30, node.loc)
        );
      }
      break;
    }
  }
}
function createIfBranch(node, dir) {
  const isTemplateIf = node.tagType === 3;
  return {
    type: 10,
    loc: node.loc,
    condition: dir.name === "else" ? void 0 : dir.exp,
    children: isTemplateIf && !findDir(node, "for") ? node.children : [node],
    userKey: findProp(node, `key`),
    isTemplateIf
  };
}
function createCodegenNodeForBranch(branch, keyIndex, context) {
  if (branch.condition) {
    return createConditionalExpression(
      branch.condition,
      createChildrenCodegenNode(branch, keyIndex, context),
      // make sure to pass in asBlock: true so that the comment node call
      // closes the current block.
      createCallExpression(context.helper(CREATE_COMMENT), [
        '""',
        "true"
      ])
    );
  } else {
    return createChildrenCodegenNode(branch, keyIndex, context);
  }
}
function createChildrenCodegenNode(branch, keyIndex, context) {
  const { helper } = context;
  const keyProperty = createObjectProperty(
    `key`,
    createSimpleExpression(
      `${keyIndex}`,
      false,
      locStub,
      2
    )
  );
  const { children } = branch;
  const firstChild = children[0];
  const needFragmentWrapper = children.length !== 1 || firstChild.type !== 1;
  if (needFragmentWrapper) {
    if (children.length === 1 && firstChild.type === 11) {
      const vnodeCall = firstChild.codegenNode;
      injectProp(vnodeCall, keyProperty, context);
      return vnodeCall;
    } else {
      let patchFlag = 64;
      return createVNodeCall(
        context,
        helper(FRAGMENT),
        createObjectExpression([keyProperty]),
        children,
        patchFlag,
        void 0,
        void 0,
        true,
        false,
        false,
        branch.loc
      );
    }
  } else {
    const ret = firstChild.codegenNode;
    const vnodeCall = getMemoedVNodeCall(ret);
    if (vnodeCall.type === 13) {
      convertToBlock(vnodeCall, context);
    }
    injectProp(vnodeCall, keyProperty, context);
    return ret;
  }
}
function getParentCondition(node) {
  while (true) {
    if (node.type === 19) {
      if (node.alternate.type === 19) {
        node = node.alternate;
      } else {
        return node;
      }
    } else if (node.type === 20) {
      node = node.value;
    }
  }
}
const transformFor = createStructuralDirectiveTransform(
  "for",
  (node, dir, context) => {
    const { helper, removeHelper } = context;
    return processFor(node, dir, context, (forNode) => {
      const renderExp = createCallExpression(helper(RENDER_LIST), [
        forNode.source
      ]);
      const isTemplate = isTemplateNode(node);
      const memo = findDir(node, "memo");
      const keyProp = findProp(node, `key`, false, true);
      keyProp && keyProp.type === 7;
      let keyExp = keyProp && (keyProp.type === 6 ? keyProp.value ? createSimpleExpression(keyProp.value.content, true) : void 0 : keyProp.exp);
      const keyProperty = keyProp && keyExp ? createObjectProperty(`key`, keyExp) : null;
      const isStableFragment = forNode.source.type === 4 && forNode.source.constType > 0;
      const fragmentFlag = isStableFragment ? 64 : keyProp ? 128 : 256;
      forNode.codegenNode = createVNodeCall(
        context,
        helper(FRAGMENT),
        void 0,
        renderExp,
        fragmentFlag,
        void 0,
        void 0,
        true,
        !isStableFragment,
        false,
        node.loc
      );
      return () => {
        let childBlock;
        const { children } = forNode;
        const needFragmentWrapper = children.length !== 1 || children[0].type !== 1;
        const slotOutlet = isSlotOutlet(node) ? node : isTemplate && node.children.length === 1 && isSlotOutlet(node.children[0]) ? node.children[0] : null;
        if (slotOutlet) {
          childBlock = slotOutlet.codegenNode;
          if (isTemplate && keyProperty) {
            injectProp(childBlock, keyProperty, context);
          }
        } else if (needFragmentWrapper) {
          childBlock = createVNodeCall(
            context,
            helper(FRAGMENT),
            keyProperty ? createObjectExpression([keyProperty]) : void 0,
            node.children,
            64,
            void 0,
            void 0,
            true,
            void 0,
            false
          );
        } else {
          childBlock = children[0].codegenNode;
          if (isTemplate && keyProperty) {
            injectProp(childBlock, keyProperty, context);
          }
          if (childBlock.isBlock !== !isStableFragment) {
            if (childBlock.isBlock) {
              removeHelper(OPEN_BLOCK);
              removeHelper(
                getVNodeBlockHelper(context.inSSR, childBlock.isComponent)
              );
            } else {
              removeHelper(
                getVNodeHelper(context.inSSR, childBlock.isComponent)
              );
            }
          }
          childBlock.isBlock = !isStableFragment;
          if (childBlock.isBlock) {
            helper(OPEN_BLOCK);
            helper(getVNodeBlockHelper(context.inSSR, childBlock.isComponent));
          } else {
            helper(getVNodeHelper(context.inSSR, childBlock.isComponent));
          }
        }
        if (memo) {
          const loop = createFunctionExpression(
            createForLoopParams(forNode.parseResult, [
              createSimpleExpression(`_cached`)
            ])
          );
          loop.body = createBlockStatement([
            createCompoundExpression([`const _memo = (`, memo.exp, `)`]),
            createCompoundExpression([
              `if (_cached`,
              ...keyExp ? [` && _cached.key === `, keyExp] : [],
              ` && ${context.helperString(
                IS_MEMO_SAME
              )}(_cached, _memo)) return _cached`
            ]),
            createCompoundExpression([`const _item = `, childBlock]),
            createSimpleExpression(`_item.memo = _memo`),
            createSimpleExpression(`return _item`)
          ]);
          renderExp.arguments.push(
            loop,
            createSimpleExpression(`_cache`),
            createSimpleExpression(String(context.cached.length))
          );
          context.cached.push(null);
        } else {
          renderExp.arguments.push(
            createFunctionExpression(
              createForLoopParams(forNode.parseResult),
              childBlock,
              true
            )
          );
        }
      };
    });
  }
);
function processFor(node, dir, context, processCodegen) {
  if (!dir.exp) {
    context.onError(
      createCompilerError(31, dir.loc)
    );
    return;
  }
  const parseResult = dir.forParseResult;
  if (!parseResult) {
    context.onError(
      createCompilerError(32, dir.loc)
    );
    return;
  }
  finalizeForParseResult(parseResult);
  const { addIdentifiers, removeIdentifiers, scopes } = context;
  const { source, value, key, index: index2 } = parseResult;
  const forNode = {
    type: 11,
    loc: dir.loc,
    source,
    valueAlias: value,
    keyAlias: key,
    objectIndexAlias: index2,
    parseResult,
    children: isTemplateNode(node) ? node.children : [node]
  };
  context.replaceNode(forNode);
  scopes.vFor++;
  const onExit = processCodegen && processCodegen(forNode);
  return () => {
    scopes.vFor--;
    if (onExit) onExit();
  };
}
function finalizeForParseResult(result, context) {
  if (result.finalized) return;
  result.finalized = true;
}
function createForLoopParams({ value, key, index: index2 }, memoArgs = []) {
  return createParamsList([value, key, index2, ...memoArgs]);
}
function createParamsList(args) {
  let i2 = args.length;
  while (i2--) {
    if (args[i2]) break;
  }
  return args.slice(0, i2 + 1).map((arg, i22) => arg || createSimpleExpression(`_`.repeat(i22 + 1), false));
}
const defaultFallback = createSimpleExpression(`undefined`, false);
const trackSlotScopes = (node, context) => {
  if (node.type === 1 && (node.tagType === 1 || node.tagType === 3)) {
    const vSlot = findDir(node, "slot");
    if (vSlot) {
      vSlot.exp;
      context.scopes.vSlot++;
      return () => {
        context.scopes.vSlot--;
      };
    }
  }
};
const trackVForSlotScopes = (node, context) => {
  let vFor;
  if (isTemplateNode(node) && node.props.some(isVSlot) && (vFor = findDir(node, "for"))) {
    const result = vFor.forParseResult;
    if (result) {
      finalizeForParseResult(result);
      const { value, key, index: index2 } = result;
      const { addIdentifiers, removeIdentifiers } = context;
      value && addIdentifiers(value);
      key && addIdentifiers(key);
      index2 && addIdentifiers(index2);
      return () => {
        value && removeIdentifiers(value);
        key && removeIdentifiers(key);
        index2 && removeIdentifiers(index2);
      };
    }
  }
};
const buildClientSlotFn = (props, _vForExp, children, loc) => createFunctionExpression(
  props,
  children,
  false,
  true,
  children.length ? children[0].loc : loc
);
function buildSlots(node, context, buildSlotFn = buildClientSlotFn) {
  context.helper(WITH_CTX);
  const { children, loc } = node;
  const slotsProperties = [];
  const dynamicSlots = [];
  let hasDynamicSlots = context.scopes.vSlot > 0 || context.scopes.vFor > 0;
  const onComponentSlot = findDir(node, "slot", true);
  if (onComponentSlot) {
    const { arg, exp } = onComponentSlot;
    if (arg && !isStaticExp(arg)) {
      hasDynamicSlots = true;
    }
    slotsProperties.push(
      createObjectProperty(
        arg || createSimpleExpression("default", true),
        buildSlotFn(exp, void 0, children, loc)
      )
    );
  }
  let hasTemplateSlots = false;
  let hasNamedDefaultSlot = false;
  const implicitDefaultChildren = [];
  const seenSlotNames = /* @__PURE__ */ new Set();
  let conditionalBranchIndex = 0;
  for (let i2 = 0; i2 < children.length; i2++) {
    const slotElement = children[i2];
    let slotDir;
    if (!isTemplateNode(slotElement) || !(slotDir = findDir(slotElement, "slot", true))) {
      if (slotElement.type !== 3) {
        implicitDefaultChildren.push(slotElement);
      }
      continue;
    }
    if (onComponentSlot) {
      context.onError(
        createCompilerError(37, slotDir.loc)
      );
      break;
    }
    hasTemplateSlots = true;
    const { children: slotChildren, loc: slotLoc } = slotElement;
    const {
      arg: slotName = createSimpleExpression(`default`, true),
      exp: slotProps,
      loc: dirLoc
    } = slotDir;
    let staticSlotName;
    if (isStaticExp(slotName)) {
      staticSlotName = slotName ? slotName.content : `default`;
    } else {
      hasDynamicSlots = true;
    }
    const vFor = findDir(slotElement, "for");
    const slotFunction = buildSlotFn(slotProps, vFor, slotChildren, slotLoc);
    let vIf;
    let vElse;
    if (vIf = findDir(slotElement, "if")) {
      hasDynamicSlots = true;
      dynamicSlots.push(
        createConditionalExpression(
          vIf.exp,
          buildDynamicSlot(slotName, slotFunction, conditionalBranchIndex++),
          defaultFallback
        )
      );
    } else if (vElse = findDir(
      slotElement,
      /^else(?:-if)?$/,
      true
      /* allowEmpty */
    )) {
      let j = i2;
      let prev;
      while (j--) {
        prev = children[j];
        if (!isCommentOrWhitespace(prev)) {
          break;
        }
      }
      if (prev && isTemplateNode(prev) && findDir(prev, /^(?:else-)?if$/)) {
        let conditional = dynamicSlots[dynamicSlots.length - 1];
        while (conditional.alternate.type === 19) {
          conditional = conditional.alternate;
        }
        conditional.alternate = vElse.exp ? createConditionalExpression(
          vElse.exp,
          buildDynamicSlot(
            slotName,
            slotFunction,
            conditionalBranchIndex++
          ),
          defaultFallback
        ) : buildDynamicSlot(slotName, slotFunction, conditionalBranchIndex++);
      } else {
        context.onError(
          createCompilerError(30, vElse.loc)
        );
      }
    } else if (vFor) {
      hasDynamicSlots = true;
      const parseResult = vFor.forParseResult;
      if (parseResult) {
        finalizeForParseResult(parseResult);
        dynamicSlots.push(
          createCallExpression(context.helper(RENDER_LIST), [
            parseResult.source,
            createFunctionExpression(
              createForLoopParams(parseResult),
              buildDynamicSlot(slotName, slotFunction),
              true
            )
          ])
        );
      } else {
        context.onError(
          createCompilerError(
            32,
            vFor.loc
          )
        );
      }
    } else {
      if (staticSlotName) {
        if (seenSlotNames.has(staticSlotName)) {
          context.onError(
            createCompilerError(
              38,
              dirLoc
            )
          );
          continue;
        }
        seenSlotNames.add(staticSlotName);
        if (staticSlotName === "default") {
          hasNamedDefaultSlot = true;
        }
      }
      slotsProperties.push(createObjectProperty(slotName, slotFunction));
    }
  }
  if (!onComponentSlot) {
    const buildDefaultSlotProperty = (props, children2) => {
      const fn = buildSlotFn(props, void 0, children2, loc);
      if (context.compatConfig) {
        fn.isNonScopedSlot = true;
      }
      return createObjectProperty(`default`, fn);
    };
    if (!hasTemplateSlots) {
      slotsProperties.push(buildDefaultSlotProperty(void 0, children));
    } else if (implicitDefaultChildren.length && // #3766
    // with whitespace: 'preserve', whitespaces between slots will end up in
    // implicitDefaultChildren. Ignore if all implicit children are whitespaces.
    !implicitDefaultChildren.every(isWhitespaceText)) {
      if (hasNamedDefaultSlot) {
        context.onError(
          createCompilerError(
            39,
            implicitDefaultChildren[0].loc
          )
        );
      } else {
        slotsProperties.push(
          buildDefaultSlotProperty(void 0, implicitDefaultChildren)
        );
      }
    }
  }
  const slotFlag = hasDynamicSlots ? 2 : hasForwardedSlots(node.children) ? 3 : 1;
  let slots = createObjectExpression(
    slotsProperties.concat(
      createObjectProperty(
        `_`,
        // 2 = compiled but dynamic = can skip normalization, but must run diff
        // 1 = compiled and static = can skip normalization AND diff as optimized
        createSimpleExpression(
          slotFlag + ``,
          false
        )
      )
    ),
    loc
  );
  if (dynamicSlots.length) {
    slots = createCallExpression(context.helper(CREATE_SLOTS), [
      slots,
      createArrayExpression(dynamicSlots)
    ]);
  }
  return {
    slots,
    hasDynamicSlots
  };
}
function buildDynamicSlot(name, fn, index2) {
  const props = [
    createObjectProperty(`name`, name),
    createObjectProperty(`fn`, fn)
  ];
  if (index2 != null) {
    props.push(
      createObjectProperty(`key`, createSimpleExpression(String(index2), true))
    );
  }
  return createObjectExpression(props);
}
function hasForwardedSlots(children) {
  for (let i2 = 0; i2 < children.length; i2++) {
    const child = children[i2];
    switch (child.type) {
      case 1:
        if (child.tagType === 2 || hasForwardedSlots(child.children)) {
          return true;
        }
        break;
      case 9:
        if (hasForwardedSlots(child.branches)) return true;
        break;
      case 10:
      case 11:
        if (hasForwardedSlots(child.children)) return true;
        break;
    }
  }
  return false;
}
const directiveImportMap = /* @__PURE__ */ new WeakMap();
const transformElement = (node, context) => {
  return function postTransformElement() {
    node = context.currentNode;
    if (!(node.type === 1 && (node.tagType === 0 || node.tagType === 1))) {
      return;
    }
    const { tag, props } = node;
    const isComponent2 = node.tagType === 1;
    let vnodeTag = isComponent2 ? resolveComponentType(node, context) : `"${tag}"`;
    const isDynamicComponent = isObject$1(vnodeTag) && vnodeTag.callee === RESOLVE_DYNAMIC_COMPONENT;
    let vnodeProps;
    let vnodeChildren;
    let patchFlag = 0;
    let vnodeDynamicProps;
    let dynamicPropNames;
    let vnodeDirectives;
    let shouldUseBlock = (
      // dynamic component may resolve to plain elements
      isDynamicComponent || vnodeTag === TELEPORT || vnodeTag === SUSPENSE || !isComponent2 && // <svg> and <foreignObject> must be forced into blocks so that block
      // updates inside get proper isSVG flag at runtime. (#639, #643)
      // This is technically web-specific, but splitting the logic out of core
      // leads to too much unnecessary complexity.
      (tag === "svg" || tag === "foreignObject" || tag === "math")
    );
    if (props.length > 0) {
      const propsBuildResult = buildProps(
        node,
        context,
        void 0,
        isComponent2,
        isDynamicComponent
      );
      vnodeProps = propsBuildResult.props;
      patchFlag = propsBuildResult.patchFlag;
      dynamicPropNames = propsBuildResult.dynamicPropNames;
      const directives = propsBuildResult.directives;
      vnodeDirectives = directives && directives.length ? createArrayExpression(
        directives.map((dir) => buildDirectiveArgs(dir, context))
      ) : void 0;
      if (propsBuildResult.shouldUseBlock) {
        shouldUseBlock = true;
      }
    }
    if (node.children.length > 0) {
      if (vnodeTag === KEEP_ALIVE) {
        shouldUseBlock = true;
        patchFlag |= 1024;
      }
      const shouldBuildAsSlots = isComponent2 && // Teleport is not a real component and has dedicated runtime handling
      vnodeTag !== TELEPORT && // explained above.
      vnodeTag !== KEEP_ALIVE;
      if (shouldBuildAsSlots) {
        const { slots, hasDynamicSlots } = buildSlots(node, context);
        vnodeChildren = slots;
        if (hasDynamicSlots) {
          patchFlag |= 1024;
        }
      } else if (node.children.length === 1 && vnodeTag !== TELEPORT) {
        const child = node.children[0];
        const type = child.type;
        const hasDynamicTextChild = type === 5 || type === 8;
        if (hasDynamicTextChild && getConstantType(child, context) === 0) {
          patchFlag |= 1;
        }
        if (hasDynamicTextChild || type === 2) {
          vnodeChildren = child;
        } else {
          vnodeChildren = node.children;
        }
      } else {
        vnodeChildren = node.children;
      }
    }
    if (dynamicPropNames && dynamicPropNames.length) {
      vnodeDynamicProps = stringifyDynamicPropNames(dynamicPropNames);
    }
    node.codegenNode = createVNodeCall(
      context,
      vnodeTag,
      vnodeProps,
      vnodeChildren,
      patchFlag === 0 ? void 0 : patchFlag,
      vnodeDynamicProps,
      vnodeDirectives,
      !!shouldUseBlock,
      false,
      isComponent2,
      node.loc
    );
  };
};
function resolveComponentType(node, context, ssr = false) {
  let { tag } = node;
  const isExplicitDynamic = isComponentTag(tag);
  const isProp = findProp(
    node,
    "is",
    false,
    true
    /* allow empty */
  );
  if (isProp) {
    if (isExplicitDynamic || isCompatEnabled(
      "COMPILER_IS_ON_ELEMENT",
      context
    )) {
      let exp;
      if (isProp.type === 6) {
        exp = isProp.value && createSimpleExpression(isProp.value.content, true);
      } else {
        exp = isProp.exp;
        if (!exp) {
          exp = createSimpleExpression(`is`, false, isProp.arg.loc);
        }
      }
      if (exp) {
        return createCallExpression(context.helper(RESOLVE_DYNAMIC_COMPONENT), [
          exp
        ]);
      }
    } else if (isProp.type === 6 && isProp.value.content.startsWith("vue:")) {
      tag = isProp.value.content.slice(4);
    }
  }
  const builtIn = isCoreComponent(tag) || context.isBuiltInComponent(tag);
  if (builtIn) {
    if (!ssr) context.helper(builtIn);
    return builtIn;
  }
  context.helper(RESOLVE_COMPONENT);
  context.components.add(tag);
  return toValidAssetId(tag, `component`);
}
function buildProps(node, context, props = node.props, isComponent2, isDynamicComponent, ssr = false) {
  const { tag, loc: elementLoc, children } = node;
  let properties = [];
  const mergeArgs = [];
  const runtimeDirectives = [];
  const hasChildren = children.length > 0;
  let shouldUseBlock = false;
  let patchFlag = 0;
  let hasRef = false;
  let hasClassBinding = false;
  let hasStyleBinding = false;
  let hasHydrationEventBinding = false;
  let hasDynamicKeys = false;
  let hasVnodeHook = false;
  const dynamicPropNames = [];
  const pushMergeArg = (arg) => {
    if (properties.length) {
      mergeArgs.push(
        createObjectExpression(dedupeProperties(properties), elementLoc)
      );
      properties = [];
    }
    if (arg) mergeArgs.push(arg);
  };
  const pushRefVForMarker = () => {
    if (context.scopes.vFor > 0) {
      properties.push(
        createObjectProperty(
          createSimpleExpression("ref_for", true),
          createSimpleExpression("true")
        )
      );
    }
  };
  const analyzePatchFlag = ({ key, value }) => {
    if (isStaticExp(key)) {
      const name = key.content;
      const isEventHandler = isOn(name);
      if (isEventHandler && (!isComponent2 || isDynamicComponent) && // omit the flag for click handlers because hydration gives click
      // dedicated fast path.
      name.toLowerCase() !== "onclick" && // omit v-model handlers
      name !== "onUpdate:modelValue" && // omit onVnodeXXX hooks
      !isReservedProp(name)) {
        hasHydrationEventBinding = true;
      }
      if (isEventHandler && isReservedProp(name)) {
        hasVnodeHook = true;
      }
      if (isEventHandler && value.type === 14) {
        value = value.arguments[0];
      }
      if (value.type === 20 || (value.type === 4 || value.type === 8) && getConstantType(value, context) > 0) {
        return;
      }
      if (name === "ref") {
        hasRef = true;
      } else if (name === "class") {
        hasClassBinding = true;
      } else if (name === "style") {
        hasStyleBinding = true;
      } else if (name !== "key" && !dynamicPropNames.includes(name)) {
        dynamicPropNames.push(name);
      }
      if (isComponent2 && (name === "class" || name === "style") && !dynamicPropNames.includes(name)) {
        dynamicPropNames.push(name);
      }
    } else {
      hasDynamicKeys = true;
    }
  };
  for (let i2 = 0; i2 < props.length; i2++) {
    const prop = props[i2];
    if (prop.type === 6) {
      const { loc, name, nameLoc, value } = prop;
      let isStatic = true;
      if (name === "ref") {
        hasRef = true;
        pushRefVForMarker();
      }
      if (name === "is" && (isComponentTag(tag) || value && value.content.startsWith("vue:") || isCompatEnabled(
        "COMPILER_IS_ON_ELEMENT",
        context
      ))) {
        continue;
      }
      properties.push(
        createObjectProperty(
          createSimpleExpression(name, true, nameLoc),
          createSimpleExpression(
            value ? value.content : "",
            isStatic,
            value ? value.loc : loc
          )
        )
      );
    } else {
      const { name, arg, exp, loc, modifiers } = prop;
      const isVBind = name === "bind";
      const isVOn = name === "on";
      if (name === "slot") {
        if (!isComponent2) {
          context.onError(
            createCompilerError(40, loc)
          );
        }
        continue;
      }
      if (name === "once" || name === "memo") {
        continue;
      }
      if (name === "is" || isVBind && isStaticArgOf(arg, "is") && (isComponentTag(tag) || isCompatEnabled(
        "COMPILER_IS_ON_ELEMENT",
        context
      ))) {
        continue;
      }
      if (isVOn && ssr) {
        continue;
      }
      if (
        // #938: elements with dynamic keys should be forced into blocks
        isVBind && isStaticArgOf(arg, "key") || // inline before-update hooks need to force block so that it is invoked
        // before children
        isVOn && hasChildren && isStaticArgOf(arg, "vue:before-update")
      ) {
        shouldUseBlock = true;
      }
      if (isVBind && isStaticArgOf(arg, "ref")) {
        pushRefVForMarker();
      }
      if (!arg && (isVBind || isVOn)) {
        hasDynamicKeys = true;
        if (exp) {
          if (isVBind) {
            {
              pushMergeArg();
              if (isCompatEnabled(
                "COMPILER_V_BIND_OBJECT_ORDER",
                context
              )) {
                mergeArgs.unshift(exp);
                continue;
              }
            }
            pushRefVForMarker();
            pushMergeArg();
            mergeArgs.push(exp);
          } else {
            pushMergeArg({
              type: 14,
              loc,
              callee: context.helper(TO_HANDLERS),
              arguments: isComponent2 ? [exp] : [exp, `true`]
            });
          }
        } else {
          context.onError(
            createCompilerError(
              isVBind ? 34 : 35,
              loc
            )
          );
        }
        continue;
      }
      if (isVBind && modifiers.some((mod) => mod.content === "prop")) {
        patchFlag |= 32;
      }
      const directiveTransform = context.directiveTransforms[name];
      if (directiveTransform) {
        const { props: props2, needRuntime } = directiveTransform(prop, node, context);
        !ssr && props2.forEach(analyzePatchFlag);
        if (isVOn && arg && !isStaticExp(arg)) {
          pushMergeArg(createObjectExpression(props2, elementLoc));
        } else {
          properties.push(...props2);
        }
        if (needRuntime) {
          runtimeDirectives.push(prop);
          if (isSymbol(needRuntime)) {
            directiveImportMap.set(prop, needRuntime);
          }
        }
      } else if (!isBuiltInDirective(name)) {
        runtimeDirectives.push(prop);
        if (hasChildren) {
          shouldUseBlock = true;
        }
      }
    }
  }
  let propsExpression = void 0;
  if (mergeArgs.length) {
    pushMergeArg();
    if (mergeArgs.length > 1) {
      propsExpression = createCallExpression(
        context.helper(MERGE_PROPS),
        mergeArgs,
        elementLoc
      );
    } else {
      propsExpression = mergeArgs[0];
    }
  } else if (properties.length) {
    propsExpression = createObjectExpression(
      dedupeProperties(properties),
      elementLoc
    );
  }
  if (hasDynamicKeys) {
    patchFlag |= 16;
  } else {
    if (hasClassBinding && !isComponent2) {
      patchFlag |= 2;
    }
    if (hasStyleBinding && !isComponent2) {
      patchFlag |= 4;
    }
    if (dynamicPropNames.length) {
      patchFlag |= 8;
    }
    if (hasHydrationEventBinding) {
      patchFlag |= 32;
    }
  }
  if (!shouldUseBlock && (patchFlag === 0 || patchFlag === 32) && (hasRef || hasVnodeHook || runtimeDirectives.length > 0)) {
    patchFlag |= 512;
  }
  if (!context.inSSR && propsExpression) {
    switch (propsExpression.type) {
      case 15:
        let classKeyIndex = -1;
        let styleKeyIndex = -1;
        let hasDynamicKey = false;
        for (let i2 = 0; i2 < propsExpression.properties.length; i2++) {
          const key = propsExpression.properties[i2].key;
          if (isStaticExp(key)) {
            if (key.content === "class") {
              classKeyIndex = i2;
            } else if (key.content === "style") {
              styleKeyIndex = i2;
            }
          } else if (!key.isHandlerKey) {
            hasDynamicKey = true;
          }
        }
        const classProp = propsExpression.properties[classKeyIndex];
        const styleProp = propsExpression.properties[styleKeyIndex];
        if (!hasDynamicKey) {
          if (classProp && !isStaticExp(classProp.value)) {
            classProp.value = createCallExpression(
              context.helper(NORMALIZE_CLASS),
              [classProp.value]
            );
          }
          if (styleProp && // the static style is compiled into an object,
          // so use `hasStyleBinding` to ensure that it is a dynamic style binding
          (hasStyleBinding || styleProp.value.type === 4 && styleProp.value.content.trim()[0] === `[` || // v-bind:style and style both exist,
          // v-bind:style with static literal object
          styleProp.value.type === 17)) {
            styleProp.value = createCallExpression(
              context.helper(NORMALIZE_STYLE),
              [styleProp.value]
            );
          }
        } else {
          propsExpression = createCallExpression(
            context.helper(NORMALIZE_PROPS),
            [propsExpression]
          );
        }
        break;
      case 14:
        break;
      default:
        propsExpression = createCallExpression(
          context.helper(NORMALIZE_PROPS),
          [
            createCallExpression(context.helper(GUARD_REACTIVE_PROPS), [
              propsExpression
            ])
          ]
        );
        break;
    }
  }
  return {
    props: propsExpression,
    directives: runtimeDirectives,
    patchFlag,
    dynamicPropNames,
    shouldUseBlock
  };
}
function dedupeProperties(properties) {
  const knownProps = /* @__PURE__ */ new Map();
  const deduped = [];
  for (let i2 = 0; i2 < properties.length; i2++) {
    const prop = properties[i2];
    if (prop.key.type === 8 || !prop.key.isStatic) {
      deduped.push(prop);
      continue;
    }
    const name = prop.key.content;
    const existing = knownProps.get(name);
    if (existing) {
      if (name === "style" || name === "class" || isOn(name)) {
        mergeAsArray(existing, prop);
      }
    } else {
      knownProps.set(name, prop);
      deduped.push(prop);
    }
  }
  return deduped;
}
function mergeAsArray(existing, incoming) {
  if (existing.value.type === 17) {
    existing.value.elements.push(incoming.value);
  } else {
    existing.value = createArrayExpression(
      [existing.value, incoming.value],
      existing.loc
    );
  }
}
function buildDirectiveArgs(dir, context) {
  const dirArgs = [];
  const runtime = directiveImportMap.get(dir);
  if (runtime) {
    dirArgs.push(context.helperString(runtime));
  } else {
    {
      context.helper(RESOLVE_DIRECTIVE);
      context.directives.add(dir.name);
      dirArgs.push(toValidAssetId(dir.name, `directive`));
    }
  }
  const { loc } = dir;
  if (dir.exp) dirArgs.push(dir.exp);
  if (dir.arg) {
    if (!dir.exp) {
      dirArgs.push(`void 0`);
    }
    dirArgs.push(dir.arg);
  }
  if (Object.keys(dir.modifiers).length) {
    if (!dir.arg) {
      if (!dir.exp) {
        dirArgs.push(`void 0`);
      }
      dirArgs.push(`void 0`);
    }
    const trueExpression = createSimpleExpression(`true`, false, loc);
    dirArgs.push(
      createObjectExpression(
        dir.modifiers.map(
          (modifier) => createObjectProperty(modifier, trueExpression)
        ),
        loc
      )
    );
  }
  return createArrayExpression(dirArgs, dir.loc);
}
function stringifyDynamicPropNames(props) {
  let propsNamesString = `[`;
  for (let i2 = 0, l2 = props.length; i2 < l2; i2++) {
    propsNamesString += JSON.stringify(props[i2]);
    if (i2 < l2 - 1) propsNamesString += ", ";
  }
  return propsNamesString + `]`;
}
function isComponentTag(tag) {
  return tag === "component" || tag === "Component";
}
const transformSlotOutlet = (node, context) => {
  if (isSlotOutlet(node)) {
    const { children, loc } = node;
    const { slotName, slotProps } = processSlotOutlet(node, context);
    const slotArgs = [
      context.prefixIdentifiers ? `_ctx.$slots` : `$slots`,
      slotName,
      "{}",
      "undefined",
      "true"
    ];
    let expectedLen = 2;
    if (slotProps) {
      slotArgs[2] = slotProps;
      expectedLen = 3;
    }
    if (children.length) {
      slotArgs[3] = createFunctionExpression([], children, false, false, loc);
      expectedLen = 4;
    }
    if (context.scopeId && !context.slotted) {
      expectedLen = 5;
    }
    slotArgs.splice(expectedLen);
    node.codegenNode = createCallExpression(
      context.helper(RENDER_SLOT),
      slotArgs,
      loc
    );
  }
};
function processSlotOutlet(node, context) {
  let slotName = `"default"`;
  let slotProps = void 0;
  const nonNameProps = [];
  for (let i2 = 0; i2 < node.props.length; i2++) {
    const p2 = node.props[i2];
    if (p2.type === 6) {
      if (p2.value) {
        if (p2.name === "name") {
          slotName = JSON.stringify(p2.value.content);
        } else {
          p2.name = camelize(p2.name);
          nonNameProps.push(p2);
        }
      }
    } else {
      if (p2.name === "bind" && isStaticArgOf(p2.arg, "name")) {
        if (p2.exp) {
          slotName = p2.exp;
        } else if (p2.arg && p2.arg.type === 4) {
          const name = camelize(p2.arg.content);
          slotName = p2.exp = createSimpleExpression(name, false, p2.arg.loc);
        }
      } else {
        if (p2.name === "bind" && p2.arg && isStaticExp(p2.arg)) {
          p2.arg.content = camelize(p2.arg.content);
        }
        nonNameProps.push(p2);
      }
    }
  }
  if (nonNameProps.length > 0) {
    const { props, directives } = buildProps(
      node,
      context,
      nonNameProps,
      false,
      false
    );
    slotProps = props;
    if (directives.length) {
      context.onError(
        createCompilerError(
          36,
          directives[0].loc
        )
      );
    }
  }
  return {
    slotName,
    slotProps
  };
}
const transformOn$1 = (dir, node, context, augmentor) => {
  const { loc, modifiers, arg } = dir;
  if (!dir.exp && !modifiers.length) {
    context.onError(createCompilerError(35, loc));
  }
  let eventName;
  if (arg.type === 4) {
    if (arg.isStatic) {
      let rawName = arg.content;
      if (rawName.startsWith("vue:")) {
        rawName = `vnode-${rawName.slice(4)}`;
      }
      const eventString = node.tagType !== 0 || rawName.startsWith("vnode") || !/[A-Z]/.test(rawName) ? (
        // for non-element and vnode lifecycle event listeners, auto convert
        // it to camelCase. See issue #2249
        toHandlerKey(camelize(rawName))
      ) : (
        // preserve case for plain element listeners that have uppercase
        // letters, as these may be custom elements' custom events
        `on:${rawName}`
      );
      eventName = createSimpleExpression(eventString, true, arg.loc);
    } else {
      eventName = createCompoundExpression([
        `${context.helperString(TO_HANDLER_KEY)}(`,
        arg,
        `)`
      ]);
    }
  } else {
    eventName = arg;
    eventName.children.unshift(`${context.helperString(TO_HANDLER_KEY)}(`);
    eventName.children.push(`)`);
  }
  let exp = dir.exp;
  if (exp && !exp.content.trim()) {
    exp = void 0;
  }
  let shouldCache = context.cacheHandlers && !exp && !context.inVOnce;
  if (exp) {
    const isMemberExp = isMemberExpression(exp);
    const isInlineStatement = !(isMemberExp || isFnExpression(exp));
    const hasMultipleStatements = exp.content.includes(`;`);
    if (isInlineStatement || shouldCache && isMemberExp) {
      exp = createCompoundExpression([
        `${isInlineStatement ? `$event` : `${``}(...args)`} => ${hasMultipleStatements ? `{` : `(`}`,
        exp,
        hasMultipleStatements ? `}` : `)`
      ]);
    }
  }
  let ret = {
    props: [
      createObjectProperty(
        eventName,
        exp || createSimpleExpression(`() => {}`, false, loc)
      )
    ]
  };
  if (augmentor) {
    ret = augmentor(ret);
  }
  if (shouldCache) {
    ret.props[0].value = context.cache(ret.props[0].value);
  }
  ret.props.forEach((p2) => p2.key.isHandlerKey = true);
  return ret;
};
const transformBind = (dir, _node, context) => {
  const { modifiers, loc } = dir;
  const arg = dir.arg;
  let { exp } = dir;
  if (exp && exp.type === 4 && !exp.content.trim()) {
    {
      exp = void 0;
    }
  }
  if (arg.type !== 4) {
    arg.children.unshift(`(`);
    arg.children.push(`) || ""`);
  } else if (!arg.isStatic) {
    arg.content = arg.content ? `${arg.content} || ""` : `""`;
  }
  if (modifiers.some((mod) => mod.content === "camel")) {
    if (arg.type === 4) {
      if (arg.isStatic) {
        arg.content = camelize(arg.content);
      } else {
        arg.content = `${context.helperString(CAMELIZE)}(${arg.content})`;
      }
    } else {
      arg.children.unshift(`${context.helperString(CAMELIZE)}(`);
      arg.children.push(`)`);
    }
  }
  if (!context.inSSR) {
    if (modifiers.some((mod) => mod.content === "prop")) {
      injectPrefix(arg, ".");
    }
    if (modifiers.some((mod) => mod.content === "attr")) {
      injectPrefix(arg, "^");
    }
  }
  return {
    props: [createObjectProperty(arg, exp)]
  };
};
const injectPrefix = (arg, prefix) => {
  if (arg.type === 4) {
    if (arg.isStatic) {
      arg.content = prefix + arg.content;
    } else {
      arg.content = `\`${prefix}\${${arg.content}}\``;
    }
  } else {
    arg.children.unshift(`'${prefix}' + (`);
    arg.children.push(`)`);
  }
};
const transformText = (node, context) => {
  if (node.type === 0 || node.type === 1 || node.type === 11 || node.type === 10) {
    return () => {
      const children = node.children;
      let currentContainer = void 0;
      let hasText = false;
      for (let i2 = 0; i2 < children.length; i2++) {
        const child = children[i2];
        if (isText$1(child)) {
          hasText = true;
          for (let j = i2 + 1; j < children.length; j++) {
            const next = children[j];
            if (isText$1(next)) {
              if (!currentContainer) {
                currentContainer = children[i2] = createCompoundExpression(
                  [child],
                  child.loc
                );
              }
              currentContainer.children.push(` + `, next);
              children.splice(j, 1);
              j--;
            } else {
              currentContainer = void 0;
              break;
            }
          }
        }
      }
      if (!hasText || // if this is a plain element with a single text child, leave it
      // as-is since the runtime has dedicated fast path for this by directly
      // setting textContent of the element.
      // for component root it's always normalized anyway.
      children.length === 1 && (node.type === 0 || node.type === 1 && node.tagType === 0 && // #3756
      // custom directives can potentially add DOM elements arbitrarily,
      // we need to avoid setting textContent of the element at runtime
      // to avoid accidentally overwriting the DOM elements added
      // by the user through custom directives.
      !node.props.find(
        (p2) => p2.type === 7 && !context.directiveTransforms[p2.name]
      ) && // in compat mode, <template> tags with no special directives
      // will be rendered as a fragment so its children must be
      // converted into vnodes.
      !(node.tag === "template"))) {
        return;
      }
      for (let i2 = 0; i2 < children.length; i2++) {
        const child = children[i2];
        if (isText$1(child) || child.type === 8) {
          const callArgs = [];
          if (child.type !== 2 || child.content !== " ") {
            callArgs.push(child);
          }
          if (!context.ssr && getConstantType(child, context) === 0) {
            callArgs.push(
              `1`
            );
          }
          children[i2] = {
            type: 12,
            content: child,
            loc: child.loc,
            codegenNode: createCallExpression(
              context.helper(CREATE_TEXT),
              callArgs
            )
          };
        }
      }
    };
  }
};
const seen$1 = /* @__PURE__ */ new WeakSet();
const transformOnce = (node, context) => {
  if (node.type === 1 && findDir(node, "once", true)) {
    if (seen$1.has(node) || context.inVOnce || context.inSSR) {
      return;
    }
    seen$1.add(node);
    context.inVOnce = true;
    context.helper(SET_BLOCK_TRACKING);
    return () => {
      context.inVOnce = false;
      const cur = context.currentNode;
      if (cur.codegenNode) {
        cur.codegenNode = context.cache(
          cur.codegenNode,
          true,
          true
        );
      }
    };
  }
};
const transformModel$1 = (dir, node, context) => {
  const { exp, arg } = dir;
  if (!exp) {
    context.onError(
      createCompilerError(41, dir.loc)
    );
    return createTransformProps();
  }
  const rawExp = exp.loc.source.trim();
  const expString = exp.type === 4 ? exp.content : rawExp;
  const bindingType = context.bindingMetadata[rawExp];
  if (bindingType === "props" || bindingType === "props-aliased") {
    context.onError(createCompilerError(44, exp.loc));
    return createTransformProps();
  }
  if (bindingType === "literal-const" || bindingType === "setup-const") {
    context.onError(createCompilerError(45, exp.loc));
    return createTransformProps();
  }
  if (!expString.trim() || !isMemberExpression(exp) && true) {
    context.onError(
      createCompilerError(42, exp.loc)
    );
    return createTransformProps();
  }
  const propName = arg ? arg : createSimpleExpression("modelValue", true);
  const eventName = arg ? isStaticExp(arg) ? `onUpdate:${camelize(arg.content)}` : createCompoundExpression(['"onUpdate:" + ', arg]) : `onUpdate:modelValue`;
  let assignmentExp;
  const eventArg = context.isTS ? `($event: any)` : `$event`;
  {
    assignmentExp = createCompoundExpression([
      `${eventArg} => ((`,
      exp,
      `) = $event)`
    ]);
  }
  const props = [
    // modelValue: foo
    createObjectProperty(propName, dir.exp),
    // "onUpdate:modelValue": $event => (foo = $event)
    createObjectProperty(eventName, assignmentExp)
  ];
  if (dir.modifiers.length && node.tagType === 1) {
    const modifiers = dir.modifiers.map((m2) => m2.content).map((m2) => (isSimpleIdentifier(m2) ? m2 : JSON.stringify(m2)) + `: true`).join(`, `);
    const modifiersKey = arg ? isStaticExp(arg) ? `${arg.content}Modifiers` : createCompoundExpression([arg, ' + "Modifiers"']) : `modelModifiers`;
    props.push(
      createObjectProperty(
        modifiersKey,
        createSimpleExpression(
          `{ ${modifiers} }`,
          false,
          dir.loc,
          2
        )
      )
    );
  }
  return createTransformProps(props);
};
function createTransformProps(props = []) {
  return { props };
}
const validDivisionCharRE = /[\w).+\-_$\]]/;
const transformFilter = (node, context) => {
  if (!isCompatEnabled("COMPILER_FILTERS", context)) {
    return;
  }
  if (node.type === 5) {
    rewriteFilter(node.content, context);
  } else if (node.type === 1) {
    node.props.forEach((prop) => {
      if (prop.type === 7 && prop.name !== "for" && prop.exp) {
        rewriteFilter(prop.exp, context);
      }
    });
  }
};
function rewriteFilter(node, context) {
  if (node.type === 4) {
    parseFilter(node, context);
  } else {
    for (let i2 = 0; i2 < node.children.length; i2++) {
      const child = node.children[i2];
      if (typeof child !== "object") continue;
      if (child.type === 4) {
        parseFilter(child, context);
      } else if (child.type === 8) {
        rewriteFilter(node, context);
      } else if (child.type === 5) {
        rewriteFilter(child.content, context);
      }
    }
  }
}
function parseFilter(node, context) {
  const exp = node.content;
  let inSingle = false;
  let inDouble = false;
  let inTemplateString = false;
  let inRegex = false;
  let curly = 0;
  let square = 0;
  let paren = 0;
  let lastFilterIndex = 0;
  let c2, prev, i2, expression, filters = [];
  for (i2 = 0; i2 < exp.length; i2++) {
    prev = c2;
    c2 = exp.charCodeAt(i2);
    if (inSingle) {
      if (c2 === 39 && prev !== 92) inSingle = false;
    } else if (inDouble) {
      if (c2 === 34 && prev !== 92) inDouble = false;
    } else if (inTemplateString) {
      if (c2 === 96 && prev !== 92) inTemplateString = false;
    } else if (inRegex) {
      if (c2 === 47 && prev !== 92) inRegex = false;
    } else if (c2 === 124 && // pipe
    exp.charCodeAt(i2 + 1) !== 124 && exp.charCodeAt(i2 - 1) !== 124 && !curly && !square && !paren) {
      if (expression === void 0) {
        lastFilterIndex = i2 + 1;
        expression = exp.slice(0, i2).trim();
      } else {
        pushFilter();
      }
    } else {
      switch (c2) {
        case 34:
          inDouble = true;
          break;
        // "
        case 39:
          inSingle = true;
          break;
        // '
        case 96:
          inTemplateString = true;
          break;
        // `
        case 40:
          paren++;
          break;
        // (
        case 41:
          paren--;
          break;
        // )
        case 91:
          square++;
          break;
        // [
        case 93:
          square--;
          break;
        // ]
        case 123:
          curly++;
          break;
        // {
        case 125:
          curly--;
          break;
      }
      if (c2 === 47) {
        let j = i2 - 1;
        let p2;
        for (; j >= 0; j--) {
          p2 = exp.charAt(j);
          if (p2 !== " ") break;
        }
        if (!p2 || !validDivisionCharRE.test(p2)) {
          inRegex = true;
        }
      }
    }
  }
  if (expression === void 0) {
    expression = exp.slice(0, i2).trim();
  } else if (lastFilterIndex !== 0) {
    pushFilter();
  }
  function pushFilter() {
    filters.push(exp.slice(lastFilterIndex, i2).trim());
    lastFilterIndex = i2 + 1;
  }
  if (filters.length) {
    for (i2 = 0; i2 < filters.length; i2++) {
      expression = wrapFilter(expression, filters[i2], context);
    }
    node.content = expression;
    node.ast = void 0;
  }
}
function wrapFilter(exp, filter2, context) {
  context.helper(RESOLVE_FILTER);
  const i2 = filter2.indexOf("(");
  if (i2 < 0) {
    context.filters.add(filter2);
    return `${toValidAssetId(filter2, "filter")}(${exp})`;
  } else {
    const name = filter2.slice(0, i2);
    const args = filter2.slice(i2 + 1);
    context.filters.add(name);
    return `${toValidAssetId(name, "filter")}(${exp}${args !== ")" ? "," + args : args}`;
  }
}
const seen = /* @__PURE__ */ new WeakSet();
const transformMemo = (node, context) => {
  if (node.type === 1) {
    const dir = findDir(node, "memo");
    if (!dir || seen.has(node) || context.inSSR) {
      return;
    }
    seen.add(node);
    return () => {
      const codegenNode = node.codegenNode || context.currentNode.codegenNode;
      if (codegenNode && codegenNode.type === 13) {
        if (node.tagType !== 1) {
          convertToBlock(codegenNode, context);
        }
        node.codegenNode = createCallExpression(context.helper(WITH_MEMO), [
          dir.exp,
          createFunctionExpression(void 0, codegenNode),
          `_cache`,
          String(context.cached.length)
        ]);
        context.cached.push(null);
      }
    };
  }
};
const transformVBindShorthand = (node, context) => {
  if (node.type === 1) {
    for (const prop of node.props) {
      if (prop.type === 7 && prop.name === "bind" && (!prop.exp || // #13930 :foo in in-DOM templates will be parsed into :foo="" by browser
      prop.exp.type === 4 && !prop.exp.content.trim()) && prop.arg) {
        const arg = prop.arg;
        if (arg.type !== 4 || !arg.isStatic) {
          context.onError(
            createCompilerError(
              53,
              arg.loc
            )
          );
          prop.exp = createSimpleExpression("", true, arg.loc);
        } else {
          const propName = camelize(arg.content);
          if (validFirstIdentCharRE.test(propName[0]) || // allow hyphen first char for https://github.com/vuejs/language-tools/pull/3424
          propName[0] === "-") {
            prop.exp = createSimpleExpression(propName, false, arg.loc);
          }
        }
      }
    }
  }
};
function getBaseTransformPreset(prefixIdentifiers) {
  return [
    [
      transformVBindShorthand,
      transformOnce,
      transformIf,
      transformMemo,
      transformFor,
      ...[transformFilter],
      ...[],
      transformSlotOutlet,
      transformElement,
      trackSlotScopes,
      transformText
    ],
    {
      on: transformOn$1,
      bind: transformBind,
      model: transformModel$1
    }
  ];
}
function baseCompile(source, options = {}) {
  const onError = options.onError || defaultOnError;
  const isModuleMode = options.mode === "module";
  {
    if (options.prefixIdentifiers === true) {
      onError(createCompilerError(48));
    } else if (isModuleMode) {
      onError(createCompilerError(49));
    }
  }
  const prefixIdentifiers = false;
  if (options.cacheHandlers) {
    onError(createCompilerError(50));
  }
  if (options.scopeId && !isModuleMode) {
    onError(createCompilerError(51));
  }
  const resolvedOptions = extend$2({}, options, {
    prefixIdentifiers
  });
  const ast = isString$1(source) ? baseParse(source, resolvedOptions) : source;
  const [nodeTransforms, directiveTransforms] = getBaseTransformPreset();
  transform(
    ast,
    extend$2({}, resolvedOptions, {
      nodeTransforms: [
        ...nodeTransforms,
        ...options.nodeTransforms || []
        // user transforms
      ],
      directiveTransforms: extend$2(
        {},
        directiveTransforms,
        options.directiveTransforms || {}
        // user transforms
      )
    })
  );
  return generate(ast, resolvedOptions);
}
const BindingTypes = {
  "DATA": "data",
  "PROPS": "props",
  "PROPS_ALIASED": "props-aliased",
  "SETUP_LET": "setup-let",
  "SETUP_CONST": "setup-const",
  "SETUP_REACTIVE_CONST": "setup-reactive-const",
  "SETUP_MAYBE_REF": "setup-maybe-ref",
  "SETUP_REF": "setup-ref",
  "OPTIONS": "options",
  "LITERAL_CONST": "literal-const"
};
const noopDirectiveTransform = () => ({ props: [] });
/**
* @vue/compiler-dom v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const V_MODEL_RADIO = /* @__PURE__ */ Symbol(``);
const V_MODEL_CHECKBOX = /* @__PURE__ */ Symbol(
  ``
);
const V_MODEL_TEXT = /* @__PURE__ */ Symbol(``);
const V_MODEL_SELECT = /* @__PURE__ */ Symbol(
  ``
);
const V_MODEL_DYNAMIC = /* @__PURE__ */ Symbol(
  ``
);
const V_ON_WITH_MODIFIERS = /* @__PURE__ */ Symbol(
  ``
);
const V_ON_WITH_KEYS = /* @__PURE__ */ Symbol(
  ``
);
const V_SHOW = /* @__PURE__ */ Symbol(``);
const TRANSITION = /* @__PURE__ */ Symbol(``);
const TRANSITION_GROUP = /* @__PURE__ */ Symbol(
  ``
);
registerRuntimeHelpers({
  [V_MODEL_RADIO]: `vModelRadio`,
  [V_MODEL_CHECKBOX]: `vModelCheckbox`,
  [V_MODEL_TEXT]: `vModelText`,
  [V_MODEL_SELECT]: `vModelSelect`,
  [V_MODEL_DYNAMIC]: `vModelDynamic`,
  [V_ON_WITH_MODIFIERS]: `withModifiers`,
  [V_ON_WITH_KEYS]: `withKeys`,
  [V_SHOW]: `vShow`,
  [TRANSITION]: `Transition`,
  [TRANSITION_GROUP]: `TransitionGroup`
});
let decoder;
function decodeHtmlBrowser(raw, asAttr = false) {
  if (!decoder) {
    decoder = document.createElement("div");
  }
  if (asAttr) {
    decoder.innerHTML = `<div foo="${raw.replace(/"/g, "&quot;")}">`;
    return decoder.children[0].getAttribute("foo");
  } else {
    decoder.innerHTML = raw;
    return decoder.textContent;
  }
}
const parserOptions = {
  parseMode: "html",
  isVoidTag,
  isNativeTag: (tag) => isHTMLTag(tag) || isSVGTag(tag) || isMathMLTag(tag),
  isPreTag: (tag) => tag === "pre",
  isIgnoreNewlineTag: (tag) => tag === "pre" || tag === "textarea",
  decodeEntities: decodeHtmlBrowser,
  isBuiltInComponent: (tag) => {
    if (tag === "Transition" || tag === "transition") {
      return TRANSITION;
    } else if (tag === "TransitionGroup" || tag === "transition-group") {
      return TRANSITION_GROUP;
    }
  },
  // https://html.spec.whatwg.org/multipage/parsing.html#tree-construction-dispatcher
  getNamespace(tag, parent, rootNamespace) {
    let ns = parent ? parent.ns : rootNamespace;
    if (parent && ns === 2) {
      if (parent.tag === "annotation-xml") {
        if (tag === "svg") {
          return 1;
        }
        if (parent.props.some(
          (a) => a.type === 6 && a.name === "encoding" && a.value != null && (a.value.content === "text/html" || a.value.content === "application/xhtml+xml")
        )) {
          ns = 0;
        }
      } else if (/^m(?:[ions]|text)$/.test(parent.tag) && tag !== "mglyph" && tag !== "malignmark") {
        ns = 0;
      }
    } else if (parent && ns === 1) {
      if (parent.tag === "foreignObject" || parent.tag === "desc" || parent.tag === "title") {
        ns = 0;
      }
    }
    if (ns === 0) {
      if (tag === "svg") {
        return 1;
      }
      if (tag === "math") {
        return 2;
      }
    }
    return ns;
  }
};
const transformStyle = (node) => {
  if (node.type === 1) {
    node.props.forEach((p2, i2) => {
      if (p2.type === 6 && p2.name === "style" && p2.value) {
        node.props[i2] = {
          type: 7,
          name: `bind`,
          arg: createSimpleExpression(`style`, true, p2.loc),
          exp: parseInlineCSS(p2.value.content, p2.loc),
          modifiers: [],
          loc: p2.loc
        };
      }
    });
  }
};
const parseInlineCSS = (cssText, loc) => {
  const normalized = parseStringStyle(cssText);
  return createSimpleExpression(
    JSON.stringify(normalized),
    false,
    loc,
    3
  );
};
function createDOMCompilerError(code, loc) {
  return createCompilerError(
    code,
    loc
  );
}
const DOMErrorCodes = {
  "X_V_HTML_NO_EXPRESSION": 54,
  "54": "X_V_HTML_NO_EXPRESSION",
  "X_V_HTML_WITH_CHILDREN": 55,
  "55": "X_V_HTML_WITH_CHILDREN",
  "X_V_TEXT_NO_EXPRESSION": 56,
  "56": "X_V_TEXT_NO_EXPRESSION",
  "X_V_TEXT_WITH_CHILDREN": 57,
  "57": "X_V_TEXT_WITH_CHILDREN",
  "X_V_MODEL_ON_INVALID_ELEMENT": 58,
  "58": "X_V_MODEL_ON_INVALID_ELEMENT",
  "X_V_MODEL_ARG_ON_ELEMENT": 59,
  "59": "X_V_MODEL_ARG_ON_ELEMENT",
  "X_V_MODEL_ON_FILE_INPUT_ELEMENT": 60,
  "60": "X_V_MODEL_ON_FILE_INPUT_ELEMENT",
  "X_V_MODEL_UNNECESSARY_VALUE": 61,
  "61": "X_V_MODEL_UNNECESSARY_VALUE",
  "X_V_SHOW_NO_EXPRESSION": 62,
  "62": "X_V_SHOW_NO_EXPRESSION",
  "X_TRANSITION_INVALID_CHILDREN": 63,
  "63": "X_TRANSITION_INVALID_CHILDREN",
  "X_IGNORED_SIDE_EFFECT_TAG": 64,
  "64": "X_IGNORED_SIDE_EFFECT_TAG",
  "__EXTEND_POINT__": 65,
  "65": "__EXTEND_POINT__"
};
const DOMErrorMessages = {
  [54]: `v-html is missing expression.`,
  [55]: `v-html will override element children.`,
  [56]: `v-text is missing expression.`,
  [57]: `v-text will override element children.`,
  [58]: `v-model can only be used on <input>, <textarea> and <select> elements.`,
  [59]: `v-model argument is not supported on plain elements.`,
  [60]: `v-model cannot be used on file inputs since they are read-only. Use a v-on:change listener instead.`,
  [61]: `Unnecessary value binding used alongside v-model. It will interfere with v-model's behavior.`,
  [62]: `v-show is missing expression.`,
  [63]: `<Transition> expects exactly one child element or component.`,
  [64]: `Tags with side effect (<script> and <style>) are ignored in client component templates.`
};
const transformVHtml = (dir, node, context) => {
  const { exp, loc } = dir;
  if (!exp) {
    context.onError(
      createDOMCompilerError(54, loc)
    );
  }
  if (node.children.length) {
    context.onError(
      createDOMCompilerError(55, loc)
    );
    node.children.length = 0;
  }
  return {
    props: [
      createObjectProperty(
        createSimpleExpression(`innerHTML`, true, loc),
        exp || createSimpleExpression("", true)
      )
    ]
  };
};
const transformVText = (dir, node, context) => {
  const { exp, loc } = dir;
  if (!exp) {
    context.onError(
      createDOMCompilerError(56, loc)
    );
  }
  if (node.children.length) {
    context.onError(
      createDOMCompilerError(57, loc)
    );
    node.children.length = 0;
  }
  return {
    props: [
      createObjectProperty(
        createSimpleExpression(`textContent`, true),
        exp ? getConstantType(exp, context) > 0 ? exp : createCallExpression(
          context.helperString(TO_DISPLAY_STRING),
          [exp],
          loc
        ) : createSimpleExpression("", true)
      )
    ]
  };
};
const transformModel = (dir, node, context) => {
  const baseResult = transformModel$1(dir, node, context);
  if (!baseResult.props.length || node.tagType === 1) {
    return baseResult;
  }
  if (dir.arg) {
    context.onError(
      createDOMCompilerError(
        59,
        dir.arg.loc
      )
    );
  }
  const { tag } = node;
  const isCustomElement = context.isCustomElement(tag);
  if (tag === "input" || tag === "textarea" || tag === "select" || isCustomElement) {
    let directiveToUse = V_MODEL_TEXT;
    let isInvalidType = false;
    if (tag === "input" || isCustomElement) {
      const type = findProp(node, `type`);
      if (type) {
        if (type.type === 7) {
          directiveToUse = V_MODEL_DYNAMIC;
        } else if (type.value) {
          switch (type.value.content) {
            case "radio":
              directiveToUse = V_MODEL_RADIO;
              break;
            case "checkbox":
              directiveToUse = V_MODEL_CHECKBOX;
              break;
            case "file":
              isInvalidType = true;
              context.onError(
                createDOMCompilerError(
                  60,
                  dir.loc
                )
              );
              break;
          }
        }
      } else if (hasDynamicKeyVBind(node)) {
        directiveToUse = V_MODEL_DYNAMIC;
      } else ;
    } else if (tag === "select") {
      directiveToUse = V_MODEL_SELECT;
    } else ;
    if (!isInvalidType) {
      baseResult.needRuntime = context.helper(directiveToUse);
    }
  } else {
    context.onError(
      createDOMCompilerError(
        58,
        dir.loc
      )
    );
  }
  baseResult.props = baseResult.props.filter(
    (p2) => !(p2.key.type === 4 && p2.key.content === "modelValue")
  );
  return baseResult;
};
const isEventOptionModifier = /* @__PURE__ */ makeMap(`passive,once,capture`);
const isNonKeyModifier = /* @__PURE__ */ makeMap(
  // event propagation management
  `stop,prevent,self,ctrl,shift,alt,meta,exact,middle`
);
const maybeKeyModifier = /* @__PURE__ */ makeMap("left,right");
const isKeyboardEvent = /* @__PURE__ */ makeMap(`onkeyup,onkeydown,onkeypress`);
const resolveModifiers = (key, modifiers, context, loc) => {
  const keyModifiers = [];
  const nonKeyModifiers = [];
  const eventOptionModifiers = [];
  for (let i2 = 0; i2 < modifiers.length; i2++) {
    const modifier = modifiers[i2].content;
    if (modifier === "native" && checkCompatEnabled(
      "COMPILER_V_ON_NATIVE",
      context
    )) {
      eventOptionModifiers.push(modifier);
    } else if (isEventOptionModifier(modifier)) {
      eventOptionModifiers.push(modifier);
    } else {
      if (maybeKeyModifier(modifier)) {
        if (isStaticExp(key)) {
          if (isKeyboardEvent(key.content.toLowerCase())) {
            keyModifiers.push(modifier);
          } else {
            nonKeyModifiers.push(modifier);
          }
        } else {
          keyModifiers.push(modifier);
          nonKeyModifiers.push(modifier);
        }
      } else {
        if (isNonKeyModifier(modifier)) {
          nonKeyModifiers.push(modifier);
        } else {
          keyModifiers.push(modifier);
        }
      }
    }
  }
  return {
    keyModifiers,
    nonKeyModifiers,
    eventOptionModifiers
  };
};
const transformClick = (key, event) => {
  const isStaticClick = isStaticExp(key) && key.content.toLowerCase() === "onclick";
  return isStaticClick ? createSimpleExpression(event, true) : key.type !== 4 ? createCompoundExpression([
    `(`,
    key,
    `) === "onClick" ? "${event}" : (`,
    key,
    `)`
  ]) : key;
};
const transformOn = (dir, node, context) => {
  return transformOn$1(dir, node, context, (baseResult) => {
    const { modifiers } = dir;
    if (!modifiers.length) return baseResult;
    let { key, value: handlerExp } = baseResult.props[0];
    const { keyModifiers, nonKeyModifiers, eventOptionModifiers } = resolveModifiers(key, modifiers, context, dir.loc);
    if (nonKeyModifiers.includes("right")) {
      key = transformClick(key, `onContextmenu`);
    }
    if (nonKeyModifiers.includes("middle")) {
      key = transformClick(key, `onMouseup`);
    }
    if (nonKeyModifiers.length) {
      handlerExp = createCallExpression(context.helper(V_ON_WITH_MODIFIERS), [
        handlerExp,
        JSON.stringify(nonKeyModifiers)
      ]);
    }
    if (keyModifiers.length && // if event name is dynamic, always wrap with keys guard
    (!isStaticExp(key) || isKeyboardEvent(key.content.toLowerCase()))) {
      handlerExp = createCallExpression(context.helper(V_ON_WITH_KEYS), [
        handlerExp,
        JSON.stringify(keyModifiers)
      ]);
    }
    if (eventOptionModifiers.length) {
      const modifierPostfix = eventOptionModifiers.map(capitalize).join("");
      key = isStaticExp(key) ? createSimpleExpression(`${key.content}${modifierPostfix}`, true) : createCompoundExpression([`(`, key, `) + "${modifierPostfix}"`]);
    }
    return {
      props: [createObjectProperty(key, handlerExp)]
    };
  });
};
const transformShow = (dir, node, context) => {
  const { exp, loc } = dir;
  if (!exp) {
    context.onError(
      createDOMCompilerError(62, loc)
    );
  }
  return {
    props: [],
    needRuntime: context.helper(V_SHOW)
  };
};
const ignoreSideEffectTags = (node, context) => {
  if (node.type === 1 && node.tagType === 0 && (node.tag === "script" || node.tag === "style")) {
    context.removeNode();
  }
};
const DOMNodeTransforms = [
  transformStyle,
  ...[]
];
const DOMDirectiveTransforms = {
  cloak: noopDirectiveTransform,
  html: transformVHtml,
  text: transformVText,
  model: transformModel,
  // override compiler-core
  on: transformOn,
  // override compiler-core
  show: transformShow
};
function compile(src, options = {}) {
  return baseCompile(
    src,
    extend$2({}, parserOptions, options, {
      nodeTransforms: [
        // ignore <script> and <tag>
        // this is not put inside DOMNodeTransforms because that list is used
        // by compiler-ssr to generate vnode fallback branches
        ignoreSideEffectTags,
        ...DOMNodeTransforms,
        ...options.nodeTransforms || []
      ],
      directiveTransforms: extend$2(
        {},
        DOMDirectiveTransforms,
        options.directiveTransforms || {}
      ),
      transformHoist: null
    })
  );
}
function parse(template2, options = {}) {
  return baseParse(template2, extend$2({}, parserOptions, options));
}
const compilerDom_esmBundler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BASE_TRANSITION,
  BindingTypes,
  CAMELIZE,
  CAPITALIZE,
  CREATE_BLOCK,
  CREATE_COMMENT,
  CREATE_ELEMENT_BLOCK,
  CREATE_ELEMENT_VNODE,
  CREATE_SLOTS,
  CREATE_STATIC,
  CREATE_TEXT,
  CREATE_VNODE,
  CompilerDeprecationTypes,
  ConstantTypes,
  DOMDirectiveTransforms,
  DOMErrorCodes,
  DOMErrorMessages,
  DOMNodeTransforms,
  ElementTypes,
  ErrorCodes,
  FRAGMENT,
  GUARD_REACTIVE_PROPS,
  IS_MEMO_SAME,
  IS_REF,
  KEEP_ALIVE,
  MERGE_PROPS,
  NORMALIZE_CLASS,
  NORMALIZE_PROPS,
  NORMALIZE_STYLE,
  Namespaces,
  NodeTypes,
  OPEN_BLOCK,
  POP_SCOPE_ID,
  PUSH_SCOPE_ID,
  RENDER_LIST,
  RENDER_SLOT,
  RESOLVE_COMPONENT,
  RESOLVE_DIRECTIVE,
  RESOLVE_DYNAMIC_COMPONENT,
  RESOLVE_FILTER,
  SET_BLOCK_TRACKING,
  SUSPENSE,
  TELEPORT,
  TO_DISPLAY_STRING,
  TO_HANDLERS,
  TO_HANDLER_KEY,
  TRANSITION,
  TRANSITION_GROUP,
  TS_NODE_TYPES,
  UNREF,
  V_MODEL_CHECKBOX,
  V_MODEL_DYNAMIC,
  V_MODEL_RADIO,
  V_MODEL_SELECT,
  V_MODEL_TEXT,
  V_ON_WITH_KEYS,
  V_ON_WITH_MODIFIERS,
  V_SHOW,
  WITH_CTX,
  WITH_DIRECTIVES,
  WITH_MEMO,
  advancePositionWithClone,
  advancePositionWithMutation,
  assert,
  baseCompile,
  baseParse,
  buildDirectiveArgs,
  buildProps,
  buildSlots,
  checkCompatEnabled,
  compile,
  convertToBlock,
  createArrayExpression,
  createAssignmentExpression,
  createBlockStatement,
  createCacheExpression,
  createCallExpression,
  createCompilerError,
  createCompoundExpression,
  createConditionalExpression,
  createDOMCompilerError,
  createForLoopParams,
  createFunctionExpression,
  createIfStatement,
  createInterpolation,
  createObjectExpression,
  createObjectProperty,
  createReturnStatement,
  createRoot,
  createSequenceExpression,
  createSimpleExpression,
  createStructuralDirectiveTransform,
  createTemplateLiteral,
  createTransformContext,
  createVNodeCall,
  errorMessages,
  extractIdentifiers,
  findDir,
  findProp,
  forAliasRE,
  generate,
  generateCodeFrame,
  getBaseTransformPreset,
  getConstantType,
  getMemoedVNodeCall,
  getVNodeBlockHelper,
  getVNodeHelper,
  hasDynamicKeyVBind,
  hasScopeRef,
  helperNameMap,
  injectProp,
  isAllWhitespace,
  isCommentOrWhitespace,
  isCoreComponent,
  isFnExpression,
  isFnExpressionBrowser,
  isFnExpressionNode,
  isFunctionType,
  isInDestructureAssignment,
  isInNewExpression,
  isMemberExpression,
  isMemberExpressionBrowser,
  isMemberExpressionNode,
  isReferencedIdentifier,
  isSimpleIdentifier,
  isSlotOutlet,
  isStaticArgOf,
  isStaticExp,
  isStaticProperty,
  isStaticPropertyKey,
  isTemplateNode,
  isText: isText$1,
  isVPre,
  isVSlot,
  isWhitespaceText,
  locStub,
  noopDirectiveTransform,
  parse,
  parserOptions,
  processExpression,
  processFor,
  processIf,
  processSlotOutlet,
  registerRuntimeHelpers,
  resolveComponentType,
  stringifyExpression,
  toValidAssetId,
  trackSlotScopes,
  trackVForSlotScopes,
  transform,
  transformBind,
  transformElement,
  transformExpression,
  transformModel: transformModel$1,
  transformOn: transformOn$1,
  transformStyle,
  transformVBindShorthand,
  traverseNode,
  unwrapTSNode,
  validFirstIdentCharRE,
  walkBlockDeclarations,
  walkFunctionParams,
  walkIdentifiers,
  warnDeprecation
}, Symbol.toStringTag, { value: "Module" }));
const require$$0 = /* @__PURE__ */ getAugmentedNamespace(compilerDom_esmBundler);
const require$$1$1 = /* @__PURE__ */ getAugmentedNamespace(runtimeDom_esmBundler);
const require$$2 = /* @__PURE__ */ getAugmentedNamespace(shared_esmBundler);
/**
* vue v3.5.29
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var hasRequiredVue_cjs_prod;
function requireVue_cjs_prod() {
  if (hasRequiredVue_cjs_prod) return vue_cjs_prod;
  hasRequiredVue_cjs_prod = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    var compilerDom = require$$0;
    var runtimeDom = require$$1$1;
    var shared = require$$2;
    function _interopNamespaceDefault(e2) {
      var n = /* @__PURE__ */ Object.create(null);
      if (e2) {
        for (var k in e2) {
          n[k] = e2[k];
        }
      }
      n.default = e2;
      return Object.freeze(n);
    }
    var runtimeDom__namespace = /* @__PURE__ */ _interopNamespaceDefault(runtimeDom);
    const compileCache = /* @__PURE__ */ Object.create(null);
    function compileToFunction(template2, options) {
      if (!shared.isString(template2)) {
        if (template2.nodeType) {
          template2 = template2.innerHTML;
        } else {
          return shared.NOOP;
        }
      }
      const key = shared.genCacheKey(template2, options);
      const cached = compileCache[key];
      if (cached) {
        return cached;
      }
      if (template2[0] === "#") {
        const el = document.querySelector(template2);
        template2 = el ? el.innerHTML : ``;
      }
      const opts = shared.extend(
        {
          hoistStatic: true,
          onError: void 0,
          onWarn: shared.NOOP
        },
        options
      );
      if (!opts.isCustomElement && typeof customElements !== "undefined") {
        opts.isCustomElement = (tag) => !!customElements.get(tag);
      }
      const { code } = compilerDom.compile(template2, opts);
      const render = new Function("Vue", code)(runtimeDom__namespace);
      render._rc = true;
      return compileCache[key] = render;
    }
    runtimeDom.registerRuntimeCompiler(compileToFunction);
    exports$1.compile = compileToFunction;
    Object.keys(runtimeDom).forEach(function(k) {
      if (k !== "default" && !Object.prototype.hasOwnProperty.call(exports$1, k)) exports$1[k] = runtimeDom[k];
    });
  })(vue_cjs_prod);
  return vue_cjs_prod;
}
var hasRequiredVue;
function requireVue() {
  if (hasRequiredVue) return vue.exports;
  hasRequiredVue = 1;
  {
    vue.exports = requireVue_cjs_prod();
  }
  return vue.exports;
}
/**!
 * Sortable 1.14.0
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function ownKeys(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    if (enumerableOnly) {
      symbols = symbols.filter(function(sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      });
    }
    keys.push.apply(keys, symbols);
  }
  return keys;
}
function _objectSpread2(target) {
  for (var i2 = 1; i2 < arguments.length; i2++) {
    var source = arguments[i2] != null ? arguments[i2] : {};
    if (i2 % 2) {
      ownKeys(Object(source), true).forEach(function(key) {
        _defineProperty(target, key, source[key]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
      ownKeys(Object(source)).forEach(function(key) {
        Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
      });
    }
  }
  return target;
}
function _typeof(obj) {
  "@babel/helpers - typeof";
  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    _typeof = function(obj2) {
      return typeof obj2;
    };
  } else {
    _typeof = function(obj2) {
      return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
    };
  }
  return _typeof(obj);
}
function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }
  return obj;
}
function _extends() {
  _extends = Object.assign || function(target) {
    for (var i2 = 1; i2 < arguments.length; i2++) {
      var source = arguments[i2];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i2;
  for (i2 = 0; i2 < sourceKeys.length; i2++) {
    key = sourceKeys[i2];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}
function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = _objectWithoutPropertiesLoose(source, excluded);
  var key, i2;
  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
    for (i2 = 0; i2 < sourceSymbolKeys.length; i2++) {
      key = sourceSymbolKeys[i2];
      if (excluded.indexOf(key) >= 0) continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
      target[key] = source[key];
    }
  }
  return target;
}
function _toConsumableArray(arr) {
  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
}
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr)) return _arrayLikeToArray(arr);
}
function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _unsupportedIterableToArray(o2, minLen) {
  if (!o2) return;
  if (typeof o2 === "string") return _arrayLikeToArray(o2, minLen);
  var n = Object.prototype.toString.call(o2).slice(8, -1);
  if (n === "Object" && o2.constructor) n = o2.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o2);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o2, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i2 = 0, arr2 = new Array(len); i2 < len; i2++) arr2[i2] = arr[i2];
  return arr2;
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var version = "1.14.0";
function userAgent(pattern) {
  if (typeof window !== "undefined" && window.navigator) {
    return !!/* @__PURE__ */ navigator.userAgent.match(pattern);
  }
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i);
var Edge = userAgent(/Edge/i);
var FireFox = userAgent(/firefox/i);
var Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i);
var IOS = userAgent(/iP(ad|od|hone)/i);
var ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i);
var captureMode = {
  capture: false,
  passive: false
};
function on(el, event, fn) {
  el.addEventListener(event, fn, !IE11OrLess && captureMode);
}
function off(el, event, fn) {
  el.removeEventListener(event, fn, !IE11OrLess && captureMode);
}
function matches(el, selector) {
  if (!selector) return;
  selector[0] === ">" && (selector = selector.substring(1));
  if (el) {
    try {
      if (el.matches) {
        return el.matches(selector);
      } else if (el.msMatchesSelector) {
        return el.msMatchesSelector(selector);
      } else if (el.webkitMatchesSelector) {
        return el.webkitMatchesSelector(selector);
      }
    } catch (_2) {
      return false;
    }
  }
  return false;
}
function getParentOrHost(el) {
  return el.host && el !== document && el.host.nodeType ? el.host : el.parentNode;
}
function closest(el, selector, ctx, includeCTX) {
  if (el) {
    ctx = ctx || document;
    do {
      if (selector != null && (selector[0] === ">" ? el.parentNode === ctx && matches(el, selector) : matches(el, selector)) || includeCTX && el === ctx) {
        return el;
      }
      if (el === ctx) break;
    } while (el = getParentOrHost(el));
  }
  return null;
}
var R_SPACE = /\s+/g;
function toggleClass(el, name, state) {
  if (el && name) {
    if (el.classList) {
      el.classList[state ? "add" : "remove"](name);
    } else {
      var className = (" " + el.className + " ").replace(R_SPACE, " ").replace(" " + name + " ", " ");
      el.className = (className + (state ? " " + name : "")).replace(R_SPACE, " ");
    }
  }
}
function css(el, prop, val) {
  var style = el && el.style;
  if (style) {
    if (val === void 0) {
      if (document.defaultView && document.defaultView.getComputedStyle) {
        val = document.defaultView.getComputedStyle(el, "");
      } else if (el.currentStyle) {
        val = el.currentStyle;
      }
      return prop === void 0 ? val : val[prop];
    } else {
      if (!(prop in style) && prop.indexOf("webkit") === -1) {
        prop = "-webkit-" + prop;
      }
      style[prop] = val + (typeof val === "string" ? "" : "px");
    }
  }
}
function matrix(el, selfOnly) {
  var appliedTransforms = "";
  if (typeof el === "string") {
    appliedTransforms = el;
  } else {
    do {
      var transform2 = css(el, "transform");
      if (transform2 && transform2 !== "none") {
        appliedTransforms = transform2 + " " + appliedTransforms;
      }
    } while (!selfOnly && (el = el.parentNode));
  }
  var matrixFn = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return matrixFn && new matrixFn(appliedTransforms);
}
function find(ctx, tagName, iterator2) {
  if (ctx) {
    var list = ctx.getElementsByTagName(tagName), i2 = 0, n = list.length;
    if (iterator2) {
      for (; i2 < n; i2++) {
        iterator2(list[i2], i2);
      }
    }
    return list;
  }
  return [];
}
function getWindowScrollingElement() {
  var scrollingElement = document.scrollingElement;
  if (scrollingElement) {
    return scrollingElement;
  } else {
    return document.documentElement;
  }
}
function getRect(el, relativeToContainingBlock, relativeToNonStaticParent, undoScale, container) {
  if (!el.getBoundingClientRect && el !== window) return;
  var elRect, top, left, bottom, right, height, width;
  if (el !== window && el.parentNode && el !== getWindowScrollingElement()) {
    elRect = el.getBoundingClientRect();
    top = elRect.top;
    left = elRect.left;
    bottom = elRect.bottom;
    right = elRect.right;
    height = elRect.height;
    width = elRect.width;
  } else {
    top = 0;
    left = 0;
    bottom = window.innerHeight;
    right = window.innerWidth;
    height = window.innerHeight;
    width = window.innerWidth;
  }
  if ((relativeToContainingBlock || relativeToNonStaticParent) && el !== window) {
    container = container || el.parentNode;
    if (!IE11OrLess) {
      do {
        if (container && container.getBoundingClientRect && (css(container, "transform") !== "none" || relativeToNonStaticParent && css(container, "position") !== "static")) {
          var containerRect = container.getBoundingClientRect();
          top -= containerRect.top + parseInt(css(container, "border-top-width"));
          left -= containerRect.left + parseInt(css(container, "border-left-width"));
          bottom = top + elRect.height;
          right = left + elRect.width;
          break;
        }
      } while (container = container.parentNode);
    }
  }
  if (undoScale && el !== window) {
    var elMatrix = matrix(container || el), scaleX = elMatrix && elMatrix.a, scaleY = elMatrix && elMatrix.d;
    if (elMatrix) {
      top /= scaleY;
      left /= scaleX;
      width /= scaleX;
      height /= scaleY;
      bottom = top + height;
      right = left + width;
    }
  }
  return {
    top,
    left,
    bottom,
    right,
    width,
    height
  };
}
function isScrolledPast(el, elSide, parentSide) {
  var parent = getParentAutoScrollElement(el, true), elSideVal = getRect(el)[elSide];
  while (parent) {
    var parentSideVal = getRect(parent)[parentSide], visible = void 0;
    {
      visible = elSideVal >= parentSideVal;
    }
    if (!visible) return parent;
    if (parent === getWindowScrollingElement()) break;
    parent = getParentAutoScrollElement(parent, false);
  }
  return false;
}
function getChild(el, childNum, options, includeDragEl) {
  var currentChild = 0, i2 = 0, children = el.children;
  while (i2 < children.length) {
    if (children[i2].style.display !== "none" && children[i2] !== Sortable.ghost && (includeDragEl || children[i2] !== Sortable.dragged) && closest(children[i2], options.draggable, el, false)) {
      if (currentChild === childNum) {
        return children[i2];
      }
      currentChild++;
    }
    i2++;
  }
  return null;
}
function lastChild(el, selector) {
  var last = el.lastElementChild;
  while (last && (last === Sortable.ghost || css(last, "display") === "none" || selector && !matches(last, selector))) {
    last = last.previousElementSibling;
  }
  return last || null;
}
function index(el, selector) {
  var index2 = 0;
  if (!el || !el.parentNode) {
    return -1;
  }
  while (el = el.previousElementSibling) {
    if (el.nodeName.toUpperCase() !== "TEMPLATE" && el !== Sortable.clone && (!selector || matches(el, selector))) {
      index2++;
    }
  }
  return index2;
}
function getRelativeScrollOffset(el) {
  var offsetLeft = 0, offsetTop = 0, winScroller = getWindowScrollingElement();
  if (el) {
    do {
      var elMatrix = matrix(el), scaleX = elMatrix.a, scaleY = elMatrix.d;
      offsetLeft += el.scrollLeft * scaleX;
      offsetTop += el.scrollTop * scaleY;
    } while (el !== winScroller && (el = el.parentNode));
  }
  return [offsetLeft, offsetTop];
}
function indexOfObject(arr, obj) {
  for (var i2 in arr) {
    if (!arr.hasOwnProperty(i2)) continue;
    for (var key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] === arr[i2][key]) return Number(i2);
    }
  }
  return -1;
}
function getParentAutoScrollElement(el, includeSelf) {
  if (!el || !el.getBoundingClientRect) return getWindowScrollingElement();
  var elem = el;
  var gotSelf = false;
  do {
    if (elem.clientWidth < elem.scrollWidth || elem.clientHeight < elem.scrollHeight) {
      var elemCSS = css(elem);
      if (elem.clientWidth < elem.scrollWidth && (elemCSS.overflowX == "auto" || elemCSS.overflowX == "scroll") || elem.clientHeight < elem.scrollHeight && (elemCSS.overflowY == "auto" || elemCSS.overflowY == "scroll")) {
        if (!elem.getBoundingClientRect || elem === document.body) return getWindowScrollingElement();
        if (gotSelf || includeSelf) return elem;
        gotSelf = true;
      }
    }
  } while (elem = elem.parentNode);
  return getWindowScrollingElement();
}
function extend(dst, src) {
  if (dst && src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) {
        dst[key] = src[key];
      }
    }
  }
  return dst;
}
function isRectEqual(rect1, rect2) {
  return Math.round(rect1.top) === Math.round(rect2.top) && Math.round(rect1.left) === Math.round(rect2.left) && Math.round(rect1.height) === Math.round(rect2.height) && Math.round(rect1.width) === Math.round(rect2.width);
}
var _throttleTimeout;
function throttle(callback, ms) {
  return function() {
    if (!_throttleTimeout) {
      var args = arguments, _this = this;
      if (args.length === 1) {
        callback.call(_this, args[0]);
      } else {
        callback.apply(_this, args);
      }
      _throttleTimeout = setTimeout(function() {
        _throttleTimeout = void 0;
      }, ms);
    }
  };
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout);
  _throttleTimeout = void 0;
}
function scrollBy(el, x2, y) {
  el.scrollLeft += x2;
  el.scrollTop += y;
}
function clone(el) {
  var Polymer = window.Polymer;
  var $2 = window.jQuery || window.Zepto;
  if (Polymer && Polymer.dom) {
    return Polymer.dom(el).cloneNode(true);
  } else if ($2) {
    return $2(el).clone(true)[0];
  } else {
    return el.cloneNode(true);
  }
}
function setRect(el, rect) {
  css(el, "position", "absolute");
  css(el, "top", rect.top);
  css(el, "left", rect.left);
  css(el, "width", rect.width);
  css(el, "height", rect.height);
}
function unsetRect(el) {
  css(el, "position", "");
  css(el, "top", "");
  css(el, "left", "");
  css(el, "width", "");
  css(el, "height", "");
}
var expando = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function AnimationStateManager() {
  var animationStates = [], animationCallbackId;
  return {
    captureAnimationState: function captureAnimationState() {
      animationStates = [];
      if (!this.options.animation) return;
      var children = [].slice.call(this.el.children);
      children.forEach(function(child) {
        if (css(child, "display") === "none" || child === Sortable.ghost) return;
        animationStates.push({
          target: child,
          rect: getRect(child)
        });
        var fromRect = _objectSpread2({}, animationStates[animationStates.length - 1].rect);
        if (child.thisAnimationDuration) {
          var childMatrix = matrix(child, true);
          if (childMatrix) {
            fromRect.top -= childMatrix.f;
            fromRect.left -= childMatrix.e;
          }
        }
        child.fromRect = fromRect;
      });
    },
    addAnimationState: function addAnimationState(state) {
      animationStates.push(state);
    },
    removeAnimationState: function removeAnimationState(target) {
      animationStates.splice(indexOfObject(animationStates, {
        target
      }), 1);
    },
    animateAll: function animateAll(callback) {
      var _this = this;
      if (!this.options.animation) {
        clearTimeout(animationCallbackId);
        if (typeof callback === "function") callback();
        return;
      }
      var animating = false, animationTime = 0;
      animationStates.forEach(function(state) {
        var time = 0, target = state.target, fromRect = target.fromRect, toRect = getRect(target), prevFromRect = target.prevFromRect, prevToRect = target.prevToRect, animatingRect = state.rect, targetMatrix = matrix(target, true);
        if (targetMatrix) {
          toRect.top -= targetMatrix.f;
          toRect.left -= targetMatrix.e;
        }
        target.toRect = toRect;
        if (target.thisAnimationDuration) {
          if (isRectEqual(prevFromRect, toRect) && !isRectEqual(fromRect, toRect) && // Make sure animatingRect is on line between toRect & fromRect
          (animatingRect.top - toRect.top) / (animatingRect.left - toRect.left) === (fromRect.top - toRect.top) / (fromRect.left - toRect.left)) {
            time = calculateRealTime(animatingRect, prevFromRect, prevToRect, _this.options);
          }
        }
        if (!isRectEqual(toRect, fromRect)) {
          target.prevFromRect = fromRect;
          target.prevToRect = toRect;
          if (!time) {
            time = _this.options.animation;
          }
          _this.animate(target, animatingRect, toRect, time);
        }
        if (time) {
          animating = true;
          animationTime = Math.max(animationTime, time);
          clearTimeout(target.animationResetTimer);
          target.animationResetTimer = setTimeout(function() {
            target.animationTime = 0;
            target.prevFromRect = null;
            target.fromRect = null;
            target.prevToRect = null;
            target.thisAnimationDuration = null;
          }, time);
          target.thisAnimationDuration = time;
        }
      });
      clearTimeout(animationCallbackId);
      if (!animating) {
        if (typeof callback === "function") callback();
      } else {
        animationCallbackId = setTimeout(function() {
          if (typeof callback === "function") callback();
        }, animationTime);
      }
      animationStates = [];
    },
    animate: function animate(target, currentRect, toRect, duration) {
      if (duration) {
        css(target, "transition", "");
        css(target, "transform", "");
        var elMatrix = matrix(this.el), scaleX = elMatrix && elMatrix.a, scaleY = elMatrix && elMatrix.d, translateX = (currentRect.left - toRect.left) / (scaleX || 1), translateY = (currentRect.top - toRect.top) / (scaleY || 1);
        target.animatingX = !!translateX;
        target.animatingY = !!translateY;
        css(target, "transform", "translate3d(" + translateX + "px," + translateY + "px,0)");
        this.forRepaintDummy = repaint(target);
        css(target, "transition", "transform " + duration + "ms" + (this.options.easing ? " " + this.options.easing : ""));
        css(target, "transform", "translate3d(0,0,0)");
        typeof target.animated === "number" && clearTimeout(target.animated);
        target.animated = setTimeout(function() {
          css(target, "transition", "");
          css(target, "transform", "");
          target.animated = false;
          target.animatingX = false;
          target.animatingY = false;
        }, duration);
      }
    }
  };
}
function repaint(target) {
  return target.offsetWidth;
}
function calculateRealTime(animatingRect, fromRect, toRect, options) {
  return Math.sqrt(Math.pow(fromRect.top - animatingRect.top, 2) + Math.pow(fromRect.left - animatingRect.left, 2)) / Math.sqrt(Math.pow(fromRect.top - toRect.top, 2) + Math.pow(fromRect.left - toRect.left, 2)) * options.animation;
}
var plugins = [];
var defaults = {
  initializeByDefault: true
};
var PluginManager = {
  mount: function mount(plugin) {
    for (var option2 in defaults) {
      if (defaults.hasOwnProperty(option2) && !(option2 in plugin)) {
        plugin[option2] = defaults[option2];
      }
    }
    plugins.forEach(function(p2) {
      if (p2.pluginName === plugin.pluginName) {
        throw "Sortable: Cannot mount plugin ".concat(plugin.pluginName, " more than once");
      }
    });
    plugins.push(plugin);
  },
  pluginEvent: function pluginEvent(eventName, sortable, evt) {
    var _this = this;
    this.eventCanceled = false;
    evt.cancel = function() {
      _this.eventCanceled = true;
    };
    var eventNameGlobal = eventName + "Global";
    plugins.forEach(function(plugin) {
      if (!sortable[plugin.pluginName]) return;
      if (sortable[plugin.pluginName][eventNameGlobal]) {
        sortable[plugin.pluginName][eventNameGlobal](_objectSpread2({
          sortable
        }, evt));
      }
      if (sortable.options[plugin.pluginName] && sortable[plugin.pluginName][eventName]) {
        sortable[plugin.pluginName][eventName](_objectSpread2({
          sortable
        }, evt));
      }
    });
  },
  initializePlugins: function initializePlugins(sortable, el, defaults2, options) {
    plugins.forEach(function(plugin) {
      var pluginName = plugin.pluginName;
      if (!sortable.options[pluginName] && !plugin.initializeByDefault) return;
      var initialized = new plugin(sortable, el, sortable.options);
      initialized.sortable = sortable;
      initialized.options = sortable.options;
      sortable[pluginName] = initialized;
      _extends(defaults2, initialized.defaults);
    });
    for (var option2 in sortable.options) {
      if (!sortable.options.hasOwnProperty(option2)) continue;
      var modified = this.modifyOption(sortable, option2, sortable.options[option2]);
      if (typeof modified !== "undefined") {
        sortable.options[option2] = modified;
      }
    }
  },
  getEventProperties: function getEventProperties(name, sortable) {
    var eventProperties = {};
    plugins.forEach(function(plugin) {
      if (typeof plugin.eventProperties !== "function") return;
      _extends(eventProperties, plugin.eventProperties.call(sortable[plugin.pluginName], name));
    });
    return eventProperties;
  },
  modifyOption: function modifyOption(sortable, name, value) {
    var modifiedValue;
    plugins.forEach(function(plugin) {
      if (!sortable[plugin.pluginName]) return;
      if (plugin.optionListeners && typeof plugin.optionListeners[name] === "function") {
        modifiedValue = plugin.optionListeners[name].call(sortable[plugin.pluginName], value);
      }
    });
    return modifiedValue;
  }
};
function dispatchEvent(_ref) {
  var sortable = _ref.sortable, rootEl2 = _ref.rootEl, name = _ref.name, targetEl = _ref.targetEl, cloneEl2 = _ref.cloneEl, toEl = _ref.toEl, fromEl = _ref.fromEl, oldIndex2 = _ref.oldIndex, newIndex2 = _ref.newIndex, oldDraggableIndex2 = _ref.oldDraggableIndex, newDraggableIndex2 = _ref.newDraggableIndex, originalEvent = _ref.originalEvent, putSortable2 = _ref.putSortable, extraEventProperties = _ref.extraEventProperties;
  sortable = sortable || rootEl2 && rootEl2[expando];
  if (!sortable) return;
  var evt, options = sortable.options, onName = "on" + name.charAt(0).toUpperCase() + name.substr(1);
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent(name, {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent("Event");
    evt.initEvent(name, true, true);
  }
  evt.to = toEl || rootEl2;
  evt.from = fromEl || rootEl2;
  evt.item = targetEl || rootEl2;
  evt.clone = cloneEl2;
  evt.oldIndex = oldIndex2;
  evt.newIndex = newIndex2;
  evt.oldDraggableIndex = oldDraggableIndex2;
  evt.newDraggableIndex = newDraggableIndex2;
  evt.originalEvent = originalEvent;
  evt.pullMode = putSortable2 ? putSortable2.lastPutMode : void 0;
  var allEventProperties = _objectSpread2(_objectSpread2({}, extraEventProperties), PluginManager.getEventProperties(name, sortable));
  for (var option2 in allEventProperties) {
    evt[option2] = allEventProperties[option2];
  }
  if (rootEl2) {
    rootEl2.dispatchEvent(evt);
  }
  if (options[onName]) {
    options[onName].call(sortable, evt);
  }
}
var _excluded = ["evt"];
var pluginEvent2 = function pluginEvent3(eventName, sortable) {
  var _ref = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, originalEvent = _ref.evt, data = _objectWithoutProperties(_ref, _excluded);
  PluginManager.pluginEvent.bind(Sortable)(eventName, sortable, _objectSpread2({
    dragEl,
    parentEl,
    ghostEl,
    rootEl,
    nextEl,
    lastDownEl,
    cloneEl,
    cloneHidden,
    dragStarted: moved,
    putSortable,
    activeSortable: Sortable.active,
    originalEvent,
    oldIndex,
    oldDraggableIndex,
    newIndex,
    newDraggableIndex,
    hideGhostForTarget: _hideGhostForTarget,
    unhideGhostForTarget: _unhideGhostForTarget,
    cloneNowHidden: function cloneNowHidden() {
      cloneHidden = true;
    },
    cloneNowShown: function cloneNowShown() {
      cloneHidden = false;
    },
    dispatchSortableEvent: function dispatchSortableEvent(name) {
      _dispatchEvent({
        sortable,
        name,
        originalEvent
      });
    }
  }, data));
};
function _dispatchEvent(info) {
  dispatchEvent(_objectSpread2({
    putSortable,
    cloneEl,
    targetEl: dragEl,
    rootEl,
    oldIndex,
    oldDraggableIndex,
    newIndex,
    newDraggableIndex
  }, info));
}
var dragEl, parentEl, ghostEl, rootEl, nextEl, lastDownEl, cloneEl, cloneHidden, oldIndex, newIndex, oldDraggableIndex, newDraggableIndex, activeGroup, putSortable, awaitingDragStarted = false, ignoreNextClick = false, sortables = [], tapEvt, touchEvt, lastDx, lastDy, tapDistanceLeft, tapDistanceTop, moved, lastTarget, lastDirection, pastFirstInvertThresh = false, isCircumstantialInvert = false, targetMoveDistance, ghostRelativeParent, ghostRelativeParentInitialScroll = [], _silent = false, savedInputChecked = [];
var documentExists = typeof document !== "undefined", PositionGhostAbsolutely = IOS, CSSFloatProperty = Edge || IE11OrLess ? "cssFloat" : "float", supportDraggable = documentExists && !ChromeForAndroid && !IOS && "draggable" in document.createElement("div"), supportCssPointerEvents = (function() {
  if (!documentExists) return;
  if (IE11OrLess) {
    return false;
  }
  var el = document.createElement("x");
  el.style.cssText = "pointer-events:auto";
  return el.style.pointerEvents === "auto";
})(), _detectDirection = function _detectDirection2(el, options) {
  var elCSS = css(el), elWidth = parseInt(elCSS.width) - parseInt(elCSS.paddingLeft) - parseInt(elCSS.paddingRight) - parseInt(elCSS.borderLeftWidth) - parseInt(elCSS.borderRightWidth), child1 = getChild(el, 0, options), child2 = getChild(el, 1, options), firstChildCSS = child1 && css(child1), secondChildCSS = child2 && css(child2), firstChildWidth = firstChildCSS && parseInt(firstChildCSS.marginLeft) + parseInt(firstChildCSS.marginRight) + getRect(child1).width, secondChildWidth = secondChildCSS && parseInt(secondChildCSS.marginLeft) + parseInt(secondChildCSS.marginRight) + getRect(child2).width;
  if (elCSS.display === "flex") {
    return elCSS.flexDirection === "column" || elCSS.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  }
  if (elCSS.display === "grid") {
    return elCSS.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  }
  if (child1 && firstChildCSS["float"] && firstChildCSS["float"] !== "none") {
    var touchingSideChild2 = firstChildCSS["float"] === "left" ? "left" : "right";
    return child2 && (secondChildCSS.clear === "both" || secondChildCSS.clear === touchingSideChild2) ? "vertical" : "horizontal";
  }
  return child1 && (firstChildCSS.display === "block" || firstChildCSS.display === "flex" || firstChildCSS.display === "table" || firstChildCSS.display === "grid" || firstChildWidth >= elWidth && elCSS[CSSFloatProperty] === "none" || child2 && elCSS[CSSFloatProperty] === "none" && firstChildWidth + secondChildWidth > elWidth) ? "vertical" : "horizontal";
}, _dragElInRowColumn = function _dragElInRowColumn2(dragRect, targetRect, vertical) {
  var dragElS1Opp = vertical ? dragRect.left : dragRect.top, dragElS2Opp = vertical ? dragRect.right : dragRect.bottom, dragElOppLength = vertical ? dragRect.width : dragRect.height, targetS1Opp = vertical ? targetRect.left : targetRect.top, targetS2Opp = vertical ? targetRect.right : targetRect.bottom, targetOppLength = vertical ? targetRect.width : targetRect.height;
  return dragElS1Opp === targetS1Opp || dragElS2Opp === targetS2Opp || dragElS1Opp + dragElOppLength / 2 === targetS1Opp + targetOppLength / 2;
}, _detectNearestEmptySortable = function _detectNearestEmptySortable2(x2, y) {
  var ret;
  sortables.some(function(sortable) {
    var threshold = sortable[expando].options.emptyInsertThreshold;
    if (!threshold || lastChild(sortable)) return;
    var rect = getRect(sortable), insideHorizontally = x2 >= rect.left - threshold && x2 <= rect.right + threshold, insideVertically = y >= rect.top - threshold && y <= rect.bottom + threshold;
    if (insideHorizontally && insideVertically) {
      return ret = sortable;
    }
  });
  return ret;
}, _prepareGroup = function _prepareGroup2(options) {
  function toFn(value, pull) {
    return function(to, from, dragEl2, evt) {
      var sameGroup = to.options.group.name && from.options.group.name && to.options.group.name === from.options.group.name;
      if (value == null && (pull || sameGroup)) {
        return true;
      } else if (value == null || value === false) {
        return false;
      } else if (pull && value === "clone") {
        return value;
      } else if (typeof value === "function") {
        return toFn(value(to, from, dragEl2, evt), pull)(to, from, dragEl2, evt);
      } else {
        var otherGroup = (pull ? to : from).options.group.name;
        return value === true || typeof value === "string" && value === otherGroup || value.join && value.indexOf(otherGroup) > -1;
      }
    };
  }
  var group = {};
  var originalGroup = options.group;
  if (!originalGroup || _typeof(originalGroup) != "object") {
    originalGroup = {
      name: originalGroup
    };
  }
  group.name = originalGroup.name;
  group.checkPull = toFn(originalGroup.pull, true);
  group.checkPut = toFn(originalGroup.put);
  group.revertClone = originalGroup.revertClone;
  options.group = group;
}, _hideGhostForTarget = function _hideGhostForTarget2() {
  if (!supportCssPointerEvents && ghostEl) {
    css(ghostEl, "display", "none");
  }
}, _unhideGhostForTarget = function _unhideGhostForTarget2() {
  if (!supportCssPointerEvents && ghostEl) {
    css(ghostEl, "display", "");
  }
};
if (documentExists) {
  document.addEventListener("click", function(evt) {
    if (ignoreNextClick) {
      evt.preventDefault();
      evt.stopPropagation && evt.stopPropagation();
      evt.stopImmediatePropagation && evt.stopImmediatePropagation();
      ignoreNextClick = false;
      return false;
    }
  }, true);
}
var nearestEmptyInsertDetectEvent = function nearestEmptyInsertDetectEvent2(evt) {
  if (dragEl) {
    evt = evt.touches ? evt.touches[0] : evt;
    var nearest = _detectNearestEmptySortable(evt.clientX, evt.clientY);
    if (nearest) {
      var event = {};
      for (var i2 in evt) {
        if (evt.hasOwnProperty(i2)) {
          event[i2] = evt[i2];
        }
      }
      event.target = event.rootEl = nearest;
      event.preventDefault = void 0;
      event.stopPropagation = void 0;
      nearest[expando]._onDragOver(event);
    }
  }
};
var _checkOutsideTargetEl = function _checkOutsideTargetEl2(evt) {
  if (dragEl) {
    dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
  }
};
function Sortable(el, options) {
  if (!(el && el.nodeType && el.nodeType === 1)) {
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(el));
  }
  this.el = el;
  this.options = options = _extends({}, options);
  el[expando] = this;
  var defaults2 = {
    group: null,
    sort: true,
    disabled: false,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(el.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: false,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: true,
    direction: function direction() {
      return _detectDirection(el, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: true,
    animation: 0,
    easing: null,
    setData: function setData(dataTransfer, dragEl2) {
      dataTransfer.setData("Text", dragEl2.textContent);
    },
    dropBubble: false,
    dragoverBubble: false,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: false,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: false,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: false,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    supportPointer: Sortable.supportPointer !== false && "PointerEvent" in window && !Safari,
    emptyInsertThreshold: 5
  };
  PluginManager.initializePlugins(this, el, defaults2);
  for (var name in defaults2) {
    !(name in options) && (options[name] = defaults2[name]);
  }
  _prepareGroup(options);
  for (var fn in this) {
    if (fn.charAt(0) === "_" && typeof this[fn] === "function") {
      this[fn] = this[fn].bind(this);
    }
  }
  this.nativeDraggable = options.forceFallback ? false : supportDraggable;
  if (this.nativeDraggable) {
    this.options.touchStartThreshold = 1;
  }
  if (options.supportPointer) {
    on(el, "pointerdown", this._onTapStart);
  } else {
    on(el, "mousedown", this._onTapStart);
    on(el, "touchstart", this._onTapStart);
  }
  if (this.nativeDraggable) {
    on(el, "dragover", this);
    on(el, "dragenter", this);
  }
  sortables.push(this.el);
  options.store && options.store.get && this.sort(options.store.get(this) || []);
  _extends(this, AnimationStateManager());
}
Sortable.prototype = /** @lends Sortable.prototype */
{
  constructor: Sortable,
  _isOutsideThisEl: function _isOutsideThisEl(target) {
    if (!this.el.contains(target) && target !== this.el) {
      lastTarget = null;
    }
  },
  _getDirection: function _getDirection(evt, target) {
    return typeof this.options.direction === "function" ? this.options.direction.call(this, evt, target, dragEl) : this.options.direction;
  },
  _onTapStart: function _onTapStart(evt) {
    if (!evt.cancelable) return;
    var _this = this, el = this.el, options = this.options, preventOnFilter = options.preventOnFilter, type = evt.type, touch = evt.touches && evt.touches[0] || evt.pointerType && evt.pointerType === "touch" && evt, target = (touch || evt).target, originalTarget = evt.target.shadowRoot && (evt.path && evt.path[0] || evt.composedPath && evt.composedPath()[0]) || target, filter2 = options.filter;
    _saveInputCheckedState(el);
    if (dragEl) {
      return;
    }
    if (/mousedown|pointerdown/.test(type) && evt.button !== 0 || options.disabled) {
      return;
    }
    if (originalTarget.isContentEditable) {
      return;
    }
    if (!this.nativeDraggable && Safari && target && target.tagName.toUpperCase() === "SELECT") {
      return;
    }
    target = closest(target, options.draggable, el, false);
    if (target && target.animated) {
      return;
    }
    if (lastDownEl === target) {
      return;
    }
    oldIndex = index(target);
    oldDraggableIndex = index(target, options.draggable);
    if (typeof filter2 === "function") {
      if (filter2.call(this, evt, target, this)) {
        _dispatchEvent({
          sortable: _this,
          rootEl: originalTarget,
          name: "filter",
          targetEl: target,
          toEl: el,
          fromEl: el
        });
        pluginEvent2("filter", _this, {
          evt
        });
        preventOnFilter && evt.cancelable && evt.preventDefault();
        return;
      }
    } else if (filter2) {
      filter2 = filter2.split(",").some(function(criteria) {
        criteria = closest(originalTarget, criteria.trim(), el, false);
        if (criteria) {
          _dispatchEvent({
            sortable: _this,
            rootEl: criteria,
            name: "filter",
            targetEl: target,
            fromEl: el,
            toEl: el
          });
          pluginEvent2("filter", _this, {
            evt
          });
          return true;
        }
      });
      if (filter2) {
        preventOnFilter && evt.cancelable && evt.preventDefault();
        return;
      }
    }
    if (options.handle && !closest(originalTarget, options.handle, el, false)) {
      return;
    }
    this._prepareDragStart(evt, touch, target);
  },
  _prepareDragStart: function _prepareDragStart(evt, touch, target) {
    var _this = this, el = _this.el, options = _this.options, ownerDocument = el.ownerDocument, dragStartFn;
    if (target && !dragEl && target.parentNode === el) {
      var dragRect = getRect(target);
      rootEl = el;
      dragEl = target;
      parentEl = dragEl.parentNode;
      nextEl = dragEl.nextSibling;
      lastDownEl = target;
      activeGroup = options.group;
      Sortable.dragged = dragEl;
      tapEvt = {
        target: dragEl,
        clientX: (touch || evt).clientX,
        clientY: (touch || evt).clientY
      };
      tapDistanceLeft = tapEvt.clientX - dragRect.left;
      tapDistanceTop = tapEvt.clientY - dragRect.top;
      this._lastX = (touch || evt).clientX;
      this._lastY = (touch || evt).clientY;
      dragEl.style["will-change"] = "all";
      dragStartFn = function dragStartFn2() {
        pluginEvent2("delayEnded", _this, {
          evt
        });
        if (Sortable.eventCanceled) {
          _this._onDrop();
          return;
        }
        _this._disableDelayedDragEvents();
        if (!FireFox && _this.nativeDraggable) {
          dragEl.draggable = true;
        }
        _this._triggerDragStart(evt, touch);
        _dispatchEvent({
          sortable: _this,
          name: "choose",
          originalEvent: evt
        });
        toggleClass(dragEl, options.chosenClass, true);
      };
      options.ignore.split(",").forEach(function(criteria) {
        find(dragEl, criteria.trim(), _disableDraggable);
      });
      on(ownerDocument, "dragover", nearestEmptyInsertDetectEvent);
      on(ownerDocument, "mousemove", nearestEmptyInsertDetectEvent);
      on(ownerDocument, "touchmove", nearestEmptyInsertDetectEvent);
      on(ownerDocument, "mouseup", _this._onDrop);
      on(ownerDocument, "touchend", _this._onDrop);
      on(ownerDocument, "touchcancel", _this._onDrop);
      if (FireFox && this.nativeDraggable) {
        this.options.touchStartThreshold = 4;
        dragEl.draggable = true;
      }
      pluginEvent2("delayStart", this, {
        evt
      });
      if (options.delay && (!options.delayOnTouchOnly || touch) && (!this.nativeDraggable || !(Edge || IE11OrLess))) {
        if (Sortable.eventCanceled) {
          this._onDrop();
          return;
        }
        on(ownerDocument, "mouseup", _this._disableDelayedDrag);
        on(ownerDocument, "touchend", _this._disableDelayedDrag);
        on(ownerDocument, "touchcancel", _this._disableDelayedDrag);
        on(ownerDocument, "mousemove", _this._delayedDragTouchMoveHandler);
        on(ownerDocument, "touchmove", _this._delayedDragTouchMoveHandler);
        options.supportPointer && on(ownerDocument, "pointermove", _this._delayedDragTouchMoveHandler);
        _this._dragStartTimer = setTimeout(dragStartFn, options.delay);
      } else {
        dragStartFn();
      }
    }
  },
  _delayedDragTouchMoveHandler: function _delayedDragTouchMoveHandler(e2) {
    var touch = e2.touches ? e2.touches[0] : e2;
    if (Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1))) {
      this._disableDelayedDrag();
    }
  },
  _disableDelayedDrag: function _disableDelayedDrag() {
    dragEl && _disableDraggable(dragEl);
    clearTimeout(this._dragStartTimer);
    this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function _disableDelayedDragEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, "mouseup", this._disableDelayedDrag);
    off(ownerDocument, "touchend", this._disableDelayedDrag);
    off(ownerDocument, "touchcancel", this._disableDelayedDrag);
    off(ownerDocument, "mousemove", this._delayedDragTouchMoveHandler);
    off(ownerDocument, "touchmove", this._delayedDragTouchMoveHandler);
    off(ownerDocument, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function _triggerDragStart(evt, touch) {
    touch = touch || evt.pointerType == "touch" && evt;
    if (!this.nativeDraggable || touch) {
      if (this.options.supportPointer) {
        on(document, "pointermove", this._onTouchMove);
      } else if (touch) {
        on(document, "touchmove", this._onTouchMove);
      } else {
        on(document, "mousemove", this._onTouchMove);
      }
    } else {
      on(dragEl, "dragend", this);
      on(rootEl, "dragstart", this._onDragStart);
    }
    try {
      if (document.selection) {
        _nextTick(function() {
          document.selection.empty();
        });
      } else {
        window.getSelection().removeAllRanges();
      }
    } catch (err) {
    }
  },
  _dragStarted: function _dragStarted(fallback, evt) {
    awaitingDragStarted = false;
    if (rootEl && dragEl) {
      pluginEvent2("dragStarted", this, {
        evt
      });
      if (this.nativeDraggable) {
        on(document, "dragover", _checkOutsideTargetEl);
      }
      var options = this.options;
      !fallback && toggleClass(dragEl, options.dragClass, false);
      toggleClass(dragEl, options.ghostClass, true);
      Sortable.active = this;
      fallback && this._appendGhost();
      _dispatchEvent({
        sortable: this,
        name: "start",
        originalEvent: evt
      });
    } else {
      this._nulling();
    }
  },
  _emulateDragOver: function _emulateDragOver() {
    if (touchEvt) {
      this._lastX = touchEvt.clientX;
      this._lastY = touchEvt.clientY;
      _hideGhostForTarget();
      var target = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
      var parent = target;
      while (target && target.shadowRoot) {
        target = target.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY);
        if (target === parent) break;
        parent = target;
      }
      dragEl.parentNode[expando]._isOutsideThisEl(target);
      if (parent) {
        do {
          if (parent[expando]) {
            var inserted = void 0;
            inserted = parent[expando]._onDragOver({
              clientX: touchEvt.clientX,
              clientY: touchEvt.clientY,
              target,
              rootEl: parent
            });
            if (inserted && !this.options.dragoverBubble) {
              break;
            }
          }
          target = parent;
        } while (parent = parent.parentNode);
      }
      _unhideGhostForTarget();
    }
  },
  _onTouchMove: function _onTouchMove(evt) {
    if (tapEvt) {
      var options = this.options, fallbackTolerance = options.fallbackTolerance, fallbackOffset = options.fallbackOffset, touch = evt.touches ? evt.touches[0] : evt, ghostMatrix = ghostEl && matrix(ghostEl, true), scaleX = ghostEl && ghostMatrix && ghostMatrix.a, scaleY = ghostEl && ghostMatrix && ghostMatrix.d, relativeScrollOffset = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent), dx = (touch.clientX - tapEvt.clientX + fallbackOffset.x) / (scaleX || 1) + (relativeScrollOffset ? relativeScrollOffset[0] - ghostRelativeParentInitialScroll[0] : 0) / (scaleX || 1), dy = (touch.clientY - tapEvt.clientY + fallbackOffset.y) / (scaleY || 1) + (relativeScrollOffset ? relativeScrollOffset[1] - ghostRelativeParentInitialScroll[1] : 0) / (scaleY || 1);
      if (!Sortable.active && !awaitingDragStarted) {
        if (fallbackTolerance && Math.max(Math.abs(touch.clientX - this._lastX), Math.abs(touch.clientY - this._lastY)) < fallbackTolerance) {
          return;
        }
        this._onDragStart(evt, true);
      }
      if (ghostEl) {
        if (ghostMatrix) {
          ghostMatrix.e += dx - (lastDx || 0);
          ghostMatrix.f += dy - (lastDy || 0);
        } else {
          ghostMatrix = {
            a: 1,
            b: 0,
            c: 0,
            d: 1,
            e: dx,
            f: dy
          };
        }
        var cssMatrix = "matrix(".concat(ghostMatrix.a, ",").concat(ghostMatrix.b, ",").concat(ghostMatrix.c, ",").concat(ghostMatrix.d, ",").concat(ghostMatrix.e, ",").concat(ghostMatrix.f, ")");
        css(ghostEl, "webkitTransform", cssMatrix);
        css(ghostEl, "mozTransform", cssMatrix);
        css(ghostEl, "msTransform", cssMatrix);
        css(ghostEl, "transform", cssMatrix);
        lastDx = dx;
        lastDy = dy;
        touchEvt = touch;
      }
      evt.cancelable && evt.preventDefault();
    }
  },
  _appendGhost: function _appendGhost() {
    if (!ghostEl) {
      var container = this.options.fallbackOnBody ? document.body : rootEl, rect = getRect(dragEl, true, PositionGhostAbsolutely, true, container), options = this.options;
      if (PositionGhostAbsolutely) {
        ghostRelativeParent = container;
        while (css(ghostRelativeParent, "position") === "static" && css(ghostRelativeParent, "transform") === "none" && ghostRelativeParent !== document) {
          ghostRelativeParent = ghostRelativeParent.parentNode;
        }
        if (ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement) {
          if (ghostRelativeParent === document) ghostRelativeParent = getWindowScrollingElement();
          rect.top += ghostRelativeParent.scrollTop;
          rect.left += ghostRelativeParent.scrollLeft;
        } else {
          ghostRelativeParent = getWindowScrollingElement();
        }
        ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent);
      }
      ghostEl = dragEl.cloneNode(true);
      toggleClass(ghostEl, options.ghostClass, false);
      toggleClass(ghostEl, options.fallbackClass, true);
      toggleClass(ghostEl, options.dragClass, true);
      css(ghostEl, "transition", "");
      css(ghostEl, "transform", "");
      css(ghostEl, "box-sizing", "border-box");
      css(ghostEl, "margin", 0);
      css(ghostEl, "top", rect.top);
      css(ghostEl, "left", rect.left);
      css(ghostEl, "width", rect.width);
      css(ghostEl, "height", rect.height);
      css(ghostEl, "opacity", "0.8");
      css(ghostEl, "position", PositionGhostAbsolutely ? "absolute" : "fixed");
      css(ghostEl, "zIndex", "100000");
      css(ghostEl, "pointerEvents", "none");
      Sortable.ghost = ghostEl;
      container.appendChild(ghostEl);
      css(ghostEl, "transform-origin", tapDistanceLeft / parseInt(ghostEl.style.width) * 100 + "% " + tapDistanceTop / parseInt(ghostEl.style.height) * 100 + "%");
    }
  },
  _onDragStart: function _onDragStart(evt, fallback) {
    var _this = this;
    var dataTransfer = evt.dataTransfer;
    var options = _this.options;
    pluginEvent2("dragStart", this, {
      evt
    });
    if (Sortable.eventCanceled) {
      this._onDrop();
      return;
    }
    pluginEvent2("setupClone", this);
    if (!Sortable.eventCanceled) {
      cloneEl = clone(dragEl);
      cloneEl.draggable = false;
      cloneEl.style["will-change"] = "";
      this._hideClone();
      toggleClass(cloneEl, this.options.chosenClass, false);
      Sortable.clone = cloneEl;
    }
    _this.cloneId = _nextTick(function() {
      pluginEvent2("clone", _this);
      if (Sortable.eventCanceled) return;
      if (!_this.options.removeCloneOnHide) {
        rootEl.insertBefore(cloneEl, dragEl);
      }
      _this._hideClone();
      _dispatchEvent({
        sortable: _this,
        name: "clone"
      });
    });
    !fallback && toggleClass(dragEl, options.dragClass, true);
    if (fallback) {
      ignoreNextClick = true;
      _this._loopId = setInterval(_this._emulateDragOver, 50);
    } else {
      off(document, "mouseup", _this._onDrop);
      off(document, "touchend", _this._onDrop);
      off(document, "touchcancel", _this._onDrop);
      if (dataTransfer) {
        dataTransfer.effectAllowed = "move";
        options.setData && options.setData.call(_this, dataTransfer, dragEl);
      }
      on(document, "drop", _this);
      css(dragEl, "transform", "translateZ(0)");
    }
    awaitingDragStarted = true;
    _this._dragStartId = _nextTick(_this._dragStarted.bind(_this, fallback, evt));
    on(document, "selectstart", _this);
    moved = true;
    if (Safari) {
      css(document.body, "user-select", "none");
    }
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function _onDragOver(evt) {
    var el = this.el, target = evt.target, dragRect, targetRect, revert, options = this.options, group = options.group, activeSortable = Sortable.active, isOwner = activeGroup === group, canSort = options.sort, fromSortable = putSortable || activeSortable, vertical, _this = this, completedFired = false;
    if (_silent) return;
    function dragOverEvent(name, extra) {
      pluginEvent2(name, _this, _objectSpread2({
        evt,
        isOwner,
        axis: vertical ? "vertical" : "horizontal",
        revert,
        dragRect,
        targetRect,
        canSort,
        fromSortable,
        target,
        completed,
        onMove: function onMove(target2, after2) {
          return _onMove(rootEl, el, dragEl, dragRect, target2, getRect(target2), evt, after2);
        },
        changed
      }, extra));
    }
    function capture() {
      dragOverEvent("dragOverAnimationCapture");
      _this.captureAnimationState();
      if (_this !== fromSortable) {
        fromSortable.captureAnimationState();
      }
    }
    function completed(insertion) {
      dragOverEvent("dragOverCompleted", {
        insertion
      });
      if (insertion) {
        if (isOwner) {
          activeSortable._hideClone();
        } else {
          activeSortable._showClone(_this);
        }
        if (_this !== fromSortable) {
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : activeSortable.options.ghostClass, false);
          toggleClass(dragEl, options.ghostClass, true);
        }
        if (putSortable !== _this && _this !== Sortable.active) {
          putSortable = _this;
        } else if (_this === Sortable.active && putSortable) {
          putSortable = null;
        }
        if (fromSortable === _this) {
          _this._ignoreWhileAnimating = target;
        }
        _this.animateAll(function() {
          dragOverEvent("dragOverAnimationComplete");
          _this._ignoreWhileAnimating = null;
        });
        if (_this !== fromSortable) {
          fromSortable.animateAll();
          fromSortable._ignoreWhileAnimating = null;
        }
      }
      if (target === dragEl && !dragEl.animated || target === el && !target.animated) {
        lastTarget = null;
      }
      if (!options.dragoverBubble && !evt.rootEl && target !== document) {
        dragEl.parentNode[expando]._isOutsideThisEl(evt.target);
        !insertion && nearestEmptyInsertDetectEvent(evt);
      }
      !options.dragoverBubble && evt.stopPropagation && evt.stopPropagation();
      return completedFired = true;
    }
    function changed() {
      newIndex = index(dragEl);
      newDraggableIndex = index(dragEl, options.draggable);
      _dispatchEvent({
        sortable: _this,
        name: "change",
        toEl: el,
        newIndex,
        newDraggableIndex,
        originalEvent: evt
      });
    }
    if (evt.preventDefault !== void 0) {
      evt.cancelable && evt.preventDefault();
    }
    target = closest(target, options.draggable, el, true);
    dragOverEvent("dragOver");
    if (Sortable.eventCanceled) return completedFired;
    if (dragEl.contains(evt.target) || target.animated && target.animatingX && target.animatingY || _this._ignoreWhileAnimating === target) {
      return completed(false);
    }
    ignoreNextClick = false;
    if (activeSortable && !options.disabled && (isOwner ? canSort || (revert = parentEl !== rootEl) : putSortable === this || (this.lastPutMode = activeGroup.checkPull(this, activeSortable, dragEl, evt)) && group.checkPut(this, activeSortable, dragEl, evt))) {
      vertical = this._getDirection(evt, target) === "vertical";
      dragRect = getRect(dragEl);
      dragOverEvent("dragOverValid");
      if (Sortable.eventCanceled) return completedFired;
      if (revert) {
        parentEl = rootEl;
        capture();
        this._hideClone();
        dragOverEvent("revert");
        if (!Sortable.eventCanceled) {
          if (nextEl) {
            rootEl.insertBefore(dragEl, nextEl);
          } else {
            rootEl.appendChild(dragEl);
          }
        }
        return completed(true);
      }
      var elLastChild = lastChild(el, options.draggable);
      if (!elLastChild || _ghostIsLast(evt, vertical, this) && !elLastChild.animated) {
        if (elLastChild === dragEl) {
          return completed(false);
        }
        if (elLastChild && el === evt.target) {
          target = elLastChild;
        }
        if (target) {
          targetRect = getRect(target);
        }
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, !!target) !== false) {
          capture();
          el.appendChild(dragEl);
          parentEl = el;
          changed();
          return completed(true);
        }
      } else if (elLastChild && _ghostIsFirst(evt, vertical, this)) {
        var firstChild = getChild(el, 0, options, true);
        if (firstChild === dragEl) {
          return completed(false);
        }
        target = firstChild;
        targetRect = getRect(target);
        if (_onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, false) !== false) {
          capture();
          el.insertBefore(dragEl, firstChild);
          parentEl = el;
          changed();
          return completed(true);
        }
      } else if (target.parentNode === el) {
        targetRect = getRect(target);
        var direction = 0, targetBeforeFirstSwap, differentLevel = dragEl.parentNode !== el, differentRowCol = !_dragElInRowColumn(dragEl.animated && dragEl.toRect || dragRect, target.animated && target.toRect || targetRect, vertical), side1 = vertical ? "top" : "left", scrolledPastTop = isScrolledPast(target, "top", "top") || isScrolledPast(dragEl, "top", "top"), scrollBefore = scrolledPastTop ? scrolledPastTop.scrollTop : void 0;
        if (lastTarget !== target) {
          targetBeforeFirstSwap = targetRect[side1];
          pastFirstInvertThresh = false;
          isCircumstantialInvert = !differentRowCol && options.invertSwap || differentLevel;
        }
        direction = _getSwapDirection(evt, target, targetRect, vertical, differentRowCol ? 1 : options.swapThreshold, options.invertedSwapThreshold == null ? options.swapThreshold : options.invertedSwapThreshold, isCircumstantialInvert, lastTarget === target);
        var sibling;
        if (direction !== 0) {
          var dragIndex = index(dragEl);
          do {
            dragIndex -= direction;
            sibling = parentEl.children[dragIndex];
          } while (sibling && (css(sibling, "display") === "none" || sibling === ghostEl));
        }
        if (direction === 0 || sibling === target) {
          return completed(false);
        }
        lastTarget = target;
        lastDirection = direction;
        var nextSibling = target.nextElementSibling, after = false;
        after = direction === 1;
        var moveVector = _onMove(rootEl, el, dragEl, dragRect, target, targetRect, evt, after);
        if (moveVector !== false) {
          if (moveVector === 1 || moveVector === -1) {
            after = moveVector === 1;
          }
          _silent = true;
          setTimeout(_unsilent, 30);
          capture();
          if (after && !nextSibling) {
            el.appendChild(dragEl);
          } else {
            target.parentNode.insertBefore(dragEl, after ? nextSibling : target);
          }
          if (scrolledPastTop) {
            scrollBy(scrolledPastTop, 0, scrollBefore - scrolledPastTop.scrollTop);
          }
          parentEl = dragEl.parentNode;
          if (targetBeforeFirstSwap !== void 0 && !isCircumstantialInvert) {
            targetMoveDistance = Math.abs(targetBeforeFirstSwap - getRect(target)[side1]);
          }
          changed();
          return completed(true);
        }
      }
      if (el.contains(dragEl)) {
        return completed(false);
      }
    }
    return false;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function _offMoveEvents() {
    off(document, "mousemove", this._onTouchMove);
    off(document, "touchmove", this._onTouchMove);
    off(document, "pointermove", this._onTouchMove);
    off(document, "dragover", nearestEmptyInsertDetectEvent);
    off(document, "mousemove", nearestEmptyInsertDetectEvent);
    off(document, "touchmove", nearestEmptyInsertDetectEvent);
  },
  _offUpEvents: function _offUpEvents() {
    var ownerDocument = this.el.ownerDocument;
    off(ownerDocument, "mouseup", this._onDrop);
    off(ownerDocument, "touchend", this._onDrop);
    off(ownerDocument, "pointerup", this._onDrop);
    off(ownerDocument, "touchcancel", this._onDrop);
    off(document, "selectstart", this);
  },
  _onDrop: function _onDrop(evt) {
    var el = this.el, options = this.options;
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    pluginEvent2("drop", this, {
      evt
    });
    parentEl = dragEl && dragEl.parentNode;
    newIndex = index(dragEl);
    newDraggableIndex = index(dragEl, options.draggable);
    if (Sortable.eventCanceled) {
      this._nulling();
      return;
    }
    awaitingDragStarted = false;
    isCircumstantialInvert = false;
    pastFirstInvertThresh = false;
    clearInterval(this._loopId);
    clearTimeout(this._dragStartTimer);
    _cancelNextTick(this.cloneId);
    _cancelNextTick(this._dragStartId);
    if (this.nativeDraggable) {
      off(document, "drop", this);
      off(el, "dragstart", this._onDragStart);
    }
    this._offMoveEvents();
    this._offUpEvents();
    if (Safari) {
      css(document.body, "user-select", "");
    }
    css(dragEl, "transform", "");
    if (evt) {
      if (moved) {
        evt.cancelable && evt.preventDefault();
        !options.dropBubble && evt.stopPropagation();
      }
      ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl);
      if (rootEl === parentEl || putSortable && putSortable.lastPutMode !== "clone") {
        cloneEl && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl);
      }
      if (dragEl) {
        if (this.nativeDraggable) {
          off(dragEl, "dragend", this);
        }
        _disableDraggable(dragEl);
        dragEl.style["will-change"] = "";
        if (moved && !awaitingDragStarted) {
          toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, false);
        }
        toggleClass(dragEl, this.options.chosenClass, false);
        _dispatchEvent({
          sortable: this,
          name: "unchoose",
          toEl: parentEl,
          newIndex: null,
          newDraggableIndex: null,
          originalEvent: evt
        });
        if (rootEl !== parentEl) {
          if (newIndex >= 0) {
            _dispatchEvent({
              rootEl: parentEl,
              name: "add",
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });
            _dispatchEvent({
              sortable: this,
              name: "remove",
              toEl: parentEl,
              originalEvent: evt
            });
            _dispatchEvent({
              rootEl: parentEl,
              name: "sort",
              toEl: parentEl,
              fromEl: rootEl,
              originalEvent: evt
            });
            _dispatchEvent({
              sortable: this,
              name: "sort",
              toEl: parentEl,
              originalEvent: evt
            });
          }
          putSortable && putSortable.save();
        } else {
          if (newIndex !== oldIndex) {
            if (newIndex >= 0) {
              _dispatchEvent({
                sortable: this,
                name: "update",
                toEl: parentEl,
                originalEvent: evt
              });
              _dispatchEvent({
                sortable: this,
                name: "sort",
                toEl: parentEl,
                originalEvent: evt
              });
            }
          }
        }
        if (Sortable.active) {
          if (newIndex == null || newIndex === -1) {
            newIndex = oldIndex;
            newDraggableIndex = oldDraggableIndex;
          }
          _dispatchEvent({
            sortable: this,
            name: "end",
            toEl: parentEl,
            originalEvent: evt
          });
          this.save();
        }
      }
    }
    this._nulling();
  },
  _nulling: function _nulling() {
    pluginEvent2("nulling", this);
    rootEl = dragEl = parentEl = ghostEl = nextEl = cloneEl = lastDownEl = cloneHidden = tapEvt = touchEvt = moved = newIndex = newDraggableIndex = oldIndex = oldDraggableIndex = lastTarget = lastDirection = putSortable = activeGroup = Sortable.dragged = Sortable.ghost = Sortable.clone = Sortable.active = null;
    savedInputChecked.forEach(function(el) {
      el.checked = true;
    });
    savedInputChecked.length = lastDx = lastDy = 0;
  },
  handleEvent: function handleEvent(evt) {
    switch (evt.type) {
      case "drop":
      case "dragend":
        this._onDrop(evt);
        break;
      case "dragenter":
      case "dragover":
        if (dragEl) {
          this._onDragOver(evt);
          _globalDragOver(evt);
        }
        break;
      case "selectstart":
        evt.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function toArray2() {
    var order = [], el, children = this.el.children, i2 = 0, n = children.length, options = this.options;
    for (; i2 < n; i2++) {
      el = children[i2];
      if (closest(el, options.draggable, this.el, false)) {
        order.push(el.getAttribute(options.dataIdAttr) || _generateId(el));
      }
    }
    return order;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function sort(order, useAnimation) {
    var items = {}, rootEl2 = this.el;
    this.toArray().forEach(function(id, i2) {
      var el = rootEl2.children[i2];
      if (closest(el, this.options.draggable, rootEl2, false)) {
        items[id] = el;
      }
    }, this);
    useAnimation && this.captureAnimationState();
    order.forEach(function(id) {
      if (items[id]) {
        rootEl2.removeChild(items[id]);
        rootEl2.appendChild(items[id]);
      }
    });
    useAnimation && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function save() {
    var store = this.options.store;
    store && store.set && store.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function closest$1(el, selector) {
    return closest(el, selector || this.options.draggable, this.el, false);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function option(name, value) {
    var options = this.options;
    if (value === void 0) {
      return options[name];
    } else {
      var modifiedValue = PluginManager.modifyOption(this, name, value);
      if (typeof modifiedValue !== "undefined") {
        options[name] = modifiedValue;
      } else {
        options[name] = value;
      }
      if (name === "group") {
        _prepareGroup(options);
      }
    }
  },
  /**
   * Destroy
   */
  destroy: function destroy() {
    pluginEvent2("destroy", this);
    var el = this.el;
    el[expando] = null;
    off(el, "mousedown", this._onTapStart);
    off(el, "touchstart", this._onTapStart);
    off(el, "pointerdown", this._onTapStart);
    if (this.nativeDraggable) {
      off(el, "dragover", this);
      off(el, "dragenter", this);
    }
    Array.prototype.forEach.call(el.querySelectorAll("[draggable]"), function(el2) {
      el2.removeAttribute("draggable");
    });
    this._onDrop();
    this._disableDelayedDragEvents();
    sortables.splice(sortables.indexOf(this.el), 1);
    this.el = el = null;
  },
  _hideClone: function _hideClone() {
    if (!cloneHidden) {
      pluginEvent2("hideClone", this);
      if (Sortable.eventCanceled) return;
      css(cloneEl, "display", "none");
      if (this.options.removeCloneOnHide && cloneEl.parentNode) {
        cloneEl.parentNode.removeChild(cloneEl);
      }
      cloneHidden = true;
    }
  },
  _showClone: function _showClone(putSortable2) {
    if (putSortable2.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (cloneHidden) {
      pluginEvent2("showClone", this);
      if (Sortable.eventCanceled) return;
      if (dragEl.parentNode == rootEl && !this.options.group.revertClone) {
        rootEl.insertBefore(cloneEl, dragEl);
      } else if (nextEl) {
        rootEl.insertBefore(cloneEl, nextEl);
      } else {
        rootEl.appendChild(cloneEl);
      }
      if (this.options.group.revertClone) {
        this.animate(dragEl, cloneEl);
      }
      css(cloneEl, "display", "");
      cloneHidden = false;
    }
  }
};
function _globalDragOver(evt) {
  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = "move";
  }
  evt.cancelable && evt.preventDefault();
}
function _onMove(fromEl, toEl, dragEl2, dragRect, targetEl, targetRect, originalEvent, willInsertAfter) {
  var evt, sortable = fromEl[expando], onMoveFn = sortable.options.onMove, retVal;
  if (window.CustomEvent && !IE11OrLess && !Edge) {
    evt = new CustomEvent("move", {
      bubbles: true,
      cancelable: true
    });
  } else {
    evt = document.createEvent("Event");
    evt.initEvent("move", true, true);
  }
  evt.to = toEl;
  evt.from = fromEl;
  evt.dragged = dragEl2;
  evt.draggedRect = dragRect;
  evt.related = targetEl || toEl;
  evt.relatedRect = targetRect || getRect(toEl);
  evt.willInsertAfter = willInsertAfter;
  evt.originalEvent = originalEvent;
  fromEl.dispatchEvent(evt);
  if (onMoveFn) {
    retVal = onMoveFn.call(sortable, evt, originalEvent);
  }
  return retVal;
}
function _disableDraggable(el) {
  el.draggable = false;
}
function _unsilent() {
  _silent = false;
}
function _ghostIsFirst(evt, vertical, sortable) {
  var rect = getRect(getChild(sortable.el, 0, sortable.options, true));
  var spacer = 10;
  return vertical ? evt.clientX < rect.left - spacer || evt.clientY < rect.top && evt.clientX < rect.right : evt.clientY < rect.top - spacer || evt.clientY < rect.bottom && evt.clientX < rect.left;
}
function _ghostIsLast(evt, vertical, sortable) {
  var rect = getRect(lastChild(sortable.el, sortable.options.draggable));
  var spacer = 10;
  return vertical ? evt.clientX > rect.right + spacer || evt.clientX <= rect.right && evt.clientY > rect.bottom && evt.clientX >= rect.left : evt.clientX > rect.right && evt.clientY > rect.top || evt.clientX <= rect.right && evt.clientY > rect.bottom + spacer;
}
function _getSwapDirection(evt, target, targetRect, vertical, swapThreshold, invertedSwapThreshold, invertSwap, isLastTarget) {
  var mouseOnAxis = vertical ? evt.clientY : evt.clientX, targetLength = vertical ? targetRect.height : targetRect.width, targetS1 = vertical ? targetRect.top : targetRect.left, targetS2 = vertical ? targetRect.bottom : targetRect.right, invert = false;
  if (!invertSwap) {
    if (isLastTarget && targetMoveDistance < targetLength * swapThreshold) {
      if (!pastFirstInvertThresh && (lastDirection === 1 ? mouseOnAxis > targetS1 + targetLength * invertedSwapThreshold / 2 : mouseOnAxis < targetS2 - targetLength * invertedSwapThreshold / 2)) {
        pastFirstInvertThresh = true;
      }
      if (!pastFirstInvertThresh) {
        if (lastDirection === 1 ? mouseOnAxis < targetS1 + targetMoveDistance : mouseOnAxis > targetS2 - targetMoveDistance) {
          return -lastDirection;
        }
      } else {
        invert = true;
      }
    } else {
      if (mouseOnAxis > targetS1 + targetLength * (1 - swapThreshold) / 2 && mouseOnAxis < targetS2 - targetLength * (1 - swapThreshold) / 2) {
        return _getInsertDirection(target);
      }
    }
  }
  invert = invert || invertSwap;
  if (invert) {
    if (mouseOnAxis < targetS1 + targetLength * invertedSwapThreshold / 2 || mouseOnAxis > targetS2 - targetLength * invertedSwapThreshold / 2) {
      return mouseOnAxis > targetS1 + targetLength / 2 ? 1 : -1;
    }
  }
  return 0;
}
function _getInsertDirection(target) {
  if (index(dragEl) < index(target)) {
    return 1;
  } else {
    return -1;
  }
}
function _generateId(el) {
  var str = el.tagName + el.className + el.src + el.href + el.textContent, i2 = str.length, sum = 0;
  while (i2--) {
    sum += str.charCodeAt(i2);
  }
  return sum.toString(36);
}
function _saveInputCheckedState(root) {
  savedInputChecked.length = 0;
  var inputs = root.getElementsByTagName("input");
  var idx = inputs.length;
  while (idx--) {
    var el = inputs[idx];
    el.checked && savedInputChecked.push(el);
  }
}
function _nextTick(fn) {
  return setTimeout(fn, 0);
}
function _cancelNextTick(id) {
  return clearTimeout(id);
}
if (documentExists) {
  on(document, "touchmove", function(evt) {
    if ((Sortable.active || awaitingDragStarted) && evt.cancelable) {
      evt.preventDefault();
    }
  });
}
Sortable.utils = {
  on,
  off,
  css,
  find,
  is: function is(el, selector) {
    return !!closest(el, selector, el, false);
  },
  extend,
  throttle,
  closest,
  toggleClass,
  clone,
  index,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild
};
Sortable.get = function(element) {
  return element[expando];
};
Sortable.mount = function() {
  for (var _len = arguments.length, plugins2 = new Array(_len), _key = 0; _key < _len; _key++) {
    plugins2[_key] = arguments[_key];
  }
  if (plugins2[0].constructor === Array) plugins2 = plugins2[0];
  plugins2.forEach(function(plugin) {
    if (!plugin.prototype || !plugin.prototype.constructor) {
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(plugin));
    }
    if (plugin.utils) Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), plugin.utils);
    PluginManager.mount(plugin);
  });
};
Sortable.create = function(el, options) {
  return new Sortable(el, options);
};
Sortable.version = version;
var autoScrolls = [], scrollEl, scrollRootEl, scrolling = false, lastAutoScrollX, lastAutoScrollY, touchEvt$1, pointerElemChangedInterval;
function AutoScrollPlugin() {
  function AutoScroll() {
    this.defaults = {
      scroll: true,
      forceAutoScrollFallback: false,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: true
    };
    for (var fn in this) {
      if (fn.charAt(0) === "_" && typeof this[fn] === "function") {
        this[fn] = this[fn].bind(this);
      }
    }
  }
  AutoScroll.prototype = {
    dragStarted: function dragStarted2(_ref) {
      var originalEvent = _ref.originalEvent;
      if (this.sortable.nativeDraggable) {
        on(document, "dragover", this._handleAutoScroll);
      } else {
        if (this.options.supportPointer) {
          on(document, "pointermove", this._handleFallbackAutoScroll);
        } else if (originalEvent.touches) {
          on(document, "touchmove", this._handleFallbackAutoScroll);
        } else {
          on(document, "mousemove", this._handleFallbackAutoScroll);
        }
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref2) {
      var originalEvent = _ref2.originalEvent;
      if (!this.options.dragOverBubble && !originalEvent.rootEl) {
        this._handleAutoScroll(originalEvent);
      }
    },
    drop: function drop3() {
      if (this.sortable.nativeDraggable) {
        off(document, "dragover", this._handleAutoScroll);
      } else {
        off(document, "pointermove", this._handleFallbackAutoScroll);
        off(document, "touchmove", this._handleFallbackAutoScroll);
        off(document, "mousemove", this._handleFallbackAutoScroll);
      }
      clearPointerElemChangedInterval();
      clearAutoScrolls();
      cancelThrottle();
    },
    nulling: function nulling() {
      touchEvt$1 = scrollRootEl = scrollEl = scrolling = pointerElemChangedInterval = lastAutoScrollX = lastAutoScrollY = null;
      autoScrolls.length = 0;
    },
    _handleFallbackAutoScroll: function _handleFallbackAutoScroll(evt) {
      this._handleAutoScroll(evt, true);
    },
    _handleAutoScroll: function _handleAutoScroll(evt, fallback) {
      var _this = this;
      var x2 = (evt.touches ? evt.touches[0] : evt).clientX, y = (evt.touches ? evt.touches[0] : evt).clientY, elem = document.elementFromPoint(x2, y);
      touchEvt$1 = evt;
      if (fallback || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari) {
        autoScroll(evt, this.options, elem, fallback);
        var ogElemScroller = getParentAutoScrollElement(elem, true);
        if (scrolling && (!pointerElemChangedInterval || x2 !== lastAutoScrollX || y !== lastAutoScrollY)) {
          pointerElemChangedInterval && clearPointerElemChangedInterval();
          pointerElemChangedInterval = setInterval(function() {
            var newElem = getParentAutoScrollElement(document.elementFromPoint(x2, y), true);
            if (newElem !== ogElemScroller) {
              ogElemScroller = newElem;
              clearAutoScrolls();
            }
            autoScroll(evt, _this.options, newElem, fallback);
          }, 10);
          lastAutoScrollX = x2;
          lastAutoScrollY = y;
        }
      } else {
        if (!this.options.bubbleScroll || getParentAutoScrollElement(elem, true) === getWindowScrollingElement()) {
          clearAutoScrolls();
          return;
        }
        autoScroll(evt, this.options, getParentAutoScrollElement(elem, false), false);
      }
    }
  };
  return _extends(AutoScroll, {
    pluginName: "scroll",
    initializeByDefault: true
  });
}
function clearAutoScrolls() {
  autoScrolls.forEach(function(autoScroll2) {
    clearInterval(autoScroll2.pid);
  });
  autoScrolls = [];
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval);
}
var autoScroll = throttle(function(evt, options, rootEl2, isFallback) {
  if (!options.scroll) return;
  var x2 = (evt.touches ? evt.touches[0] : evt).clientX, y = (evt.touches ? evt.touches[0] : evt).clientY, sens = options.scrollSensitivity, speed = options.scrollSpeed, winScroller = getWindowScrollingElement();
  var scrollThisInstance = false, scrollCustomFn;
  if (scrollRootEl !== rootEl2) {
    scrollRootEl = rootEl2;
    clearAutoScrolls();
    scrollEl = options.scroll;
    scrollCustomFn = options.scrollFn;
    if (scrollEl === true) {
      scrollEl = getParentAutoScrollElement(rootEl2, true);
    }
  }
  var layersOut = 0;
  var currentParent = scrollEl;
  do {
    var el = currentParent, rect = getRect(el), top = rect.top, bottom = rect.bottom, left = rect.left, right = rect.right, width = rect.width, height = rect.height, canScrollX = void 0, canScrollY = void 0, scrollWidth = el.scrollWidth, scrollHeight = el.scrollHeight, elCSS = css(el), scrollPosX = el.scrollLeft, scrollPosY = el.scrollTop;
    if (el === winScroller) {
      canScrollX = width < scrollWidth && (elCSS.overflowX === "auto" || elCSS.overflowX === "scroll" || elCSS.overflowX === "visible");
      canScrollY = height < scrollHeight && (elCSS.overflowY === "auto" || elCSS.overflowY === "scroll" || elCSS.overflowY === "visible");
    } else {
      canScrollX = width < scrollWidth && (elCSS.overflowX === "auto" || elCSS.overflowX === "scroll");
      canScrollY = height < scrollHeight && (elCSS.overflowY === "auto" || elCSS.overflowY === "scroll");
    }
    var vx = canScrollX && (Math.abs(right - x2) <= sens && scrollPosX + width < scrollWidth) - (Math.abs(left - x2) <= sens && !!scrollPosX);
    var vy = canScrollY && (Math.abs(bottom - y) <= sens && scrollPosY + height < scrollHeight) - (Math.abs(top - y) <= sens && !!scrollPosY);
    if (!autoScrolls[layersOut]) {
      for (var i2 = 0; i2 <= layersOut; i2++) {
        if (!autoScrolls[i2]) {
          autoScrolls[i2] = {};
        }
      }
    }
    if (autoScrolls[layersOut].vx != vx || autoScrolls[layersOut].vy != vy || autoScrolls[layersOut].el !== el) {
      autoScrolls[layersOut].el = el;
      autoScrolls[layersOut].vx = vx;
      autoScrolls[layersOut].vy = vy;
      clearInterval(autoScrolls[layersOut].pid);
      if (vx != 0 || vy != 0) {
        scrollThisInstance = true;
        autoScrolls[layersOut].pid = setInterval((function() {
          if (isFallback && this.layer === 0) {
            Sortable.active._onTouchMove(touchEvt$1);
          }
          var scrollOffsetY = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * speed : 0;
          var scrollOffsetX = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * speed : 0;
          if (typeof scrollCustomFn === "function") {
            if (scrollCustomFn.call(Sortable.dragged.parentNode[expando], scrollOffsetX, scrollOffsetY, evt, touchEvt$1, autoScrolls[this.layer].el) !== "continue") {
              return;
            }
          }
          scrollBy(autoScrolls[this.layer].el, scrollOffsetX, scrollOffsetY);
        }).bind({
          layer: layersOut
        }), 24);
      }
    }
    layersOut++;
  } while (options.bubbleScroll && currentParent !== winScroller && (currentParent = getParentAutoScrollElement(currentParent, false)));
  scrolling = scrollThisInstance;
}, 30);
var drop = function drop2(_ref) {
  var originalEvent = _ref.originalEvent, putSortable2 = _ref.putSortable, dragEl2 = _ref.dragEl, activeSortable = _ref.activeSortable, dispatchSortableEvent = _ref.dispatchSortableEvent, hideGhostForTarget = _ref.hideGhostForTarget, unhideGhostForTarget = _ref.unhideGhostForTarget;
  if (!originalEvent) return;
  var toSortable = putSortable2 || activeSortable;
  hideGhostForTarget();
  var touch = originalEvent.changedTouches && originalEvent.changedTouches.length ? originalEvent.changedTouches[0] : originalEvent;
  var target = document.elementFromPoint(touch.clientX, touch.clientY);
  unhideGhostForTarget();
  if (toSortable && !toSortable.el.contains(target)) {
    dispatchSortableEvent("spill");
    this.onSpill({
      dragEl: dragEl2,
      putSortable: putSortable2
    });
  }
};
function Revert() {
}
Revert.prototype = {
  startIndex: null,
  dragStart: function dragStart(_ref2) {
    var oldDraggableIndex2 = _ref2.oldDraggableIndex;
    this.startIndex = oldDraggableIndex2;
  },
  onSpill: function onSpill(_ref3) {
    var dragEl2 = _ref3.dragEl, putSortable2 = _ref3.putSortable;
    this.sortable.captureAnimationState();
    if (putSortable2) {
      putSortable2.captureAnimationState();
    }
    var nextSibling = getChild(this.sortable.el, this.startIndex, this.options);
    if (nextSibling) {
      this.sortable.el.insertBefore(dragEl2, nextSibling);
    } else {
      this.sortable.el.appendChild(dragEl2);
    }
    this.sortable.animateAll();
    if (putSortable2) {
      putSortable2.animateAll();
    }
  },
  drop
};
_extends(Revert, {
  pluginName: "revertOnSpill"
});
function Remove() {
}
Remove.prototype = {
  onSpill: function onSpill2(_ref4) {
    var dragEl2 = _ref4.dragEl, putSortable2 = _ref4.putSortable;
    var parentSortable = putSortable2 || this.sortable;
    parentSortable.captureAnimationState();
    dragEl2.parentNode && dragEl2.parentNode.removeChild(dragEl2);
    parentSortable.animateAll();
  },
  drop
};
_extends(Remove, {
  pluginName: "removeOnSpill"
});
var lastSwapEl;
function SwapPlugin() {
  function Swap() {
    this.defaults = {
      swapClass: "sortable-swap-highlight"
    };
  }
  Swap.prototype = {
    dragStart: function dragStart2(_ref) {
      var dragEl2 = _ref.dragEl;
      lastSwapEl = dragEl2;
    },
    dragOverValid: function dragOverValid(_ref2) {
      var completed = _ref2.completed, target = _ref2.target, onMove = _ref2.onMove, activeSortable = _ref2.activeSortable, changed = _ref2.changed, cancel = _ref2.cancel;
      if (!activeSortable.options.swap) return;
      var el = this.sortable.el, options = this.options;
      if (target && target !== el) {
        var prevSwapEl = lastSwapEl;
        if (onMove(target) !== false) {
          toggleClass(target, options.swapClass, true);
          lastSwapEl = target;
        } else {
          lastSwapEl = null;
        }
        if (prevSwapEl && prevSwapEl !== lastSwapEl) {
          toggleClass(prevSwapEl, options.swapClass, false);
        }
      }
      changed();
      completed(true);
      cancel();
    },
    drop: function drop3(_ref3) {
      var activeSortable = _ref3.activeSortable, putSortable2 = _ref3.putSortable, dragEl2 = _ref3.dragEl;
      var toSortable = putSortable2 || this.sortable;
      var options = this.options;
      lastSwapEl && toggleClass(lastSwapEl, options.swapClass, false);
      if (lastSwapEl && (options.swap || putSortable2 && putSortable2.options.swap)) {
        if (dragEl2 !== lastSwapEl) {
          toSortable.captureAnimationState();
          if (toSortable !== activeSortable) activeSortable.captureAnimationState();
          swapNodes(dragEl2, lastSwapEl);
          toSortable.animateAll();
          if (toSortable !== activeSortable) activeSortable.animateAll();
        }
      }
    },
    nulling: function nulling() {
      lastSwapEl = null;
    }
  };
  return _extends(Swap, {
    pluginName: "swap",
    eventProperties: function eventProperties() {
      return {
        swapItem: lastSwapEl
      };
    }
  });
}
function swapNodes(n1, n2) {
  var p1 = n1.parentNode, p2 = n2.parentNode, i1, i2;
  if (!p1 || !p2 || p1.isEqualNode(n2) || p2.isEqualNode(n1)) return;
  i1 = index(n1);
  i2 = index(n2);
  if (p1.isEqualNode(p2) && i1 < i2) {
    i2++;
  }
  p1.insertBefore(n2, p1.children[i1]);
  p2.insertBefore(n1, p2.children[i2]);
}
var multiDragElements = [], multiDragClones = [], lastMultiDragSelect, multiDragSortable, initialFolding = false, folding = false, dragStarted = false, dragEl$1, clonesFromRect, clonesHidden;
function MultiDragPlugin() {
  function MultiDrag(sortable) {
    for (var fn in this) {
      if (fn.charAt(0) === "_" && typeof this[fn] === "function") {
        this[fn] = this[fn].bind(this);
      }
    }
    if (sortable.options.supportPointer) {
      on(document, "pointerup", this._deselectMultiDrag);
    } else {
      on(document, "mouseup", this._deselectMultiDrag);
      on(document, "touchend", this._deselectMultiDrag);
    }
    on(document, "keydown", this._checkKeyDown);
    on(document, "keyup", this._checkKeyUp);
    this.defaults = {
      selectedClass: "sortable-selected",
      multiDragKey: null,
      setData: function setData(dataTransfer, dragEl2) {
        var data = "";
        if (multiDragElements.length && multiDragSortable === sortable) {
          multiDragElements.forEach(function(multiDragElement, i2) {
            data += (!i2 ? "" : ", ") + multiDragElement.textContent;
          });
        } else {
          data = dragEl2.textContent;
        }
        dataTransfer.setData("Text", data);
      }
    };
  }
  MultiDrag.prototype = {
    multiDragKeyDown: false,
    isMultiDrag: false,
    delayStartGlobal: function delayStartGlobal(_ref) {
      var dragged = _ref.dragEl;
      dragEl$1 = dragged;
    },
    delayEnded: function delayEnded() {
      this.isMultiDrag = ~multiDragElements.indexOf(dragEl$1);
    },
    setupClone: function setupClone(_ref2) {
      var sortable = _ref2.sortable, cancel = _ref2.cancel;
      if (!this.isMultiDrag) return;
      for (var i2 = 0; i2 < multiDragElements.length; i2++) {
        multiDragClones.push(clone(multiDragElements[i2]));
        multiDragClones[i2].sortableIndex = multiDragElements[i2].sortableIndex;
        multiDragClones[i2].draggable = false;
        multiDragClones[i2].style["will-change"] = "";
        toggleClass(multiDragClones[i2], this.options.selectedClass, false);
        multiDragElements[i2] === dragEl$1 && toggleClass(multiDragClones[i2], this.options.chosenClass, false);
      }
      sortable._hideClone();
      cancel();
    },
    clone: function clone2(_ref3) {
      var sortable = _ref3.sortable, rootEl2 = _ref3.rootEl, dispatchSortableEvent = _ref3.dispatchSortableEvent, cancel = _ref3.cancel;
      if (!this.isMultiDrag) return;
      if (!this.options.removeCloneOnHide) {
        if (multiDragElements.length && multiDragSortable === sortable) {
          insertMultiDragClones(true, rootEl2);
          dispatchSortableEvent("clone");
          cancel();
        }
      }
    },
    showClone: function showClone(_ref4) {
      var cloneNowShown = _ref4.cloneNowShown, rootEl2 = _ref4.rootEl, cancel = _ref4.cancel;
      if (!this.isMultiDrag) return;
      insertMultiDragClones(false, rootEl2);
      multiDragClones.forEach(function(clone2) {
        css(clone2, "display", "");
      });
      cloneNowShown();
      clonesHidden = false;
      cancel();
    },
    hideClone: function hideClone(_ref5) {
      var _this = this;
      _ref5.sortable;
      var cloneNowHidden = _ref5.cloneNowHidden, cancel = _ref5.cancel;
      if (!this.isMultiDrag) return;
      multiDragClones.forEach(function(clone2) {
        css(clone2, "display", "none");
        if (_this.options.removeCloneOnHide && clone2.parentNode) {
          clone2.parentNode.removeChild(clone2);
        }
      });
      cloneNowHidden();
      clonesHidden = true;
      cancel();
    },
    dragStartGlobal: function dragStartGlobal(_ref6) {
      _ref6.sortable;
      if (!this.isMultiDrag && multiDragSortable) {
        multiDragSortable.multiDrag._deselectMultiDrag();
      }
      multiDragElements.forEach(function(multiDragElement) {
        multiDragElement.sortableIndex = index(multiDragElement);
      });
      multiDragElements = multiDragElements.sort(function(a, b) {
        return a.sortableIndex - b.sortableIndex;
      });
      dragStarted = true;
    },
    dragStarted: function dragStarted2(_ref7) {
      var _this2 = this;
      var sortable = _ref7.sortable;
      if (!this.isMultiDrag) return;
      if (this.options.sort) {
        sortable.captureAnimationState();
        if (this.options.animation) {
          multiDragElements.forEach(function(multiDragElement) {
            if (multiDragElement === dragEl$1) return;
            css(multiDragElement, "position", "absolute");
          });
          var dragRect = getRect(dragEl$1, false, true, true);
          multiDragElements.forEach(function(multiDragElement) {
            if (multiDragElement === dragEl$1) return;
            setRect(multiDragElement, dragRect);
          });
          folding = true;
          initialFolding = true;
        }
      }
      sortable.animateAll(function() {
        folding = false;
        initialFolding = false;
        if (_this2.options.animation) {
          multiDragElements.forEach(function(multiDragElement) {
            unsetRect(multiDragElement);
          });
        }
        if (_this2.options.sort) {
          removeMultiDragElements();
        }
      });
    },
    dragOver: function dragOver(_ref8) {
      var target = _ref8.target, completed = _ref8.completed, cancel = _ref8.cancel;
      if (folding && ~multiDragElements.indexOf(target)) {
        completed(false);
        cancel();
      }
    },
    revert: function revert(_ref9) {
      var fromSortable = _ref9.fromSortable, rootEl2 = _ref9.rootEl, sortable = _ref9.sortable, dragRect = _ref9.dragRect;
      if (multiDragElements.length > 1) {
        multiDragElements.forEach(function(multiDragElement) {
          sortable.addAnimationState({
            target: multiDragElement,
            rect: folding ? getRect(multiDragElement) : dragRect
          });
          unsetRect(multiDragElement);
          multiDragElement.fromRect = dragRect;
          fromSortable.removeAnimationState(multiDragElement);
        });
        folding = false;
        insertMultiDragElements(!this.options.removeCloneOnHide, rootEl2);
      }
    },
    dragOverCompleted: function dragOverCompleted(_ref10) {
      var sortable = _ref10.sortable, isOwner = _ref10.isOwner, insertion = _ref10.insertion, activeSortable = _ref10.activeSortable, parentEl2 = _ref10.parentEl, putSortable2 = _ref10.putSortable;
      var options = this.options;
      if (insertion) {
        if (isOwner) {
          activeSortable._hideClone();
        }
        initialFolding = false;
        if (options.animation && multiDragElements.length > 1 && (folding || !isOwner && !activeSortable.options.sort && !putSortable2)) {
          var dragRectAbsolute = getRect(dragEl$1, false, true, true);
          multiDragElements.forEach(function(multiDragElement) {
            if (multiDragElement === dragEl$1) return;
            setRect(multiDragElement, dragRectAbsolute);
            parentEl2.appendChild(multiDragElement);
          });
          folding = true;
        }
        if (!isOwner) {
          if (!folding) {
            removeMultiDragElements();
          }
          if (multiDragElements.length > 1) {
            var clonesHiddenBefore = clonesHidden;
            activeSortable._showClone(sortable);
            if (activeSortable.options.animation && !clonesHidden && clonesHiddenBefore) {
              multiDragClones.forEach(function(clone2) {
                activeSortable.addAnimationState({
                  target: clone2,
                  rect: clonesFromRect
                });
                clone2.fromRect = clonesFromRect;
                clone2.thisAnimationDuration = null;
              });
            }
          } else {
            activeSortable._showClone(sortable);
          }
        }
      }
    },
    dragOverAnimationCapture: function dragOverAnimationCapture(_ref11) {
      var dragRect = _ref11.dragRect, isOwner = _ref11.isOwner, activeSortable = _ref11.activeSortable;
      multiDragElements.forEach(function(multiDragElement) {
        multiDragElement.thisAnimationDuration = null;
      });
      if (activeSortable.options.animation && !isOwner && activeSortable.multiDrag.isMultiDrag) {
        clonesFromRect = _extends({}, dragRect);
        var dragMatrix = matrix(dragEl$1, true);
        clonesFromRect.top -= dragMatrix.f;
        clonesFromRect.left -= dragMatrix.e;
      }
    },
    dragOverAnimationComplete: function dragOverAnimationComplete() {
      if (folding) {
        folding = false;
        removeMultiDragElements();
      }
    },
    drop: function drop3(_ref12) {
      var evt = _ref12.originalEvent, rootEl2 = _ref12.rootEl, parentEl2 = _ref12.parentEl, sortable = _ref12.sortable, dispatchSortableEvent = _ref12.dispatchSortableEvent, oldIndex2 = _ref12.oldIndex, putSortable2 = _ref12.putSortable;
      var toSortable = putSortable2 || this.sortable;
      if (!evt) return;
      var options = this.options, children = parentEl2.children;
      if (!dragStarted) {
        if (options.multiDragKey && !this.multiDragKeyDown) {
          this._deselectMultiDrag();
        }
        toggleClass(dragEl$1, options.selectedClass, !~multiDragElements.indexOf(dragEl$1));
        if (!~multiDragElements.indexOf(dragEl$1)) {
          multiDragElements.push(dragEl$1);
          dispatchEvent({
            sortable,
            rootEl: rootEl2,
            name: "select",
            targetEl: dragEl$1
          });
          if (evt.shiftKey && lastMultiDragSelect && sortable.el.contains(lastMultiDragSelect)) {
            var lastIndex = index(lastMultiDragSelect), currentIndex = index(dragEl$1);
            if (~lastIndex && ~currentIndex && lastIndex !== currentIndex) {
              var n, i2;
              if (currentIndex > lastIndex) {
                i2 = lastIndex;
                n = currentIndex;
              } else {
                i2 = currentIndex;
                n = lastIndex + 1;
              }
              for (; i2 < n; i2++) {
                if (~multiDragElements.indexOf(children[i2])) continue;
                toggleClass(children[i2], options.selectedClass, true);
                multiDragElements.push(children[i2]);
                dispatchEvent({
                  sortable,
                  rootEl: rootEl2,
                  name: "select",
                  targetEl: children[i2]
                });
              }
            }
          } else {
            lastMultiDragSelect = dragEl$1;
          }
          multiDragSortable = toSortable;
        } else {
          multiDragElements.splice(multiDragElements.indexOf(dragEl$1), 1);
          lastMultiDragSelect = null;
          dispatchEvent({
            sortable,
            rootEl: rootEl2,
            name: "deselect",
            targetEl: dragEl$1
          });
        }
      }
      if (dragStarted && this.isMultiDrag) {
        folding = false;
        if ((parentEl2[expando].options.sort || parentEl2 !== rootEl2) && multiDragElements.length > 1) {
          var dragRect = getRect(dragEl$1), multiDragIndex = index(dragEl$1, ":not(." + this.options.selectedClass + ")");
          if (!initialFolding && options.animation) dragEl$1.thisAnimationDuration = null;
          toSortable.captureAnimationState();
          if (!initialFolding) {
            if (options.animation) {
              dragEl$1.fromRect = dragRect;
              multiDragElements.forEach(function(multiDragElement) {
                multiDragElement.thisAnimationDuration = null;
                if (multiDragElement !== dragEl$1) {
                  var rect = folding ? getRect(multiDragElement) : dragRect;
                  multiDragElement.fromRect = rect;
                  toSortable.addAnimationState({
                    target: multiDragElement,
                    rect
                  });
                }
              });
            }
            removeMultiDragElements();
            multiDragElements.forEach(function(multiDragElement) {
              if (children[multiDragIndex]) {
                parentEl2.insertBefore(multiDragElement, children[multiDragIndex]);
              } else {
                parentEl2.appendChild(multiDragElement);
              }
              multiDragIndex++;
            });
            if (oldIndex2 === index(dragEl$1)) {
              var update = false;
              multiDragElements.forEach(function(multiDragElement) {
                if (multiDragElement.sortableIndex !== index(multiDragElement)) {
                  update = true;
                  return;
                }
              });
              if (update) {
                dispatchSortableEvent("update");
              }
            }
          }
          multiDragElements.forEach(function(multiDragElement) {
            unsetRect(multiDragElement);
          });
          toSortable.animateAll();
        }
        multiDragSortable = toSortable;
      }
      if (rootEl2 === parentEl2 || putSortable2 && putSortable2.lastPutMode !== "clone") {
        multiDragClones.forEach(function(clone2) {
          clone2.parentNode && clone2.parentNode.removeChild(clone2);
        });
      }
    },
    nullingGlobal: function nullingGlobal() {
      this.isMultiDrag = dragStarted = false;
      multiDragClones.length = 0;
    },
    destroyGlobal: function destroyGlobal() {
      this._deselectMultiDrag();
      off(document, "pointerup", this._deselectMultiDrag);
      off(document, "mouseup", this._deselectMultiDrag);
      off(document, "touchend", this._deselectMultiDrag);
      off(document, "keydown", this._checkKeyDown);
      off(document, "keyup", this._checkKeyUp);
    },
    _deselectMultiDrag: function _deselectMultiDrag(evt) {
      if (typeof dragStarted !== "undefined" && dragStarted) return;
      if (multiDragSortable !== this.sortable) return;
      if (evt && closest(evt.target, this.options.draggable, this.sortable.el, false)) return;
      if (evt && evt.button !== 0) return;
      while (multiDragElements.length) {
        var el = multiDragElements[0];
        toggleClass(el, this.options.selectedClass, false);
        multiDragElements.shift();
        dispatchEvent({
          sortable: this.sortable,
          rootEl: this.sortable.el,
          name: "deselect",
          targetEl: el
        });
      }
    },
    _checkKeyDown: function _checkKeyDown(evt) {
      if (evt.key === this.options.multiDragKey) {
        this.multiDragKeyDown = true;
      }
    },
    _checkKeyUp: function _checkKeyUp(evt) {
      if (evt.key === this.options.multiDragKey) {
        this.multiDragKeyDown = false;
      }
    }
  };
  return _extends(MultiDrag, {
    // Static methods & properties
    pluginName: "multiDrag",
    utils: {
      /**
       * Selects the provided multi-drag item
       * @param  {HTMLElement} el    The element to be selected
       */
      select: function select(el) {
        var sortable = el.parentNode[expando];
        if (!sortable || !sortable.options.multiDrag || ~multiDragElements.indexOf(el)) return;
        if (multiDragSortable && multiDragSortable !== sortable) {
          multiDragSortable.multiDrag._deselectMultiDrag();
          multiDragSortable = sortable;
        }
        toggleClass(el, sortable.options.selectedClass, true);
        multiDragElements.push(el);
      },
      /**
       * Deselects the provided multi-drag item
       * @param  {HTMLElement} el    The element to be deselected
       */
      deselect: function deselect(el) {
        var sortable = el.parentNode[expando], index2 = multiDragElements.indexOf(el);
        if (!sortable || !sortable.options.multiDrag || !~index2) return;
        toggleClass(el, sortable.options.selectedClass, false);
        multiDragElements.splice(index2, 1);
      }
    },
    eventProperties: function eventProperties() {
      var _this3 = this;
      var oldIndicies = [], newIndicies = [];
      multiDragElements.forEach(function(multiDragElement) {
        oldIndicies.push({
          multiDragElement,
          index: multiDragElement.sortableIndex
        });
        var newIndex2;
        if (folding && multiDragElement !== dragEl$1) {
          newIndex2 = -1;
        } else if (folding) {
          newIndex2 = index(multiDragElement, ":not(." + _this3.options.selectedClass + ")");
        } else {
          newIndex2 = index(multiDragElement);
        }
        newIndicies.push({
          multiDragElement,
          index: newIndex2
        });
      });
      return {
        items: _toConsumableArray(multiDragElements),
        clones: [].concat(multiDragClones),
        oldIndicies,
        newIndicies
      };
    },
    optionListeners: {
      multiDragKey: function multiDragKey(key) {
        key = key.toLowerCase();
        if (key === "ctrl") {
          key = "Control";
        } else if (key.length > 1) {
          key = key.charAt(0).toUpperCase() + key.substr(1);
        }
        return key;
      }
    }
  });
}
function insertMultiDragElements(clonesInserted, rootEl2) {
  multiDragElements.forEach(function(multiDragElement, i2) {
    var target = rootEl2.children[multiDragElement.sortableIndex + (clonesInserted ? Number(i2) : 0)];
    if (target) {
      rootEl2.insertBefore(multiDragElement, target);
    } else {
      rootEl2.appendChild(multiDragElement);
    }
  });
}
function insertMultiDragClones(elementsInserted, rootEl2) {
  multiDragClones.forEach(function(clone2, i2) {
    var target = rootEl2.children[clone2.sortableIndex + (elementsInserted ? Number(i2) : 0)];
    if (target) {
      rootEl2.insertBefore(clone2, target);
    } else {
      rootEl2.appendChild(clone2);
    }
  });
}
function removeMultiDragElements() {
  multiDragElements.forEach(function(multiDragElement) {
    if (multiDragElement === dragEl$1) return;
    multiDragElement.parentNode && multiDragElement.parentNode.removeChild(multiDragElement);
  });
}
Sortable.mount(new AutoScrollPlugin());
Sortable.mount(Remove, Revert);
const sortable_esm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MultiDrag: MultiDragPlugin,
  Sortable,
  Swap: SwapPlugin,
  default: Sortable
}, Symbol.toStringTag, { value: "Module" }));
const require$$1 = /* @__PURE__ */ getAugmentedNamespace(sortable_esm);
var vuedraggable_umd = vuedraggable_umd$1.exports;
var hasRequiredVuedraggable_umd;
function requireVuedraggable_umd() {
  if (hasRequiredVuedraggable_umd) return vuedraggable_umd$1.exports;
  hasRequiredVuedraggable_umd = 1;
  (function(module, exports$1) {
    (function webpackUniversalModuleDefinition(root, factory2) {
      module.exports = factory2(requireVue(), require$$1);
    })(typeof self !== "undefined" ? self : vuedraggable_umd, function(__WEBPACK_EXTERNAL_MODULE__8bbf__, __WEBPACK_EXTERNAL_MODULE_a352__) {
      return (
        /******/
        (function(modules2) {
          var installedModules = {};
          function __webpack_require__(moduleId) {
            if (installedModules[moduleId]) {
              return installedModules[moduleId].exports;
            }
            var module2 = installedModules[moduleId] = {
              /******/
              i: moduleId,
              /******/
              l: false,
              /******/
              exports: {}
              /******/
            };
            modules2[moduleId].call(module2.exports, module2, module2.exports, __webpack_require__);
            module2.l = true;
            return module2.exports;
          }
          __webpack_require__.m = modules2;
          __webpack_require__.c = installedModules;
          __webpack_require__.d = function(exports$12, name, getter) {
            if (!__webpack_require__.o(exports$12, name)) {
              Object.defineProperty(exports$12, name, { enumerable: true, get: getter });
            }
          };
          __webpack_require__.r = function(exports$12) {
            if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
              Object.defineProperty(exports$12, Symbol.toStringTag, { value: "Module" });
            }
            Object.defineProperty(exports$12, "__esModule", { value: true });
          };
          __webpack_require__.t = function(value, mode) {
            if (mode & 1) value = __webpack_require__(value);
            if (mode & 8) return value;
            if (mode & 4 && typeof value === "object" && value && value.__esModule) return value;
            var ns = /* @__PURE__ */ Object.create(null);
            __webpack_require__.r(ns);
            Object.defineProperty(ns, "default", { enumerable: true, value });
            if (mode & 2 && typeof value != "string") for (var key in value) __webpack_require__.d(ns, key, (function(key2) {
              return value[key2];
            }).bind(null, key));
            return ns;
          };
          __webpack_require__.n = function(module2) {
            var getter = module2 && module2.__esModule ? (
              /******/
              function getDefault() {
                return module2["default"];
              }
            ) : (
              /******/
              function getModuleExports() {
                return module2;
              }
            );
            __webpack_require__.d(getter, "a", getter);
            return getter;
          };
          __webpack_require__.o = function(object, property) {
            return Object.prototype.hasOwnProperty.call(object, property);
          };
          __webpack_require__.p = "";
          return __webpack_require__(__webpack_require__.s = "fb15");
        })({
          /***/
          "00ee": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              var TO_STRING_TAG = wellKnownSymbol("toStringTag");
              var test2 = {};
              test2[TO_STRING_TAG] = "z";
              module2.exports = String(test2) === "[object z]";
            })
          ),
          /***/
          "0366": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var aFunction = __webpack_require__("1c0b");
              module2.exports = function(fn, that, length) {
                aFunction(fn);
                if (that === void 0) return fn;
                switch (length) {
                  case 0:
                    return function() {
                      return fn.call(that);
                    };
                  case 1:
                    return function(a) {
                      return fn.call(that, a);
                    };
                  case 2:
                    return function(a, b) {
                      return fn.call(that, a, b);
                    };
                  case 3:
                    return function(a, b, c2) {
                      return fn.call(that, a, b, c2);
                    };
                }
                return function() {
                  return fn.apply(that, arguments);
                };
              };
            })
          ),
          /***/
          "057f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toIndexedObject = __webpack_require__("fc6a");
              var nativeGetOwnPropertyNames = __webpack_require__("241c").f;
              var toString3 = {}.toString;
              var windowNames = typeof window == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
              var getWindowNames = function(it) {
                try {
                  return nativeGetOwnPropertyNames(it);
                } catch (error) {
                  return windowNames.slice();
                }
              };
              module2.exports.f = function getOwnPropertyNames(it) {
                return windowNames && toString3.call(it) == "[object Window]" ? getWindowNames(it) : nativeGetOwnPropertyNames(toIndexedObject(it));
              };
            })
          ),
          /***/
          "06cf": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var propertyIsEnumerableModule = __webpack_require__("d1e7");
              var createPropertyDescriptor = __webpack_require__("5c6c");
              var toIndexedObject = __webpack_require__("fc6a");
              var toPrimitive = __webpack_require__("c04e");
              var has = __webpack_require__("5135");
              var IE8_DOM_DEFINE = __webpack_require__("0cfb");
              var nativeGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
              exports$12.f = DESCRIPTORS ? nativeGetOwnPropertyDescriptor : function getOwnPropertyDescriptor(O2, P) {
                O2 = toIndexedObject(O2);
                P = toPrimitive(P, true);
                if (IE8_DOM_DEFINE) try {
                  return nativeGetOwnPropertyDescriptor(O2, P);
                } catch (error) {
                }
                if (has(O2, P)) return createPropertyDescriptor(!propertyIsEnumerableModule.f.call(O2, P), O2[P]);
              };
            })
          ),
          /***/
          "0cfb": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var fails = __webpack_require__("d039");
              var createElement = __webpack_require__("cc12");
              module2.exports = !DESCRIPTORS && !fails(function() {
                return Object.defineProperty(createElement("div"), "a", {
                  get: function() {
                    return 7;
                  }
                }).a != 7;
              });
            })
          ),
          /***/
          "13d5": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $reduce = __webpack_require__("d58f").left;
              var arrayMethodIsStrict = __webpack_require__("a640");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var STRICT_METHOD = arrayMethodIsStrict("reduce");
              var USES_TO_LENGTH = arrayMethodUsesToLength("reduce", { 1: 0 });
              $2({ target: "Array", proto: true, forced: !STRICT_METHOD || !USES_TO_LENGTH }, {
                reduce: function reduce(callbackfn) {
                  return $reduce(this, callbackfn, arguments.length, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
            })
          ),
          /***/
          "14c3": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var classof = __webpack_require__("c6b6");
              var regexpExec = __webpack_require__("9263");
              module2.exports = function(R, S) {
                var exec = R.exec;
                if (typeof exec === "function") {
                  var result = exec.call(R, S);
                  if (typeof result !== "object") {
                    throw TypeError("RegExp exec method returned something other than an Object or null");
                  }
                  return result;
                }
                if (classof(R) !== "RegExp") {
                  throw TypeError("RegExp#exec called on incompatible receiver");
                }
                return regexpExec.call(R, S);
              };
            })
          ),
          /***/
          "159b": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var DOMIterables = __webpack_require__("fdbc");
              var forEach2 = __webpack_require__("17c2");
              var createNonEnumerableProperty = __webpack_require__("9112");
              for (var COLLECTION_NAME in DOMIterables) {
                var Collection = global2[COLLECTION_NAME];
                var CollectionPrototype = Collection && Collection.prototype;
                if (CollectionPrototype && CollectionPrototype.forEach !== forEach2) try {
                  createNonEnumerableProperty(CollectionPrototype, "forEach", forEach2);
                } catch (error) {
                  CollectionPrototype.forEach = forEach2;
                }
              }
            })
          ),
          /***/
          "17c2": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $forEach = __webpack_require__("b727").forEach;
              var arrayMethodIsStrict = __webpack_require__("a640");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var STRICT_METHOD = arrayMethodIsStrict("forEach");
              var USES_TO_LENGTH = arrayMethodUsesToLength("forEach");
              module2.exports = !STRICT_METHOD || !USES_TO_LENGTH ? function forEach2(callbackfn) {
                return $forEach(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
              } : [].forEach;
            })
          ),
          /***/
          "1be4": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var getBuiltIn = __webpack_require__("d066");
              module2.exports = getBuiltIn("document", "documentElement");
            })
          ),
          /***/
          "1c0b": (
            /***/
            (function(module2, exports$12) {
              module2.exports = function(it) {
                if (typeof it != "function") {
                  throw TypeError(String(it) + " is not a function");
                }
                return it;
              };
            })
          ),
          /***/
          "1c7e": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              var ITERATOR = wellKnownSymbol("iterator");
              var SAFE_CLOSING = false;
              try {
                var called = 0;
                var iteratorWithReturn = {
                  next: function() {
                    return { done: !!called++ };
                  },
                  "return": function() {
                    SAFE_CLOSING = true;
                  }
                };
                iteratorWithReturn[ITERATOR] = function() {
                  return this;
                };
                Array.from(iteratorWithReturn, function() {
                  throw 2;
                });
              } catch (error) {
              }
              module2.exports = function(exec, SKIP_CLOSING) {
                if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
                var ITERATION_SUPPORT = false;
                try {
                  var object = {};
                  object[ITERATOR] = function() {
                    return {
                      next: function() {
                        return { done: ITERATION_SUPPORT = true };
                      }
                    };
                  };
                  exec(object);
                } catch (error) {
                }
                return ITERATION_SUPPORT;
              };
            })
          ),
          /***/
          "1d80": (
            /***/
            (function(module2, exports$12) {
              module2.exports = function(it) {
                if (it == void 0) throw TypeError("Can't call method on " + it);
                return it;
              };
            })
          ),
          /***/
          "1dde": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              var wellKnownSymbol = __webpack_require__("b622");
              var V8_VERSION = __webpack_require__("2d00");
              var SPECIES = wellKnownSymbol("species");
              module2.exports = function(METHOD_NAME) {
                return V8_VERSION >= 51 || !fails(function() {
                  var array = [];
                  var constructor = array.constructor = {};
                  constructor[SPECIES] = function() {
                    return { foo: 1 };
                  };
                  return array[METHOD_NAME](Boolean).foo !== 1;
                });
              };
            })
          ),
          /***/
          "23cb": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toInteger = __webpack_require__("a691");
              var max = Math.max;
              var min = Math.min;
              module2.exports = function(index2, length) {
                var integer = toInteger(index2);
                return integer < 0 ? max(integer + length, 0) : min(integer, length);
              };
            })
          ),
          /***/
          "23e7": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var getOwnPropertyDescriptor = __webpack_require__("06cf").f;
              var createNonEnumerableProperty = __webpack_require__("9112");
              var redefine = __webpack_require__("6eeb");
              var setGlobal = __webpack_require__("ce4e");
              var copyConstructorProperties = __webpack_require__("e893");
              var isForced = __webpack_require__("94ca");
              module2.exports = function(options, source) {
                var TARGET = options.target;
                var GLOBAL = options.global;
                var STATIC = options.stat;
                var FORCED, target, key, targetProperty, sourceProperty, descriptor;
                if (GLOBAL) {
                  target = global2;
                } else if (STATIC) {
                  target = global2[TARGET] || setGlobal(TARGET, {});
                } else {
                  target = (global2[TARGET] || {}).prototype;
                }
                if (target) for (key in source) {
                  sourceProperty = source[key];
                  if (options.noTargetGet) {
                    descriptor = getOwnPropertyDescriptor(target, key);
                    targetProperty = descriptor && descriptor.value;
                  } else targetProperty = target[key];
                  FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
                  if (!FORCED && targetProperty !== void 0) {
                    if (typeof sourceProperty === typeof targetProperty) continue;
                    copyConstructorProperties(sourceProperty, targetProperty);
                  }
                  if (options.sham || targetProperty && targetProperty.sham) {
                    createNonEnumerableProperty(sourceProperty, "sham", true);
                  }
                  redefine(target, key, sourceProperty, options);
                }
              };
            })
          ),
          /***/
          "241c": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var internalObjectKeys = __webpack_require__("ca84");
              var enumBugKeys = __webpack_require__("7839");
              var hiddenKeys = enumBugKeys.concat("length", "prototype");
              exports$12.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O2) {
                return internalObjectKeys(O2, hiddenKeys);
              };
            })
          ),
          /***/
          "25f0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var redefine = __webpack_require__("6eeb");
              var anObject = __webpack_require__("825a");
              var fails = __webpack_require__("d039");
              var flags = __webpack_require__("ad6d");
              var TO_STRING = "toString";
              var RegExpPrototype = RegExp.prototype;
              var nativeToString = RegExpPrototype[TO_STRING];
              var NOT_GENERIC = fails(function() {
                return nativeToString.call({ source: "a", flags: "b" }) != "/a/b";
              });
              var INCORRECT_NAME = nativeToString.name != TO_STRING;
              if (NOT_GENERIC || INCORRECT_NAME) {
                redefine(RegExp.prototype, TO_STRING, function toString3() {
                  var R = anObject(this);
                  var p2 = String(R.source);
                  var rf = R.flags;
                  var f2 = String(rf === void 0 && R instanceof RegExp && !("flags" in RegExpPrototype) ? flags.call(R) : rf);
                  return "/" + p2 + "/" + f2;
                }, { unsafe: true });
              }
            })
          ),
          /***/
          "2ca0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var getOwnPropertyDescriptor = __webpack_require__("06cf").f;
              var toLength = __webpack_require__("50c4");
              var notARegExp = __webpack_require__("5a34");
              var requireObjectCoercible = __webpack_require__("1d80");
              var correctIsRegExpLogic = __webpack_require__("ab13");
              var IS_PURE = __webpack_require__("c430");
              var nativeStartsWith = "".startsWith;
              var min = Math.min;
              var CORRECT_IS_REGEXP_LOGIC = correctIsRegExpLogic("startsWith");
              var MDN_POLYFILL_BUG = !IS_PURE && !CORRECT_IS_REGEXP_LOGIC && !!(function() {
                var descriptor = getOwnPropertyDescriptor(String.prototype, "startsWith");
                return descriptor && !descriptor.writable;
              })();
              $2({ target: "String", proto: true, forced: !MDN_POLYFILL_BUG && !CORRECT_IS_REGEXP_LOGIC }, {
                startsWith: function startsWith(searchString) {
                  var that = String(requireObjectCoercible(this));
                  notARegExp(searchString);
                  var index2 = toLength(min(arguments.length > 1 ? arguments[1] : void 0, that.length));
                  var search = String(searchString);
                  return nativeStartsWith ? nativeStartsWith.call(that, search, index2) : that.slice(index2, index2 + search.length) === search;
                }
              });
            })
          ),
          /***/
          "2d00": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var userAgent2 = __webpack_require__("342f");
              var process2 = global2.process;
              var versions = process2 && process2.versions;
              var v8 = versions && versions.v8;
              var match, version2;
              if (v8) {
                match = v8.split(".");
                version2 = match[0] + match[1];
              } else if (userAgent2) {
                match = userAgent2.match(/Edge\/(\d+)/);
                if (!match || match[1] >= 74) {
                  match = userAgent2.match(/Chrome\/(\d+)/);
                  if (match) version2 = match[1];
                }
              }
              module2.exports = version2 && +version2;
            })
          ),
          /***/
          "342f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var getBuiltIn = __webpack_require__("d066");
              module2.exports = getBuiltIn("navigator", "userAgent") || "";
            })
          ),
          /***/
          "35a1": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var classof = __webpack_require__("f5df");
              var Iterators = __webpack_require__("3f8c");
              var wellKnownSymbol = __webpack_require__("b622");
              var ITERATOR = wellKnownSymbol("iterator");
              module2.exports = function(it) {
                if (it != void 0) return it[ITERATOR] || it["@@iterator"] || Iterators[classof(it)];
              };
            })
          ),
          /***/
          "37e8": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var definePropertyModule = __webpack_require__("9bf2");
              var anObject = __webpack_require__("825a");
              var objectKeys = __webpack_require__("df75");
              module2.exports = DESCRIPTORS ? Object.defineProperties : function defineProperties(O2, Properties) {
                anObject(O2);
                var keys = objectKeys(Properties);
                var length = keys.length;
                var index2 = 0;
                var key;
                while (length > index2) definePropertyModule.f(O2, key = keys[index2++], Properties[key]);
                return O2;
              };
            })
          ),
          /***/
          "3bbe": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isObject2 = __webpack_require__("861d");
              module2.exports = function(it) {
                if (!isObject2(it) && it !== null) {
                  throw TypeError("Can't set " + String(it) + " as a prototype");
                }
                return it;
              };
            })
          ),
          /***/
          "3ca3": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var charAt = __webpack_require__("6547").charAt;
              var InternalStateModule = __webpack_require__("69f3");
              var defineIterator = __webpack_require__("7dd0");
              var STRING_ITERATOR = "String Iterator";
              var setInternalState = InternalStateModule.set;
              var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
              defineIterator(String, "String", function(iterated) {
                setInternalState(this, {
                  type: STRING_ITERATOR,
                  string: String(iterated),
                  index: 0
                });
              }, function next() {
                var state = getInternalState(this);
                var string = state.string;
                var index2 = state.index;
                var point;
                if (index2 >= string.length) return { value: void 0, done: true };
                point = charAt(string, index2);
                state.index += point.length;
                return { value: point, done: false };
              });
            })
          ),
          /***/
          "3f8c": (
            /***/
            (function(module2, exports$12) {
              module2.exports = {};
            })
          ),
          /***/
          "4160": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var forEach2 = __webpack_require__("17c2");
              $2({ target: "Array", proto: true, forced: [].forEach != forEach2 }, {
                forEach: forEach2
              });
            })
          ),
          /***/
          "428f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              module2.exports = global2;
            })
          ),
          /***/
          "44ad": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              var classof = __webpack_require__("c6b6");
              var split = "".split;
              module2.exports = fails(function() {
                return !Object("z").propertyIsEnumerable(0);
              }) ? function(it) {
                return classof(it) == "String" ? split.call(it, "") : Object(it);
              } : Object;
            })
          ),
          /***/
          "44d2": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              var create = __webpack_require__("7c73");
              var definePropertyModule = __webpack_require__("9bf2");
              var UNSCOPABLES = wellKnownSymbol("unscopables");
              var ArrayPrototype = Array.prototype;
              if (ArrayPrototype[UNSCOPABLES] == void 0) {
                definePropertyModule.f(ArrayPrototype, UNSCOPABLES, {
                  configurable: true,
                  value: create(null)
                });
              }
              module2.exports = function(key) {
                ArrayPrototype[UNSCOPABLES][key] = true;
              };
            })
          ),
          /***/
          "44e7": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isObject2 = __webpack_require__("861d");
              var classof = __webpack_require__("c6b6");
              var wellKnownSymbol = __webpack_require__("b622");
              var MATCH = wellKnownSymbol("match");
              module2.exports = function(it) {
                var isRegExp2;
                return isObject2(it) && ((isRegExp2 = it[MATCH]) !== void 0 ? !!isRegExp2 : classof(it) == "RegExp");
              };
            })
          ),
          /***/
          "4930": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              module2.exports = !!Object.getOwnPropertySymbols && !fails(function() {
                return !String(Symbol());
              });
            })
          ),
          /***/
          "4d64": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toIndexedObject = __webpack_require__("fc6a");
              var toLength = __webpack_require__("50c4");
              var toAbsoluteIndex = __webpack_require__("23cb");
              var createMethod = function(IS_INCLUDES) {
                return function($this, el, fromIndex) {
                  var O2 = toIndexedObject($this);
                  var length = toLength(O2.length);
                  var index2 = toAbsoluteIndex(fromIndex, length);
                  var value;
                  if (IS_INCLUDES && el != el) while (length > index2) {
                    value = O2[index2++];
                    if (value != value) return true;
                  }
                  else for (; length > index2; index2++) {
                    if ((IS_INCLUDES || index2 in O2) && O2[index2] === el) return IS_INCLUDES || index2 || 0;
                  }
                  return !IS_INCLUDES && -1;
                };
              };
              module2.exports = {
                // `Array.prototype.includes` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.includes
                includes: createMethod(true),
                // `Array.prototype.indexOf` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.indexof
                indexOf: createMethod(false)
              };
            })
          ),
          /***/
          "4de4": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $filter = __webpack_require__("b727").filter;
              var arrayMethodHasSpeciesSupport = __webpack_require__("1dde");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("filter");
              var USES_TO_LENGTH = arrayMethodUsesToLength("filter");
              $2({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT || !USES_TO_LENGTH }, {
                filter: function filter2(callbackfn) {
                  return $filter(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
            })
          ),
          /***/
          "4df4": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var bind2 = __webpack_require__("0366");
              var toObject = __webpack_require__("7b0b");
              var callWithSafeIterationClosing = __webpack_require__("9bdd");
              var isArrayIteratorMethod = __webpack_require__("e95a");
              var toLength = __webpack_require__("50c4");
              var createProperty = __webpack_require__("8418");
              var getIteratorMethod = __webpack_require__("35a1");
              module2.exports = function from(arrayLike) {
                var O2 = toObject(arrayLike);
                var C2 = typeof this == "function" ? this : Array;
                var argumentsLength = arguments.length;
                var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
                var mapping = mapfn !== void 0;
                var iteratorMethod = getIteratorMethod(O2);
                var index2 = 0;
                var length, result, step, iterator2, next, value;
                if (mapping) mapfn = bind2(mapfn, argumentsLength > 2 ? arguments[2] : void 0, 2);
                if (iteratorMethod != void 0 && !(C2 == Array && isArrayIteratorMethod(iteratorMethod))) {
                  iterator2 = iteratorMethod.call(O2);
                  next = iterator2.next;
                  result = new C2();
                  for (; !(step = next.call(iterator2)).done; index2++) {
                    value = mapping ? callWithSafeIterationClosing(iterator2, mapfn, [step.value, index2], true) : step.value;
                    createProperty(result, index2, value);
                  }
                } else {
                  length = toLength(O2.length);
                  result = new C2(length);
                  for (; length > index2; index2++) {
                    value = mapping ? mapfn(O2[index2], index2) : O2[index2];
                    createProperty(result, index2, value);
                  }
                }
                result.length = index2;
                return result;
              };
            })
          ),
          /***/
          "4fad": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $entries = __webpack_require__("6f53").entries;
              $2({ target: "Object", stat: true }, {
                entries: function entries(O2) {
                  return $entries(O2);
                }
              });
            })
          ),
          /***/
          "50c4": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toInteger = __webpack_require__("a691");
              var min = Math.min;
              module2.exports = function(argument) {
                return argument > 0 ? min(toInteger(argument), 9007199254740991) : 0;
              };
            })
          ),
          /***/
          "5135": (
            /***/
            (function(module2, exports$12) {
              var hasOwnProperty2 = {}.hasOwnProperty;
              module2.exports = function(it, key) {
                return hasOwnProperty2.call(it, key);
              };
            })
          ),
          /***/
          "5319": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fixRegExpWellKnownSymbolLogic = __webpack_require__("d784");
              var anObject = __webpack_require__("825a");
              var toObject = __webpack_require__("7b0b");
              var toLength = __webpack_require__("50c4");
              var toInteger = __webpack_require__("a691");
              var requireObjectCoercible = __webpack_require__("1d80");
              var advanceStringIndex = __webpack_require__("8aa5");
              var regExpExec = __webpack_require__("14c3");
              var max = Math.max;
              var min = Math.min;
              var floor = Math.floor;
              var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d\d?|<[^>]*>)/g;
              var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d\d?)/g;
              var maybeToString = function(it) {
                return it === void 0 ? it : String(it);
              };
              fixRegExpWellKnownSymbolLogic("replace", 2, function(REPLACE, nativeReplace, maybeCallNative, reason) {
                var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = reason.REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE;
                var REPLACE_KEEPS_$0 = reason.REPLACE_KEEPS_$0;
                var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? "$" : "$0";
                return [
                  // `String.prototype.replace` method
                  // https://tc39.github.io/ecma262/#sec-string.prototype.replace
                  function replace(searchValue, replaceValue) {
                    var O2 = requireObjectCoercible(this);
                    var replacer = searchValue == void 0 ? void 0 : searchValue[REPLACE];
                    return replacer !== void 0 ? replacer.call(searchValue, O2, replaceValue) : nativeReplace.call(String(O2), searchValue, replaceValue);
                  },
                  // `RegExp.prototype[@@replace]` method
                  // https://tc39.github.io/ecma262/#sec-regexp.prototype-@@replace
                  function(regexp, replaceValue) {
                    if (!REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE && REPLACE_KEEPS_$0 || typeof replaceValue === "string" && replaceValue.indexOf(UNSAFE_SUBSTITUTE) === -1) {
                      var res = maybeCallNative(nativeReplace, regexp, this, replaceValue);
                      if (res.done) return res.value;
                    }
                    var rx = anObject(regexp);
                    var S = String(this);
                    var functionalReplace = typeof replaceValue === "function";
                    if (!functionalReplace) replaceValue = String(replaceValue);
                    var global2 = rx.global;
                    if (global2) {
                      var fullUnicode = rx.unicode;
                      rx.lastIndex = 0;
                    }
                    var results = [];
                    while (true) {
                      var result = regExpExec(rx, S);
                      if (result === null) break;
                      results.push(result);
                      if (!global2) break;
                      var matchStr = String(result[0]);
                      if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
                    }
                    var accumulatedResult = "";
                    var nextSourcePosition = 0;
                    for (var i2 = 0; i2 < results.length; i2++) {
                      result = results[i2];
                      var matched = String(result[0]);
                      var position = max(min(toInteger(result.index), S.length), 0);
                      var captures = [];
                      for (var j = 1; j < result.length; j++) captures.push(maybeToString(result[j]));
                      var namedCaptures = result.groups;
                      if (functionalReplace) {
                        var replacerArgs = [matched].concat(captures, position, S);
                        if (namedCaptures !== void 0) replacerArgs.push(namedCaptures);
                        var replacement = String(replaceValue.apply(void 0, replacerArgs));
                      } else {
                        replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
                      }
                      if (position >= nextSourcePosition) {
                        accumulatedResult += S.slice(nextSourcePosition, position) + replacement;
                        nextSourcePosition = position + matched.length;
                      }
                    }
                    return accumulatedResult + S.slice(nextSourcePosition);
                  }
                ];
                function getSubstitution(matched, str, position, captures, namedCaptures, replacement) {
                  var tailPos = position + matched.length;
                  var m2 = captures.length;
                  var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
                  if (namedCaptures !== void 0) {
                    namedCaptures = toObject(namedCaptures);
                    symbols = SUBSTITUTION_SYMBOLS;
                  }
                  return nativeReplace.call(replacement, symbols, function(match, ch) {
                    var capture;
                    switch (ch.charAt(0)) {
                      case "$":
                        return "$";
                      case "&":
                        return matched;
                      case "`":
                        return str.slice(0, position);
                      case "'":
                        return str.slice(tailPos);
                      case "<":
                        capture = namedCaptures[ch.slice(1, -1)];
                        break;
                      default:
                        var n = +ch;
                        if (n === 0) return match;
                        if (n > m2) {
                          var f2 = floor(n / 10);
                          if (f2 === 0) return match;
                          if (f2 <= m2) return captures[f2 - 1] === void 0 ? ch.charAt(1) : captures[f2 - 1] + ch.charAt(1);
                          return match;
                        }
                        capture = captures[n - 1];
                    }
                    return capture === void 0 ? "" : capture;
                  });
                }
              });
            })
          ),
          /***/
          "5692": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var IS_PURE = __webpack_require__("c430");
              var store = __webpack_require__("c6cd");
              (module2.exports = function(key, value) {
                return store[key] || (store[key] = value !== void 0 ? value : {});
              })("versions", []).push({
                version: "3.6.5",
                mode: IS_PURE ? "pure" : "global",
                copyright: "© 2020 Denis Pushkarev (zloirock.ru)"
              });
            })
          ),
          /***/
          "56ef": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var getBuiltIn = __webpack_require__("d066");
              var getOwnPropertyNamesModule = __webpack_require__("241c");
              var getOwnPropertySymbolsModule = __webpack_require__("7418");
              var anObject = __webpack_require__("825a");
              module2.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys2(it) {
                var keys = getOwnPropertyNamesModule.f(anObject(it));
                var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
                return getOwnPropertySymbols ? keys.concat(getOwnPropertySymbols(it)) : keys;
              };
            })
          ),
          /***/
          "5a34": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isRegExp2 = __webpack_require__("44e7");
              module2.exports = function(it) {
                if (isRegExp2(it)) {
                  throw TypeError("The method doesn't accept regular expressions");
                }
                return it;
              };
            })
          ),
          /***/
          "5c6c": (
            /***/
            (function(module2, exports$12) {
              module2.exports = function(bitmap, value) {
                return {
                  enumerable: !(bitmap & 1),
                  configurable: !(bitmap & 2),
                  writable: !(bitmap & 4),
                  value
                };
              };
            })
          ),
          /***/
          "5db7": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var flattenIntoArray = __webpack_require__("a2bf");
              var toObject = __webpack_require__("7b0b");
              var toLength = __webpack_require__("50c4");
              var aFunction = __webpack_require__("1c0b");
              var arraySpeciesCreate = __webpack_require__("65f0");
              $2({ target: "Array", proto: true }, {
                flatMap: function flatMap(callbackfn) {
                  var O2 = toObject(this);
                  var sourceLen = toLength(O2.length);
                  var A2;
                  aFunction(callbackfn);
                  A2 = arraySpeciesCreate(O2, 0);
                  A2.length = flattenIntoArray(A2, O2, O2, sourceLen, 0, 1, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
                  return A2;
                }
              });
            })
          ),
          /***/
          "6547": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toInteger = __webpack_require__("a691");
              var requireObjectCoercible = __webpack_require__("1d80");
              var createMethod = function(CONVERT_TO_STRING) {
                return function($this, pos) {
                  var S = String(requireObjectCoercible($this));
                  var position = toInteger(pos);
                  var size = S.length;
                  var first, second;
                  if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
                  first = S.charCodeAt(position);
                  return first < 55296 || first > 56319 || position + 1 === size || (second = S.charCodeAt(position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? S.charAt(position) : first : CONVERT_TO_STRING ? S.slice(position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
                };
              };
              module2.exports = {
                // `String.prototype.codePointAt` method
                // https://tc39.github.io/ecma262/#sec-string.prototype.codepointat
                codeAt: createMethod(false),
                // `String.prototype.at` method
                // https://github.com/mathiasbynens/String.prototype.at
                charAt: createMethod(true)
              };
            })
          ),
          /***/
          "65f0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isObject2 = __webpack_require__("861d");
              var isArray2 = __webpack_require__("e8b5");
              var wellKnownSymbol = __webpack_require__("b622");
              var SPECIES = wellKnownSymbol("species");
              module2.exports = function(originalArray, length) {
                var C2;
                if (isArray2(originalArray)) {
                  C2 = originalArray.constructor;
                  if (typeof C2 == "function" && (C2 === Array || isArray2(C2.prototype))) C2 = void 0;
                  else if (isObject2(C2)) {
                    C2 = C2[SPECIES];
                    if (C2 === null) C2 = void 0;
                  }
                }
                return new (C2 === void 0 ? Array : C2)(length === 0 ? 0 : length);
              };
            })
          ),
          /***/
          "69f3": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var NATIVE_WEAK_MAP = __webpack_require__("7f9a");
              var global2 = __webpack_require__("da84");
              var isObject2 = __webpack_require__("861d");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var objectHas = __webpack_require__("5135");
              var sharedKey = __webpack_require__("f772");
              var hiddenKeys = __webpack_require__("d012");
              var WeakMap2 = global2.WeakMap;
              var set, get, has;
              var enforce = function(it) {
                return has(it) ? get(it) : set(it, {});
              };
              var getterFor = function(TYPE) {
                return function(it) {
                  var state;
                  if (!isObject2(it) || (state = get(it)).type !== TYPE) {
                    throw TypeError("Incompatible receiver, " + TYPE + " required");
                  }
                  return state;
                };
              };
              if (NATIVE_WEAK_MAP) {
                var store = new WeakMap2();
                var wmget = store.get;
                var wmhas = store.has;
                var wmset = store.set;
                set = function(it, metadata) {
                  wmset.call(store, it, metadata);
                  return metadata;
                };
                get = function(it) {
                  return wmget.call(store, it) || {};
                };
                has = function(it) {
                  return wmhas.call(store, it);
                };
              } else {
                var STATE = sharedKey("state");
                hiddenKeys[STATE] = true;
                set = function(it, metadata) {
                  createNonEnumerableProperty(it, STATE, metadata);
                  return metadata;
                };
                get = function(it) {
                  return objectHas(it, STATE) ? it[STATE] : {};
                };
                has = function(it) {
                  return objectHas(it, STATE);
                };
              }
              module2.exports = {
                set,
                get,
                has,
                enforce,
                getterFor
              };
            })
          ),
          /***/
          "6eeb": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var has = __webpack_require__("5135");
              var setGlobal = __webpack_require__("ce4e");
              var inspectSource = __webpack_require__("8925");
              var InternalStateModule = __webpack_require__("69f3");
              var getInternalState = InternalStateModule.get;
              var enforceInternalState = InternalStateModule.enforce;
              var TEMPLATE = String(String).split("String");
              (module2.exports = function(O2, key, value, options) {
                var unsafe = options ? !!options.unsafe : false;
                var simple = options ? !!options.enumerable : false;
                var noTargetGet = options ? !!options.noTargetGet : false;
                if (typeof value == "function") {
                  if (typeof key == "string" && !has(value, "name")) createNonEnumerableProperty(value, "name", key);
                  enforceInternalState(value).source = TEMPLATE.join(typeof key == "string" ? key : "");
                }
                if (O2 === global2) {
                  if (simple) O2[key] = value;
                  else setGlobal(key, value);
                  return;
                } else if (!unsafe) {
                  delete O2[key];
                } else if (!noTargetGet && O2[key]) {
                  simple = true;
                }
                if (simple) O2[key] = value;
                else createNonEnumerableProperty(O2, key, value);
              })(Function.prototype, "toString", function toString3() {
                return typeof this == "function" && getInternalState(this).source || inspectSource(this);
              });
            })
          ),
          /***/
          "6f53": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var objectKeys = __webpack_require__("df75");
              var toIndexedObject = __webpack_require__("fc6a");
              var propertyIsEnumerable = __webpack_require__("d1e7").f;
              var createMethod = function(TO_ENTRIES) {
                return function(it) {
                  var O2 = toIndexedObject(it);
                  var keys = objectKeys(O2);
                  var length = keys.length;
                  var i2 = 0;
                  var result = [];
                  var key;
                  while (length > i2) {
                    key = keys[i2++];
                    if (!DESCRIPTORS || propertyIsEnumerable.call(O2, key)) {
                      result.push(TO_ENTRIES ? [key, O2[key]] : O2[key]);
                    }
                  }
                  return result;
                };
              };
              module2.exports = {
                // `Object.entries` method
                // https://tc39.github.io/ecma262/#sec-object.entries
                entries: createMethod(true),
                // `Object.values` method
                // https://tc39.github.io/ecma262/#sec-object.values
                values: createMethod(false)
              };
            })
          ),
          /***/
          "73d9": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var addToUnscopables = __webpack_require__("44d2");
              addToUnscopables("flatMap");
            })
          ),
          /***/
          "7418": (
            /***/
            (function(module2, exports$12) {
              exports$12.f = Object.getOwnPropertySymbols;
            })
          ),
          /***/
          "746f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var path = __webpack_require__("428f");
              var has = __webpack_require__("5135");
              var wrappedWellKnownSymbolModule = __webpack_require__("e538");
              var defineProperty = __webpack_require__("9bf2").f;
              module2.exports = function(NAME) {
                var Symbol2 = path.Symbol || (path.Symbol = {});
                if (!has(Symbol2, NAME)) defineProperty(Symbol2, NAME, {
                  value: wrappedWellKnownSymbolModule.f(NAME)
                });
              };
            })
          ),
          /***/
          "7839": (
            /***/
            (function(module2, exports$12) {
              module2.exports = [
                "constructor",
                "hasOwnProperty",
                "isPrototypeOf",
                "propertyIsEnumerable",
                "toLocaleString",
                "toString",
                "valueOf"
              ];
            })
          ),
          /***/
          "7b0b": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var requireObjectCoercible = __webpack_require__("1d80");
              module2.exports = function(argument) {
                return Object(requireObjectCoercible(argument));
              };
            })
          ),
          /***/
          "7c73": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var anObject = __webpack_require__("825a");
              var defineProperties = __webpack_require__("37e8");
              var enumBugKeys = __webpack_require__("7839");
              var hiddenKeys = __webpack_require__("d012");
              var html = __webpack_require__("1be4");
              var documentCreateElement = __webpack_require__("cc12");
              var sharedKey = __webpack_require__("f772");
              var GT = ">";
              var LT = "<";
              var PROTOTYPE = "prototype";
              var SCRIPT = "script";
              var IE_PROTO = sharedKey("IE_PROTO");
              var EmptyConstructor = function() {
              };
              var scriptTag = function(content) {
                return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
              };
              var NullProtoObjectViaActiveX = function(activeXDocument2) {
                activeXDocument2.write(scriptTag(""));
                activeXDocument2.close();
                var temp = activeXDocument2.parentWindow.Object;
                activeXDocument2 = null;
                return temp;
              };
              var NullProtoObjectViaIFrame = function() {
                var iframe = documentCreateElement("iframe");
                var JS = "java" + SCRIPT + ":";
                var iframeDocument;
                iframe.style.display = "none";
                html.appendChild(iframe);
                iframe.src = String(JS);
                iframeDocument = iframe.contentWindow.document;
                iframeDocument.open();
                iframeDocument.write(scriptTag("document.F=Object"));
                iframeDocument.close();
                return iframeDocument.F;
              };
              var activeXDocument;
              var NullProtoObject = function() {
                try {
                  activeXDocument = document.domain && new ActiveXObject("htmlfile");
                } catch (error) {
                }
                NullProtoObject = activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame();
                var length = enumBugKeys.length;
                while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
                return NullProtoObject();
              };
              hiddenKeys[IE_PROTO] = true;
              module2.exports = Object.create || function create(O2, Properties) {
                var result;
                if (O2 !== null) {
                  EmptyConstructor[PROTOTYPE] = anObject(O2);
                  result = new EmptyConstructor();
                  EmptyConstructor[PROTOTYPE] = null;
                  result[IE_PROTO] = O2;
                } else result = NullProtoObject();
                return Properties === void 0 ? result : defineProperties(result, Properties);
              };
            })
          ),
          /***/
          "7dd0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var createIteratorConstructor = __webpack_require__("9ed3");
              var getPrototypeOf2 = __webpack_require__("e163");
              var setPrototypeOf = __webpack_require__("d2bb");
              var setToStringTag = __webpack_require__("d44e");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var redefine = __webpack_require__("6eeb");
              var wellKnownSymbol = __webpack_require__("b622");
              var IS_PURE = __webpack_require__("c430");
              var Iterators = __webpack_require__("3f8c");
              var IteratorsCore = __webpack_require__("ae93");
              var IteratorPrototype = IteratorsCore.IteratorPrototype;
              var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
              var ITERATOR = wellKnownSymbol("iterator");
              var KEYS = "keys";
              var VALUES = "values";
              var ENTRIES = "entries";
              var returnThis = function() {
                return this;
              };
              module2.exports = function(Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
                createIteratorConstructor(IteratorConstructor, NAME, next);
                var getIterationMethod = function(KIND) {
                  if (KIND === DEFAULT && defaultIterator) return defaultIterator;
                  if (!BUGGY_SAFARI_ITERATORS && KIND in IterablePrototype) return IterablePrototype[KIND];
                  switch (KIND) {
                    case KEYS:
                      return function keys() {
                        return new IteratorConstructor(this, KIND);
                      };
                    case VALUES:
                      return function values() {
                        return new IteratorConstructor(this, KIND);
                      };
                    case ENTRIES:
                      return function entries() {
                        return new IteratorConstructor(this, KIND);
                      };
                  }
                  return function() {
                    return new IteratorConstructor(this);
                  };
                };
                var TO_STRING_TAG = NAME + " Iterator";
                var INCORRECT_VALUES_NAME = false;
                var IterablePrototype = Iterable.prototype;
                var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
                var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
                var anyNativeIterator = NAME == "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
                var CurrentIteratorPrototype, methods, KEY;
                if (anyNativeIterator) {
                  CurrentIteratorPrototype = getPrototypeOf2(anyNativeIterator.call(new Iterable()));
                  if (IteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
                    if (!IS_PURE && getPrototypeOf2(CurrentIteratorPrototype) !== IteratorPrototype) {
                      if (setPrototypeOf) {
                        setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
                      } else if (typeof CurrentIteratorPrototype[ITERATOR] != "function") {
                        createNonEnumerableProperty(CurrentIteratorPrototype, ITERATOR, returnThis);
                      }
                    }
                    setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
                    if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
                  }
                }
                if (DEFAULT == VALUES && nativeIterator && nativeIterator.name !== VALUES) {
                  INCORRECT_VALUES_NAME = true;
                  defaultIterator = function values() {
                    return nativeIterator.call(this);
                  };
                }
                if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
                  createNonEnumerableProperty(IterablePrototype, ITERATOR, defaultIterator);
                }
                Iterators[NAME] = defaultIterator;
                if (DEFAULT) {
                  methods = {
                    values: getIterationMethod(VALUES),
                    keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
                    entries: getIterationMethod(ENTRIES)
                  };
                  if (FORCED) for (KEY in methods) {
                    if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
                      redefine(IterablePrototype, KEY, methods[KEY]);
                    }
                  }
                  else $2({ target: NAME, proto: true, forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME }, methods);
                }
                return methods;
              };
            })
          ),
          /***/
          "7f9a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var inspectSource = __webpack_require__("8925");
              var WeakMap2 = global2.WeakMap;
              module2.exports = typeof WeakMap2 === "function" && /native code/.test(inspectSource(WeakMap2));
            })
          ),
          /***/
          "825a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isObject2 = __webpack_require__("861d");
              module2.exports = function(it) {
                if (!isObject2(it)) {
                  throw TypeError(String(it) + " is not an object");
                }
                return it;
              };
            })
          ),
          /***/
          "83ab": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              module2.exports = !fails(function() {
                return Object.defineProperty({}, 1, { get: function() {
                  return 7;
                } })[1] != 7;
              });
            })
          ),
          /***/
          "8418": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toPrimitive = __webpack_require__("c04e");
              var definePropertyModule = __webpack_require__("9bf2");
              var createPropertyDescriptor = __webpack_require__("5c6c");
              module2.exports = function(object, key, value) {
                var propertyKey = toPrimitive(key);
                if (propertyKey in object) definePropertyModule.f(object, propertyKey, createPropertyDescriptor(0, value));
                else object[propertyKey] = value;
              };
            })
          ),
          /***/
          "861d": (
            /***/
            (function(module2, exports$12) {
              module2.exports = function(it) {
                return typeof it === "object" ? it !== null : typeof it === "function";
              };
            })
          ),
          /***/
          "8875": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;
              (function(root, factory2) {
                {
                  !(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = factory2, __WEBPACK_AMD_DEFINE_RESULT__ = typeof __WEBPACK_AMD_DEFINE_FACTORY__ === "function" ? __WEBPACK_AMD_DEFINE_FACTORY__.apply(exports$12, __WEBPACK_AMD_DEFINE_ARRAY__) : __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_RESULT__ !== void 0 && (module2.exports = __WEBPACK_AMD_DEFINE_RESULT__));
                }
              })(typeof self !== "undefined" ? self : this, function() {
                function getCurrentScript() {
                  var descriptor = Object.getOwnPropertyDescriptor(document, "currentScript");
                  if (!descriptor && "currentScript" in document && document.currentScript) {
                    return document.currentScript;
                  }
                  if (descriptor && descriptor.get !== getCurrentScript && document.currentScript) {
                    return document.currentScript;
                  }
                  try {
                    throw new Error();
                  } catch (err) {
                    var ieStackRegExp = /.*at [^(]*\((.*):(.+):(.+)\)$/ig, ffStackRegExp = /@([^@]*):(\d+):(\d+)\s*$/ig, stackDetails = ieStackRegExp.exec(err.stack) || ffStackRegExp.exec(err.stack), scriptLocation = stackDetails && stackDetails[1] || false, line = stackDetails && stackDetails[2] || false, currentLocation = document.location.href.replace(document.location.hash, ""), pageSource, inlineScriptSourceRegExp, inlineScriptSource, scripts = document.getElementsByTagName("script");
                    if (scriptLocation === currentLocation) {
                      pageSource = document.documentElement.outerHTML;
                      inlineScriptSourceRegExp = new RegExp("(?:[^\\n]+?\\n){0," + (line - 2) + "}[^<]*<script>([\\d\\D]*?)<\\/script>[\\d\\D]*", "i");
                      inlineScriptSource = pageSource.replace(inlineScriptSourceRegExp, "$1").trim();
                    }
                    for (var i2 = 0; i2 < scripts.length; i2++) {
                      if (scripts[i2].readyState === "interactive") {
                        return scripts[i2];
                      }
                      if (scripts[i2].src === scriptLocation) {
                        return scripts[i2];
                      }
                      if (scriptLocation === currentLocation && scripts[i2].innerHTML && scripts[i2].innerHTML.trim() === inlineScriptSource) {
                        return scripts[i2];
                      }
                    }
                    return null;
                  }
                }
                return getCurrentScript;
              });
            })
          ),
          /***/
          "8925": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var store = __webpack_require__("c6cd");
              var functionToString = Function.toString;
              if (typeof store.inspectSource != "function") {
                store.inspectSource = function(it) {
                  return functionToString.call(it);
                };
              }
              module2.exports = store.inspectSource;
            })
          ),
          /***/
          "8aa5": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var charAt = __webpack_require__("6547").charAt;
              module2.exports = function(S, index2, unicode) {
                return index2 + (unicode ? charAt(S, index2).length : 1);
              };
            })
          ),
          /***/
          "8bbf": (
            /***/
            (function(module2, exports$12) {
              module2.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;
            })
          ),
          /***/
          "90e3": (
            /***/
            (function(module2, exports$12) {
              var id = 0;
              var postfix = Math.random();
              module2.exports = function(key) {
                return "Symbol(" + String(key === void 0 ? "" : key) + ")_" + (++id + postfix).toString(36);
              };
            })
          ),
          /***/
          "9112": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var definePropertyModule = __webpack_require__("9bf2");
              var createPropertyDescriptor = __webpack_require__("5c6c");
              module2.exports = DESCRIPTORS ? function(object, key, value) {
                return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
              } : function(object, key, value) {
                object[key] = value;
                return object;
              };
            })
          ),
          /***/
          "9263": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var regexpFlags = __webpack_require__("ad6d");
              var stickyHelpers = __webpack_require__("9f7f");
              var nativeExec = RegExp.prototype.exec;
              var nativeReplace = String.prototype.replace;
              var patchedExec = nativeExec;
              var UPDATES_LAST_INDEX_WRONG = (function() {
                var re1 = /a/;
                var re2 = /b*/g;
                nativeExec.call(re1, "a");
                nativeExec.call(re2, "a");
                return re1.lastIndex !== 0 || re2.lastIndex !== 0;
              })();
              var UNSUPPORTED_Y = stickyHelpers.UNSUPPORTED_Y || stickyHelpers.BROKEN_CARET;
              var NPCG_INCLUDED = /()??/.exec("")[1] !== void 0;
              var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y;
              if (PATCH) {
                patchedExec = function exec(str) {
                  var re = this;
                  var lastIndex, reCopy, match, i2;
                  var sticky = UNSUPPORTED_Y && re.sticky;
                  var flags = regexpFlags.call(re);
                  var source = re.source;
                  var charsAdded = 0;
                  var strCopy = str;
                  if (sticky) {
                    flags = flags.replace("y", "");
                    if (flags.indexOf("g") === -1) {
                      flags += "g";
                    }
                    strCopy = String(str).slice(re.lastIndex);
                    if (re.lastIndex > 0 && (!re.multiline || re.multiline && str[re.lastIndex - 1] !== "\n")) {
                      source = "(?: " + source + ")";
                      strCopy = " " + strCopy;
                      charsAdded++;
                    }
                    reCopy = new RegExp("^(?:" + source + ")", flags);
                  }
                  if (NPCG_INCLUDED) {
                    reCopy = new RegExp("^" + source + "$(?!\\s)", flags);
                  }
                  if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;
                  match = nativeExec.call(sticky ? reCopy : re, strCopy);
                  if (sticky) {
                    if (match) {
                      match.input = match.input.slice(charsAdded);
                      match[0] = match[0].slice(charsAdded);
                      match.index = re.lastIndex;
                      re.lastIndex += match[0].length;
                    } else re.lastIndex = 0;
                  } else if (UPDATES_LAST_INDEX_WRONG && match) {
                    re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
                  }
                  if (NPCG_INCLUDED && match && match.length > 1) {
                    nativeReplace.call(match[0], reCopy, function() {
                      for (i2 = 1; i2 < arguments.length - 2; i2++) {
                        if (arguments[i2] === void 0) match[i2] = void 0;
                      }
                    });
                  }
                  return match;
                };
              }
              module2.exports = patchedExec;
            })
          ),
          /***/
          "94ca": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              var replacement = /#|\.prototype\./;
              var isForced = function(feature, detection) {
                var value = data[normalize(feature)];
                return value == POLYFILL ? true : value == NATIVE ? false : typeof detection == "function" ? fails(detection) : !!detection;
              };
              var normalize = isForced.normalize = function(string) {
                return String(string).replace(replacement, ".").toLowerCase();
              };
              var data = isForced.data = {};
              var NATIVE = isForced.NATIVE = "N";
              var POLYFILL = isForced.POLYFILL = "P";
              module2.exports = isForced;
            })
          ),
          /***/
          "99af": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var fails = __webpack_require__("d039");
              var isArray2 = __webpack_require__("e8b5");
              var isObject2 = __webpack_require__("861d");
              var toObject = __webpack_require__("7b0b");
              var toLength = __webpack_require__("50c4");
              var createProperty = __webpack_require__("8418");
              var arraySpeciesCreate = __webpack_require__("65f0");
              var arrayMethodHasSpeciesSupport = __webpack_require__("1dde");
              var wellKnownSymbol = __webpack_require__("b622");
              var V8_VERSION = __webpack_require__("2d00");
              var IS_CONCAT_SPREADABLE = wellKnownSymbol("isConcatSpreadable");
              var MAX_SAFE_INTEGER = 9007199254740991;
              var MAXIMUM_ALLOWED_INDEX_EXCEEDED = "Maximum allowed index exceeded";
              var IS_CONCAT_SPREADABLE_SUPPORT = V8_VERSION >= 51 || !fails(function() {
                var array = [];
                array[IS_CONCAT_SPREADABLE] = false;
                return array.concat()[0] !== array;
              });
              var SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("concat");
              var isConcatSpreadable = function(O2) {
                if (!isObject2(O2)) return false;
                var spreadable = O2[IS_CONCAT_SPREADABLE];
                return spreadable !== void 0 ? !!spreadable : isArray2(O2);
              };
              var FORCED = !IS_CONCAT_SPREADABLE_SUPPORT || !SPECIES_SUPPORT;
              $2({ target: "Array", proto: true, forced: FORCED }, {
                concat: function concat(arg) {
                  var O2 = toObject(this);
                  var A2 = arraySpeciesCreate(O2, 0);
                  var n = 0;
                  var i2, k, length, len, E;
                  for (i2 = -1, length = arguments.length; i2 < length; i2++) {
                    E = i2 === -1 ? O2 : arguments[i2];
                    if (isConcatSpreadable(E)) {
                      len = toLength(E.length);
                      if (n + len > MAX_SAFE_INTEGER) throw TypeError(MAXIMUM_ALLOWED_INDEX_EXCEEDED);
                      for (k = 0; k < len; k++, n++) if (k in E) createProperty(A2, n, E[k]);
                    } else {
                      if (n >= MAX_SAFE_INTEGER) throw TypeError(MAXIMUM_ALLOWED_INDEX_EXCEEDED);
                      createProperty(A2, n++, E);
                    }
                  }
                  A2.length = n;
                  return A2;
                }
              });
            })
          ),
          /***/
          "9bdd": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var anObject = __webpack_require__("825a");
              module2.exports = function(iterator2, fn, value, ENTRIES) {
                try {
                  return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
                } catch (error) {
                  var returnMethod = iterator2["return"];
                  if (returnMethod !== void 0) anObject(returnMethod.call(iterator2));
                  throw error;
                }
              };
            })
          ),
          /***/
          "9bf2": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var IE8_DOM_DEFINE = __webpack_require__("0cfb");
              var anObject = __webpack_require__("825a");
              var toPrimitive = __webpack_require__("c04e");
              var nativeDefineProperty = Object.defineProperty;
              exports$12.f = DESCRIPTORS ? nativeDefineProperty : function defineProperty(O2, P, Attributes) {
                anObject(O2);
                P = toPrimitive(P, true);
                anObject(Attributes);
                if (IE8_DOM_DEFINE) try {
                  return nativeDefineProperty(O2, P, Attributes);
                } catch (error) {
                }
                if ("get" in Attributes || "set" in Attributes) throw TypeError("Accessors not supported");
                if ("value" in Attributes) O2[P] = Attributes.value;
                return O2;
              };
            })
          ),
          /***/
          "9ed3": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var IteratorPrototype = __webpack_require__("ae93").IteratorPrototype;
              var create = __webpack_require__("7c73");
              var createPropertyDescriptor = __webpack_require__("5c6c");
              var setToStringTag = __webpack_require__("d44e");
              var Iterators = __webpack_require__("3f8c");
              var returnThis = function() {
                return this;
              };
              module2.exports = function(IteratorConstructor, NAME, next) {
                var TO_STRING_TAG = NAME + " Iterator";
                IteratorConstructor.prototype = create(IteratorPrototype, { next: createPropertyDescriptor(1, next) });
                setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
                Iterators[TO_STRING_TAG] = returnThis;
                return IteratorConstructor;
              };
            })
          ),
          /***/
          "9f7f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              function RE(s2, f2) {
                return RegExp(s2, f2);
              }
              exports$12.UNSUPPORTED_Y = fails(function() {
                var re = RE("a", "y");
                re.lastIndex = 2;
                return re.exec("abcd") != null;
              });
              exports$12.BROKEN_CARET = fails(function() {
                var re = RE("^r", "gy");
                re.lastIndex = 2;
                return re.exec("str") != null;
              });
            })
          ),
          /***/
          "a2bf": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isArray2 = __webpack_require__("e8b5");
              var toLength = __webpack_require__("50c4");
              var bind2 = __webpack_require__("0366");
              var flattenIntoArray = function(target, original, source, sourceLen, start, depth, mapper, thisArg) {
                var targetIndex = start;
                var sourceIndex = 0;
                var mapFn = mapper ? bind2(mapper, thisArg, 3) : false;
                var element;
                while (sourceIndex < sourceLen) {
                  if (sourceIndex in source) {
                    element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];
                    if (depth > 0 && isArray2(element)) {
                      targetIndex = flattenIntoArray(target, original, element, toLength(element.length), targetIndex, depth - 1) - 1;
                    } else {
                      if (targetIndex >= 9007199254740991) throw TypeError("Exceed the acceptable array length");
                      target[targetIndex] = element;
                    }
                    targetIndex++;
                  }
                  sourceIndex++;
                }
                return targetIndex;
              };
              module2.exports = flattenIntoArray;
            })
          ),
          /***/
          "a352": (
            /***/
            (function(module2, exports$12) {
              module2.exports = __WEBPACK_EXTERNAL_MODULE_a352__;
            })
          ),
          /***/
          "a434": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var toAbsoluteIndex = __webpack_require__("23cb");
              var toInteger = __webpack_require__("a691");
              var toLength = __webpack_require__("50c4");
              var toObject = __webpack_require__("7b0b");
              var arraySpeciesCreate = __webpack_require__("65f0");
              var createProperty = __webpack_require__("8418");
              var arrayMethodHasSpeciesSupport = __webpack_require__("1dde");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("splice");
              var USES_TO_LENGTH = arrayMethodUsesToLength("splice", { ACCESSORS: true, 0: 0, 1: 2 });
              var max = Math.max;
              var min = Math.min;
              var MAX_SAFE_INTEGER = 9007199254740991;
              var MAXIMUM_ALLOWED_LENGTH_EXCEEDED = "Maximum allowed length exceeded";
              $2({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT || !USES_TO_LENGTH }, {
                splice: function splice(start, deleteCount) {
                  var O2 = toObject(this);
                  var len = toLength(O2.length);
                  var actualStart = toAbsoluteIndex(start, len);
                  var argumentsLength = arguments.length;
                  var insertCount, actualDeleteCount, A2, k, from, to;
                  if (argumentsLength === 0) {
                    insertCount = actualDeleteCount = 0;
                  } else if (argumentsLength === 1) {
                    insertCount = 0;
                    actualDeleteCount = len - actualStart;
                  } else {
                    insertCount = argumentsLength - 2;
                    actualDeleteCount = min(max(toInteger(deleteCount), 0), len - actualStart);
                  }
                  if (len + insertCount - actualDeleteCount > MAX_SAFE_INTEGER) {
                    throw TypeError(MAXIMUM_ALLOWED_LENGTH_EXCEEDED);
                  }
                  A2 = arraySpeciesCreate(O2, actualDeleteCount);
                  for (k = 0; k < actualDeleteCount; k++) {
                    from = actualStart + k;
                    if (from in O2) createProperty(A2, k, O2[from]);
                  }
                  A2.length = actualDeleteCount;
                  if (insertCount < actualDeleteCount) {
                    for (k = actualStart; k < len - actualDeleteCount; k++) {
                      from = k + actualDeleteCount;
                      to = k + insertCount;
                      if (from in O2) O2[to] = O2[from];
                      else delete O2[to];
                    }
                    for (k = len; k > len - actualDeleteCount + insertCount; k--) delete O2[k - 1];
                  } else if (insertCount > actualDeleteCount) {
                    for (k = len - actualDeleteCount; k > actualStart; k--) {
                      from = k + actualDeleteCount - 1;
                      to = k + insertCount - 1;
                      if (from in O2) O2[to] = O2[from];
                      else delete O2[to];
                    }
                  }
                  for (k = 0; k < insertCount; k++) {
                    O2[k + actualStart] = arguments[k + 2];
                  }
                  O2.length = len - actualDeleteCount + insertCount;
                  return A2;
                }
              });
            })
          ),
          /***/
          "a4d3": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var global2 = __webpack_require__("da84");
              var getBuiltIn = __webpack_require__("d066");
              var IS_PURE = __webpack_require__("c430");
              var DESCRIPTORS = __webpack_require__("83ab");
              var NATIVE_SYMBOL = __webpack_require__("4930");
              var USE_SYMBOL_AS_UID = __webpack_require__("fdbf");
              var fails = __webpack_require__("d039");
              var has = __webpack_require__("5135");
              var isArray2 = __webpack_require__("e8b5");
              var isObject2 = __webpack_require__("861d");
              var anObject = __webpack_require__("825a");
              var toObject = __webpack_require__("7b0b");
              var toIndexedObject = __webpack_require__("fc6a");
              var toPrimitive = __webpack_require__("c04e");
              var createPropertyDescriptor = __webpack_require__("5c6c");
              var nativeObjectCreate = __webpack_require__("7c73");
              var objectKeys = __webpack_require__("df75");
              var getOwnPropertyNamesModule = __webpack_require__("241c");
              var getOwnPropertyNamesExternal = __webpack_require__("057f");
              var getOwnPropertySymbolsModule = __webpack_require__("7418");
              var getOwnPropertyDescriptorModule = __webpack_require__("06cf");
              var definePropertyModule = __webpack_require__("9bf2");
              var propertyIsEnumerableModule = __webpack_require__("d1e7");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var redefine = __webpack_require__("6eeb");
              var shared = __webpack_require__("5692");
              var sharedKey = __webpack_require__("f772");
              var hiddenKeys = __webpack_require__("d012");
              var uid = __webpack_require__("90e3");
              var wellKnownSymbol = __webpack_require__("b622");
              var wrappedWellKnownSymbolModule = __webpack_require__("e538");
              var defineWellKnownSymbol = __webpack_require__("746f");
              var setToStringTag = __webpack_require__("d44e");
              var InternalStateModule = __webpack_require__("69f3");
              var $forEach = __webpack_require__("b727").forEach;
              var HIDDEN = sharedKey("hidden");
              var SYMBOL = "Symbol";
              var PROTOTYPE = "prototype";
              var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
              var setInternalState = InternalStateModule.set;
              var getInternalState = InternalStateModule.getterFor(SYMBOL);
              var ObjectPrototype = Object[PROTOTYPE];
              var $Symbol = global2.Symbol;
              var $stringify = getBuiltIn("JSON", "stringify");
              var nativeGetOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
              var nativeDefineProperty = definePropertyModule.f;
              var nativeGetOwnPropertyNames = getOwnPropertyNamesExternal.f;
              var nativePropertyIsEnumerable = propertyIsEnumerableModule.f;
              var AllSymbols = shared("symbols");
              var ObjectPrototypeSymbols = shared("op-symbols");
              var StringToSymbolRegistry = shared("string-to-symbol-registry");
              var SymbolToStringRegistry = shared("symbol-to-string-registry");
              var WellKnownSymbolsStore = shared("wks");
              var QObject = global2.QObject;
              var USE_SETTER = !QObject || !QObject[PROTOTYPE] || !QObject[PROTOTYPE].findChild;
              var setSymbolDescriptor = DESCRIPTORS && fails(function() {
                return nativeObjectCreate(nativeDefineProperty({}, "a", {
                  get: function() {
                    return nativeDefineProperty(this, "a", { value: 7 }).a;
                  }
                })).a != 7;
              }) ? function(O2, P, Attributes) {
                var ObjectPrototypeDescriptor = nativeGetOwnPropertyDescriptor(ObjectPrototype, P);
                if (ObjectPrototypeDescriptor) delete ObjectPrototype[P];
                nativeDefineProperty(O2, P, Attributes);
                if (ObjectPrototypeDescriptor && O2 !== ObjectPrototype) {
                  nativeDefineProperty(ObjectPrototype, P, ObjectPrototypeDescriptor);
                }
              } : nativeDefineProperty;
              var wrap = function(tag, description) {
                var symbol = AllSymbols[tag] = nativeObjectCreate($Symbol[PROTOTYPE]);
                setInternalState(symbol, {
                  type: SYMBOL,
                  tag,
                  description
                });
                if (!DESCRIPTORS) symbol.description = description;
                return symbol;
              };
              var isSymbol2 = USE_SYMBOL_AS_UID ? function(it) {
                return typeof it == "symbol";
              } : function(it) {
                return Object(it) instanceof $Symbol;
              };
              var $defineProperty = function defineProperty(O2, P, Attributes) {
                if (O2 === ObjectPrototype) $defineProperty(ObjectPrototypeSymbols, P, Attributes);
                anObject(O2);
                var key = toPrimitive(P, true);
                anObject(Attributes);
                if (has(AllSymbols, key)) {
                  if (!Attributes.enumerable) {
                    if (!has(O2, HIDDEN)) nativeDefineProperty(O2, HIDDEN, createPropertyDescriptor(1, {}));
                    O2[HIDDEN][key] = true;
                  } else {
                    if (has(O2, HIDDEN) && O2[HIDDEN][key]) O2[HIDDEN][key] = false;
                    Attributes = nativeObjectCreate(Attributes, { enumerable: createPropertyDescriptor(0, false) });
                  }
                  return setSymbolDescriptor(O2, key, Attributes);
                }
                return nativeDefineProperty(O2, key, Attributes);
              };
              var $defineProperties = function defineProperties(O2, Properties) {
                anObject(O2);
                var properties = toIndexedObject(Properties);
                var keys = objectKeys(properties).concat($getOwnPropertySymbols(properties));
                $forEach(keys, function(key) {
                  if (!DESCRIPTORS || $propertyIsEnumerable.call(properties, key)) $defineProperty(O2, key, properties[key]);
                });
                return O2;
              };
              var $create = function create(O2, Properties) {
                return Properties === void 0 ? nativeObjectCreate(O2) : $defineProperties(nativeObjectCreate(O2), Properties);
              };
              var $propertyIsEnumerable = function propertyIsEnumerable(V) {
                var P = toPrimitive(V, true);
                var enumerable = nativePropertyIsEnumerable.call(this, P);
                if (this === ObjectPrototype && has(AllSymbols, P) && !has(ObjectPrototypeSymbols, P)) return false;
                return enumerable || !has(this, P) || !has(AllSymbols, P) || has(this, HIDDEN) && this[HIDDEN][P] ? enumerable : true;
              };
              var $getOwnPropertyDescriptor = function getOwnPropertyDescriptor(O2, P) {
                var it = toIndexedObject(O2);
                var key = toPrimitive(P, true);
                if (it === ObjectPrototype && has(AllSymbols, key) && !has(ObjectPrototypeSymbols, key)) return;
                var descriptor = nativeGetOwnPropertyDescriptor(it, key);
                if (descriptor && has(AllSymbols, key) && !(has(it, HIDDEN) && it[HIDDEN][key])) {
                  descriptor.enumerable = true;
                }
                return descriptor;
              };
              var $getOwnPropertyNames = function getOwnPropertyNames(O2) {
                var names = nativeGetOwnPropertyNames(toIndexedObject(O2));
                var result = [];
                $forEach(names, function(key) {
                  if (!has(AllSymbols, key) && !has(hiddenKeys, key)) result.push(key);
                });
                return result;
              };
              var $getOwnPropertySymbols = function getOwnPropertySymbols(O2) {
                var IS_OBJECT_PROTOTYPE = O2 === ObjectPrototype;
                var names = nativeGetOwnPropertyNames(IS_OBJECT_PROTOTYPE ? ObjectPrototypeSymbols : toIndexedObject(O2));
                var result = [];
                $forEach(names, function(key) {
                  if (has(AllSymbols, key) && (!IS_OBJECT_PROTOTYPE || has(ObjectPrototype, key))) {
                    result.push(AllSymbols[key]);
                  }
                });
                return result;
              };
              if (!NATIVE_SYMBOL) {
                $Symbol = function Symbol2() {
                  if (this instanceof $Symbol) throw TypeError("Symbol is not a constructor");
                  var description = !arguments.length || arguments[0] === void 0 ? void 0 : String(arguments[0]);
                  var tag = uid(description);
                  var setter = function(value) {
                    if (this === ObjectPrototype) setter.call(ObjectPrototypeSymbols, value);
                    if (has(this, HIDDEN) && has(this[HIDDEN], tag)) this[HIDDEN][tag] = false;
                    setSymbolDescriptor(this, tag, createPropertyDescriptor(1, value));
                  };
                  if (DESCRIPTORS && USE_SETTER) setSymbolDescriptor(ObjectPrototype, tag, { configurable: true, set: setter });
                  return wrap(tag, description);
                };
                redefine($Symbol[PROTOTYPE], "toString", function toString3() {
                  return getInternalState(this).tag;
                });
                redefine($Symbol, "withoutSetter", function(description) {
                  return wrap(uid(description), description);
                });
                propertyIsEnumerableModule.f = $propertyIsEnumerable;
                definePropertyModule.f = $defineProperty;
                getOwnPropertyDescriptorModule.f = $getOwnPropertyDescriptor;
                getOwnPropertyNamesModule.f = getOwnPropertyNamesExternal.f = $getOwnPropertyNames;
                getOwnPropertySymbolsModule.f = $getOwnPropertySymbols;
                wrappedWellKnownSymbolModule.f = function(name) {
                  return wrap(wellKnownSymbol(name), name);
                };
                if (DESCRIPTORS) {
                  nativeDefineProperty($Symbol[PROTOTYPE], "description", {
                    configurable: true,
                    get: function description() {
                      return getInternalState(this).description;
                    }
                  });
                  if (!IS_PURE) {
                    redefine(ObjectPrototype, "propertyIsEnumerable", $propertyIsEnumerable, { unsafe: true });
                  }
                }
              }
              $2({ global: true, wrap: true, forced: !NATIVE_SYMBOL, sham: !NATIVE_SYMBOL }, {
                Symbol: $Symbol
              });
              $forEach(objectKeys(WellKnownSymbolsStore), function(name) {
                defineWellKnownSymbol(name);
              });
              $2({ target: SYMBOL, stat: true, forced: !NATIVE_SYMBOL }, {
                // `Symbol.for` method
                // https://tc39.github.io/ecma262/#sec-symbol.for
                "for": function(key) {
                  var string = String(key);
                  if (has(StringToSymbolRegistry, string)) return StringToSymbolRegistry[string];
                  var symbol = $Symbol(string);
                  StringToSymbolRegistry[string] = symbol;
                  SymbolToStringRegistry[symbol] = string;
                  return symbol;
                },
                // `Symbol.keyFor` method
                // https://tc39.github.io/ecma262/#sec-symbol.keyfor
                keyFor: function keyFor(sym) {
                  if (!isSymbol2(sym)) throw TypeError(sym + " is not a symbol");
                  if (has(SymbolToStringRegistry, sym)) return SymbolToStringRegistry[sym];
                },
                useSetter: function() {
                  USE_SETTER = true;
                },
                useSimple: function() {
                  USE_SETTER = false;
                }
              });
              $2({ target: "Object", stat: true, forced: !NATIVE_SYMBOL, sham: !DESCRIPTORS }, {
                // `Object.create` method
                // https://tc39.github.io/ecma262/#sec-object.create
                create: $create,
                // `Object.defineProperty` method
                // https://tc39.github.io/ecma262/#sec-object.defineproperty
                defineProperty: $defineProperty,
                // `Object.defineProperties` method
                // https://tc39.github.io/ecma262/#sec-object.defineproperties
                defineProperties: $defineProperties,
                // `Object.getOwnPropertyDescriptor` method
                // https://tc39.github.io/ecma262/#sec-object.getownpropertydescriptors
                getOwnPropertyDescriptor: $getOwnPropertyDescriptor
              });
              $2({ target: "Object", stat: true, forced: !NATIVE_SYMBOL }, {
                // `Object.getOwnPropertyNames` method
                // https://tc39.github.io/ecma262/#sec-object.getownpropertynames
                getOwnPropertyNames: $getOwnPropertyNames,
                // `Object.getOwnPropertySymbols` method
                // https://tc39.github.io/ecma262/#sec-object.getownpropertysymbols
                getOwnPropertySymbols: $getOwnPropertySymbols
              });
              $2({ target: "Object", stat: true, forced: fails(function() {
                getOwnPropertySymbolsModule.f(1);
              }) }, {
                getOwnPropertySymbols: function getOwnPropertySymbols(it) {
                  return getOwnPropertySymbolsModule.f(toObject(it));
                }
              });
              if ($stringify) {
                var FORCED_JSON_STRINGIFY = !NATIVE_SYMBOL || fails(function() {
                  var symbol = $Symbol();
                  return $stringify([symbol]) != "[null]" || $stringify({ a: symbol }) != "{}" || $stringify(Object(symbol)) != "{}";
                });
                $2({ target: "JSON", stat: true, forced: FORCED_JSON_STRINGIFY }, {
                  // eslint-disable-next-line no-unused-vars
                  stringify: function stringify(it, replacer, space) {
                    var args = [it];
                    var index2 = 1;
                    var $replacer;
                    while (arguments.length > index2) args.push(arguments[index2++]);
                    $replacer = replacer;
                    if (!isObject2(replacer) && it === void 0 || isSymbol2(it)) return;
                    if (!isArray2(replacer)) replacer = function(key, value) {
                      if (typeof $replacer == "function") value = $replacer.call(this, key, value);
                      if (!isSymbol2(value)) return value;
                    };
                    args[1] = replacer;
                    return $stringify.apply(null, args);
                  }
                });
              }
              if (!$Symbol[PROTOTYPE][TO_PRIMITIVE]) {
                createNonEnumerableProperty($Symbol[PROTOTYPE], TO_PRIMITIVE, $Symbol[PROTOTYPE].valueOf);
              }
              setToStringTag($Symbol, SYMBOL);
              hiddenKeys[HIDDEN] = true;
            })
          ),
          /***/
          "a630": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var from = __webpack_require__("4df4");
              var checkCorrectnessOfIteration = __webpack_require__("1c7e");
              var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function(iterable) {
                Array.from(iterable);
              });
              $2({ target: "Array", stat: true, forced: INCORRECT_ITERATION }, {
                from
              });
            })
          ),
          /***/
          "a640": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              module2.exports = function(METHOD_NAME, argument) {
                var method = [][METHOD_NAME];
                return !!method && fails(function() {
                  method.call(null, argument || function() {
                    throw 1;
                  }, 1);
                });
              };
            })
          ),
          /***/
          "a691": (
            /***/
            (function(module2, exports$12) {
              var ceil = Math.ceil;
              var floor = Math.floor;
              module2.exports = function(argument) {
                return isNaN(argument = +argument) ? 0 : (argument > 0 ? floor : ceil)(argument);
              };
            })
          ),
          /***/
          "ab13": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              var MATCH = wellKnownSymbol("match");
              module2.exports = function(METHOD_NAME) {
                var regexp = /./;
                try {
                  "/./"[METHOD_NAME](regexp);
                } catch (e2) {
                  try {
                    regexp[MATCH] = false;
                    return "/./"[METHOD_NAME](regexp);
                  } catch (f2) {
                  }
                }
                return false;
              };
            })
          ),
          /***/
          "ac1f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var exec = __webpack_require__("9263");
              $2({ target: "RegExp", proto: true, forced: /./.exec !== exec }, {
                exec
              });
            })
          ),
          /***/
          "ad6d": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var anObject = __webpack_require__("825a");
              module2.exports = function() {
                var that = anObject(this);
                var result = "";
                if (that.global) result += "g";
                if (that.ignoreCase) result += "i";
                if (that.multiline) result += "m";
                if (that.dotAll) result += "s";
                if (that.unicode) result += "u";
                if (that.sticky) result += "y";
                return result;
              };
            })
          ),
          /***/
          "ae40": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var fails = __webpack_require__("d039");
              var has = __webpack_require__("5135");
              var defineProperty = Object.defineProperty;
              var cache = {};
              var thrower = function(it) {
                throw it;
              };
              module2.exports = function(METHOD_NAME, options) {
                if (has(cache, METHOD_NAME)) return cache[METHOD_NAME];
                if (!options) options = {};
                var method = [][METHOD_NAME];
                var ACCESSORS = has(options, "ACCESSORS") ? options.ACCESSORS : false;
                var argument0 = has(options, 0) ? options[0] : thrower;
                var argument1 = has(options, 1) ? options[1] : void 0;
                return cache[METHOD_NAME] = !!method && !fails(function() {
                  if (ACCESSORS && !DESCRIPTORS) return true;
                  var O2 = { length: -1 };
                  if (ACCESSORS) defineProperty(O2, 1, { enumerable: true, get: thrower });
                  else O2[1] = 1;
                  method.call(O2, argument0, argument1);
                });
              };
            })
          ),
          /***/
          "ae93": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var getPrototypeOf2 = __webpack_require__("e163");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var has = __webpack_require__("5135");
              var wellKnownSymbol = __webpack_require__("b622");
              var IS_PURE = __webpack_require__("c430");
              var ITERATOR = wellKnownSymbol("iterator");
              var BUGGY_SAFARI_ITERATORS = false;
              var returnThis = function() {
                return this;
              };
              var IteratorPrototype, PrototypeOfArrayIteratorPrototype, arrayIterator;
              if ([].keys) {
                arrayIterator = [].keys();
                if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
                else {
                  PrototypeOfArrayIteratorPrototype = getPrototypeOf2(getPrototypeOf2(arrayIterator));
                  if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
                }
              }
              if (IteratorPrototype == void 0) IteratorPrototype = {};
              if (!IS_PURE && !has(IteratorPrototype, ITERATOR)) {
                createNonEnumerableProperty(IteratorPrototype, ITERATOR, returnThis);
              }
              module2.exports = {
                IteratorPrototype,
                BUGGY_SAFARI_ITERATORS
              };
            })
          ),
          /***/
          "b041": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var TO_STRING_TAG_SUPPORT = __webpack_require__("00ee");
              var classof = __webpack_require__("f5df");
              module2.exports = TO_STRING_TAG_SUPPORT ? {}.toString : function toString3() {
                return "[object " + classof(this) + "]";
              };
            })
          ),
          /***/
          "b0c0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var DESCRIPTORS = __webpack_require__("83ab");
              var defineProperty = __webpack_require__("9bf2").f;
              var FunctionPrototype = Function.prototype;
              var FunctionPrototypeToString = FunctionPrototype.toString;
              var nameRE = /^\s*function ([^ (]*)/;
              var NAME = "name";
              if (DESCRIPTORS && !(NAME in FunctionPrototype)) {
                defineProperty(FunctionPrototype, NAME, {
                  configurable: true,
                  get: function() {
                    try {
                      return FunctionPrototypeToString.call(this).match(nameRE)[1];
                    } catch (error) {
                      return "";
                    }
                  }
                });
              }
            })
          ),
          /***/
          "b622": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var shared = __webpack_require__("5692");
              var has = __webpack_require__("5135");
              var uid = __webpack_require__("90e3");
              var NATIVE_SYMBOL = __webpack_require__("4930");
              var USE_SYMBOL_AS_UID = __webpack_require__("fdbf");
              var WellKnownSymbolsStore = shared("wks");
              var Symbol2 = global2.Symbol;
              var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
              module2.exports = function(name) {
                if (!has(WellKnownSymbolsStore, name)) {
                  if (NATIVE_SYMBOL && has(Symbol2, name)) WellKnownSymbolsStore[name] = Symbol2[name];
                  else WellKnownSymbolsStore[name] = createWellKnownSymbol("Symbol." + name);
                }
                return WellKnownSymbolsStore[name];
              };
            })
          ),
          /***/
          "b64b": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var toObject = __webpack_require__("7b0b");
              var nativeKeys = __webpack_require__("df75");
              var fails = __webpack_require__("d039");
              var FAILS_ON_PRIMITIVES = fails(function() {
                nativeKeys(1);
              });
              $2({ target: "Object", stat: true, forced: FAILS_ON_PRIMITIVES }, {
                keys: function keys(it) {
                  return nativeKeys(toObject(it));
                }
              });
            })
          ),
          /***/
          "b727": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var bind2 = __webpack_require__("0366");
              var IndexedObject = __webpack_require__("44ad");
              var toObject = __webpack_require__("7b0b");
              var toLength = __webpack_require__("50c4");
              var arraySpeciesCreate = __webpack_require__("65f0");
              var push = [].push;
              var createMethod = function(TYPE) {
                var IS_MAP = TYPE == 1;
                var IS_FILTER = TYPE == 2;
                var IS_SOME = TYPE == 3;
                var IS_EVERY = TYPE == 4;
                var IS_FIND_INDEX = TYPE == 6;
                var NO_HOLES = TYPE == 5 || IS_FIND_INDEX;
                return function($this, callbackfn, that, specificCreate) {
                  var O2 = toObject($this);
                  var self2 = IndexedObject(O2);
                  var boundFunction = bind2(callbackfn, that, 3);
                  var length = toLength(self2.length);
                  var index2 = 0;
                  var create = specificCreate || arraySpeciesCreate;
                  var target = IS_MAP ? create($this, length) : IS_FILTER ? create($this, 0) : void 0;
                  var value, result;
                  for (; length > index2; index2++) if (NO_HOLES || index2 in self2) {
                    value = self2[index2];
                    result = boundFunction(value, index2, O2);
                    if (TYPE) {
                      if (IS_MAP) target[index2] = result;
                      else if (result) switch (TYPE) {
                        case 3:
                          return true;
                        // some
                        case 5:
                          return value;
                        // find
                        case 6:
                          return index2;
                        // findIndex
                        case 2:
                          push.call(target, value);
                      }
                      else if (IS_EVERY) return false;
                    }
                  }
                  return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
                };
              };
              module2.exports = {
                // `Array.prototype.forEach` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.foreach
                forEach: createMethod(0),
                // `Array.prototype.map` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.map
                map: createMethod(1),
                // `Array.prototype.filter` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.filter
                filter: createMethod(2),
                // `Array.prototype.some` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.some
                some: createMethod(3),
                // `Array.prototype.every` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.every
                every: createMethod(4),
                // `Array.prototype.find` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.find
                find: createMethod(5),
                // `Array.prototype.findIndex` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.findIndex
                findIndex: createMethod(6)
              };
            })
          ),
          /***/
          "c04e": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var isObject2 = __webpack_require__("861d");
              module2.exports = function(input, PREFERRED_STRING) {
                if (!isObject2(input)) return input;
                var fn, val;
                if (PREFERRED_STRING && typeof (fn = input.toString) == "function" && !isObject2(val = fn.call(input))) return val;
                if (typeof (fn = input.valueOf) == "function" && !isObject2(val = fn.call(input))) return val;
                if (!PREFERRED_STRING && typeof (fn = input.toString) == "function" && !isObject2(val = fn.call(input))) return val;
                throw TypeError("Can't convert object to primitive value");
              };
            })
          ),
          /***/
          "c430": (
            /***/
            (function(module2, exports$12) {
              module2.exports = false;
            })
          ),
          /***/
          "c6b6": (
            /***/
            (function(module2, exports$12) {
              var toString3 = {}.toString;
              module2.exports = function(it) {
                return toString3.call(it).slice(8, -1);
              };
            })
          ),
          /***/
          "c6cd": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var setGlobal = __webpack_require__("ce4e");
              var SHARED = "__core-js_shared__";
              var store = global2[SHARED] || setGlobal(SHARED, {});
              module2.exports = store;
            })
          ),
          /***/
          "c740": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $findIndex = __webpack_require__("b727").findIndex;
              var addToUnscopables = __webpack_require__("44d2");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var FIND_INDEX = "findIndex";
              var SKIPS_HOLES = true;
              var USES_TO_LENGTH = arrayMethodUsesToLength(FIND_INDEX);
              if (FIND_INDEX in []) Array(1)[FIND_INDEX](function() {
                SKIPS_HOLES = false;
              });
              $2({ target: "Array", proto: true, forced: SKIPS_HOLES || !USES_TO_LENGTH }, {
                findIndex: function findIndex(callbackfn) {
                  return $findIndex(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
              addToUnscopables(FIND_INDEX);
            })
          ),
          /***/
          "c8ba": (
            /***/
            (function(module2, exports$12) {
              var g3;
              g3 = /* @__PURE__ */ (function() {
                return this;
              })();
              try {
                g3 = g3 || new Function("return this")();
              } catch (e2) {
                if (typeof window === "object") g3 = window;
              }
              module2.exports = g3;
            })
          ),
          /***/
          "c975": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $indexOf = __webpack_require__("4d64").indexOf;
              var arrayMethodIsStrict = __webpack_require__("a640");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var nativeIndexOf = [].indexOf;
              var NEGATIVE_ZERO = !!nativeIndexOf && 1 / [1].indexOf(1, -0) < 0;
              var STRICT_METHOD = arrayMethodIsStrict("indexOf");
              var USES_TO_LENGTH = arrayMethodUsesToLength("indexOf", { ACCESSORS: true, 1: 0 });
              $2({ target: "Array", proto: true, forced: NEGATIVE_ZERO || !STRICT_METHOD || !USES_TO_LENGTH }, {
                indexOf: function indexOf(searchElement) {
                  return NEGATIVE_ZERO ? nativeIndexOf.apply(this, arguments) || 0 : $indexOf(this, searchElement, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
            })
          ),
          /***/
          "ca84": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var has = __webpack_require__("5135");
              var toIndexedObject = __webpack_require__("fc6a");
              var indexOf = __webpack_require__("4d64").indexOf;
              var hiddenKeys = __webpack_require__("d012");
              module2.exports = function(object, names) {
                var O2 = toIndexedObject(object);
                var i2 = 0;
                var result = [];
                var key;
                for (key in O2) !has(hiddenKeys, key) && has(O2, key) && result.push(key);
                while (names.length > i2) if (has(O2, key = names[i2++])) {
                  ~indexOf(result, key) || result.push(key);
                }
                return result;
              };
            })
          ),
          /***/
          "caad": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $includes = __webpack_require__("4d64").includes;
              var addToUnscopables = __webpack_require__("44d2");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var USES_TO_LENGTH = arrayMethodUsesToLength("indexOf", { ACCESSORS: true, 1: 0 });
              $2({ target: "Array", proto: true, forced: !USES_TO_LENGTH }, {
                includes: function includes(el) {
                  return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
              addToUnscopables("includes");
            })
          ),
          /***/
          "cc12": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var isObject2 = __webpack_require__("861d");
              var document2 = global2.document;
              var EXISTS = isObject2(document2) && isObject2(document2.createElement);
              module2.exports = function(it) {
                return EXISTS ? document2.createElement(it) : {};
              };
            })
          ),
          /***/
          "ce4e": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var createNonEnumerableProperty = __webpack_require__("9112");
              module2.exports = function(key, value) {
                try {
                  createNonEnumerableProperty(global2, key, value);
                } catch (error) {
                  global2[key] = value;
                }
                return value;
              };
            })
          ),
          /***/
          "d012": (
            /***/
            (function(module2, exports$12) {
              module2.exports = {};
            })
          ),
          /***/
          "d039": (
            /***/
            (function(module2, exports$12) {
              module2.exports = function(exec) {
                try {
                  return !!exec();
                } catch (error) {
                  return true;
                }
              };
            })
          ),
          /***/
          "d066": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var path = __webpack_require__("428f");
              var global2 = __webpack_require__("da84");
              var aFunction = function(variable) {
                return typeof variable == "function" ? variable : void 0;
              };
              module2.exports = function(namespace, method) {
                return arguments.length < 2 ? aFunction(path[namespace]) || aFunction(global2[namespace]) : path[namespace] && path[namespace][method] || global2[namespace] && global2[namespace][method];
              };
            })
          ),
          /***/
          "d1e7": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var nativePropertyIsEnumerable = {}.propertyIsEnumerable;
              var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
              var NASHORN_BUG = getOwnPropertyDescriptor && !nativePropertyIsEnumerable.call({ 1: 2 }, 1);
              exports$12.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
                var descriptor = getOwnPropertyDescriptor(this, V);
                return !!descriptor && descriptor.enumerable;
              } : nativePropertyIsEnumerable;
            })
          ),
          /***/
          "d28b": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var defineWellKnownSymbol = __webpack_require__("746f");
              defineWellKnownSymbol("iterator");
            })
          ),
          /***/
          "d2bb": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var anObject = __webpack_require__("825a");
              var aPossiblePrototype = __webpack_require__("3bbe");
              module2.exports = Object.setPrototypeOf || ("__proto__" in {} ? (function() {
                var CORRECT_SETTER = false;
                var test2 = {};
                var setter;
                try {
                  setter = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set;
                  setter.call(test2, []);
                  CORRECT_SETTER = test2 instanceof Array;
                } catch (error) {
                }
                return function setPrototypeOf(O2, proto) {
                  anObject(O2);
                  aPossiblePrototype(proto);
                  if (CORRECT_SETTER) setter.call(O2, proto);
                  else O2.__proto__ = proto;
                  return O2;
                };
              })() : void 0);
            })
          ),
          /***/
          "d3b7": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var TO_STRING_TAG_SUPPORT = __webpack_require__("00ee");
              var redefine = __webpack_require__("6eeb");
              var toString3 = __webpack_require__("b041");
              if (!TO_STRING_TAG_SUPPORT) {
                redefine(Object.prototype, "toString", toString3, { unsafe: true });
              }
            })
          ),
          /***/
          "d44e": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var defineProperty = __webpack_require__("9bf2").f;
              var has = __webpack_require__("5135");
              var wellKnownSymbol = __webpack_require__("b622");
              var TO_STRING_TAG = wellKnownSymbol("toStringTag");
              module2.exports = function(it, TAG, STATIC) {
                if (it && !has(it = STATIC ? it : it.prototype, TO_STRING_TAG)) {
                  defineProperty(it, TO_STRING_TAG, { configurable: true, value: TAG });
                }
              };
            })
          ),
          /***/
          "d58f": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var aFunction = __webpack_require__("1c0b");
              var toObject = __webpack_require__("7b0b");
              var IndexedObject = __webpack_require__("44ad");
              var toLength = __webpack_require__("50c4");
              var createMethod = function(IS_RIGHT) {
                return function(that, callbackfn, argumentsLength, memo) {
                  aFunction(callbackfn);
                  var O2 = toObject(that);
                  var self2 = IndexedObject(O2);
                  var length = toLength(O2.length);
                  var index2 = IS_RIGHT ? length - 1 : 0;
                  var i2 = IS_RIGHT ? -1 : 1;
                  if (argumentsLength < 2) while (true) {
                    if (index2 in self2) {
                      memo = self2[index2];
                      index2 += i2;
                      break;
                    }
                    index2 += i2;
                    if (IS_RIGHT ? index2 < 0 : length <= index2) {
                      throw TypeError("Reduce of empty array with no initial value");
                    }
                  }
                  for (; IS_RIGHT ? index2 >= 0 : length > index2; index2 += i2) if (index2 in self2) {
                    memo = callbackfn(memo, self2[index2], index2, O2);
                  }
                  return memo;
                };
              };
              module2.exports = {
                // `Array.prototype.reduce` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.reduce
                left: createMethod(false),
                // `Array.prototype.reduceRight` method
                // https://tc39.github.io/ecma262/#sec-array.prototype.reduceright
                right: createMethod(true)
              };
            })
          ),
          /***/
          "d784": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              __webpack_require__("ac1f");
              var redefine = __webpack_require__("6eeb");
              var fails = __webpack_require__("d039");
              var wellKnownSymbol = __webpack_require__("b622");
              var regexpExec = __webpack_require__("9263");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var SPECIES = wellKnownSymbol("species");
              var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function() {
                var re = /./;
                re.exec = function() {
                  var result = [];
                  result.groups = { a: "7" };
                  return result;
                };
                return "".replace(re, "$<a>") !== "7";
              });
              var REPLACE_KEEPS_$0 = (function() {
                return "a".replace(/./, "$0") === "$0";
              })();
              var REPLACE = wellKnownSymbol("replace");
              var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = (function() {
                if (/./[REPLACE]) {
                  return /./[REPLACE]("a", "$0") === "";
                }
                return false;
              })();
              var SPLIT_WORKS_WITH_OVERWRITTEN_EXEC = !fails(function() {
                var re = /(?:)/;
                var originalExec = re.exec;
                re.exec = function() {
                  return originalExec.apply(this, arguments);
                };
                var result = "ab".split(re);
                return result.length !== 2 || result[0] !== "a" || result[1] !== "b";
              });
              module2.exports = function(KEY, length, exec, sham) {
                var SYMBOL = wellKnownSymbol(KEY);
                var DELEGATES_TO_SYMBOL = !fails(function() {
                  var O2 = {};
                  O2[SYMBOL] = function() {
                    return 7;
                  };
                  return ""[KEY](O2) != 7;
                });
                var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function() {
                  var execCalled = false;
                  var re = /a/;
                  if (KEY === "split") {
                    re = {};
                    re.constructor = {};
                    re.constructor[SPECIES] = function() {
                      return re;
                    };
                    re.flags = "";
                    re[SYMBOL] = /./[SYMBOL];
                  }
                  re.exec = function() {
                    execCalled = true;
                    return null;
                  };
                  re[SYMBOL]("");
                  return !execCalled;
                });
                if (!DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || KEY === "replace" && !(REPLACE_SUPPORTS_NAMED_GROUPS && REPLACE_KEEPS_$0 && !REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE) || KEY === "split" && !SPLIT_WORKS_WITH_OVERWRITTEN_EXEC) {
                  var nativeRegExpMethod = /./[SYMBOL];
                  var methods = exec(SYMBOL, ""[KEY], function(nativeMethod, regexp, str, arg2, forceStringMethod) {
                    if (regexp.exec === regexpExec) {
                      if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
                        return { done: true, value: nativeRegExpMethod.call(regexp, str, arg2) };
                      }
                      return { done: true, value: nativeMethod.call(str, regexp, arg2) };
                    }
                    return { done: false };
                  }, {
                    REPLACE_KEEPS_$0,
                    REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE
                  });
                  var stringMethod = methods[0];
                  var regexMethod = methods[1];
                  redefine(String.prototype, KEY, stringMethod);
                  redefine(
                    RegExp.prototype,
                    SYMBOL,
                    length == 2 ? function(string, arg) {
                      return regexMethod.call(string, this, arg);
                    } : function(string) {
                      return regexMethod.call(string, this);
                    }
                  );
                }
                if (sham) createNonEnumerableProperty(RegExp.prototype[SYMBOL], "sham", true);
              };
            })
          ),
          /***/
          "d81d": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var $map = __webpack_require__("b727").map;
              var arrayMethodHasSpeciesSupport = __webpack_require__("1dde");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("map");
              var USES_TO_LENGTH = arrayMethodUsesToLength("map");
              $2({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT || !USES_TO_LENGTH }, {
                map: function map(callbackfn) {
                  return $map(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
                }
              });
            })
          ),
          /***/
          "da84": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              (function(global2) {
                var check = function(it) {
                  return it && it.Math == Math && it;
                };
                module2.exports = // eslint-disable-next-line no-undef
                check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || check(typeof self == "object" && self) || check(typeof global2 == "object" && global2) || // eslint-disable-next-line no-new-func
                Function("return this")();
              }).call(this, __webpack_require__("c8ba"));
            })
          ),
          /***/
          "dbb4": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var DESCRIPTORS = __webpack_require__("83ab");
              var ownKeys2 = __webpack_require__("56ef");
              var toIndexedObject = __webpack_require__("fc6a");
              var getOwnPropertyDescriptorModule = __webpack_require__("06cf");
              var createProperty = __webpack_require__("8418");
              $2({ target: "Object", stat: true, sham: !DESCRIPTORS }, {
                getOwnPropertyDescriptors: function getOwnPropertyDescriptors(object) {
                  var O2 = toIndexedObject(object);
                  var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
                  var keys = ownKeys2(O2);
                  var result = {};
                  var index2 = 0;
                  var key, descriptor;
                  while (keys.length > index2) {
                    descriptor = getOwnPropertyDescriptor(O2, key = keys[index2++]);
                    if (descriptor !== void 0) createProperty(result, key, descriptor);
                  }
                  return result;
                }
              });
            })
          ),
          /***/
          "dbf1": (
            /***/
            (function(module2, __webpack_exports__, __webpack_require__) {
              (function(global2) {
                __webpack_require__.d(__webpack_exports__, "a", function() {
                  return console2;
                });
                function getConsole() {
                  if (typeof window !== "undefined") {
                    return window.console;
                  }
                  return global2.console;
                }
                var console2 = getConsole();
              }).call(this, __webpack_require__("c8ba"));
            })
          ),
          /***/
          "ddb0": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var global2 = __webpack_require__("da84");
              var DOMIterables = __webpack_require__("fdbc");
              var ArrayIteratorMethods = __webpack_require__("e260");
              var createNonEnumerableProperty = __webpack_require__("9112");
              var wellKnownSymbol = __webpack_require__("b622");
              var ITERATOR = wellKnownSymbol("iterator");
              var TO_STRING_TAG = wellKnownSymbol("toStringTag");
              var ArrayValues = ArrayIteratorMethods.values;
              for (var COLLECTION_NAME in DOMIterables) {
                var Collection = global2[COLLECTION_NAME];
                var CollectionPrototype = Collection && Collection.prototype;
                if (CollectionPrototype) {
                  if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
                    createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
                  } catch (error) {
                    CollectionPrototype[ITERATOR] = ArrayValues;
                  }
                  if (!CollectionPrototype[TO_STRING_TAG]) {
                    createNonEnumerableProperty(CollectionPrototype, TO_STRING_TAG, COLLECTION_NAME);
                  }
                  if (DOMIterables[COLLECTION_NAME]) for (var METHOD_NAME in ArrayIteratorMethods) {
                    if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
                      createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
                    } catch (error) {
                      CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
                    }
                  }
                }
              }
            })
          ),
          /***/
          "df75": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var internalObjectKeys = __webpack_require__("ca84");
              var enumBugKeys = __webpack_require__("7839");
              module2.exports = Object.keys || function keys(O2) {
                return internalObjectKeys(O2, enumBugKeys);
              };
            })
          ),
          /***/
          "e01a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var DESCRIPTORS = __webpack_require__("83ab");
              var global2 = __webpack_require__("da84");
              var has = __webpack_require__("5135");
              var isObject2 = __webpack_require__("861d");
              var defineProperty = __webpack_require__("9bf2").f;
              var copyConstructorProperties = __webpack_require__("e893");
              var NativeSymbol = global2.Symbol;
              if (DESCRIPTORS && typeof NativeSymbol == "function" && (!("description" in NativeSymbol.prototype) || // Safari 12 bug
              NativeSymbol().description !== void 0)) {
                var EmptyStringDescriptionStore = {};
                var SymbolWrapper = function Symbol2() {
                  var description = arguments.length < 1 || arguments[0] === void 0 ? void 0 : String(arguments[0]);
                  var result = this instanceof SymbolWrapper ? new NativeSymbol(description) : description === void 0 ? NativeSymbol() : NativeSymbol(description);
                  if (description === "") EmptyStringDescriptionStore[result] = true;
                  return result;
                };
                copyConstructorProperties(SymbolWrapper, NativeSymbol);
                var symbolPrototype = SymbolWrapper.prototype = NativeSymbol.prototype;
                symbolPrototype.constructor = SymbolWrapper;
                var symbolToString = symbolPrototype.toString;
                var native = String(NativeSymbol("test")) == "Symbol(test)";
                var regexp = /^Symbol\((.*)\)[^)]+$/;
                defineProperty(symbolPrototype, "description", {
                  configurable: true,
                  get: function description() {
                    var symbol = isObject2(this) ? this.valueOf() : this;
                    var string = symbolToString.call(symbol);
                    if (has(EmptyStringDescriptionStore, symbol)) return "";
                    var desc = native ? string.slice(7, -1) : string.replace(regexp, "$1");
                    return desc === "" ? void 0 : desc;
                  }
                });
                $2({ global: true, forced: true }, {
                  Symbol: SymbolWrapper
                });
              }
            })
          ),
          /***/
          "e163": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var has = __webpack_require__("5135");
              var toObject = __webpack_require__("7b0b");
              var sharedKey = __webpack_require__("f772");
              var CORRECT_PROTOTYPE_GETTER = __webpack_require__("e177");
              var IE_PROTO = sharedKey("IE_PROTO");
              var ObjectPrototype = Object.prototype;
              module2.exports = CORRECT_PROTOTYPE_GETTER ? Object.getPrototypeOf : function(O2) {
                O2 = toObject(O2);
                if (has(O2, IE_PROTO)) return O2[IE_PROTO];
                if (typeof O2.constructor == "function" && O2 instanceof O2.constructor) {
                  return O2.constructor.prototype;
                }
                return O2 instanceof Object ? ObjectPrototype : null;
              };
            })
          ),
          /***/
          "e177": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var fails = __webpack_require__("d039");
              module2.exports = !fails(function() {
                function F() {
                }
                F.prototype.constructor = null;
                return Object.getPrototypeOf(new F()) !== F.prototype;
              });
            })
          ),
          /***/
          "e260": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var toIndexedObject = __webpack_require__("fc6a");
              var addToUnscopables = __webpack_require__("44d2");
              var Iterators = __webpack_require__("3f8c");
              var InternalStateModule = __webpack_require__("69f3");
              var defineIterator = __webpack_require__("7dd0");
              var ARRAY_ITERATOR = "Array Iterator";
              var setInternalState = InternalStateModule.set;
              var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
              module2.exports = defineIterator(Array, "Array", function(iterated, kind) {
                setInternalState(this, {
                  type: ARRAY_ITERATOR,
                  target: toIndexedObject(iterated),
                  // target
                  index: 0,
                  // next index
                  kind
                  // kind
                });
              }, function() {
                var state = getInternalState(this);
                var target = state.target;
                var kind = state.kind;
                var index2 = state.index++;
                if (!target || index2 >= target.length) {
                  state.target = void 0;
                  return { value: void 0, done: true };
                }
                if (kind == "keys") return { value: index2, done: false };
                if (kind == "values") return { value: target[index2], done: false };
                return { value: [index2, target[index2]], done: false };
              }, "values");
              Iterators.Arguments = Iterators.Array;
              addToUnscopables("keys");
              addToUnscopables("values");
              addToUnscopables("entries");
            })
          ),
          /***/
          "e439": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var fails = __webpack_require__("d039");
              var toIndexedObject = __webpack_require__("fc6a");
              var nativeGetOwnPropertyDescriptor = __webpack_require__("06cf").f;
              var DESCRIPTORS = __webpack_require__("83ab");
              var FAILS_ON_PRIMITIVES = fails(function() {
                nativeGetOwnPropertyDescriptor(1);
              });
              var FORCED = !DESCRIPTORS || FAILS_ON_PRIMITIVES;
              $2({ target: "Object", stat: true, forced: FORCED, sham: !DESCRIPTORS }, {
                getOwnPropertyDescriptor: function getOwnPropertyDescriptor(it, key) {
                  return nativeGetOwnPropertyDescriptor(toIndexedObject(it), key);
                }
              });
            })
          ),
          /***/
          "e538": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              exports$12.f = wellKnownSymbol;
            })
          ),
          /***/
          "e893": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var has = __webpack_require__("5135");
              var ownKeys2 = __webpack_require__("56ef");
              var getOwnPropertyDescriptorModule = __webpack_require__("06cf");
              var definePropertyModule = __webpack_require__("9bf2");
              module2.exports = function(target, source) {
                var keys = ownKeys2(source);
                var defineProperty = definePropertyModule.f;
                var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
                for (var i2 = 0; i2 < keys.length; i2++) {
                  var key = keys[i2];
                  if (!has(target, key)) defineProperty(target, key, getOwnPropertyDescriptor(source, key));
                }
              };
            })
          ),
          /***/
          "e8b5": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var classof = __webpack_require__("c6b6");
              module2.exports = Array.isArray || function isArray2(arg) {
                return classof(arg) == "Array";
              };
            })
          ),
          /***/
          "e95a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var wellKnownSymbol = __webpack_require__("b622");
              var Iterators = __webpack_require__("3f8c");
              var ITERATOR = wellKnownSymbol("iterator");
              var ArrayPrototype = Array.prototype;
              module2.exports = function(it) {
                return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
              };
            })
          ),
          /***/
          "f5df": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var TO_STRING_TAG_SUPPORT = __webpack_require__("00ee");
              var classofRaw = __webpack_require__("c6b6");
              var wellKnownSymbol = __webpack_require__("b622");
              var TO_STRING_TAG = wellKnownSymbol("toStringTag");
              var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */ (function() {
                return arguments;
              })()) == "Arguments";
              var tryGet = function(it, key) {
                try {
                  return it[key];
                } catch (error) {
                }
              };
              module2.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
                var O2, tag, result;
                return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O2 = Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O2) : (result = classofRaw(O2)) == "Object" && typeof O2.callee == "function" ? "Arguments" : result;
              };
            })
          ),
          /***/
          "f772": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var shared = __webpack_require__("5692");
              var uid = __webpack_require__("90e3");
              var keys = shared("keys");
              module2.exports = function(key) {
                return keys[key] || (keys[key] = uid(key));
              };
            })
          ),
          /***/
          "fb15": (
            /***/
            (function(module2, __webpack_exports__, __webpack_require__) {
              __webpack_require__.r(__webpack_exports__);
              if (typeof window !== "undefined") {
                var currentScript = window.document.currentScript;
                {
                  var getCurrentScript = __webpack_require__("8875");
                  currentScript = getCurrentScript();
                  if (!("currentScript" in document)) {
                    Object.defineProperty(document, "currentScript", { get: getCurrentScript });
                  }
                }
                var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/);
                if (src) {
                  __webpack_require__.p = src[1];
                }
              }
              __webpack_require__("99af");
              __webpack_require__("4de4");
              __webpack_require__("4160");
              __webpack_require__("c975");
              __webpack_require__("d81d");
              __webpack_require__("a434");
              __webpack_require__("159b");
              __webpack_require__("a4d3");
              __webpack_require__("e439");
              __webpack_require__("dbb4");
              __webpack_require__("b64b");
              function _defineProperty2(obj, key, value) {
                if (key in obj) {
                  Object.defineProperty(obj, key, {
                    value,
                    enumerable: true,
                    configurable: true,
                    writable: true
                  });
                } else {
                  obj[key] = value;
                }
                return obj;
              }
              function ownKeys2(object, enumerableOnly) {
                var keys = Object.keys(object);
                if (Object.getOwnPropertySymbols) {
                  var symbols = Object.getOwnPropertySymbols(object);
                  if (enumerableOnly) symbols = symbols.filter(function(sym) {
                    return Object.getOwnPropertyDescriptor(object, sym).enumerable;
                  });
                  keys.push.apply(keys, symbols);
                }
                return keys;
              }
              function _objectSpread22(target) {
                for (var i2 = 1; i2 < arguments.length; i2++) {
                  var source = arguments[i2] != null ? arguments[i2] : {};
                  if (i2 % 2) {
                    ownKeys2(Object(source), true).forEach(function(key) {
                      _defineProperty2(target, key, source[key]);
                    });
                  } else if (Object.getOwnPropertyDescriptors) {
                    Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
                  } else {
                    ownKeys2(Object(source)).forEach(function(key) {
                      Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
                    });
                  }
                }
                return target;
              }
              function _arrayWithHoles(arr) {
                if (Array.isArray(arr)) return arr;
              }
              __webpack_require__("e01a");
              __webpack_require__("d28b");
              __webpack_require__("e260");
              __webpack_require__("d3b7");
              __webpack_require__("3ca3");
              __webpack_require__("ddb0");
              function _iterableToArrayLimit(arr, i2) {
                if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(arr))) return;
                var _arr = [];
                var _n = true;
                var _d = false;
                var _e = void 0;
                try {
                  for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
                    _arr.push(_s.value);
                    if (i2 && _arr.length === i2) break;
                  }
                } catch (err) {
                  _d = true;
                  _e = err;
                } finally {
                  try {
                    if (!_n && _i["return"] != null) _i["return"]();
                  } finally {
                    if (_d) throw _e;
                  }
                }
                return _arr;
              }
              __webpack_require__("a630");
              __webpack_require__("fb6a");
              __webpack_require__("b0c0");
              __webpack_require__("25f0");
              function _arrayLikeToArray2(arr, len) {
                if (len == null || len > arr.length) len = arr.length;
                for (var i2 = 0, arr2 = new Array(len); i2 < len; i2++) {
                  arr2[i2] = arr[i2];
                }
                return arr2;
              }
              function _unsupportedIterableToArray2(o2, minLen) {
                if (!o2) return;
                if (typeof o2 === "string") return _arrayLikeToArray2(o2, minLen);
                var n = Object.prototype.toString.call(o2).slice(8, -1);
                if (n === "Object" && o2.constructor) n = o2.constructor.name;
                if (n === "Map" || n === "Set") return Array.from(o2);
                if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray2(o2, minLen);
              }
              function _nonIterableRest() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              }
              function _slicedToArray(arr, i2) {
                return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i2) || _unsupportedIterableToArray2(arr, i2) || _nonIterableRest();
              }
              function _arrayWithoutHoles2(arr) {
                if (Array.isArray(arr)) return _arrayLikeToArray2(arr);
              }
              function _iterableToArray2(iter) {
                if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter);
              }
              function _nonIterableSpread2() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              }
              function _toConsumableArray2(arr) {
                return _arrayWithoutHoles2(arr) || _iterableToArray2(arr) || _unsupportedIterableToArray2(arr) || _nonIterableSpread2();
              }
              var external_commonjs_sortablejs_commonjs2_sortablejs_amd_sortablejs_root_Sortable_ = __webpack_require__("a352");
              var external_commonjs_sortablejs_commonjs2_sortablejs_amd_sortablejs_root_Sortable_default = /* @__PURE__ */ __webpack_require__.n(external_commonjs_sortablejs_commonjs2_sortablejs_amd_sortablejs_root_Sortable_);
              function removeNode(node) {
                if (node.parentElement !== null) {
                  node.parentElement.removeChild(node);
                }
              }
              function insertNodeAt(fatherNode, node, position) {
                var refNode = position === 0 ? fatherNode.children[0] : fatherNode.children[position - 1].nextSibling;
                fatherNode.insertBefore(node, refNode);
              }
              var console2 = __webpack_require__("dbf1");
              __webpack_require__("13d5");
              __webpack_require__("4fad");
              __webpack_require__("ac1f");
              __webpack_require__("5319");
              function cached(fn) {
                var cache = /* @__PURE__ */ Object.create(null);
                return function cachedFn(str) {
                  var hit = cache[str];
                  return hit || (cache[str] = fn(str));
                };
              }
              var regex = /-(\w)/g;
              var camelize2 = cached(function(str) {
                return str.replace(regex, function(_2, c2) {
                  return c2.toUpperCase();
                });
              });
              __webpack_require__("5db7");
              __webpack_require__("73d9");
              var manageAndEmit = ["Start", "Add", "Remove", "Update", "End"];
              var emit = ["Choose", "Unchoose", "Sort", "Filter", "Clone"];
              var manage = ["Move"];
              var eventHandlerNames = [manage, manageAndEmit, emit].flatMap(function(events2) {
                return events2;
              }).map(function(evt) {
                return "on".concat(evt);
              });
              var events = {
                manage,
                manageAndEmit,
                emit
              };
              function isReadOnly(eventName) {
                return eventHandlerNames.indexOf(eventName) !== -1;
              }
              __webpack_require__("caad");
              __webpack_require__("2ca0");
              var tags = ["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "link", "main", "map", "mark", "math", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rb", "rp", "rt", "rtc", "ruby", "s", "samp", "script", "section", "select", "slot", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "svg", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr"];
              function isHtmlTag(name) {
                return tags.includes(name);
              }
              function isTransition(name) {
                return ["transition-group", "TransitionGroup"].includes(name);
              }
              function isHtmlAttribute(value) {
                return ["id", "class", "role", "style"].includes(value) || value.startsWith("data-") || value.startsWith("aria-") || value.startsWith("on");
              }
              function project(entries) {
                return entries.reduce(function(res, _ref) {
                  var _ref2 = _slicedToArray(_ref, 2), key = _ref2[0], value = _ref2[1];
                  res[key] = value;
                  return res;
                }, {});
              }
              function getComponentAttributes(_ref3) {
                var $attrs = _ref3.$attrs, _ref3$componentData = _ref3.componentData, componentData = _ref3$componentData === void 0 ? {} : _ref3$componentData;
                var attributes = project(Object.entries($attrs).filter(function(_ref4) {
                  var _ref5 = _slicedToArray(_ref4, 2), key = _ref5[0];
                  _ref5[1];
                  return isHtmlAttribute(key);
                }));
                return _objectSpread22(_objectSpread22({}, attributes), componentData);
              }
              function createSortableOption(_ref6) {
                var $attrs = _ref6.$attrs, callBackBuilder = _ref6.callBackBuilder;
                var options = project(getValidSortableEntries($attrs));
                Object.entries(callBackBuilder).forEach(function(_ref7) {
                  var _ref8 = _slicedToArray(_ref7, 2), eventType = _ref8[0], eventBuilder = _ref8[1];
                  events[eventType].forEach(function(event) {
                    options["on".concat(event)] = eventBuilder(event);
                  });
                });
                var draggable = "[data-draggable]".concat(options.draggable || "");
                return _objectSpread22(_objectSpread22({}, options), {}, {
                  draggable
                });
              }
              function getValidSortableEntries(value) {
                return Object.entries(value).filter(function(_ref9) {
                  var _ref10 = _slicedToArray(_ref9, 2), key = _ref10[0];
                  _ref10[1];
                  return !isHtmlAttribute(key);
                }).map(function(_ref11) {
                  var _ref12 = _slicedToArray(_ref11, 2), key = _ref12[0], value2 = _ref12[1];
                  return [camelize2(key), value2];
                }).filter(function(_ref13) {
                  var _ref14 = _slicedToArray(_ref13, 2), key = _ref14[0];
                  _ref14[1];
                  return !isReadOnly(key);
                });
              }
              __webpack_require__("c740");
              function _classCallCheck(instance, Constructor) {
                if (!(instance instanceof Constructor)) {
                  throw new TypeError("Cannot call a class as a function");
                }
              }
              function _defineProperties(target, props2) {
                for (var i2 = 0; i2 < props2.length; i2++) {
                  var descriptor = props2[i2];
                  descriptor.enumerable = descriptor.enumerable || false;
                  descriptor.configurable = true;
                  if ("value" in descriptor) descriptor.writable = true;
                  Object.defineProperty(target, descriptor.key, descriptor);
                }
              }
              function _createClass(Constructor, protoProps, staticProps) {
                if (protoProps) _defineProperties(Constructor.prototype, protoProps);
                return Constructor;
              }
              var getHtmlElementFromNode = function getHtmlElementFromNode2(_ref) {
                var el = _ref.el;
                return el;
              };
              var addContext = function addContext2(domElement, context) {
                return domElement.__draggable_context = context;
              };
              var getContext = function getContext2(domElement) {
                return domElement.__draggable_context;
              };
              var componentStructure_ComponentStructure = /* @__PURE__ */ (function() {
                function ComponentStructure(_ref2) {
                  var _ref2$nodes = _ref2.nodes, header = _ref2$nodes.header, defaultNodes = _ref2$nodes.default, footer = _ref2$nodes.footer, root = _ref2.root, realList = _ref2.realList;
                  _classCallCheck(this, ComponentStructure);
                  this.defaultNodes = defaultNodes;
                  this.children = [].concat(_toConsumableArray2(header), _toConsumableArray2(defaultNodes), _toConsumableArray2(footer));
                  this.externalComponent = root.externalComponent;
                  this.rootTransition = root.transition;
                  this.tag = root.tag;
                  this.realList = realList;
                }
                _createClass(ComponentStructure, [{
                  key: "render",
                  value: function render(h, attributes) {
                    var tag = this.tag, children = this.children, _isRootComponent = this._isRootComponent;
                    var option2 = !_isRootComponent ? children : {
                      default: function _default() {
                        return children;
                      }
                    };
                    return h(tag, attributes, option2);
                  }
                }, {
                  key: "updated",
                  value: function updated() {
                    var defaultNodes = this.defaultNodes, realList = this.realList;
                    defaultNodes.forEach(function(node, index2) {
                      addContext(getHtmlElementFromNode(node), {
                        element: realList[index2],
                        index: index2
                      });
                    });
                  }
                }, {
                  key: "getUnderlyingVm",
                  value: function getUnderlyingVm(domElement) {
                    return getContext(domElement);
                  }
                }, {
                  key: "getVmIndexFromDomIndex",
                  value: function getVmIndexFromDomIndex(domIndex, element) {
                    var defaultNodes = this.defaultNodes;
                    var length = defaultNodes.length;
                    var domChildren = element.children;
                    var domElement = domChildren.item(domIndex);
                    if (domElement === null) {
                      return length;
                    }
                    var context = getContext(domElement);
                    if (context) {
                      return context.index;
                    }
                    if (length === 0) {
                      return 0;
                    }
                    var firstDomListElement = getHtmlElementFromNode(defaultNodes[0]);
                    var indexFirstDomListElement = _toConsumableArray2(domChildren).findIndex(function(element2) {
                      return element2 === firstDomListElement;
                    });
                    return domIndex < indexFirstDomListElement ? 0 : length;
                  }
                }, {
                  key: "_isRootComponent",
                  get: function get() {
                    return this.externalComponent || this.rootTransition;
                  }
                }]);
                return ComponentStructure;
              })();
              var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");
              function getSlot(slots, key) {
                var slotValue = slots[key];
                return slotValue ? slotValue() : [];
              }
              function computeNodes(_ref) {
                var $slots = _ref.$slots, realList = _ref.realList, getKey = _ref.getKey;
                var normalizedList = realList || [];
                var _map = ["header", "footer"].map(function(name) {
                  return getSlot($slots, name);
                }), _map2 = _slicedToArray(_map, 2), header = _map2[0], footer = _map2[1];
                var item = $slots.item;
                if (!item) {
                  throw new Error("draggable element must have an item slot");
                }
                var defaultNodes = normalizedList.flatMap(function(element, index2) {
                  return item({
                    element,
                    index: index2
                  }).map(function(node) {
                    node.key = getKey(element);
                    node.props = _objectSpread22(_objectSpread22({}, node.props || {}), {}, {
                      "data-draggable": true
                    });
                    return node;
                  });
                });
                if (defaultNodes.length !== normalizedList.length) {
                  throw new Error("Item slot must have only one child");
                }
                return {
                  header,
                  footer,
                  default: defaultNodes
                };
              }
              function getRootInformation(tag) {
                var transition = isTransition(tag);
                var externalComponent = !isHtmlTag(tag) && !transition;
                return {
                  transition,
                  externalComponent,
                  tag: externalComponent ? Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])(tag) : transition ? external_commonjs_vue_commonjs2_vue_root_Vue_["TransitionGroup"] : tag
                };
              }
              function computeComponentStructure(_ref2) {
                var $slots = _ref2.$slots, tag = _ref2.tag, realList = _ref2.realList, getKey = _ref2.getKey;
                var nodes = computeNodes({
                  $slots,
                  realList,
                  getKey
                });
                var root = getRootInformation(tag);
                return new componentStructure_ComponentStructure({
                  nodes,
                  root,
                  realList
                });
              }
              function _emit(evtName, evtData) {
                var _this = this;
                Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(function() {
                  return _this.$emit(evtName.toLowerCase(), evtData);
                });
              }
              function _manage(evtName) {
                var _this2 = this;
                return function(evtData, originalElement) {
                  if (_this2.realList !== null) {
                    return _this2["onDrag".concat(evtName)](evtData, originalElement);
                  }
                };
              }
              function _manageAndEmit(evtName) {
                var _this3 = this;
                var delegateCallBack = _manage.call(this, evtName);
                return function(evtData, originalElement) {
                  delegateCallBack.call(_this3, evtData, originalElement);
                  _emit.call(_this3, evtName, evtData);
                };
              }
              var draggingElement = null;
              var props = {
                list: {
                  type: Array,
                  required: false,
                  default: null
                },
                modelValue: {
                  type: Array,
                  required: false,
                  default: null
                },
                itemKey: {
                  type: [String, Function],
                  required: true
                },
                clone: {
                  type: Function,
                  default: function _default(original) {
                    return original;
                  }
                },
                tag: {
                  type: String,
                  default: "div"
                },
                move: {
                  type: Function,
                  default: null
                },
                componentData: {
                  type: Object,
                  required: false,
                  default: null
                }
              };
              var emits = ["update:modelValue", "change"].concat(_toConsumableArray2([].concat(_toConsumableArray2(events.manageAndEmit), _toConsumableArray2(events.emit)).map(function(evt) {
                return evt.toLowerCase();
              })));
              var draggableComponent = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
                name: "draggable",
                inheritAttrs: false,
                props,
                emits,
                data: function data() {
                  return {
                    error: false
                  };
                },
                render: function render() {
                  try {
                    this.error = false;
                    var $slots = this.$slots, $attrs = this.$attrs, tag = this.tag, componentData = this.componentData, realList = this.realList, getKey = this.getKey;
                    var componentStructure = computeComponentStructure({
                      $slots,
                      tag,
                      realList,
                      getKey
                    });
                    this.componentStructure = componentStructure;
                    var attributes = getComponentAttributes({
                      $attrs,
                      componentData
                    });
                    return componentStructure.render(external_commonjs_vue_commonjs2_vue_root_Vue_["h"], attributes);
                  } catch (err) {
                    this.error = true;
                    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["h"])("pre", {
                      style: {
                        color: "red"
                      }
                    }, err.stack);
                  }
                },
                created: function created() {
                  if (this.list !== null && this.modelValue !== null) {
                    console2[
                      "a"
                      /* console */
                    ].error("modelValue and list props are mutually exclusive! Please set one or another.");
                  }
                },
                mounted: function mounted() {
                  var _this4 = this;
                  if (this.error) {
                    return;
                  }
                  var $attrs = this.$attrs, $el = this.$el, componentStructure = this.componentStructure;
                  componentStructure.updated();
                  var sortableOptions = createSortableOption({
                    $attrs,
                    callBackBuilder: {
                      manageAndEmit: function manageAndEmit2(event) {
                        return _manageAndEmit.call(_this4, event);
                      },
                      emit: function emit2(event) {
                        return _emit.bind(_this4, event);
                      },
                      manage: function manage2(event) {
                        return _manage.call(_this4, event);
                      }
                    }
                  });
                  var targetDomElement = $el.nodeType === 1 ? $el : $el.parentElement;
                  this._sortable = new external_commonjs_sortablejs_commonjs2_sortablejs_amd_sortablejs_root_Sortable_default.a(targetDomElement, sortableOptions);
                  this.targetDomElement = targetDomElement;
                  targetDomElement.__draggable_component__ = this;
                },
                updated: function updated() {
                  this.componentStructure.updated();
                },
                beforeUnmount: function beforeUnmount() {
                  if (this._sortable !== void 0) this._sortable.destroy();
                },
                computed: {
                  realList: function realList() {
                    var list = this.list;
                    return list ? list : this.modelValue;
                  },
                  getKey: function getKey() {
                    var itemKey = this.itemKey;
                    if (typeof itemKey === "function") {
                      return itemKey;
                    }
                    return function(element) {
                      return element[itemKey];
                    };
                  }
                },
                watch: {
                  $attrs: {
                    handler: function handler(newOptionValue) {
                      var _sortable = this._sortable;
                      if (!_sortable) return;
                      getValidSortableEntries(newOptionValue).forEach(function(_ref) {
                        var _ref2 = _slicedToArray(_ref, 2), key = _ref2[0], value = _ref2[1];
                        _sortable.option(key, value);
                      });
                    },
                    deep: true
                  }
                },
                methods: {
                  getUnderlyingVm: function getUnderlyingVm(domElement) {
                    return this.componentStructure.getUnderlyingVm(domElement) || null;
                  },
                  getUnderlyingPotencialDraggableComponent: function getUnderlyingPotencialDraggableComponent(htmElement) {
                    return htmElement.__draggable_component__;
                  },
                  emitChanges: function emitChanges(evt) {
                    var _this5 = this;
                    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(function() {
                      return _this5.$emit("change", evt);
                    });
                  },
                  alterList: function alterList(onList) {
                    if (this.list) {
                      onList(this.list);
                      return;
                    }
                    var newList = _toConsumableArray2(this.modelValue);
                    onList(newList);
                    this.$emit("update:modelValue", newList);
                  },
                  spliceList: function spliceList() {
                    var _arguments = arguments;
                    var spliceList2 = function spliceList3(list) {
                      return list.splice.apply(list, _toConsumableArray2(_arguments));
                    };
                    this.alterList(spliceList2);
                  },
                  updatePosition: function updatePosition(oldIndex2, newIndex2) {
                    var updatePosition2 = function updatePosition3(list) {
                      return list.splice(newIndex2, 0, list.splice(oldIndex2, 1)[0]);
                    };
                    this.alterList(updatePosition2);
                  },
                  getRelatedContextFromMoveEvent: function getRelatedContextFromMoveEvent(_ref3) {
                    var to = _ref3.to, related = _ref3.related;
                    var component = this.getUnderlyingPotencialDraggableComponent(to);
                    if (!component) {
                      return {
                        component
                      };
                    }
                    var list = component.realList;
                    var context = {
                      list,
                      component
                    };
                    if (to !== related && list) {
                      var destination = component.getUnderlyingVm(related) || {};
                      return _objectSpread22(_objectSpread22({}, destination), context);
                    }
                    return context;
                  },
                  getVmIndexFromDomIndex: function getVmIndexFromDomIndex(domIndex) {
                    return this.componentStructure.getVmIndexFromDomIndex(domIndex, this.targetDomElement);
                  },
                  onDragStart: function onDragStart(evt) {
                    this.context = this.getUnderlyingVm(evt.item);
                    evt.item._underlying_vm_ = this.clone(this.context.element);
                    draggingElement = evt.item;
                  },
                  onDragAdd: function onDragAdd(evt) {
                    var element = evt.item._underlying_vm_;
                    if (element === void 0) {
                      return;
                    }
                    removeNode(evt.item);
                    var newIndex2 = this.getVmIndexFromDomIndex(evt.newIndex);
                    this.spliceList(newIndex2, 0, element);
                    var added = {
                      element,
                      newIndex: newIndex2
                    };
                    this.emitChanges({
                      added
                    });
                  },
                  onDragRemove: function onDragRemove(evt) {
                    insertNodeAt(this.$el, evt.item, evt.oldIndex);
                    if (evt.pullMode === "clone") {
                      removeNode(evt.clone);
                      return;
                    }
                    var _this$context = this.context, oldIndex2 = _this$context.index, element = _this$context.element;
                    this.spliceList(oldIndex2, 1);
                    var removed = {
                      element,
                      oldIndex: oldIndex2
                    };
                    this.emitChanges({
                      removed
                    });
                  },
                  onDragUpdate: function onDragUpdate(evt) {
                    removeNode(evt.item);
                    insertNodeAt(evt.from, evt.item, evt.oldIndex);
                    var oldIndex2 = this.context.index;
                    var newIndex2 = this.getVmIndexFromDomIndex(evt.newIndex);
                    this.updatePosition(oldIndex2, newIndex2);
                    var moved2 = {
                      element: this.context.element,
                      oldIndex: oldIndex2,
                      newIndex: newIndex2
                    };
                    this.emitChanges({
                      moved: moved2
                    });
                  },
                  computeFutureIndex: function computeFutureIndex(relatedContext, evt) {
                    if (!relatedContext.element) {
                      return 0;
                    }
                    var domChildren = _toConsumableArray2(evt.to.children).filter(function(el) {
                      return el.style["display"] !== "none";
                    });
                    var currentDomIndex = domChildren.indexOf(evt.related);
                    var currentIndex = relatedContext.component.getVmIndexFromDomIndex(currentDomIndex);
                    var draggedInList = domChildren.indexOf(draggingElement) !== -1;
                    return draggedInList || !evt.willInsertAfter ? currentIndex : currentIndex + 1;
                  },
                  onDragMove: function onDragMove(evt, originalEvent) {
                    var move = this.move, realList = this.realList;
                    if (!move || !realList) {
                      return true;
                    }
                    var relatedContext = this.getRelatedContextFromMoveEvent(evt);
                    var futureIndex = this.computeFutureIndex(relatedContext, evt);
                    var draggedContext = _objectSpread22(_objectSpread22({}, this.context), {}, {
                      futureIndex
                    });
                    var sendEvent = _objectSpread22(_objectSpread22({}, evt), {}, {
                      relatedContext,
                      draggedContext
                    });
                    return move(sendEvent, originalEvent);
                  },
                  onDragEnd: function onDragEnd() {
                    draggingElement = null;
                  }
                }
              });
              var vuedraggable = draggableComponent;
              __webpack_exports__["default"] = vuedraggable;
            })
          ),
          /***/
          "fb6a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var $2 = __webpack_require__("23e7");
              var isObject2 = __webpack_require__("861d");
              var isArray2 = __webpack_require__("e8b5");
              var toAbsoluteIndex = __webpack_require__("23cb");
              var toLength = __webpack_require__("50c4");
              var toIndexedObject = __webpack_require__("fc6a");
              var createProperty = __webpack_require__("8418");
              var wellKnownSymbol = __webpack_require__("b622");
              var arrayMethodHasSpeciesSupport = __webpack_require__("1dde");
              var arrayMethodUsesToLength = __webpack_require__("ae40");
              var HAS_SPECIES_SUPPORT = arrayMethodHasSpeciesSupport("slice");
              var USES_TO_LENGTH = arrayMethodUsesToLength("slice", { ACCESSORS: true, 0: 0, 1: 2 });
              var SPECIES = wellKnownSymbol("species");
              var nativeSlice = [].slice;
              var max = Math.max;
              $2({ target: "Array", proto: true, forced: !HAS_SPECIES_SUPPORT || !USES_TO_LENGTH }, {
                slice: function slice(start, end) {
                  var O2 = toIndexedObject(this);
                  var length = toLength(O2.length);
                  var k = toAbsoluteIndex(start, length);
                  var fin = toAbsoluteIndex(end === void 0 ? length : end, length);
                  var Constructor, result, n;
                  if (isArray2(O2)) {
                    Constructor = O2.constructor;
                    if (typeof Constructor == "function" && (Constructor === Array || isArray2(Constructor.prototype))) {
                      Constructor = void 0;
                    } else if (isObject2(Constructor)) {
                      Constructor = Constructor[SPECIES];
                      if (Constructor === null) Constructor = void 0;
                    }
                    if (Constructor === Array || Constructor === void 0) {
                      return nativeSlice.call(O2, k, fin);
                    }
                  }
                  result = new (Constructor === void 0 ? Array : Constructor)(max(fin - k, 0));
                  for (n = 0; k < fin; k++, n++) if (k in O2) createProperty(result, n, O2[k]);
                  result.length = n;
                  return result;
                }
              });
            })
          ),
          /***/
          "fc6a": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var IndexedObject = __webpack_require__("44ad");
              var requireObjectCoercible = __webpack_require__("1d80");
              module2.exports = function(it) {
                return IndexedObject(requireObjectCoercible(it));
              };
            })
          ),
          /***/
          "fdbc": (
            /***/
            (function(module2, exports$12) {
              module2.exports = {
                CSSRuleList: 0,
                CSSStyleDeclaration: 0,
                CSSValueList: 0,
                ClientRectList: 0,
                DOMRectList: 0,
                DOMStringList: 0,
                DOMTokenList: 1,
                DataTransferItemList: 0,
                FileList: 0,
                HTMLAllCollection: 0,
                HTMLCollection: 0,
                HTMLFormElement: 0,
                HTMLSelectElement: 0,
                MediaList: 0,
                MimeTypeArray: 0,
                NamedNodeMap: 0,
                NodeList: 1,
                PaintRequestList: 0,
                Plugin: 0,
                PluginArray: 0,
                SVGLengthList: 0,
                SVGNumberList: 0,
                SVGPathSegList: 0,
                SVGPointList: 0,
                SVGStringList: 0,
                SVGTransformList: 0,
                SourceBufferList: 0,
                StyleSheetList: 0,
                TextTrackCueList: 0,
                TextTrackList: 0,
                TouchList: 0
              };
            })
          ),
          /***/
          "fdbf": (
            /***/
            (function(module2, exports$12, __webpack_require__) {
              var NATIVE_SYMBOL = __webpack_require__("4930");
              module2.exports = NATIVE_SYMBOL && !Symbol.sham && typeof Symbol.iterator == "symbol";
            })
          )
          /******/
        })["default"]
      );
    });
  })(vuedraggable_umd$1);
  return vuedraggable_umd$1.exports;
}
var vuedraggable_umdExports = requireVuedraggable_umd();
const $ = /* @__PURE__ */ getDefaultExportFromCjs(vuedraggable_umdExports);
class x {
  /**
   * @callback HookCallback
   * @this {*|Jsep} this
   * @param {Jsep} env
   * @returns: void
   */
  /**
   * Adds the given callback to the list of callbacks for the given hook.
   *
   * The callback will be invoked when the hook it is registered for is run.
   *
   * One callback function can be registered to multiple hooks and the same hook multiple times.
   *
   * @param {string|object} name The name of the hook, or an object of callbacks keyed by name
   * @param {HookCallback|boolean} callback The callback function which is given environment variables.
   * @param {?boolean} [first=false] Will add the hook to the top of the list (defaults to the bottom)
   * @public
   */
  add(t2, i2, n) {
    if (typeof arguments[0] != "string")
      for (let r in arguments[0])
        this.add(r, arguments[0][r], arguments[1]);
    else
      (Array.isArray(t2) ? t2 : [t2]).forEach(function(r) {
        this[r] = this[r] || [], i2 && this[r][n ? "unshift" : "push"](i2);
      }, this);
  }
  /**
   * Runs a hook invoking all registered callbacks with the given environment variables.
   *
   * Callbacks will be invoked synchronously and in the order in which they were registered.
   *
   * @param {string} name The name of the hook.
   * @param {Object<string, any>} env The environment variables of the hook passed to all callbacks registered.
   * @public
   */
  run(t2, i2) {
    this[t2] = this[t2] || [], this[t2].forEach(function(n) {
      n.call(i2 && i2.context ? i2.context : i2, i2);
    });
  }
}
let g$1 = class g {
  constructor(t2) {
    this.jsep = t2, this.registered = {};
  }
  /**
   * @callback PluginSetup
   * @this {Jsep} jsep
   * @returns: void
   */
  /**
   * Adds the given plugin(s) to the registry
   *
   * @param {object} plugins
   * @param {string} plugins.name The name of the plugin
   * @param {PluginSetup} plugins.init The init function
   * @public
   */
  register(...t2) {
    t2.forEach((i2) => {
      if (typeof i2 != "object" || !i2.name || !i2.init)
        throw new Error("Invalid JSEP plugin format");
      this.registered[i2.name] || (i2.init(this.jsep), this.registered[i2.name] = i2);
    });
  }
};
class e {
  /**
   * @returns {string}
   */
  static get version() {
    return "1.4.0";
  }
  /**
   * @returns {string}
   */
  static toString() {
    return "JavaScript Expression Parser (JSEP) v" + e.version;
  }
  // ==================== CONFIG ================================
  /**
   * @method addUnaryOp
   * @param {string} op_name The name of the unary op to add
   * @returns {Jsep}
   */
  static addUnaryOp(t2) {
    return e.max_unop_len = Math.max(t2.length, e.max_unop_len), e.unary_ops[t2] = 1, e;
  }
  /**
   * @method jsep.addBinaryOp
   * @param {string} op_name The name of the binary op to add
   * @param {number} precedence The precedence of the binary op (can be a float). Higher number = higher precedence
   * @param {boolean} [isRightAssociative=false] whether operator is right-associative
   * @returns {Jsep}
   */
  static addBinaryOp(t2, i2, n) {
    return e.max_binop_len = Math.max(t2.length, e.max_binop_len), e.binary_ops[t2] = i2, n ? e.right_associative.add(t2) : e.right_associative.delete(t2), e;
  }
  /**
   * @method addIdentifierChar
   * @param {string} char The additional character to treat as a valid part of an identifier
   * @returns {Jsep}
   */
  static addIdentifierChar(t2) {
    return e.additional_identifier_chars.add(t2), e;
  }
  /**
   * @method addLiteral
   * @param {string} literal_name The name of the literal to add
   * @param {*} literal_value The value of the literal
   * @returns {Jsep}
   */
  static addLiteral(t2, i2) {
    return e.literals[t2] = i2, e;
  }
  /**
   * @method removeUnaryOp
   * @param {string} op_name The name of the unary op to remove
   * @returns {Jsep}
   */
  static removeUnaryOp(t2) {
    return delete e.unary_ops[t2], t2.length === e.max_unop_len && (e.max_unop_len = e.getMaxKeyLen(e.unary_ops)), e;
  }
  /**
   * @method removeAllUnaryOps
   * @returns {Jsep}
   */
  static removeAllUnaryOps() {
    return e.unary_ops = {}, e.max_unop_len = 0, e;
  }
  /**
   * @method removeIdentifierChar
   * @param {string} char The additional character to stop treating as a valid part of an identifier
   * @returns {Jsep}
   */
  static removeIdentifierChar(t2) {
    return e.additional_identifier_chars.delete(t2), e;
  }
  /**
   * @method removeBinaryOp
   * @param {string} op_name The name of the binary op to remove
   * @returns {Jsep}
   */
  static removeBinaryOp(t2) {
    return delete e.binary_ops[t2], t2.length === e.max_binop_len && (e.max_binop_len = e.getMaxKeyLen(e.binary_ops)), e.right_associative.delete(t2), e;
  }
  /**
   * @method removeAllBinaryOps
   * @returns {Jsep}
   */
  static removeAllBinaryOps() {
    return e.binary_ops = {}, e.max_binop_len = 0, e;
  }
  /**
   * @method removeLiteral
   * @param {string} literal_name The name of the literal to remove
   * @returns {Jsep}
   */
  static removeLiteral(t2) {
    return delete e.literals[t2], e;
  }
  /**
   * @method removeAllLiterals
   * @returns {Jsep}
   */
  static removeAllLiterals() {
    return e.literals = {}, e;
  }
  // ==================== END CONFIG ============================
  /**
   * @returns {string}
   */
  get char() {
    return this.expr.charAt(this.index);
  }
  /**
   * @returns {number}
   */
  get code() {
    return this.expr.charCodeAt(this.index);
  }
  /**
   * @param {string} expr a string with the passed in express
   * @returns Jsep
   */
  constructor(t2) {
    this.expr = t2, this.index = 0;
  }
  /**
   * static top-level parser
   * @returns {jsep.Expression}
   */
  static parse(t2) {
    return new e(t2).parse();
  }
  /**
   * Get the longest key length of any object
   * @param {object} obj
   * @returns {number}
   */
  static getMaxKeyLen(t2) {
    return Math.max(0, ...Object.keys(t2).map((i2) => i2.length));
  }
  /**
   * `ch` is a character code in the next three functions
   * @param {number} ch
   * @returns {boolean}
   */
  static isDecimalDigit(t2) {
    return t2 >= 48 && t2 <= 57;
  }
  /**
   * Returns the precedence of a binary operator or `0` if it isn't a binary operator. Can be float.
   * @param {string} op_val
   * @returns {number}
   */
  static binaryPrecedence(t2) {
    return e.binary_ops[t2] || 0;
  }
  /**
   * Looks for start of identifier
   * @param {number} ch
   * @returns {boolean}
   */
  static isIdentifierStart(t2) {
    return t2 >= 65 && t2 <= 90 || // A...Z
    t2 >= 97 && t2 <= 122 || // a...z
    t2 >= 128 && !e.binary_ops[String.fromCharCode(t2)] || // any non-ASCII that is not an operator
    e.additional_identifier_chars.has(String.fromCharCode(t2));
  }
  /**
   * @param {number} ch
   * @returns {boolean}
   */
  static isIdentifierPart(t2) {
    return e.isIdentifierStart(t2) || e.isDecimalDigit(t2);
  }
  /**
   * throw error at index of the expression
   * @param {string} message
   * @throws
   */
  throwError(t2) {
    const i2 = new Error(t2 + " at character " + this.index);
    throw i2.index = this.index, i2.description = t2, i2;
  }
  /**
   * Run a given hook
   * @param {string} name
   * @param {jsep.Expression|false} [node]
   * @returns {?jsep.Expression}
   */
  runHook(t2, i2) {
    if (e.hooks[t2]) {
      const n = { context: this, node: i2 };
      return e.hooks.run(t2, n), n.node;
    }
    return i2;
  }
  /**
   * Runs a given hook until one returns a node
   * @param {string} name
   * @returns {?jsep.Expression}
   */
  searchHook(t2) {
    if (e.hooks[t2]) {
      const i2 = { context: this };
      return e.hooks[t2].find(function(n) {
        return n.call(i2.context, i2), i2.node;
      }), i2.node;
    }
  }
  /**
   * Push `index` up to the next non-space character
   */
  gobbleSpaces() {
    let t2 = this.code;
    for (; t2 === e.SPACE_CODE || t2 === e.TAB_CODE || t2 === e.LF_CODE || t2 === e.CR_CODE; )
      t2 = this.expr.charCodeAt(++this.index);
    this.runHook("gobble-spaces");
  }
  /**
   * Top-level method to parse all expressions and returns compound or single node
   * @returns {jsep.Expression}
   */
  parse() {
    this.runHook("before-all");
    const t2 = this.gobbleExpressions(), i2 = t2.length === 1 ? t2[0] : {
      type: e.COMPOUND,
      body: t2
    };
    return this.runHook("after-all", i2);
  }
  /**
   * top-level parser (but can be reused within as well)
   * @param {number} [untilICode]
   * @returns {jsep.Expression[]}
   */
  gobbleExpressions(t2) {
    let i2 = [], n, r;
    for (; this.index < this.expr.length; )
      if (n = this.code, n === e.SEMCOL_CODE || n === e.COMMA_CODE)
        this.index++;
      else if (r = this.gobbleExpression())
        i2.push(r);
      else if (this.index < this.expr.length) {
        if (n === t2)
          break;
        this.throwError('Unexpected "' + this.char + '"');
      }
    return i2;
  }
  /**
   * The main parsing function.
   * @returns {?jsep.Expression}
   */
  gobbleExpression() {
    const t2 = this.searchHook("gobble-expression") || this.gobbleBinaryExpression();
    return this.gobbleSpaces(), this.runHook("after-expression", t2);
  }
  /**
   * Search for the operation portion of the string (e.g. `+`, `===`)
   * Start by taking the longest possible binary operations (3 characters: `===`, `!==`, `>>>`)
   * and move down from 3 to 2 to 1 character until a matching binary operation is found
   * then, return that binary operation
   * @returns {string|boolean}
   */
  gobbleBinaryOp() {
    this.gobbleSpaces();
    let t2 = this.expr.substr(this.index, e.max_binop_len), i2 = t2.length;
    for (; i2 > 0; ) {
      if (e.binary_ops.hasOwnProperty(t2) && (!e.isIdentifierStart(this.code) || this.index + t2.length < this.expr.length && !e.isIdentifierPart(this.expr.charCodeAt(this.index + t2.length))))
        return this.index += i2, t2;
      t2 = t2.substr(0, --i2);
    }
    return false;
  }
  /**
   * This function is responsible for gobbling an individual expression,
   * e.g. `1`, `1+2`, `a+(b*2)-Math.sqrt(2)`
   * @returns {?jsep.BinaryExpression}
   */
  gobbleBinaryExpression() {
    let t2, i2, n, r, s2, o2, l2, a, E;
    if (o2 = this.gobbleToken(), !o2 || (i2 = this.gobbleBinaryOp(), !i2))
      return o2;
    for (s2 = { value: i2, prec: e.binaryPrecedence(i2), right_a: e.right_associative.has(i2) }, l2 = this.gobbleToken(), l2 || this.throwError("Expected expression after " + i2), r = [o2, s2, l2]; i2 = this.gobbleBinaryOp(); ) {
      if (n = e.binaryPrecedence(i2), n === 0) {
        this.index -= i2.length;
        break;
      }
      s2 = { value: i2, prec: n, right_a: e.right_associative.has(i2) }, E = i2;
      const b = (d2) => s2.right_a && d2.right_a ? n > d2.prec : n <= d2.prec;
      for (; r.length > 2 && b(r[r.length - 2]); )
        l2 = r.pop(), i2 = r.pop().value, o2 = r.pop(), t2 = {
          type: e.BINARY_EXP,
          operator: i2,
          left: o2,
          right: l2
        }, r.push(t2);
      t2 = this.gobbleToken(), t2 || this.throwError("Expected expression after " + E), r.push(s2, t2);
    }
    for (a = r.length - 1, t2 = r[a]; a > 1; )
      t2 = {
        type: e.BINARY_EXP,
        operator: r[a - 1].value,
        left: r[a - 2],
        right: t2
      }, a -= 2;
    return t2;
  }
  /**
   * An individual part of a binary expression:
   * e.g. `foo.bar(baz)`, `1`, `"abc"`, `(a % 2)` (because it's in parenthesis)
   * @returns {boolean|jsep.Expression}
   */
  gobbleToken() {
    let t2, i2, n, r;
    if (this.gobbleSpaces(), r = this.searchHook("gobble-token"), r)
      return this.runHook("after-token", r);
    if (t2 = this.code, e.isDecimalDigit(t2) || t2 === e.PERIOD_CODE)
      return this.gobbleNumericLiteral();
    if (t2 === e.SQUOTE_CODE || t2 === e.DQUOTE_CODE)
      r = this.gobbleStringLiteral();
    else if (t2 === e.OBRACK_CODE)
      r = this.gobbleArray();
    else {
      for (i2 = this.expr.substr(this.index, e.max_unop_len), n = i2.length; n > 0; ) {
        if (e.unary_ops.hasOwnProperty(i2) && (!e.isIdentifierStart(this.code) || this.index + i2.length < this.expr.length && !e.isIdentifierPart(this.expr.charCodeAt(this.index + i2.length)))) {
          this.index += n;
          const s2 = this.gobbleToken();
          return s2 || this.throwError("missing unaryOp argument"), this.runHook("after-token", {
            type: e.UNARY_EXP,
            operator: i2,
            argument: s2,
            prefix: true
          });
        }
        i2 = i2.substr(0, --n);
      }
      e.isIdentifierStart(t2) ? (r = this.gobbleIdentifier(), e.literals.hasOwnProperty(r.name) ? r = {
        type: e.LITERAL,
        value: e.literals[r.name],
        raw: r.name
      } : r.name === e.this_str && (r = { type: e.THIS_EXP })) : t2 === e.OPAREN_CODE && (r = this.gobbleGroup());
    }
    return r ? (r = this.gobbleTokenProperty(r), this.runHook("after-token", r)) : this.runHook("after-token", false);
  }
  /**
   * Gobble properties of of identifiers/strings/arrays/groups.
   * e.g. `foo`, `bar.baz`, `foo['bar'].baz`
   * It also gobbles function calls:
   * e.g. `Math.acos(obj.angle)`
   * @param {jsep.Expression} node
   * @returns {jsep.Expression}
   */
  gobbleTokenProperty(t2) {
    this.gobbleSpaces();
    let i2 = this.code;
    for (; i2 === e.PERIOD_CODE || i2 === e.OBRACK_CODE || i2 === e.OPAREN_CODE || i2 === e.QUMARK_CODE; ) {
      let n;
      if (i2 === e.QUMARK_CODE) {
        if (this.expr.charCodeAt(this.index + 1) !== e.PERIOD_CODE)
          break;
        n = true, this.index += 2, this.gobbleSpaces(), i2 = this.code;
      }
      this.index++, i2 === e.OBRACK_CODE ? (t2 = {
        type: e.MEMBER_EXP,
        computed: true,
        object: t2,
        property: this.gobbleExpression()
      }, t2.property || this.throwError('Unexpected "' + this.char + '"'), this.gobbleSpaces(), i2 = this.code, i2 !== e.CBRACK_CODE && this.throwError("Unclosed ["), this.index++) : i2 === e.OPAREN_CODE ? t2 = {
        type: e.CALL_EXP,
        arguments: this.gobbleArguments(e.CPAREN_CODE),
        callee: t2
      } : (i2 === e.PERIOD_CODE || n) && (n && this.index--, this.gobbleSpaces(), t2 = {
        type: e.MEMBER_EXP,
        computed: false,
        object: t2,
        property: this.gobbleIdentifier()
      }), n && (t2.optional = true), this.gobbleSpaces(), i2 = this.code;
    }
    return t2;
  }
  /**
   * Parse simple numeric literals: `12`, `3.4`, `.5`. Do this by using a string to
   * keep track of everything in the numeric literal and then calling `parseFloat` on that string
   * @returns {jsep.Literal}
   */
  gobbleNumericLiteral() {
    let t2 = "", i2, n;
    for (; e.isDecimalDigit(this.code); )
      t2 += this.expr.charAt(this.index++);
    if (this.code === e.PERIOD_CODE)
      for (t2 += this.expr.charAt(this.index++); e.isDecimalDigit(this.code); )
        t2 += this.expr.charAt(this.index++);
    if (i2 = this.char, i2 === "e" || i2 === "E") {
      for (t2 += this.expr.charAt(this.index++), i2 = this.char, (i2 === "+" || i2 === "-") && (t2 += this.expr.charAt(this.index++)); e.isDecimalDigit(this.code); )
        t2 += this.expr.charAt(this.index++);
      e.isDecimalDigit(this.expr.charCodeAt(this.index - 1)) || this.throwError("Expected exponent (" + t2 + this.char + ")");
    }
    return n = this.code, e.isIdentifierStart(n) ? this.throwError("Variable names cannot start with a number (" + t2 + this.char + ")") : (n === e.PERIOD_CODE || t2.length === 1 && t2.charCodeAt(0) === e.PERIOD_CODE) && this.throwError("Unexpected period"), {
      type: e.LITERAL,
      value: parseFloat(t2),
      raw: t2
    };
  }
  /**
   * Parses a string literal, staring with single or double quotes with basic support for escape codes
   * e.g. `"hello world"`, `'this is\nJSEP'`
   * @returns {jsep.Literal}
   */
  gobbleStringLiteral() {
    let t2 = "";
    const i2 = this.index, n = this.expr.charAt(this.index++);
    let r = false;
    for (; this.index < this.expr.length; ) {
      let s2 = this.expr.charAt(this.index++);
      if (s2 === n) {
        r = true;
        break;
      } else if (s2 === "\\")
        switch (s2 = this.expr.charAt(this.index++), s2) {
          case "n":
            t2 += `
`;
            break;
          case "r":
            t2 += "\r";
            break;
          case "t":
            t2 += "	";
            break;
          case "b":
            t2 += "\b";
            break;
          case "f":
            t2 += "\f";
            break;
          case "v":
            t2 += "\v";
            break;
          default:
            t2 += s2;
        }
      else
        t2 += s2;
    }
    return r || this.throwError('Unclosed quote after "' + t2 + '"'), {
      type: e.LITERAL,
      value: t2,
      raw: this.expr.substring(i2, this.index)
    };
  }
  /**
   * Gobbles only identifiers
   * e.g.: `foo`, `_value`, `$x1`
   * Also, this function checks if that identifier is a literal:
   * (e.g. `true`, `false`, `null`) or `this`
   * @returns {jsep.Identifier}
   */
  gobbleIdentifier() {
    let t2 = this.code, i2 = this.index;
    for (e.isIdentifierStart(t2) ? this.index++ : this.throwError("Unexpected " + this.char); this.index < this.expr.length && (t2 = this.code, e.isIdentifierPart(t2)); )
      this.index++;
    return {
      type: e.IDENTIFIER,
      name: this.expr.slice(i2, this.index)
    };
  }
  /**
   * Gobbles a list of arguments within the context of a function call
   * or array literal. This function also assumes that the opening character
   * `(` or `[` has already been gobbled, and gobbles expressions and commas
   * until the terminator character `)` or `]` is encountered.
   * e.g. `foo(bar, baz)`, `my_func()`, or `[bar, baz]`
   * @param {number} termination
   * @returns {jsep.Expression[]}
   */
  gobbleArguments(t2) {
    const i2 = [];
    let n = false, r = 0;
    for (; this.index < this.expr.length; ) {
      this.gobbleSpaces();
      let s2 = this.code;
      if (s2 === t2) {
        n = true, this.index++, t2 === e.CPAREN_CODE && r && r >= i2.length && this.throwError("Unexpected token " + String.fromCharCode(t2));
        break;
      } else if (s2 === e.COMMA_CODE) {
        if (this.index++, r++, r !== i2.length) {
          if (t2 === e.CPAREN_CODE)
            this.throwError("Unexpected token ,");
          else if (t2 === e.CBRACK_CODE)
            for (let o2 = i2.length; o2 < r; o2++)
              i2.push(null);
        }
      } else if (i2.length !== r && r !== 0)
        this.throwError("Expected comma");
      else {
        const o2 = this.gobbleExpression();
        (!o2 || o2.type === e.COMPOUND) && this.throwError("Expected comma"), i2.push(o2);
      }
    }
    return n || this.throwError("Expected " + String.fromCharCode(t2)), i2;
  }
  /**
   * Responsible for parsing a group of things within parentheses `()`
   * that have no identifier in front (so not a function call)
   * This function assumes that it needs to gobble the opening parenthesis
   * and then tries to gobble everything within that parenthesis, assuming
   * that the next thing it should see is the close parenthesis. If not,
   * then the expression probably doesn't have a `)`
   * @returns {boolean|jsep.Expression}
   */
  gobbleGroup() {
    this.index++;
    let t2 = this.gobbleExpressions(e.CPAREN_CODE);
    if (this.code === e.CPAREN_CODE)
      return this.index++, t2.length === 1 ? t2[0] : t2.length ? {
        type: e.SEQUENCE_EXP,
        expressions: t2
      } : false;
    this.throwError("Unclosed (");
  }
  /**
   * Responsible for parsing Array literals `[1, 2, 3]`
   * This function assumes that it needs to gobble the opening bracket
   * and then tries to gobble the expressions as arguments.
   * @returns {jsep.ArrayExpression}
   */
  gobbleArray() {
    return this.index++, {
      type: e.ARRAY_EXP,
      elements: this.gobbleArguments(e.CBRACK_CODE)
    };
  }
}
const u$1 = new x();
Object.assign(e, {
  hooks: u$1,
  plugins: new g$1(e),
  // Node Types
  // ----------
  // This is the full set of types that any JSEP node can be.
  // Store them here to save space when minified
  COMPOUND: "Compound",
  SEQUENCE_EXP: "SequenceExpression",
  IDENTIFIER: "Identifier",
  MEMBER_EXP: "MemberExpression",
  LITERAL: "Literal",
  THIS_EXP: "ThisExpression",
  CALL_EXP: "CallExpression",
  UNARY_EXP: "UnaryExpression",
  BINARY_EXP: "BinaryExpression",
  ARRAY_EXP: "ArrayExpression",
  TAB_CODE: 9,
  LF_CODE: 10,
  CR_CODE: 13,
  SPACE_CODE: 32,
  PERIOD_CODE: 46,
  // '.'
  COMMA_CODE: 44,
  // ','
  SQUOTE_CODE: 39,
  // single quote
  DQUOTE_CODE: 34,
  // double quotes
  OPAREN_CODE: 40,
  // (
  CPAREN_CODE: 41,
  // )
  OBRACK_CODE: 91,
  // [
  CBRACK_CODE: 93,
  // ]
  QUMARK_CODE: 63,
  // ?
  SEMCOL_CODE: 59,
  // ;
  COLON_CODE: 58,
  // :
  // Operations
  // ----------
  // Use a quickly-accessible map to store all of the unary operators
  // Values are set to `1` (it really doesn't matter)
  unary_ops: {
    "-": 1,
    "!": 1,
    "~": 1,
    "+": 1
  },
  // Also use a map for the binary operations but set their values to their
  // binary precedence for quick reference (higher number = higher precedence)
  // see [Order of operations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence)
  binary_ops: {
    "||": 1,
    "??": 1,
    "&&": 2,
    "|": 3,
    "^": 4,
    "&": 5,
    "==": 6,
    "!=": 6,
    "===": 6,
    "!==": 6,
    "<": 7,
    ">": 7,
    "<=": 7,
    ">=": 7,
    "<<": 8,
    ">>": 8,
    ">>>": 8,
    "+": 9,
    "-": 9,
    "*": 10,
    "/": 10,
    "%": 10,
    "**": 11
  },
  // sets specific binary_ops as right-associative
  right_associative: /* @__PURE__ */ new Set(["**"]),
  // Additional valid identifier chars, apart from a-z, A-Z and 0-9 (except on the starting char)
  additional_identifier_chars: /* @__PURE__ */ new Set(["$", "_"]),
  // Literals
  // ----------
  // Store the values to return for the various literals we may encounter
  literals: {
    true: true,
    false: false,
    null: null
  },
  // Except for `this`, which is special. This could be changed to something like `'self'` as well
  this_str: "this"
});
e.max_unop_len = e.getMaxKeyLen(e.unary_ops);
e.max_binop_len = e.getMaxKeyLen(e.binary_ops);
const c$2 = (h) => new e(h).parse(), f$1 = Object.getOwnPropertyNames(class {
});
Object.getOwnPropertyNames(e).filter((h) => !f$1.includes(h) && c$2[h] === void 0).forEach((h) => {
  c$2[h] = e[h];
});
c$2.Jsep = e;
const C$1 = "ConditionalExpression";
var O = {
  name: "ternary",
  init(h) {
    h.hooks.add("after-expression", function(i2) {
      if (i2.node && this.code === h.QUMARK_CODE) {
        this.index++;
        const n = i2.node, r = this.gobbleExpression();
        if (r || this.throwError("Expected expression"), this.gobbleSpaces(), this.code === h.COLON_CODE) {
          this.index++;
          const s2 = this.gobbleExpression();
          if (s2 || this.throwError("Expected expression"), i2.node = {
            type: C$1,
            test: n,
            consequent: r,
            alternate: s2
          }, n.operator && h.binary_ops[n.operator] <= 0.9) {
            let o2 = n;
            for (; o2.right.operator && h.binary_ops[o2.right.operator] <= 0.9; )
              o2 = o2.right;
            i2.node.test = o2.right, o2.right = i2.node, i2.node = n;
          }
        } else
          this.throwError("Expected :");
      }
    });
  }
};
c$2.plugins.register(O);
const A = (o2, m2 = f$2) => defineAsyncComponent({
  delay: 80,
  loader: o2,
  loadingComponent: m2
});
function K$1() {
  let l2 = [];
  const r = {};
  let f2 = {};
  const a = {}, m2 = /* @__PURE__ */ new Map(), d2 = ref([]);
  let u2 = [], c2 = ["表单", "布局"];
  function b(e2) {
    l2.push(e2);
  }
  function x2() {
    f2 = {};
  }
  function C2() {
    c2 = [], i2();
  }
  function h(e2) {
    l2 = e2;
  }
  function N(e2, t2) {
    f2[e2] = t2;
  }
  function B(e2) {
    u2 = e2, i2();
  }
  function S(e2, t2, n = 99) {
    (m2.get(e2) ?? 99) > n || (m2.set(e2, n), typeof t2 == "function" && (t2 = A(t2)), a[e2] = t2);
  }
  function i2() {
    const e2 = [];
    Object.values(r).forEach((t2) => {
      if (!u2.includes(t2.defaultSchema.type) && t2.groupName) {
        const n = f2[t2.groupName] ?? t2.groupName;
        let o2 = e2.findIndex(
          (p2) => p2.title === n
        );
        o2 === -1 && (e2.push({
          title: n,
          list: []
        }), o2 = e2.length - 1);
        const s2 = e2[o2].list.findIndex(
          (p2) => p2.type === t2.defaultSchema.type
        );
        s2 === -1 ? e2[o2].list.push(t2.defaultSchema) : e2[o2].list[s2] = t2.defaultSchema;
      }
    }), e2.sort((t2, n) => {
      const o2 = c2.indexOf(t2.title), s2 = c2.indexOf(n.title);
      return o2 === -1 ? 1 : s2 === -1 ? -1 : o2 - s2;
    }), e2.forEach((t2) => {
      t2.list.sort((n, o2) => {
        var g3, G2;
        const s2 = ((g3 = r[n.type]) == null ? void 0 : g3.sort) ?? 1e3, p2 = ((G2 = r[o2.type]) == null ? void 0 : G2.sort) ?? 1e3;
        return s2 - p2;
      });
    }), d2.value = e2;
  }
  function P(e2) {
    return a[e2];
  }
  function v(e2) {
    var t2;
    return ((t2 = r[e2]) == null ? void 0 : t2.defaultSchema.label) ?? "";
  }
  function A$1(e2) {
    var t2;
    return ((t2 = r[e2]) == null ? void 0 : t2.icon) ?? "icon--epic--component";
  }
  function I2(e2) {
    var t2, n;
    return (n = (t2 = r[e2]) == null ? void 0 : t2.editConstraints) == null ? void 0 : n.locked;
  }
  function M2(e2) {
    return r[e2];
  }
  function w() {
    return r;
  }
  function E() {
    return a;
  }
  function O2() {
    return d2;
  }
  function k(e2) {
    u2.push(e2), i2();
  }
  function L(e2) {
    S(
      e2.defaultSchema.type,
      e2.component,
      e2.priority
    ), e2.config.action || (e2.config.action = []), e2.defaultSchema.input && e2.config.action.unshift(
      {
        // 参数配置
        argsConfigs: [
          {
            ...e2.defaultSchema,
            field: "0",
            label: "设置数据"
          }
        ],
        description: "设置值",
        type: "setValue"
      },
      {
        description: "获取值",
        type: "getValue"
      }
    );
    const t2 = [
      ...e2.config.attribute || []
    ].filter(({ field: n }) => String(n).startsWith("props"));
    e2.config.action.push({
      argsConfigs: [
        // 第一个参数为选择属性
        {
          field: "0",
          label: "选择属性",
          props: {
            clearable: true,
            options: t2.map(({ field: n, label: o2 }) => ({
              label: o2,
              value: String(n).replace("props.", "")
            })),
            placeholder: "请选择"
          },
          type: "select"
        },
        // 动态生成所有可被修改的属性参数
        ...t2.map((n, o2) => {
          const s2 = String(n.field).replace("props.", "");
          return {
            // 属性字段默认为 index+1，即 args 数组的下标
            field: String(o2 + 1),
            label: n.label || "属性值",
            props: n.props,
            // 仅当选择的属性与当前属性字段匹配时显示
            show: ({ values: p2 }) => p2[0] === s2,
            type: n.type || "input"
          };
        })
      ],
      description: "修改属性",
      type: "setAttr"
    }), e2.defaultSchema.componentProps && (e2.defaultSchema.props = e2.defaultSchema.componentProps, delete e2.defaultSchema.componentProps, console.warn(
      `[Epic] 注册组件 ${e2.defaultSchema.type} 的 componentProps 属性已被弃用，请使用 props 代替。`
    )), r[e2.defaultSchema.type] = e2, i2();
  }
  function V() {
    l2.forEach((e2) => {
      y(e2);
    }), h([]), i2();
  }
  function y(e2) {
    delete r[e2], delete a[e2];
  }
  function j(e2) {
    c2 = e2, i2();
  }
  function F(e2) {
    u2 = u2.filter((t2) => t2 !== e2), i2();
  }
  return {
    addBaseComponentType: b,
    addComponent: S,
    baseComponentTypes: l2,
    clearComponentGroupNameMap: x2,
    clearSortedGroups: C2,
    componentConfigs: r,
    componentGroupNameMap: f2,
    components: a,
    componentSchemaGroups: d2,
    // 组件获取
    getComponent: P,
    getComponentConfigByType: M2,
    getComponentConfigs: w,
    getComponents: E,
    getComponentSchemaGroups: O2,
    getIcon: A$1,
    getLabel: v,
    getLocked: I2,
    hiddenComponents: u2,
    // 组件显示控制
    hideComponent: k,
    // 组件注册
    registerComponent: L,
    removeBaseComponents: V,
    // 组件移除
    removeComponent: y,
    setBaseComponentTypes: h,
    setComponentGroupNameMap: N,
    setHideComponents: B,
    setSortedGroups: j,
    showComponent: F,
    sortedGroups: c2
  };
}
function f(t2 = 6, e2 = "string") {
  if (e2 === "string") {
    const r = [];
    for (let i2 = 0; i2 < t2; i2++) {
      const o2 = Math.floor(Math.random() * 36);
      r.push(o2 < 10 ? o2.toString() : String.fromCodePoint(87 + o2));
    }
    return r.join("");
  }
  const n = 10 ** (t2 - 1);
  return (n + Math.floor(Math.random() * 9 * n)).toString();
}
function c$1(t2) {
  return t2.charAt(0).toUpperCase() + t2.slice(1);
}
function l$1(t2) {
  const e2 = t2.lastIndexOf("/");
  return e2 === -1 ? t2 : t2.slice(e2 + 1);
}
function m(n, l2 = true, t2 = /* @__PURE__ */ new WeakMap()) {
  if (typeof n != "object" || n === null)
    return n;
  if (t2.has(n))
    return t2.get(n);
  if (l2 && typeof window.structuredClone == "function") {
    const e2 = p(n);
    return structuredClone(e2);
  }
  if (Array.isArray(n)) {
    const e2 = n.map(
      (i2) => m(i2, l2, t2)
    );
    return t2.set(n, e2), e2;
  }
  const r = {};
  return t2.set(n, r), Object.keys(n).forEach((e2) => {
    r[e2] = m(
      n[e2],
      l2,
      t2
    );
  }), r;
}
function p(n, l2 = /* @__PURE__ */ new WeakMap()) {
  if (n === null || typeof n != "object")
    return n;
  if (l2.has(n))
    return l2.get(n);
  const t2 = isProxy(n) ? toRaw(n) : n;
  if (l2.set(n, t2), Array.isArray(t2)) {
    let i2;
    for (let o2 = 0; o2 < t2.length; o2++) {
      const s2 = t2[o2];
      if (s2 !== null && typeof s2 == "object" && (i2 = p(s2, l2), i2 !== s2)) {
        const f2 = t2.slice(0, o2);
        f2.push(i2);
        for (let c2 = o2 + 1; c2 < t2.length; c2++) {
          const a = t2[c2];
          f2.push(
            a !== null && typeof a == "object" ? p(a, l2) : a
          );
        }
        return f2;
      }
    }
    return t2;
  }
  let r = null;
  const e2 = Object.keys(t2);
  for (const i2 of e2) {
    const o2 = t2[i2];
    if (o2 !== null && typeof o2 == "object") {
      const s2 = isRef(o2) ? p(o2.value, l2) : p(o2, l2);
      s2 !== o2 && (r || (r = { ...t2 }), r[i2] = s2);
    }
  }
  return r || t2;
}
function M(n, l2 = []) {
  const [t2] = I([m(n)], (r) => {
    var s2, f$12;
    let e2 = 0, i2 = `${r.type}_${f(4, "number")}`;
    for (; u(
      l2,
      (c2) => c2.id === i2,
      true
    ); ) {
      if (e2++, e2 >= 50)
        throw new Error(`ID冲突，已尝试 ${e2} 次，无法生成唯一ID`);
      i2 = `${r.type}_${f(4, "number")}`;
    }
    const o2 = {
      ...r,
      id: i2
    };
    return (o2.field || o2.input) && !((f$12 = (s2 = Me.component.getConfigByType(o2.type)) == null ? void 0 : s2.editConstraints) != null && f$12.fixedField) && (o2.field = o2.id), o2;
  });
  return t2;
}
function g2(n, l2, t2 = true) {
  const r = n;
  for (const [e2, i2] of Object.entries(l2))
    r[e2] && i2 && typeof r[e2] == "object" && typeof i2 == "object" ? (Array.isArray(r[e2]) && !Array.isArray(i2) ? r[e2] = {} : !Array.isArray(r[e2]) && Array.isArray(i2) && (r[e2] = []), g2(
      r[e2],
      i2,
      t2
    )) : r[e2] = i2;
  t2 && Object.keys(r).reverse().forEach((e2) => {
    Object.prototype.hasOwnProperty.call(l2, e2) || (Array.isArray(r) ? r.splice(Number(e2), 1) : delete r[e2]);
  });
}
function W(n, l2, t2 = [], r = /* @__PURE__ */ new WeakMap()) {
  const e2 = (i2) => {
    if (Array.isArray(i2))
      return i2.map(e2);
    if (typeof i2 == "object" && i2 !== null) {
      if (r.has(i2))
        return "[Circular]";
      r.set(i2, true);
      const o2 = Object.keys(i2).sort(), s2 = {};
      return o2.forEach((f2) => {
        t2.includes(f2) || (s2[f2] = e2(i2[f2]));
      }), r.delete(i2), s2;
    } else
      return i2;
  };
  return JSON.stringify(e2(n)) === JSON.stringify(e2(l2));
}
function z(n, l2) {
  const t2 = [];
  let r = false;
  function e2(i2) {
    if (t2.push(i2), i2.id === l2 && (r = true), !r && i2.children && i2.children.length > 0)
      for (let o2 = 0; o2 < i2.children.length && (e2(i2.children[o2]), !r); o2++)
        ;
    if (!r && i2.slots)
      for (const o2 in i2.slots)
        for (let s2 = 0; s2 < i2.slots[o2].length && (e2(i2.slots[o2][s2]), !r); s2++)
          ;
    r || t2.pop();
  }
  return n.forEach(e2), r || console.error(`没有查询到id为${l2}的节点`), t2;
}
function T(n, l2, t2) {
  if (!l2)
    return t2;
  const r = l2.split(".");
  let e2 = n;
  for (const i2 of r) {
    if (e2 == null)
      return t2;
    e2 = e2[i2];
  }
  return e2 === void 0 ? t2 : e2;
}
function q(n, l2, t2) {
  if (!l2)
    return n;
  const r = l2.replaceAll(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let e2 = n;
  for (let i2 = 0; i2 < r.length - 1; i2++) {
    const o2 = r[i2];
    e2[o2] == null && (e2[o2] = Number.isNaN(Number(r[i2 + 1])) ? {} : []), e2 = e2[o2];
  }
  return e2[r[r.length - 1]] = t2, n;
}
function u(n, l2, t2 = false, r) {
  const e2 = [], i2 = [...n];
  for (; i2.length > 0; ) {
    const o2 = i2.pop();
    if (o2 != null && o2.children && true && i2.push(...o2.children), o2 != null && o2.slots && true)
      for (const s2 in o2.slots)
        i2.push(...o2.slots[s2]);
    if (l2(o2) && (e2.push(o2), t2))
      return o2;
  }
  return t2 ? false : e2;
}
function I(n, l2, t2) {
  const r = [...n];
  for (; r.length > 0; ) {
    const e2 = r.pop();
    if (e2 != null && e2.children && true && r.push(...e2.children), e2 != null && e2.slots && true)
      for (const i2 in e2.slots)
        r.push(...e2.slots[i2]);
    g2(e2, l2(e2));
  }
  return n;
}
function J(n, l2) {
  const t2 = u(
    n,
    (r) => r.id === l2,
    true
  );
  return t2 || null;
}
function U(n, l2) {
  const t2 = [{ type: "", children: n }];
  let r = 0, e2 = null;
  const i2 = u(
    t2,
    (o2) => {
      if (e2 = o2.children ?? null, !e2) {
        if (o2 != null && o2.slots)
          for (const s2 in o2.slots) {
            e2 = o2.slots[s2];
            for (const [f2, c2] of e2.entries())
              if (c2.id === l2)
                return r = f2, true;
          }
        return false;
      }
      for (const [s2, f2] of e2.entries())
        if (f2.id === l2)
          return r = s2, true;
      return false;
    },
    true
  );
  if (!e2)
    throw new Error(`没有查询到id为${l2}的节点`);
  return {
    index: r,
    parentSchema: i2,
    schema: e2[r],
    list: e2
  };
}
function _(n) {
  n.config || (n.config = {});
  const l2 = {
    schemas: [
      {
        id: "root",
        label: "页面",
        props: {
          style: {
            padding: "16px"
          }
        },
        type: "page",
        children: [
          {
            label: "表单",
            type: "form",
            icon: "epic-icon-daibanshixiang",
            labelWidth: n.config.labelWidth || 100,
            name: "default",
            props: {
              colon: n.config.colon || true,
              hideRequiredMark: n.config.hideRequiredMark || false,
              labelAlign: n.config.labelAlign || "right",
              labelCol: n.config.labelCol || { span: 5 },
              labelLayout: n.config.labelLayout === "flex" ? "fixed" : "flex",
              labelWidth: n.config.labelWidth || 100,
              layout: n.config.layout || "horizontal",
              size: n.config.size || "middle",
              wrapperCol: n.config.wrapperCol || { span: 19 }
            },
            children: [],
            id: `form_${f()}`
          }
        ]
      }
    ],
    script: n.script || ""
  };
  if (l2.schemas && l2.schemas.length > 0) {
    const t2 = l2.schemas[0];
    if (t2.children && t2.children.length > 0) {
      const r = t2.children[0];
      n.list && (r.children = d(n.list));
    }
  }
  return l2;
}
function d(n, l2) {
  return n.map((t2) => {
    var f$12, c2;
    let r = t2.type ?? "";
    const e2 = t2.options ?? {}, i2 = (a, y) => {
      r === a && (r = y, typeof e2.defaultValue == "string" && (e2.defaultValue = JSON.parse(e2.defaultValue)));
    };
    if (i2("uploadImg", "upload-image"), i2("uploadFile", "upload-file"), r === "date" && e2.range && (e2.type = "daterange", delete e2.range), (r === "date" || r === "time") && (e2.valueFormat = e2.format), r === "textarea") {
      const { maxRows: a, minRows: y } = e2;
      e2.autoSize = { maxRows: a, minRows: y }, delete e2.minRows, delete e2.maxRows;
    }
    r === "number" && !e2.precision && delete e2.precision, e2.width && (e2.style = { width: e2.width }, delete e2.width), r === "grid" && (r = "row"), l2 && l2.type === "grid" && (r = "col", e2.span = t2.span, t2.key = f());
    const o2 = {
      field: t2.model,
      icon: t2.icon || "",
      id: t2.key,
      label: t2.label,
      props: e2,
      type: r
    };
    return (e2.noFormItem || !e2.showLabel) && (o2.noFormItem = true, delete e2.noFormItem, delete e2.showLabel), e2.clearable && (e2.allowClear = true, delete e2.clearable), [
      "input",
      "textarea",
      "number",
      "password",
      "select",
      "cascader",
      "checkbox",
      "radio",
      "date",
      "time",
      "slider",
      "switch",
      "color-picker",
      "upload-file",
      "upload-image"
    ].includes(r) && (o2.input = true, ((c2 = (f$12 = t2.rules) == null ? void 0 : f$12[0]) == null ? void 0 : c2.required) === false && t2.rules.shift(), t2.rules && t2.rules.length > 0 && (o2.rules = t2.rules)), t2.list && (o2.children = d(t2.list, t2)), t2.columns && (o2.children = d(t2.columns, t2)), t2.trs && (o2.children = d(t2.trs, t2)), t2.tds && (o2.children = d(t2.tds, t2)), o2;
  });
}
function K(n, l2 = false) {
  let t2 = false;
  return u(n.schemas, (r) => (r.componentProps && (r.props = r.componentProps, delete r.componentProps, t2 = true), false)), t2 && l2 && console.warn(
    "[Epic] PageSchema中的componentProps属性已迁移到props，请使用新版本设计器更新数据"
  ), n;
}
function s() {
  const o2 = [
    {
      id: "root",
      label: "表单",
      props: {
        colon: true,
        labelAlign: "right",
        labelCol: {
          span: 5
        },
        labelLayout: "fixed",
        labelPlacement: "left",
        labelWidth: 100,
        layout: "horizontal",
        name: "default",
        style: {
          padding: "16px"
        },
        wrapperCol: {
          span: 19
        }
      },
      type: "form",
      children: []
    }
  ];
  function t2(r) {
    g2(o2, r);
  }
  return {
    formSchema: o2,
    setFormSchema: t2
  };
}
function l(o2) {
  const e2 = (n) => {
    console.warn(`[Epic]全局提示函数未注册 提示信息：'${n}'`);
  };
  return {
    $message: {
      error: e2,
      info: e2,
      success: e2,
      warning: e2
    },
    ...o2
  };
}
function t(o2) {
  const e2 = l(o2);
  return {
    global: reactive(e2)
  };
}
function i() {
  const r = ref({
    formChange: [],
    nodeRender: []
  }), u2 = ref({
    formChange: 0,
    nodeRender: 0
  });
  return {
    clear: (e2) => {
      e2 ? (r.value[e2] = [], u2.value[e2] = 0) : Object.keys(r.value).forEach((t2) => {
        const n = t2;
        r.value[n] = [], u2.value[n] = 0;
      });
    },
    execute: async (e2, t2) => {
      for (const n of r.value[e2])
        try {
          return await n(t2);
        } catch (s2) {
          console.error(`执行钩子 ${e2} 时出错:`, s2);
        }
    },
    getCount: (e2) => u2.value[e2],
    register: (e2, t2) => (r.value[e2].push(t2), u2.value[e2]++, () => {
      const n = r.value[e2].indexOf(t2);
      n !== -1 && (r.value[e2].splice(n, 1), u2.value[e2]--);
    })
  };
}
function C() {
  const n = {
    activityBars: shallowRef([]),
    // 活动栏配置列表
    rightSidebars: shallowRef([])
    // 右侧边栏配置列表
  }, o2 = ref([]), t2 = ref([]), d2 = computed(() => n.activityBars.value.filter(
    (e2) => !o2.value.includes(e2.title)
  )), r = computed(() => n.rightSidebars.value.filter(
    (e2) => !t2.value.includes(e2.title)
  ));
  function v(e2) {
    typeof e2.component == "function" && (e2.component = A(
      e2.component
    )), e2.visible === void 0 && (e2.visible = true), e2.sort === void 0 && (e2.sort = 1e3);
    const i2 = n.activityBars.value.findIndex(
      (s2) => s2.id === e2.id
    );
    i2 === -1 ? n.activityBars.value.push(e2) : n.activityBars.value[i2] = e2;
  }
  function p2(e2) {
    typeof e2.component == "function" && (e2.component = A(
      e2.component
    )), e2.visible === void 0 && (e2.visible = true), e2.sort === void 0 && (e2.sort = 1e3);
    const i2 = n.rightSidebars.value.findIndex(
      (s2) => s2.id === e2.id
    );
    i2 === -1 ? n.rightSidebars.value.push(e2) : n.rightSidebars.value[i2] = e2;
  }
  function a(e2) {
    o2.value.push(e2);
  }
  function m2(e2) {
    t2.value.push(e2);
  }
  function h(e2) {
    const i2 = o2.value.indexOf(e2);
    i2 !== -1 && o2.value.splice(i2, 1);
  }
  function x2(e2) {
    const i2 = t2.value.indexOf(e2);
    i2 !== -1 && t2.value.splice(i2, 1);
  }
  return {
    activityBars: d2,
    hideActivitybar: a,
    hideRightSidebar: m2,
    registerActivitybar: v,
    registerRightSidebar: p2,
    rightSidebars: r,
    showActivitybar: h,
    showRightSidebar: x2,
    viewsContainers: n
  };
}
function c() {
  const n = {
    // 示例数据
    // publicTest: {
    //   description: '测试函数',
    //   handler: (e) => {
    //     console.log(e);
    //     // alert("测试函数弹出");
    //   },
    //   name: 'test',
    // },
  };
  function r(e2) {
    e2.methodName && console.warn(
      "[Epic:公共函数]注册配置'methodName'属性已弃用,请使用'name'代替"
    ), e2.method && console.warn(
      "[Epic:公共函数]注册配置'method'属性已弃用,请使用'handler'代替"
    ), e2.describe && console.warn(
      "[Epic:公共函数]注册配置'describe'属性已弃用,请使用'description'代替"
    );
    const o2 = e2.methodName ?? e2.name, t2 = e2.method ?? e2.handler, a = e2.describe ?? e2.description;
    n[o2] = {
      description: a,
      handler: t2,
      name: o2
    };
  }
  function s2(e2) {
    delete n[e2];
  }
  return {
    addPublicMethod: r,
    methodsMap: n,
    removePublicMethod: s2
  };
}
function Z() {
  const { formSchema: o2, setFormSchema: t$1 } = s(), {
    addBaseComponentType: n,
    addComponent: r,
    baseComponentTypes: i$1,
    clearComponentGroupNameMap: e2,
    clearSortedGroups: a,
    componentConfigs: m2,
    componentGroupNameMap: y,
    components: b,
    componentSchemaGroups: G2,
    getComponent: s$1,
    getComponentConfigByType: p2,
    getComponentConfigs: v,
    getComponents: S,
    getComponentSchemaGroups: P,
    getIcon: w,
    getLabel: B,
    getLocked: N,
    hiddenComponents: T2,
    hideComponent: c$12,
    registerComponent: g3,
    removeBaseComponents: k,
    removeComponent: d2,
    setBaseComponentTypes: A2,
    setComponentGroupNameMap: u2,
    setHideComponents: l2,
    setSortedGroups: I2,
    showComponent: C$12,
    sortedGroups: x2
  } = K$1(), h = ref(false), {
    activityBars: F,
    hideActivitybar: j,
    hideRightSidebar: E,
    registerActivitybar: H,
    registerRightSidebar: O2,
    rightSidebars: $2,
    showActivitybar: z2,
    showRightSidebar: L
  } = C(), { addPublicMethod: f2, methodsMap: W2, removePublicMethod: M2 } = c(), { global: D } = t({
    // 请求服务基础地址
    axiosConfig: {
      headers: {}
    },
    // 上传文件地址
    uploadFile: null,
    // 上传图片地址
    uploadImage: null
  }), K2 = i();
  function _2(q2) {
    h.value = q2;
  }
  return ee({
    component: {
      add: r,
      addBaseComponentType: n,
      baseComponentTypes: i$1,
      clearComponentGroupNameMap: e2,
      clearGroupNameMap: e2,
      clearSortedGroups: a,
      componentConfigs: m2,
      componentGroupNameMap: y,
      components: b,
      componentSchemaGroups: G2,
      get: s$1,
      getComponent: s$1,
      getComponentConfigByType: p2,
      getComponentConfigs: v,
      getComponents: S,
      getComponentSchemaGroups: P,
      getConfigByType: p2,
      getIcon: w,
      getLabel: B,
      getLocked: N,
      hiddenComponents: T2,
      hide: c$12,
      hideComponent: c$12,
      hideComponents: l2,
      register: g3,
      registerComponent: g3,
      remove: d2,
      removeBaseComponents: k,
      removeComponent: d2,
      setBaseComponentTypes: A2,
      setComponentGroupNameMap: u2,
      setGroupNameMap: u2,
      setHideComponents: l2,
      setSortedGroups: I2,
      show: C$12,
      showComponent: C$12,
      sortedGroups: x2
    },
    designer: {
      formSchema: o2,
      initialized: h,
      setFormSchema: t$1,
      setInitialized: _2
    },
    global: D,
    hook: K2,
    panel: {
      activityBars: F,
      hideActivitybar: j,
      hideRightSidebar: E,
      registerActivitybar: H,
      registerRightSidebar: O2,
      rightSidebars: $2,
      showActivitybar: z2,
      showRightSidebar: L
    },
    publicMethods: {
      add: f2,
      addPublicMethod: f2,
      methodsMap: W2,
      remove: M2,
      removePublicMethod: M2
    }
  });
}
function ee(o2) {
  const t2 = oe(o2), n = Object.keys(o2), r = {
    addPublicMethod: "add",
    clearComponentGroupNameMap: "clearGroupNameMap",
    getComponent: "get",
    getComponentConfigByType: "getConfigByType",
    hideComponent: "hide",
    registerComponent: "register",
    removeComponent: "remove",
    removePublicMethod: "remove",
    setComponentGroupNameMap: "setGroupNameMap",
    setHideComponents: "hideComponents",
    showComponent: "show"
  };
  return new Proxy(o2, {
    get(i2, e2) {
      if (n.includes(e2))
        return o2[e2];
      if (e2 in t2) {
        const a = t2[e2], m2 = e2;
        return r[e2] && (e2 = r[e2]), console.warn(
          `Epic Designer: 检测到已过时的 API 使用方式, 请尽快迁移到新 API.
❌ 旧写法: pluginManager.${String(m2)}
✅ 新写法: pluginManager.${String(a)}.${String(e2)}`
        ), o2[a][e2];
      }
      return o2[e2];
    }
  });
}
function oe(o2) {
  const t2 = {};
  return Object.keys(o2).forEach((n) => {
    const r = o2[n];
    Object.keys(r).forEach((i2) => {
      t2[i2] = n;
    });
  }), t2;
}
const Me = Z();
const Button = {
  component: () => __vitePreload(() => import("./button-CAmUxYw7.js"), true ? __vite__mapDeps([84,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.type",
        label: "类型",
        props: {
          clearable: true,
          options: [
            {
              label: "primary",
              value: "primary"
            },
            {
              label: "success",
              value: "success"
            },
            {
              label: "info",
              value: "info"
            },
            {
              label: "warning",
              value: "warning"
            },
            {
              label: "danger",
              value: "danger"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.native-type",
        label: "操作类型",
        props: {
          clearable: true,
          options: [
            {
              label: "button",
              value: "button"
            },
            {
              label: "submit",
              value: "submit"
            },
            {
              label: "reset",
              value: "reset"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.color",
        label: "自定义颜色",
        props: {
          type: "color"
        },
        type: "color-picker"
      },
      {
        field: "props.plain",
        label: "朴素按钮",
        type: "switch"
      },
      {
        field: "props.round",
        label: "圆角按钮",
        type: "switch"
      },
      {
        field: "props.circle",
        label: "圆形按钮",
        type: "switch"
      },
      {
        field: "props.text",
        label: "文字按钮",
        type: "switch"
      },
      {
        field: "props.loading",
        label: "加载状态",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ],
    event: [
      {
        description: "点击按钮时",
        type: "click"
      },
      {
        description: "双击按钮时",
        type: "dblclick"
      }
    ]
  },
  defaultSchema: {
    field: "input",
    input: false,
    label: "按钮",
    type: "button"
  },
  groupName: "表单",
  icon: "icon--epic--fit-screen-rounded",
  sort: 1200
};
const Card = {
  component: () => __vitePreload(() => import("./card-C3ku7iFA.js"), true ? __vite__mapDeps([85,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.shadow",
        label: "阴影时机",
        props: {
          clearable: true,
          options: [
            {
              label: "always",
              value: "always"
            },
            {
              label: "hover",
              value: "hover"
            },
            {
              label: "never",
              value: "never"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ]
  },
  defaultSchema: {
    label: "卡片布局",
    props: {},
    type: "card",
    children: []
  },
  groupName: "布局",
  icon: "icon--epic--wysiwyg-rounded",
  sort: 700
};
const Cascader = {
  component: async () => (await __vitePreload(async () => {
    const { ElCascader } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElCascader };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElCascader,
  config: {
    action: [
      {
        description: "获取当前选中节点",
        type: "getSelectedNodes"
      },
      {
        description: "切换 popper 可见状态",
        type: "togglePopperVisible"
      }
    ],
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "cascader"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        type: "input"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.separator",
        label: "分割符",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.props.expandTrigger",
        label: "次级菜单展开方式",
        props: {
          clearable: true,
          options: [
            {
              label: "click",
              value: "click"
            },
            {
              label: "hover",
              value: "hover"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.filterable",
        label: "可搜索",
        type: "switch"
      },
      {
        field: "props.props.multiple",
        label: "可多选",
        onChange: ({ value, values }) => {
          values.props.defaultValue = value ? [] : null;
        },
        type: "switch"
      },
      {
        field: "props.collapseTags",
        label: "折叠Tag",
        show: ({ values }) => values.props.props.multiple,
        type: "switch"
      },
      {
        field: "props.collapseTagsTooltip",
        label: "显示被折叠标签",
        show: ({ values }) => values.props.props.multiple && values.props.collapseTags,
        type: "switch"
      },
      {
        field: "props.showAllLevels",
        label: "不显示路径",
        props: {
          activeValue: false,
          inactiveValue: true
        },
        type: "switch"
      },
      {
        description: "父子节点不互相关联",
        field: "props.props.checkStrictly",
        label: "父级可选",
        type: "switch"
      },
      {
        field: "props.props.emitPath",
        label: "只获取选中节点",
        props: {
          activeValue: false,
          inactiveValue: true
        },
        type: "switch"
      },
      {
        field: "props.clearable",
        label: "可清空",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "配置选项",
        field: "props.options",
        label: "选项管理",
        layout: "vertical",
        props: {
          tree: true
        },
        type: "EOptionsEditor"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "array"
        },
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "选中节点变化时",
        type: "change"
      },
      {
        description: "	当失去焦点时触发",
        type: "blur"
      },
      {
        description: "当获得焦点时触发",
        type: "focus"
      }
    ]
  },
  defaultSchema: {
    field: "cascader",
    input: true,
    label: "级联选择器",
    props: {
      options: [
        {
          label: "选项1",
          value: "选项1"
        },
        {
          label: "选项2",
          value: "选项2"
        }
      ],
      placeholder: "请选择",
      props: {
        expandTrigger: "click"
      }
    },
    type: "cascader"
  },
  groupName: "表单",
  icon: "icon--epic--full-coverage-outline",
  sort: 900
};
const Checkbox = {
  component: () => __vitePreload(() => import("./checkbox-36F3fyTn.js"), true ? __vite__mapDeps([86,2,1,87]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "checkbox"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.max",
        label: "最大选中数",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.min",
        label: "最小选中数",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.radioButton",
        label: "按钮模式",
        type: "switch"
      },
      {
        description: "按钮模式下生效",
        field: "props.textColor",
        label: "选项文本颜色",
        layout: "horizontal",
        show: ({ values }) => {
          return values.props.radioButton;
        },
        type: "color-picker"
      },
      {
        description: "按钮模式下生效",
        field: "props.fill",
        label: "选项按钮颜色",
        layout: "horizontal",
        show: ({ values }) => {
          return values.props.radioButton;
        },
        type: "color-picker"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        field: "props.options",
        label: "选项管理",
        layout: "vertical",
        type: "EOptionsEditor"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "array"
        },
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "checkbox",
    input: true,
    label: "复选框",
    props: {
      options: [
        {
          label: "选项1",
          value: "选项1"
        },
        {
          label: "选项2",
          value: "选项2"
        }
      ]
    },
    type: "checkbox"
  },
  groupName: "表单",
  icon: "icon--epic--dialogs-outline-rounded",
  sort: 860
};
const Col = {
  component: () => __vitePreload(() => import("./col-CMIL4_M_.js"), true ? __vite__mapDeps([88,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "props.span",
        label: "占位格数",
        type: "number"
      }
    ]
  },
  defaultSchema: {
    label: "栅格布局-列",
    props: {
      span: 6
    },
    type: "col",
    children: []
  },
  editConstraints: {
    locked: true
  }
};
const Collapse = {
  component: () => __vitePreload(() => import("./collapse-DcfLLG4R.js"), true ? __vite__mapDeps([89,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "children",
        label: "折叠项管理",
        type: "EColEditor"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ]
  },
  defaultSchema: {
    label: "折叠面板",
    type: "collapse",
    children: [
      {
        type: "collapse-item",
        children: [],
        props: {
          span: 12
        },
        id: "g062zikd2jk001"
      },
      {
        type: "collapse-item",
        children: [],
        props: {
          span: 12
        },
        id: "gy5z9jtfb3s001"
      }
    ]
  },
  icon: "epic-icon-xiala"
};
const CollapseItem = {
  component: () => __vitePreload(() => import("./collapseItem-DucWhWLw.js"), true ? __vite__mapDeps([90,2,1]) : void 0),
  config: {
    attribute: []
  },
  defaultSchema: {
    label: "折叠项",
    type: "collapse-item",
    children: []
  }
};
const ColorPicker = {
  component: async () => (await __vitePreload(async () => {
    const { ElColorPicker } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElColorPicker };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElColorPicker,
  config: {
    action: [],
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "color-picker"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.colorFormat",
        label: "格式",
        props: {
          clearable: true,
          options: [
            {
              label: "hsl",
              value: "hsl"
            },
            {
              label: "hsv",
              value: "hsv"
            },
            {
              label: "hex",
              value: "hex"
            },
            {
              label: "rgb",
              value: "rgb"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.showAlpha",
        label: "透明度选择",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "color-picker",
    input: true,
    label: "颜色选择器",
    type: "color-picker"
  },
  groupName: "表单",
  icon: "icon--epic--palette-outline",
  sort: 950
};
const DatePicker = {
  component: async () => (await __vitePreload(async () => {
    const { ElDatePicker } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElDatePicker };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElDatePicker,
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "date"
      },
      {
        field: "props.type",
        label: "日期类型",
        onChange({ value, values }) {
          values.props.defaultValue = null;
          if (["date", "daterange", "dates"].includes(value)) {
            values.props.format = "YYYY-MM-DD";
            values.props.valueFormat = "YYYY-MM-DD";
          } else if (["week"].includes(value)) {
            values.props.format = "ww [周]";
            values.props.valueFormat = "YYYY-MM-DD";
          } else if (["month", "monthrange"].includes(value)) {
            values.props.format = "YYYY-MM";
            values.props.valueFormat = "YYYY-MM";
          } else if (["datetime", "datetimerange"].includes(value)) {
            values.props.format = "YYYY-MM-DD HH:mm:ss";
            values.props.valueFormat = "YYYY-MM-DD HH:mm:ss";
          } else if (["year"].includes(value)) {
            values.props.format = "YYYY";
            values.props.valueFormat = "YYYY";
          }
        },
        props: {
          options: [
            {
              label: "日期",
              value: "date"
            },
            {
              label: "周",
              value: "week"
            },
            {
              label: "月份",
              value: "month"
            },
            {
              label: "年份",
              value: "year"
            },
            {
              label: "时间",
              value: "datetime"
            },
            {
              label: "时间范围",
              value: "datetimerange"
            },
            {
              label: "日期范围",
              value: "daterange"
            },
            {
              label: "月份范围",
              value: "monthrange"
            },
            {
              label: "多个日期",
              value: "dates"
            }
          ]
        },
        type: "select"
      },
      {
        field: "props.startPlaceholder",
        label: "开始占位符",
        show({ values }) {
          return ["daterange", "datetimerange", "monthrange"].includes(
            values.props.type
          );
        },
        type: "input"
      },
      {
        field: "props.endPlaceholder",
        label: "结束占位符",
        show({ values }) {
          return ["daterange", "datetimerange", "monthrange"].includes(
            values.props.type
          );
        },
        type: "input"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        show({ values }) {
          return !["daterange", "datetimerange", "monthrange"].includes(
            values.props.type
          );
        },
        type: "input"
      },
      {
        defaultValue: "default",
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.editable",
        label: "可输入",
        type: "switch"
      },
      {
        field: "props.format",
        label: "显示格式",
        type: "input"
      },
      {
        field: "props.valueFormat",
        label: "数据格式",
        type: "input"
      },
      {
        field: "props.rangeSeparator",
        label: "分割符",
        props: {
          placeholder: "请输入"
        },
        show({ values }) {
          return ["daterange", "datetimerange", "monthrange"].includes(
            values.props.type
          );
        },
        type: "input"
      },
      {
        field: "props.clearable",
        label: "可清空",
        type: "switch"
      },
      {
        field: "props.readonly",
        label: "只读",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "date",
    input: true,
    label: "日期选择器",
    props: {
      endPlaceholder: "请选择",
      format: "YYYY-MM-DD",
      placeholder: "请选择",
      startPlaceholder: "请选择",
      type: "date",
      valueFormat: "YYYY-MM-DD"
    },
    type: "date"
  },
  groupName: "表单",
  icon: "icon--epic--calendar-month-outline-rounded",
  sort: 910
};
const Form = {
  component: () => __vitePreload(() => import("./form-QeR_ML-K.js"), true ? __vite__mapDeps([91,74,1,2]) : void 0),
  config: {
    action: [
      {
        description: "获取表单数据",
        type: "getData"
      },
      {
        description: "设置表单数据",
        type: "setData"
      },
      {
        description: "校验表单",
        type: "validate"
      }
    ],
    attribute: [
      {
        field: "props.name",
        label: "Name",
        type: "input"
      },
      {
        field: "props.label-position",
        label: "标签位置",
        props: {
          clearable: true,
          options: [
            {
              label: "左边",
              value: "left"
            },
            {
              label: "右边",
              value: "right"
            },
            {
              label: "顶部",
              value: "top"
            }
          ],
          radioButton: true
        },
        type: "radio"
      },
      {
        field: "props.labelWidth",
        label: "标签宽度",
        type: "EInputSize"
      },
      {
        field: "props.labelSuffix",
        label: "标签后缀",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.size",
        label: "表单尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.require-asterisk-position",
        label: "星号位置",
        props: {
          clearable: true,
          options: [
            {
              label: "左边",
              value: "left"
            },
            {
              label: "右边",
              value: "right"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.inline-message",
        label: "行内展示校验信息",
        type: "switch"
      },
      {
        field: "props.status-icon",
        label: "校验反馈图标",
        type: "switch"
      },
      {
        field: "props.scroll-to-error",
        label: "滚动校验错误处",
        type: "switch"
      },
      {
        field: "props.inline",
        label: "行内模式",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ]
  },
  defaultSchema: {
    label: "表单",
    props: {
      "label-position": "left",
      labelWidth: "100px",
      name: "default"
    },
    type: "form",
    children: []
  },
  groupName: "表单",
  icon: "icon--epic--list-alt-outline-rounded",
  sort: 600
};
const FormItem = {
  component: () => __vitePreload(() => import("./formItem-CmVuluRD.js"), true ? __vite__mapDeps([92,2,1]) : void 0),
  config: {},
  defaultSchema: {
    label: "表单项",
    type: "form-item"
  }
};
const Input = {
  component: async () => (await __vitePreload(async () => {
    const { ElInput } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElInput };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElInput,
  config: {
    action: [
      {
        description: "使 input 获取焦点",
        type: "focus"
      },
      {
        description: "使 input 失去焦点",
        type: "blur"
      },
      {
        description: "清除 input 值",
        type: "clear"
      },
      {
        description: "选中 input 中的文字",
        type: "select"
      }
    ],
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "input"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        type: "input"
      },
      {
        defaultValue: "default",
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.maxlength",
        label: "最大输入长度",
        props: {
          min: 0,
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.showWordLimit",
        label: "统计字数",
        show: ({ values }) => {
          return values.props.maxlength;
        },
        type: "switch"
      },
      {
        defaultValue: "text",
        field: "props.type",
        label: "输入类型",
        props: {
          clearable: true,
          options: [
            {
              label: "text",
              value: "text"
            },
            {
              label: "number",
              value: "number"
            },
            {
              label: "password",
              value: "password"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.showPassword",
        label: "显示切换图标",
        show: ({ values }) => {
          return values.props.type === "password";
        },
        type: "switch"
      },
      {
        field: "props.readonly",
        label: "只读",
        type: "switch"
      },
      {
        field: "props.clearable",
        label: "可清空",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "输入值时",
        type: "input"
      },
      {
        description: "值修改时",
        type: "change"
      },
      {
        description: "获取焦点时",
        type: "focus"
      },
      {
        description: "失去焦点时",
        type: "blur"
      },
      {
        description: "点击清空按钮时",
        type: "clear"
      }
    ]
  },
  defaultSchema: {
    field: "input",
    input: true,
    label: "输入框",
    props: {
      placeholder: "请输入"
    },
    type: "input"
  },
  groupName: "表单",
  icon: "icon--epic--border-color-outline-rounded",
  sort: 700
};
const InputNumber = {
  component: async () => (await __vitePreload(async () => {
    const { ElInputNumber } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElInputNumber };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElInputNumber,
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "number"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        type: "input"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.max",
        label: "最大值",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.min",
        label: "最小值",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.step",
        label: "步长",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        defaultValue: "",
        field: "props.controlsPosition",
        label: "控制按钮位置",
        props: {
          clearable: true,
          options: [
            {
              label: "default",
              value: ""
            },
            {
              label: "right",
              value: "right"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.precision",
        label: "精度",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.stepStrictly",
        label: "输入控制为步长的倍数",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "number"
        },
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "number",
    input: true,
    label: "数字输入框",
    props: {
      placeholder: "请输入"
    },
    type: "number"
  },
  groupName: "表单",
  icon: "icon--epic--123-rounded",
  sort: 710
};
const Modal = {
  component: () => __vitePreload(() => import("./modal-BIS74L5x.js"), true ? __vite__mapDeps([93,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "title",
        label: "标题",
        type: "input"
      }
    ]
  },
  defaultSchema: {
    label: "模态框",
    type: "modal",
    children: []
  }
};
const Radio = {
  component: () => __vitePreload(() => import("./radio-CFHaEsv_.js"), true ? __vite__mapDeps([94,2,1,87]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "radio"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.radioButton",
        label: "按钮模式",
        type: "switch"
      },
      {
        description: "按钮模式下生效",
        field: "props.textColor",
        label: "选项文本颜色",
        layout: "horizontal",
        show: ({ values }) => {
          return values.props.radioButton;
        },
        type: "color-picker"
      },
      {
        description: "按钮模式下生效",
        field: "props.fill",
        label: "选项按钮颜色",
        layout: "horizontal",
        show: ({ values }) => {
          return values.props.radioButton;
        },
        type: "color-picker"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        field: "props.options",
        label: "选项管理",
        layout: "vertical",
        type: "EOptionsEditor"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "radio",
    input: true,
    label: "单选框",
    props: {
      options: [
        {
          label: "选项1",
          value: "选项1"
        },
        {
          label: "选项2",
          value: "选项2"
        }
      ],
      size: "default"
    },
    type: "radio"
  },
  groupName: "表单",
  icon: "icon--epic--radio-button-checked-outline",
  sort: 850
};
const Row = {
  component: () => __vitePreload(() => import("./row-CngZN5rD.js"), true ? __vite__mapDeps([95,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "props.align",
        label: "垂直对齐方式",
        props: {
          options: [
            {
              label: "top",
              value: "top"
            },
            {
              label: "middle",
              value: "middle"
            },
            {
              label: "bottom",
              value: "bottom"
            }
          ],
          placeholder: "请选择",
          style: { width: "100%" }
        },
        type: "select"
      },
      {
        field: "props.justify",
        label: "水平排列方式",
        props: {
          options: [
            {
              label: "start",
              value: "start"
            },
            {
              label: "end",
              value: "end"
            },
            {
              label: "center",
              value: "center"
            },
            {
              label: "space-around",
              value: "space-around"
            },
            {
              label: "space-between",
              value: "space-between"
            }
          ],
          placeholder: "请选择",
          style: { width: "100%" }
        },
        type: "select"
      },
      {
        field: "props.gutter",
        label: "栅格间距",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "children",
        label: "列编辑",
        type: "EColEditor"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ]
  },
  defaultSchema: {
    label: "栅格布局",
    props: {
      gutter: 12
    },
    type: "row",
    children: [
      {
        type: "col",
        children: [],
        props: {
          span: 12
        }
      },
      {
        type: "col",
        children: [],
        props: {
          span: 12
        }
      }
    ]
  },
  editConstraints: {
    childImmovable: true
  },
  groupName: "布局",
  icon: "icon--epic--width-normal-outline",
  sort: 800
};
const Select = {
  component: () => __vitePreload(() => import("./select-Bc2k8xiZ.js"), true ? __vite__mapDeps([96,2,1,87]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "select"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        type: "input"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.multiple",
        label: "可多选",
        onChange: ({ value, values }) => {
          values.props.defaultValue = value ? [] : null;
        },
        type: "switch"
      },
      {
        field: "props.collapseTags",
        label: "多选隐藏",
        show: ({ values }) => {
          return values.props.multiple;
        },
        type: "switch"
      },
      {
        field: "props.collapseTagsTooltip",
        label: "隐藏提示",
        show: ({ values }) => {
          return values.props.multiple && values.props.collapseTags;
        },
        type: "switch"
      },
      {
        field: "props.reserveKeyword",
        label: "保留搜索关键字",
        show: ({ values }) => {
          return values.props.multiple;
        },
        type: "switch"
      },
      {
        defaultValue: "info",
        field: "props.tagType",
        label: "标签类型",
        props: {
          options: [
            {
              label: "success",
              value: "success"
            },
            {
              label: "info",
              value: "info"
            },
            {
              label: "warning",
              value: "warning"
            },
            {
              label: "danger",
              value: "danger"
            }
          ]
        },
        show: ({ values }) => {
          return values.props.multiple;
        },
        type: "select"
      },
      {
        field: "props.multipleLimit",
        label: "多选限制",
        show: ({ values }) => {
          return values.props.multiple;
        },
        type: "number"
      },
      {
        field: "props.effect",
        label: "提示主题",
        props: {
          options: [
            {
              label: "light",
              value: "light"
            },
            {
              label: "dark",
              value: "dark"
            }
          ]
        },
        type: "select"
      },
      {
        field: "props.filterable",
        label: "可筛选",
        type: "switch"
      },
      {
        field: "props.allowCreate",
        label: "允许创建条目",
        type: "switch"
      },
      {
        defaultValue: "bottom-start",
        field: "props.placement",
        label: "下拉框位置",
        props: {
          options: [
            {
              label: "top",
              value: "top"
            },
            {
              label: "top-start",
              value: "top-start"
            },
            {
              label: "top-end",
              value: "top-end"
            },
            {
              label: "bottom",
              value: "bottom"
            },
            {
              label: "bottom-start",
              value: "bottom-start"
            },
            {
              label: "bottom-end",
              value: "bottom-end"
            },
            {
              label: "left",
              value: "left"
            },
            {
              label: "left-start",
              value: "left-start"
            },
            {
              label: "left-end",
              value: "left-end"
            },
            {
              label: "right",
              value: "right"
            },
            {
              label: "right-start",
              value: "right-start"
            },
            {
              label: "right-end",
              value: "right-end"
            }
          ]
        },
        type: "select"
      },
      {
        field: "props.fitInputWidth",
        label: "下拉框宽度与输入框相同",
        type: "switch"
      },
      {
        field: "props.noDataText",
        label: "无数据时文本",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.clearable",
        label: "可清空",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "配置选项",
        field: "props.options",
        label: "选项管理",
        layout: "vertical",
        type: "EOptionsEditor"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "值变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "select",
    input: true,
    label: "选择框",
    props: {
      effect: "light",
      options: [
        {
          label: "选项1",
          value: "选项1"
        },
        {
          label: "选项2",
          value: "选项2"
        }
      ],
      placeholder: "请选择",
      placement: "bottom-start",
      size: "default"
    },
    type: "select"
  },
  groupName: "表单",
  icon: "icon--epic--select",
  sort: 900
};
const Slider = {
  component: async () => (await __vitePreload(async () => {
    const { ElSlider } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElSlider };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElSlider,
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "slider"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.min",
        label: "最小值",
        onChange: ({ componentAttributes, value, values }) => {
          var _a;
          const componentIndex = componentAttributes.value.findIndex(
            (item) => item.field === "props.max"
          );
          const componentConfig = componentAttributes.value[componentIndex];
          componentConfig.props = {
            min: value
          };
          if (((_a = values.props.max) != null ? _a : 0) < value) {
            values.props.max = value;
          }
        },
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.max",
        label: "最大值",
        onChange: ({ componentAttributes, value, values }) => {
          var _a;
          const componentIndex = componentAttributes.value.findIndex(
            (item) => item.field === "props.min"
          );
          const componentConfig = componentAttributes.value[componentIndex];
          componentConfig.props = {
            max: value
          };
          if (((_a = values.props.min) != null ? _a : 0) > value) {
            values.props.min = value;
          }
        },
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.step",
        label: "步长",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.showStops",
        label: "显示间断点",
        type: "switch"
      },
      {
        field: "props.showTooltip",
        label: "提示信息",
        type: "switch"
      },
      {
        field: "props.range",
        label: "开启选择范围",
        type: "switch"
      },
      {
        field: "props.vertical",
        label: "垂直模式",
        type: "switch"
      },
      {
        field: "props.height",
        label: "高度",
        show: ({ values }) => {
          return values.props.vertical;
        },
        type: "EInputSize"
      },
      {
        field: "props.showInput",
        label: "显示数字框",
        onChange: ({ value, values }) => {
          value ? values.props.showInputControls = true : null;
        },
        type: "switch"
      },
      {
        field: "props.showInputControls",
        label: "控制按钮",
        show: ({ values }) => values.props.showInput,
        type: "switch"
      },
      {
        defaultValue: "bottom-start",
        field: "props.placement",
        label: "提示框位置",
        props: {
          options: [
            {
              label: "top",
              value: "top"
            },
            {
              label: "top-start",
              value: "top-start"
            },
            {
              label: "top-end",
              value: "top-end"
            },
            {
              label: "bottom",
              value: "bottom"
            },
            {
              label: "bottom-start",
              value: "bottom-start"
            },
            {
              label: "bottom-end",
              value: "bottom-end"
            },
            {
              label: "left",
              value: "left"
            },
            {
              label: "left-start",
              value: "left-start"
            },
            {
              label: "left-end",
              value: "left-end"
            },
            {
              label: "right",
              value: "right"
            },
            {
              label: "right-start",
              value: "right-start"
            },
            {
              label: "right-end",
              value: "right-end"
            }
          ]
        },
        type: "select"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "number"
        },
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "拖拽实时触发",
        type: "input"
      },
      {
        description: "拖拽结束改变值时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "slider",
    input: true,
    label: "滑块",
    props: {
      placement: "top-start",
      showTooltip: true
    },
    type: "slider"
  },
  groupName: "表单",
  icon: "icon--epic--switches",
  sort: 930
};
const Switch = {
  component: async () => (await __vitePreload(async () => {
    const { ElSwitch } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElSwitch };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElSwitch,
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "switch"
      },
      {
        field: "props.activeValue",
        label: "ON状态值",
        onChange(e2) {
          setTimeout(() => setDefaultValue(e2));
        },
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.inactiveValue",
        label: "OFF状态值",
        onChange(e2) {
          setTimeout(() => setDefaultValue(e2));
        },
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.activeText",
        label: "ON状态描述",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.inactiveText",
        label: "OFF状态描述",
        props: {
          placeholder: "请输入"
        },
        type: "input"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.width",
        label: "宽度",
        props: {
          min: 50,
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.inlinePrompt",
        label: "文本点内显示",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "boolean"
        },
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "状态发生变化时",
        type: "change"
      }
    ]
  },
  defaultSchema: {
    field: "switch",
    input: true,
    label: "开关",
    props: {
      defaultValue: false
    },
    type: "switch"
  },
  groupName: "表单",
  icon: "icon--epic--toggle-off-outline",
  sort: 930
};
function setDefaultValue(e2) {
  var _a;
  const defaultValue = ((_a = e2.values.props) == null ? void 0 : _a.inactiveValue) || false;
  if (e2.values.props.unCheckedValue === "") {
    delete e2.values.props.unCheckedValue;
  }
  if (e2.values.props.activeValue === "") {
    delete e2.values.props.activeValue;
  }
  if (e2.values.props) {
    e2.values.props.defaultValue = defaultValue;
  } else {
    e2.values.props = {
      defaultValue
    };
  }
}
const TabsPane = {
  component: () => __vitePreload(() => import("./tabPane-7GqqH2DA.js"), true ? __vite__mapDeps([97,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "props.tab",
        label: "垂直对齐方式",
        type: "input"
      }
    ]
  },
  defaultSchema: {
    label: "标签内容",
    props: {
      tab: "标签"
    },
    type: "tab-pane",
    children: []
  },
  editConstraints: {
    locked: true
  }
};
const Tabs = {
  component: () => __vitePreload(() => import("./tabs-DOHSnQ17.js"), true ? __vite__mapDeps([98,2,1]) : void 0),
  config: {
    action: [],
    attribute: [
      {
        field: "props.tabPosition",
        label: "页签位置",
        props: {
          allowClear: true,
          options: [
            {
              label: "top",
              value: "top"
            },
            {
              label: "right",
              value: "right"
            },
            {
              label: "bottom",
              value: "bottom"
            },
            {
              label: "left",
              value: "left"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.type",
        label: "类型",
        props: {
          allowClear: true,
          options: [
            {
              label: "默认",
              value: ""
            },
            {
              label: "卡片",
              value: "card"
            },
            {
              label: "边框",
              value: "border-card"
            }
          ],
          radioButton: true
        },
        type: "radio"
      },
      {
        field: "children",
        label: "页签管理",
        layout: "vertical",
        type: "ETabPaneEditor"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      }
    ],
    event: [
      {
        description: "tab 被选中时触发",
        type: "tabClick"
      },
      {
        description: "activeName 改变时触发",
        type: "tabChange"
      },
      {
        description: "点击 tab 新增按钮时触发",
        type: "tabRemove"
      },
      {
        description: "点击 tab 新增按钮时触发",
        type: "tabAdd"
      }
    ]
  },
  defaultSchema: {
    label: "标签页",
    props: {
      defaultValue: "标签1",
      type: ""
    },
    type: "tabs",
    children: [
      {
        label: "标签1",
        type: "tab-pane",
        children: []
      },
      {
        label: "标签2",
        type: "tab-pane",
        children: []
      }
    ]
  },
  editConstraints: {
    childImmovable: true
  },
  groupName: "布局",
  icon: "icon--epic--layout-tabs"
};
const Textarea = {
  component: async () => (await __vitePreload(async () => {
    const { ElInput } = await import("./element-plus-Umc74ZnZ.js").then((n) => n.aW);
    return { ElInput };
  }, true ? __vite__mapDeps([2,1]) : void 0)).ElInput,
  config: {
    action: [
      {
        description: "使 input 获取焦点",
        type: "focus"
      },
      {
        description: "使 input 失去焦点",
        type: "blur"
      },
      {
        description: "清除 input 值",
        type: "clear"
      },
      {
        description: "选中 input 中的文字",
        type: "select"
      }
    ],
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.defaultValue",
        label: "默认值",
        type: "textarea"
      },
      {
        field: "props.placeholder",
        label: "占位内容",
        type: "input"
      },
      {
        field: "props.size",
        label: "尺寸",
        props: {
          clearable: true,
          options: [
            {
              label: "大号",
              value: "large"
            },
            {
              label: "中等",
              value: "default"
            },
            {
              label: "小型",
              value: "small"
            }
          ],
          placeholder: "请选择"
        },
        type: "select"
      },
      {
        field: "props.maxlength",
        label: "最大输入长度",
        props: {
          min: 0,
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.showWordLimit",
        label: "统计字数",
        show: ({ values }) => {
          return values.props.maxlength;
        },
        type: "switch"
      },
      {
        field: "props.autosize.minRows",
        label: "最小行数",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.autosize.maxRows",
        label: "最大行数",
        props: {
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.clearable",
        label: "可清空",
        type: "switch"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        type: "ERuleEditor"
      }
    ],
    event: [
      {
        description: "输入值",
        type: "input"
      },
      {
        description: "值修改",
        type: "change"
      },
      {
        description: "获取焦点",
        type: "focus"
      },
      {
        description: "失去焦点",
        type: "blur"
      }
    ]
  },
  defaultSchema: {
    field: "textarea",
    input: true,
    label: "文本域",
    props: {
      placeholder: "请输入",
      type: "textarea"
    },
    type: "textarea"
  },
  groupName: "表单",
  icon: "icon--epic--edit-square-outline-rounded",
  sort: 705
};
const UploadFile = {
  bindModel: "modelValue",
  component: () => __vitePreload(() => import("./uploadFile-nYV4BRFx.js"), true ? __vite__mapDeps([99,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.action",
        label: "请求地址",
        type: "input"
      },
      {
        field: "props.name",
        label: "上传文件字段",
        type: "input"
      },
      {
        field: "props.multiple",
        label: "多选",
        type: "switch"
      },
      {
        field: "props.showFileList",
        label: "展示文件列表",
        type: "switch"
      },
      {
        field: "props.drag",
        label: "拖拽上传",
        type: "switch"
      },
      {
        field: "props.limit",
        label: "允许上传最大数量",
        props: {
          min: 0,
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "string"
        },
        type: "ERuleEditor"
      }
    ]
  },
  defaultSchema: {
    field: "uploadFile",
    input: true,
    label: "上传文件",
    props: {
      action: "https://examples.epicjs.cn/epic-mock/common/upload",
      name: "file",
      showFileList: true
    },
    type: "upload-file"
  },
  groupName: "表单",
  icon: "icon--epic--upload-rounded",
  sort: 920
};
const UploadImage = {
  bindModel: "modelValue",
  component: () => __vitePreload(() => import("./uploadImage-DlPsrJKi.js"), true ? __vite__mapDeps([100,2,1]) : void 0),
  config: {
    attribute: [
      {
        field: "field",
        label: "数据字段",
        type: "EpField"
      },
      {
        field: "label",
        label: "标题",
        type: "input"
      },
      {
        field: "props.action",
        label: "请求地址",
        type: "input"
      },
      {
        field: "props.name",
        label: "上传文件字段",
        type: "input"
      },
      {
        field: "props.multiple",
        label: "多选",
        type: "switch"
      },
      {
        field: "props.showFileList",
        label: "展示文件列表",
        type: "switch"
      },
      {
        field: "props.drag",
        label: "拖拽上传",
        type: "switch"
      },
      {
        field: "props.limit",
        label: "允许上传最大数量",
        props: {
          min: 0,
          placeholder: "请输入"
        },
        type: "number"
      },
      {
        field: "props.disabled",
        label: "禁用",
        type: "switch"
      },
      {
        field: "props.hidden",
        label: "隐藏",
        type: "switch"
      },
      {
        description: "校验规则需要配合表单使用",
        field: "rules",
        label: "表单校验",
        layout: "vertical",
        props: {
          ruleType: "string"
        },
        type: "ERuleEditor"
      }
    ]
  },
  defaultSchema: {
    field: "uploadImage",
    input: true,
    label: "上传图片",
    props: {
      action: "https://examples.epicjs.cn/epic-mock/common/upload",
      name: "file",
      showFileList: true
    },
    type: "upload-image"
  },
  groupName: "表单",
  icon: "icon--epic--imagesmode-outline-rounded",
  sort: 920
};
function styleInject(css2, ref2) {
  if (ref2 === void 0) ref2 = {};
  var insertAt = ref2.insertAt;
  if (typeof document === "undefined") {
    return;
  }
  var head = document.head || document.getElementsByTagName("head")[0];
  var style = document.createElement("style");
  style.type = "text/css";
  if (insertAt === "top") {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }
  if (style.styleSheet) {
    style.styleSheet.cssText = css2;
  } else {
    style.appendChild(document.createTextNode(css2));
  }
}
var css_248z = ".epic-designer-main .el-input {\n  width: 100% !important;\n}\n.epic-designer-main .el-form--inline [name='epic-draggable-range'] {\n  display: flex;\n  flex-wrap: wrap;\n}\n.epic-designer-main .el-form--inline .el-form-item__content {\n  width: 175px;\n}\n.epic-designer-main .el-collapse {\n  border: 1px solid var(--ep-border);\n  border-top: 0;\n}\n.epic-designer-main .el-collapse .el-collapse-item__header {\n  width: 100%;\n  height: 42px;\n  background: var(--ep-canvas-container-background);\n  padding-left: 12px;\n  border: 1px solid var(--ep-border);\n  border-left: 0;\n  border-right: 0;\n  border-bottom: 1px solid transparent;\n}\n.epic-designer-main .el-collapse .el-collapse-item__header.is-active {\n  border-bottom: 1px solid var(--ep-border);\n}\n.epic-designer-main .el-collapse .el-collapse-item:last-child .el-collapse-item__header {\n  border-bottom: 1px solid var(--ep-border);\n}\n.epic-designer-main .el-collapse .el-collapse-item__content {\n  padding: 8px;\n}\n.ep-input-size > .el-input__wrapper {\n  padding-right: 1px;\n}\n.ep-input-size .el-input__suffix {\n  margin-left: 0px;\n}\n.ep-input-size .el-input__suffix .el-select__wrapper {\n  height: 32px;\n  line-height: 30px;\n  padding: 0 8px 0 4px;\n  border: 0;\n  box-shadow: none !important;\n  border-left: 1;\n  position: relative;\n  line-height: auto;\n}\n.ep-input-size .el-select-selector {\n  border: none !important;\n  box-shadow: none !important;\n  padding: 0 4px !important;\n}\n.ep-el-modal {\n  margin: 20px auto 0 !important;\n  height: calc(100vh - 50px);\n}\n.ep-el-modal .el-dialog__body {\n  padding: 0;\n  height: calc(100% - 89px) !important;\n  overflow: auto;\n}\n.ep-el-modal-footer {\n  display: flex;\n  justify-content: flex-end;\n}\n";
styleInject(css_248z);
function setupElementPlus(pluginManager$1 = Me, config = {}) {
  pluginManager$1.component.add("FormItem", ElFormItem);
  pluginManager$1.component.add("Collapse", ElCollapse);
  pluginManager$1.component.add("CollapseItem", ElCollapseItem);
  const componentArray = [
    Form,
    FormItem,
    Input,
    Textarea,
    InputNumber,
    Radio,
    Checkbox,
    DatePicker,
    Select,
    Switch,
    ColorPicker,
    Cascader,
    Slider,
    UploadFile,
    UploadImage,
    Button,
    Card,
    Row,
    Col,
    Collapse,
    CollapseItem,
    Modal,
    Tabs,
    TabsPane
  ];
  const { uploadFile, uploadImage } = config;
  if (uploadImage) UploadImage.defaultSchema.props.action = uploadImage;
  if (uploadFile) UploadFile.defaultSchema.props.action = uploadFile;
  watchEffect(() => {
    var _a, _b;
    if (pluginManager$1.global.uploadImage) {
      UploadImage.config.attribute = (_a = UploadImage.config.attribute) == null ? void 0 : _a.filter(
        (item) => item.field !== "props.action"
      );
    }
    if (pluginManager$1.global.uploadFile) {
      UploadFile.config.attribute = (_b = UploadFile.config.attribute) == null ? void 0 : _b.filter(
        (item) => item.field !== "props.action"
      );
    }
  });
  componentArray.forEach((item) => {
    pluginManager$1.component.register(item);
    pluginManager$1.component.addBaseComponentType(item.defaultSchema.type);
  });
  pluginManager$1.global.$message = {
    error: ElMessage.error,
    info: ElMessage.info,
    success: ElMessage.success,
    warning: ElMessage.warning
  };
  pluginManager$1.designer.setInitialized(true);
}
setupElementPlus();
const app = createApp(_sfc_main);
app.use(createPinia());
app.use(router);
app.use(i18n);
app.use(themes);
app.directive("permission", vPermission);
app.mount("#app");
export {
  activateProcessDefinition as $,
  createNotificationTemplate as A,
  f$2 as B,
  COMMON_TIMEZONES as C,
  m as D,
  q as E,
  FALLBACK_CURRENCIES as F,
  g2 as G,
  c$1 as H,
  c$2 as I,
  u as J,
  i as K,
  K as L,
  Me as M,
  M as N,
  J as O,
  z as P,
  A as Q,
  getApprovalMatrixRules as R,
  updateApprovalMatrixStatus as S,
  T,
  U,
  deleteApprovalMatrixRule as V,
  W,
  updateApprovalMatrixRule as X,
  createApprovalMatrixRule as Y,
  getProcessDefinitionBpmnXml as Z,
  __vitePreload as _,
  useLocaleStore as a,
  suspendProcessDefinition as a0,
  setProcessMappingDefault as a1,
  updateProcessMappingStatus as a2,
  deleteProcessMapping as a3,
  updateProcessMapping as a4,
  createProcessMapping as a5,
  getProcessDefinitions as a6,
  getProcessMappings as a7,
  getClauseCategories as a8,
  getClauses as a9,
  deleteClauseCategory as aa,
  updateClauseStatus as ab,
  copyClause as ac,
  deleteClause as ad,
  updateClause as ae,
  createClause as af,
  updateClauseCategory as ag,
  createClauseCategory as ah,
  getTemplateMasters as ai,
  resolveTemplate as aj,
  getTemplateVariants as ak,
  updateTemplateMasterStatus as al,
  deleteTemplateMaster as am,
  updateTemplateVariantStatus as an,
  deleteTemplateVariant as ao,
  updateTemplateMaster as ap,
  createTemplateMaster as aq,
  updateTemplateVariant as ar,
  createTemplateVariant as as,
  rollbackTemplateVariant as at,
  getTemplateVariantVersions as au,
  l$1 as av,
  f as aw,
  m$1 as ax,
  _ as ay,
  $ as az,
  useThemeStore as b,
  getLoginLogs as c,
  changePassword as d,
  axios as e,
  formatCurrency as f,
  getCaptcha as g,
  formatNumber as h,
  formatDateTime as i,
  i18n as j,
  getCurrencies as k,
  deleteCurrency as l,
  updateCurrency as m,
  createCurrency as n,
  deleteSettingConfig as o,
  updateSettingConfig as p,
  createSettingConfig as q,
  request as r,
  service as s,
  getSettingConfigs as t,
  useAuthStore as u,
  getSettingConfigGroups as v,
  getNotificationTemplates as w,
  deleteNotificationTemplate as x,
  renderNotificationTemplate as y,
  updateNotificationTemplate as z
};
