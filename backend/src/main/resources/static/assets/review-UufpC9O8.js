const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-Domhb883.js","assets/element-plus-Umc74ZnZ.js","assets/vue-vendor-BdjcYOWI.js","assets/document-utils-BAymwmtW.js","assets/index-DEzW9qq2.js","assets/index-BYAboRFV.js","assets/docxtemplater-B1tQeHqj.js"])))=>i.map(i=>d[i]);
import { aV as useI18n, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, aW as createStaticVNode, Z as toDisplayString, R as normalizeClass, Y as createTextVNode, V as withDirectives, _ as vShow, ap as vModelText, aY as vModelSelect, al as vModelCheckbox, X as createCommentVNode, M as createVNode, O as withCtx, F as Fragment, ab as renderList, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { r as reviewContract } from "./index-DNe77d6a.js";
import { _ as __vitePreload, j as i18n, e as axios } from "./index-DIe86H0c.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const tr = (key, params) => i18n.global.t(key, params);
const DEEPSEEK_CONFIG = {
  baseURL: "https://api.deepseek.com/v1",
  model: "deepseek-chat"
};
async function readWordFile(file) {
  const mammoth = await __vitePreload(() => import("./index-Domhb883.js").then((n) => n.i), true ? __vite__mapDeps([0,1,2,3]) : void 0);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target.result;
        let fullText = "";
        try {
          const textResult = await mammoth.extractRawText({ arrayBuffer });
          fullText = textResult.value || "";
        } catch (textError) {
          console.warn("文本提取失败:", textError);
        }
        if (!fullText || fullText.trim().length < 50) {
          console.log("文本内容较少，尝试提取图片进行OCR...");
          try {
            const images = await extractImagesFromWord(arrayBuffer);
            if (images.length > 0) {
              console.log(`发现 ${images.length} 张图片，开始OCR识别...`);
              const ocrText = await recognizeImagesWithOCR(images);
              if (ocrText && ocrText.trim().length > 0) {
                fullText = ocrText;
                console.log("OCR识别完成");
              }
            } else {
              console.log("未发现图片");
            }
          } catch (ocrError) {
            console.warn("图片OCR识别失败:", ocrError);
          }
        } else {
          try {
            console.log("开始提取Word中的图片...");
            const images = await extractImagesFromWord(arrayBuffer);
            if (images.length > 0) {
              console.log(`发现 ${images.length} 张图片，尝试OCR识别...`);
              const ocrText = await recognizeImagesWithOCR(images);
              if (ocrText && ocrText.trim().length > 0) {
                fullText += "\n\n===== 图片OCR识别结果 =====\n\n" + ocrText;
                console.log("图片OCR识别完成");
              }
            }
          } catch (ocrError) {
            console.warn("图片OCR识别失败:", ocrError);
          }
        }
        resolve(fullText);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}
async function extractImagesFromWord(arrayBuffer) {
  const PizZip = (await __vitePreload(async () => {
    const { default: __vite_default__ } = await import("./index-DEzW9qq2.js").then((n) => n.i);
    return { default: __vite_default__ };
  }, true ? __vite__mapDeps([4,1,2,3]) : void 0)).default;
  const zip = new PizZip(arrayBuffer);
  const images = [];
  const imageExtensions = ["png", "jpeg", "jpg", "gif", "bmp"];
  const files = zip.file(/.*/);
  if (!files || files.length === 0) {
    return images;
  }
  for (const zipEntry of files) {
    const relativePath = zipEntry.name;
    if (!relativePath) continue;
    const ext = relativePath.split(".").pop().toLowerCase();
    if (imageExtensions.includes(ext)) {
      if (relativePath.includes("word/media") || relativePath.includes("media/")) {
        try {
          const content = zipEntry.asUint8Array();
          const base64 = uint8ArrayToBase64(content);
          const mimeType = getMimeType(ext);
          images.push({
            data: base64,
            mimeType,
            name: relativePath
          });
        } catch (e) {
          console.warn("读取图片失败:", relativePath, e);
        }
      }
    }
  }
  return images;
}
async function recognizeImagesWithOCR(images) {
  const Tesseract = await __vitePreload(() => import("./index-BYAboRFV.js").then((n) => n.i), true ? __vite__mapDeps([5,1,2,3]) : void 0);
  let allText = "";
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    console.log(`识别图片 ${i + 1}/${images.length}...`);
    try {
      const imageUrl = `data:${img.mimeType};base64,${img.data}`;
      const result = await Tesseract.recognize(imageUrl, "chi_sim+eng", {
        logger: (m) => console.log(`OCR进度: ${Math.round(m.progress * 100)}%`)
      });
      const text = result.data.text.trim();
      if (text) {
        allText += `[图片${i + 1}识别结果]
${text}

`;
      }
    } catch (error) {
      console.warn(`图片${i + 1} OCR识别失败:`, error);
    }
  }
  return allText;
}
function uint8ArrayToBase64(uint8Array) {
  let binary = "";
  const len = uint8Array.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(uint8Array[i]);
  }
  return btoa(binary);
}
function getMimeType(ext) {
  const mimeTypes = {
    png: "image/png",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    gif: "image/gif",
    bmp: "image/bmp"
  };
  return mimeTypes[ext] || "image/png";
}
async function readPdfFile(file) {
  try {
    const pdfjsLib = await __vitePreload(() => import("./pdf-B41xkpzx.js"), true ? [] : void 0);
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("/assets/pdf.worker-CliDBb4N.mjs", import.meta.url).toString();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item) => item.str).join(" ");
      fullText += pageText + "\n";
    }
    return fullText;
  } catch (error) {
    console.error("PDF解析失败:", error);
    throw new Error(tr("ai.errors.pdfFailed", { message: error.message }));
  }
}
async function callDeepSeek(text, prompt) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  console.log("callDeepSeek 被调用");
  console.log("文本长度:", text == null ? void 0 : text.length);
  const apiKey = "sk-0a84b10e94124c3fb9f939b6f0037287";
  console.log("API Key 存在:", true);
  const systemPrompt = `你是一位专业的法律顾问和合同审核专家。你的职责是：
1. 分析合同中的法律风险点
2. 识别不平等条款和潜在争议
3. 提供具体的修改建议
4. 用JSON格式返回结构化的审核结果

返回格式要求：
{
  "riskLevel": "high|medium|low",
  "issues": [
    {
      "title": "问题标题",
      "severity": "high|medium|low",
      "description": "问题描述",
      "suggestion": "修改建议"
    }
  ],
  "suggestions": "综合修改建议（纯文本）"
}`;
  const userMessage = `${prompt}

请分析以下合同内容：

${text}`;
  try {
    const response = await axios.post(
      `${DEEPSEEK_CONFIG.baseURL}/chat/completions`,
      {
        model: DEEPSEEK_CONFIG.model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 4096
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        timeout: 12e4
      }
    );
    console.log("DeepSeek API Response:", response.data);
    if ((_d = (_c = (_b = (_a = response.data) == null ? void 0 : _a.choices) == null ? void 0 : _b[0]) == null ? void 0 : _c.message) == null ? void 0 : _d.content) {
      return response.data.choices[0].message.content;
    }
    if ((_e = response.data) == null ? void 0 : _e.error) {
      throw new Error(tr("ai.errors.apiError", { message: response.data.error.message }));
    }
    throw new Error(tr("ai.errors.invalidResponse"));
  } catch (error) {
    console.error("DeepSeek API调用失败:", ((_f = error.response) == null ? void 0 : _f.data) || error.message);
    if ((_i = (_h = (_g = error.response) == null ? void 0 : _g.data) == null ? void 0 : _h.error) == null ? void 0 : _i.message) {
      throw new Error(tr("ai.errors.apiError", { message: error.response.data.error.message }));
    }
    if (error.code === "ECONNABORTED") {
      throw new Error(tr("ai.errors.timeout"));
    }
    throw new Error(error.message || tr("ai.errors.callFailed"));
  }
}
function parseAIReviewResult(content) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(content);
  } catch (error) {
    console.error("解析AI返回结果失败:", error);
    return {
      riskLevel: "medium",
      issues: [],
      suggestions: "AI返回格式解析失败，请查看原始结果"
    };
  }
}
async function reviewContractWithAI({ text, file, contractType, focusPoints }) {
  let contractText = text;
  if (file) {
    const fileName = file.name.toLowerCase();
    if (fileName.endsWith(".pdf")) {
      contractText = await readPdfFile(file);
    } else if (fileName.endsWith(".docx") || fileName.endsWith(".doc")) {
      contractText = await readWordFile(file);
    } else {
      throw new Error(tr("ai.errors.unsupportedFormat"));
    }
  }
  if (!contractText || contractText.trim().length === 0) {
    throw new Error(tr("ai.errors.emptyContent"));
  }
  console.log("合同文本长度:", contractText.length);
  const MAX_TEXT_LENGTH = 8e3;
  if (contractText.length > MAX_TEXT_LENGTH) {
    contractText = contractText.substring(0, MAX_TEXT_LENGTH) + "\n\n[内容已截断...]";
    console.log("文本已截断到:", contractText.length);
  }
  console.log("合同文本前100字:", contractText.substring(0, 100));
  const contractTypeHint = contractType ? `合同类型：${contractType}` : "";
  const focusPointsHint = focusPoints ? `用户重点关注：${focusPoints}` : "";
  const prompt = `请对以下合同进行全面的法律风险审核。${contractTypeHint}
${focusPointsHint}

请重点关注以下几个方面：
1. 合同条款的合法性和完整性
2. 双方权利义务是否对等
3. 违约责任条款是否明确
4. 争议解决机制是否完善
5. 知识产权归属约定
6. 付款条款和履行期限
7. 不可抗力条款
8. 合同变更和终止条件`;
  const result = await callDeepSeek(contractText, prompt);
  return parseAIReviewResult(result);
}
async function generateWordWithComments({ originalFile, originalText, reviewResult }) {
  var _a;
  const PizZip = (await __vitePreload(async () => {
    const { default: __vite_default__ } = await import("./index-DEzW9qq2.js").then((n) => n.i);
    return { default: __vite_default__ };
  }, true ? __vite__mapDeps([4,1,2,3]) : void 0)).default;
  const { Docxtemplater } = await __vitePreload(async () => {
    const { Docxtemplater: Docxtemplater2 } = await import("./docxtemplater-B1tQeHqj.js").then((n) => n.d);
    return { Docxtemplater: Docxtemplater2 };
  }, true ? __vite__mapDeps([6,3,1,2]) : void 0);
  const arrayBuffer = await originalFile.arrayBuffer();
  const zip = new PizZip(arrayBuffer);
  new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true
  });
  const docXml = ((_a = zip.file("word/document.xml")) == null ? void 0 : _a.asText()) || "";
  const comments = reviewResult.issues || [];
  comments.map((issue, idx) => {
    return `[AI审核-${idx + 1}] ${issue.title}
问题: ${issue.description}
建议: ${issue.suggestion}`;
  }).join("\n\n");
  const commentsXml = generateCommentsXml(reviewResult);
  if (zip.file("word/comments.xml")) {
    zip.remove("word/comments.xml");
  }
  zip.file("word/comments.xml", commentsXml);
  const commentsExtendedXml = generateCommentsExtendedXml(comments.length);
  if (zip.file("word/commentsExtended.xml")) {
    zip.remove("word/commentsExtended.xml");
  }
  zip.file("word/commentsExtended.xml", commentsExtendedXml);
  let modifiedDocXml = docXml;
  const commentRefSection = `
    <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
      <w:r>
        <w:rPr>
          <w:rFonts w:eastAsia="Microsoft YaHei"/>
          <w:color w:val="FF0000"/>
        </w:rPr>
        <w:t>AI审核批注：</w:t>
      </w:r>
    </w:p>
    ${comments.map((issue, idx) => `
    <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
      <w:r>
        <w:rPr>
          <w:rFonts w:eastAsia="Microsoft YaHei"/>
        </w:rPr>
        <w:t>${idx + 1}. ${issue.title}: ${issue.suggestion}</w:t>
      </w:r>
      <w:commentReference w:id="${idx}" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"/>
    </w:p>
    `).join("")}
  `;
  modifiedDocXml = modifiedDocXml.replace("</w:body>", commentRefSection + "</w:body>");
  zip.remove("word/document.xml");
  zip.file("word/document.xml", modifiedDocXml);
  const out = zip.generate({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
  return out;
}
function generateCommentsXml(reviewResult) {
  const issues = reviewResult.issues || [];
  const date = (/* @__PURE__ */ new Date()).toISOString();
  let comments = "";
  issues.forEach((issue, idx) => {
    comments += `
    <w:comment w:id="${idx}" w:author="AI审核助手" w:date="${date}">
      <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:r>
          <w:rPr>
            <w:rFonts w:eastAsia="Microsoft YaHei"/>
            <w:b/>
            <w:color w:val="FF6600"/>
          </w:rPr>
          <w:t>[AI审核] ${issue.title}</w:t>
        </w:r>
      </w:p>
      <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:r>
          <w:rPr>
            <w:rFonts w:eastAsia="Microsoft YaHei"/>
          </w:rPr>
          <w:t>风险等级: ${issue.severity === "high" ? "高" : issue.severity === "medium" ? "中" : "低"}</w:t>
        </w:r>
      </w:p>
      <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:r>
          <w:rPr>
            <w:rFonts w:eastAsia="Microsoft YaHei"/>
          </w:rPr>
          <w:t>${issue.description}</w:t>
        </w:r>
      </w:p>
      <w:p xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:r>
          <w:rPr>
            <w:rFonts w:eastAsia="Microsoft YaHei"/>
            <w:color w:val="008000"/>
          </w:rPr>
          <w:t>建议: ${issue.suggestion}</w:t>
        </w:r>
      </w:p>
    </w:comment>
    `;
  });
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:comments xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${comments}
</w:comments>`;
}
function generateCommentsExtendedXml(count) {
  let items = "";
  for (let i = 0; i < count; i++) {
    items += `
    <r:commentExt xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="${i}" w:idx="${i}">
      <w:rsids xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:rsidR>00000000</w:rsidR>
        <w:rsidRPr>00000000</w:rsidRPr>
      </w:rsids>
    </r:commentExt>
    `;
  }
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<r:commentsExt xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  ${items}
</r:commentsExt>`;
}
function downloadWord(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
const _hoisted_1 = { class: "ai-review-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "main-content" };
const _hoisted_7 = { class: "input-section" };
const _hoisted_8 = { class: "input-tabs" };
const _hoisted_9 = { class: "section-card" };
const _hoisted_10 = { class: "card-header" };
const _hoisted_11 = { class: "form-group" };
const _hoisted_12 = ["placeholder"];
const _hoisted_13 = { class: "form-group" };
const _hoisted_14 = { value: "" };
const _hoisted_15 = { value: "采购合同" };
const _hoisted_16 = { value: "服务合同" };
const _hoisted_17 = { value: "租赁合同" };
const _hoisted_18 = { value: "劳动合同" };
const _hoisted_19 = { value: "其他" };
const _hoisted_20 = { class: "form-group" };
const _hoisted_21 = ["placeholder"];
const _hoisted_22 = { class: "input-hint" };
const _hoisted_23 = { class: "form-group" };
const _hoisted_24 = ["placeholder"];
const _hoisted_25 = { class: "word-count" };
const _hoisted_26 = ["disabled"];
const _hoisted_27 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_28 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_29 = { class: "section-card" };
const _hoisted_30 = { class: "card-header" };
const _hoisted_31 = { class: "form-group" };
const _hoisted_32 = ["placeholder"];
const _hoisted_33 = { class: "form-group" };
const _hoisted_34 = { value: "" };
const _hoisted_35 = { value: "采购合同" };
const _hoisted_36 = { value: "服务合同" };
const _hoisted_37 = { value: "租赁合同" };
const _hoisted_38 = { value: "劳动合同" };
const _hoisted_39 = { value: "其他" };
const _hoisted_40 = { class: "word-upload-area" };
const _hoisted_41 = {
  key: 1,
  class: "uploaded-file"
};
const _hoisted_42 = { class: "file-info" };
const _hoisted_43 = { class: "file-name" };
const _hoisted_44 = { class: "file-size" };
const _hoisted_45 = { class: "review-options" };
const _hoisted_46 = { class: "checkbox-label" };
const _hoisted_47 = { class: "checkbox-label" };
const _hoisted_48 = ["disabled"];
const _hoisted_49 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_50 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_51 = {
  key: 0,
  class: "comment-info"
};
const _hoisted_52 = { class: "section-card" };
const _hoisted_53 = { class: "card-header" };
const _hoisted_54 = { class: "form-group" };
const _hoisted_55 = ["placeholder"];
const _hoisted_56 = { class: "form-group" };
const _hoisted_57 = { value: "" };
const _hoisted_58 = { value: "采购合同" };
const _hoisted_59 = { value: "服务合同" };
const _hoisted_60 = { value: "租赁合同" };
const _hoisted_61 = { value: "劳动合同" };
const _hoisted_62 = { value: "其他" };
const _hoisted_63 = { class: "form-group" };
const _hoisted_64 = ["placeholder"];
const _hoisted_65 = { class: "input-hint" };
const _hoisted_66 = { class: "word-upload-area" };
const _hoisted_67 = {
  key: 1,
  class: "uploaded-file"
};
const _hoisted_68 = { class: "file-info" };
const _hoisted_69 = { class: "file-name" };
const _hoisted_70 = { class: "file-size" };
const _hoisted_71 = ["disabled"];
const _hoisted_72 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_73 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_74 = {
  key: 0,
  class: "tips-card"
};
const _hoisted_75 = { class: "tips-content" };
const _hoisted_76 = { class: "result-section" };
const _hoisted_77 = {
  key: 0,
  class: "result-card"
};
const _hoisted_78 = { class: "risk-header" };
const _hoisted_79 = { class: "risk-icon" };
const _hoisted_80 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_81 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_82 = {
  key: 2,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_83 = { class: "risk-info" };
const _hoisted_84 = { class: "risk-label" };
const _hoisted_85 = { class: "risk-desc" };
const _hoisted_86 = {
  key: 0,
  class: "issues-list"
};
const _hoisted_87 = { class: "issue-header" };
const _hoisted_88 = { class: "issue-severity" };
const _hoisted_89 = { class: "issue-title" };
const _hoisted_90 = { class: "issue-desc" };
const _hoisted_91 = {
  key: 0,
  class: "issue-suggestion"
};
const _hoisted_92 = {
  key: 1,
  class: "no-issues"
};
const _hoisted_93 = {
  key: 2,
  class: "suggestions-section"
};
const _hoisted_94 = { class: "suggestions-content" };
const _hoisted_95 = {
  key: 1,
  class: "empty-result"
};
const _sfc_main = {
  __name: "review",
  setup(__props) {
    const { t } = useI18n();
    const loading = ref(false);
    const result = ref(null);
    const inputMode = ref("text");
    const focusPoints = ref("");
    const uploadedFile = ref(null);
    const addComments = ref(true);
    const highlightIssues = ref(true);
    const wordFileInput = ref(null);
    const pdfFile = ref(null);
    const pdfFileInput = ref(null);
    const form = reactive({
      contractNo: "",
      contractType: "",
      content: ""
    });
    function handleClear() {
      form.contractNo = "";
      form.contractType = "";
      form.content = "";
      result.value = null;
    }
    async function handleReview() {
      if (!form.content) {
        ElMessage.warning(t("ai.reviewPage.messages.contentRequired"));
        return;
      }
      loading.value = true;
      result.value = null;
      try {
        const aiResult = await reviewContractWithAI({
          text: form.content,
          contractType: form.contractType,
          focusPoints: focusPoints.value
        });
        result.value = aiResult;
        ElMessage.success(t("ai.reviewPage.messages.reviewComplete"));
        try {
          await reviewContract({
            contractNo: form.contractNo,
            contractType: form.contractType,
            content: form.content,
            focusPoints: focusPoints.value,
            riskLevel: aiResult.riskLevel || "low"
          });
        } catch (saveError) {
          console.warn("保存审核记录失败:", saveError);
        }
      } catch (error) {
        console.error("审核失败:", error);
        ElMessage.error(error.message || t("ai.reviewPage.messages.reviewFailed"));
      } finally {
        loading.value = false;
      }
    }
    function getRiskLabel(level) {
      const labels = {
        high: t("ai.high"),
        medium: t("ai.medium"),
        low: t("ai.low")
      };
      return labels[level] || t("ai.pendingAssessment");
    }
    function getRiskDesc(level) {
      const descs = {
        high: t("ai.reviewPage.riskDesc.high"),
        medium: t("ai.reviewPage.riskDesc.medium"),
        low: t("ai.reviewPage.riskDesc.low")
      };
      return descs[level] || "";
    }
    function getSeverityText(severity) {
      const texts = {
        high: t("ai.reviewPage.severity.high"),
        medium: t("ai.reviewPage.severity.medium"),
        low: t("ai.reviewPage.severity.low")
      };
      return texts[severity] || "";
    }
    function formatFileSize(bytes) {
      if (bytes === 0) return "0 B";
      const k = 1024;
      const sizes = ["B", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    }
    function handleWordFileChange(event) {
      const file = event.target.files[0];
      if (!file) return;
      const allowedTypes = [".docx", ".doc"];
      const fileName = file.name.toLowerCase();
      const isValid = allowedTypes.some((type) => fileName.endsWith(type));
      if (!isValid) {
        ElMessage.warning(t("ai.reviewPage.messages.invalidWordFile"));
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        ElMessage.warning(t("ai.reviewPage.messages.fileTooLarge"));
        return;
      }
      uploadedFile.value = file;
      ElMessage.success(t("ai.reviewPage.messages.uploadSuccess", { name: file.name }));
    }
    function removeUploadedFile() {
      uploadedFile.value = null;
      if (wordFileInput.value) {
        wordFileInput.value.value = "";
      }
    }
    function handlePdfFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        if (!file.name.toLowerCase().endsWith(".pdf")) {
          ElMessage.warning(t("ai.reviewPage.messages.invalidPdfFile"));
          return;
        }
        if (file.size > 10 * 1024 * 1024) {
          ElMessage.warning(t("ai.reviewPage.messages.fileTooLarge"));
          return;
        }
        pdfFile.value = file;
        ElMessage.success(t("ai.reviewPage.messages.pdfUploadSuccess"));
      }
    }
    function removePdfFile() {
      pdfFile.value = null;
      if (pdfFileInput.value) {
        pdfFileInput.value.value = "";
      }
    }
    async function saveReviewRecord(data) {
      try {
        await reviewContract(data);
      } catch (error) {
        console.warn("保存审核记录失败:", error);
      }
    }
    async function handlePdfReview() {
      if (!pdfFile.value) {
        ElMessage.warning(t("ai.reviewPage.messages.pdfRequired"));
        return;
      }
      loading.value = true;
      result.value = null;
      try {
        console.log("开始PDF审核，文件:", pdfFile.value.name);
        const aiResult = await reviewContractWithAI({
          file: pdfFile.value,
          contractType: form.contractType,
          focusPoints: focusPoints.value
        });
        console.log("AI审核结果:", aiResult);
        result.value = aiResult;
        ElMessage.success(t("ai.reviewPage.messages.pdfReviewComplete"));
        await saveReviewRecord({
          contractNo: form.contractNo,
          contractType: form.contractType,
          content: aiResult.summary || "",
          riskLevel: aiResult.riskLevel || "low",
          issues: aiResult.issues || [],
          focusPoints: focusPoints.value,
          fileUrl: ""
        });
        removePdfFile();
      } catch (error) {
        console.error("PDF审核失败:", error);
        const errorMsg = error.message || t("ai.reviewPage.messages.reviewFailedRetry");
        ElMessage.error(errorMsg);
      } finally {
        loading.value = false;
      }
    }
    async function handleWordReview() {
      if (!uploadedFile.value) {
        ElMessage.warning(t("ai.reviewPage.messages.wordRequired"));
        return;
      }
      loading.value = true;
      result.value = null;
      try {
        const originalText = await readWordFile(uploadedFile.value);
        const aiResult = await reviewContractWithAI({
          file: uploadedFile.value,
          contractType: form.contractType,
          focusPoints: focusPoints.value
        });
        result.value = aiResult;
        if (addComments.value) {
          const wordBlob = await generateWordWithComments({
            originalFile: uploadedFile.value,
            originalText,
            reviewResult: aiResult
          });
          const fileName = uploadedFile.value.name.replace(".docx", t("ai.reviewPage.word.reportFileName"));
          downloadWord(wordBlob, fileName);
          ElMessage.success(t("ai.reviewPage.messages.wordReviewComplete"));
        } else {
          ElMessage.success(t("ai.reviewPage.messages.reviewComplete"));
        }
      } catch (error) {
        console.error("审核失败:", error);
        ElMessage.error(error.message || t("ai.reviewPage.messages.reviewFailed"));
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_i18n_t = resolveComponent("i18n-t");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[16] || (_cache[16] = createStaticVNode('<div class="header-icon" data-v-822f114c><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" data-v-822f114c></path><path d="M8.5 8.5v.01" data-v-822f114c></path><path d="M16 15.5v.01" data-v-822f114c></path><path d="M12 12v.01" data-v-822f114c></path><path d="M11 17v.01" data-v-822f114c></path><path d="M7 14v.01" data-v-822f114c></path></svg></div>', 1)),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("ai.reviewPage.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("ai.reviewPage.desc")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "text" }]),
                onClick: _cache[0] || (_cache[0] = ($event) => inputMode.value = "text")
              }, [
                _cache[17] || (_cache[17] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.tabs.text")), 1)
              ], 2),
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "word" }]),
                onClick: _cache[1] || (_cache[1] = ($event) => inputMode.value = "word")
              }, [
                _cache[18] || (_cache[18] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-822f114c></path><polyline points="14,2 14,8 20,8" data-v-822f114c></polyline><path d="M12 18v-6" data-v-822f114c></path><path d="m9 15 3 3 3-3" data-v-822f114c></path></svg>', 1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.tabs.word")), 1)
              ], 2),
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "pdf" }]),
                onClick: _cache[2] || (_cache[2] = ($event) => inputMode.value = "pdf")
              }, [
                _cache[19] || (_cache[19] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-822f114c></path><polyline points="14,2 14,8 20,8" data-v-822f114c></polyline><path d="M10 12h4" data-v-822f114c></path><path d="M10 16h4" data-v-822f114c></path></svg>', 1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.tabs.pdf")), 1)
              ], 2)
            ]),
            withDirectives(createBaseVNode("div", _hoisted_9, [
              createBaseVNode("div", _hoisted_10, [
                createBaseVNode("h3", null, [
                  _cache[20] || (_cache[20] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-822f114c></path><polyline points="14,2 14,8 20,8" data-v-822f114c></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-822f114c></line><line x1="16" y1="17" x2="8" y2="17" data-v-822f114c></line></svg>', 1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.contractContent")), 1)
                ]),
                createBaseVNode("button", {
                  class: "btn-clear",
                  onClick: handleClear
                }, [
                  _cache[21] || (_cache[21] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                    createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("common.clear")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractNo")), 1),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: _ctx.$t("ai.reviewPage.contractNoPlaceholder"),
                  class: "form-input"
                }, null, 8, _hoisted_12), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractType")), 1),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [
                  createBaseVNode("option", _hoisted_14, toDisplayString(_ctx.$t("ai.reviewPage.contractTypePlaceholder")), 1),
                  createBaseVNode("option", _hoisted_15, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.purchase")), 1),
                  createBaseVNode("option", _hoisted_16, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.service")), 1),
                  createBaseVNode("option", _hoisted_17, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.rental")), 1),
                  createBaseVNode("option", _hoisted_18, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.labor")), 1),
                  createBaseVNode("option", _hoisted_19, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.other")), 1)
                ], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_20, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.focusPoints")), 1),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => focusPoints.value = $event),
                  type: "text",
                  class: "form-input",
                  placeholder: _ctx.$t("ai.reviewPage.focusPointsPlaceholder")
                }, null, 8, _hoisted_21), [
                  [vModelText, focusPoints.value]
                ]),
                createBaseVNode("div", _hoisted_22, toDisplayString(_ctx.$t("ai.reviewPage.focusPointsHint")), 1)
              ]),
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractBody")), 1),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.content = $event),
                  class: "form-textarea",
                  placeholder: _ctx.$t("ai.reviewPage.contractBodyPlaceholder"),
                  maxlength: 5e4
                }, null, 8, _hoisted_24), [
                  [vModelText, form.content]
                ]),
                createBaseVNode("div", _hoisted_25, toDisplayString(form.content.length) + " / 50000", 1)
              ]),
              createBaseVNode("button", {
                class: "btn-review",
                disabled: loading.value,
                onClick: handleReview
              }, [
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_27)) : (openBlock(), createElementBlock("svg", _hoisted_28, [..._cache[22] || (_cache[22] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? _ctx.$t("ai.reviewPage.analyzing") : _ctx.$t("ai.reviewPage.startReview")), 1)
              ], 8, _hoisted_26)
            ], 512), [
              [vShow, inputMode.value === "text"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_29, [
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("h3", null, [
                  _cache[23] || (_cache[23] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                    createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.word.title")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_31, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractNo")), 1),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: _ctx.$t("ai.reviewPage.contractNoPlaceholder"),
                  class: "form-input"
                }, null, 8, _hoisted_32), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_33, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractType")), 1),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [
                  createBaseVNode("option", _hoisted_34, toDisplayString(_ctx.$t("ai.reviewPage.contractTypePlaceholder")), 1),
                  createBaseVNode("option", _hoisted_35, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.purchase")), 1),
                  createBaseVNode("option", _hoisted_36, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.service")), 1),
                  createBaseVNode("option", _hoisted_37, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.rental")), 1),
                  createBaseVNode("option", _hoisted_38, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.labor")), 1),
                  createBaseVNode("option", _hoisted_39, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.other")), 1)
                ], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_40, [
                createBaseVNode("input", {
                  ref_key: "wordFileInput",
                  ref: wordFileInput,
                  type: "file",
                  accept: ".docx,.doc",
                  style: { "display": "none" },
                  onChange: handleWordFileChange
                }, null, 544),
                !uploadedFile.value ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "upload-placeholder",
                  onClick: _cache[9] || (_cache[9] = ($event) => _ctx.$refs.wordFileInput.click())
                }, [
                  _cache[24] || (_cache[24] = createBaseVNode("svg", {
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
                  createBaseVNode("p", null, toDisplayString(_ctx.$t("ai.reviewPage.word.uploadText")), 1),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("ai.reviewPage.word.uploadHint")), 1)
                ])) : (openBlock(), createElementBlock("div", _hoisted_41, [
                  _cache[26] || (_cache[26] = createBaseVNode("div", { class: "file-icon docx" }, [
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
                  createBaseVNode("div", _hoisted_42, [
                    createBaseVNode("span", _hoisted_43, toDisplayString(uploadedFile.value.name), 1),
                    createBaseVNode("span", _hoisted_44, toDisplayString(formatFileSize(uploadedFile.value.size)), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-remove",
                    onClick: removeUploadedFile
                  }, [..._cache[25] || (_cache[25] = [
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
              ]),
              createBaseVNode("div", _hoisted_45, [
                createBaseVNode("label", _hoisted_46, [
                  withDirectives(createBaseVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => addComments.value = $event)
                  }, null, 512), [
                    [vModelCheckbox, addComments.value]
                  ]),
                  _cache[27] || (_cache[27] = createBaseVNode("span", { class: "checkbox-custom" }, null, -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.word.addComments")), 1)
                ]),
                createBaseVNode("label", _hoisted_47, [
                  withDirectives(createBaseVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => highlightIssues.value = $event)
                  }, null, 512), [
                    [vModelCheckbox, highlightIssues.value]
                  ]),
                  _cache[28] || (_cache[28] = createBaseVNode("span", { class: "checkbox-custom" }, null, -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.word.highlightIssues")), 1)
                ])
              ]),
              createBaseVNode("button", {
                class: "btn-review",
                disabled: loading.value || !uploadedFile.value,
                onClick: handleWordReview
              }, [
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_49)) : (openBlock(), createElementBlock("svg", _hoisted_50, [..._cache[29] || (_cache[29] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? _ctx.$t("ai.reviewPage.analyzing") : _ctx.$t("ai.reviewPage.word.startReview")), 1)
              ], 8, _hoisted_48),
              addComments.value && uploadedFile.value ? (openBlock(), createElementBlock("div", _hoisted_51, [
                _cache[30] || (_cache[30] = createBaseVNode("svg", {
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
                  createBaseVNode("line", {
                    x1: "12",
                    y1: "16",
                    x2: "12",
                    y2: "12"
                  }),
                  createBaseVNode("line", {
                    x1: "12",
                    y1: "8",
                    x2: "12.01",
                    y2: "8"
                  })
                ], -1)),
                createBaseVNode("span", null, toDisplayString(_ctx.$t("ai.reviewPage.word.commentInfo")), 1)
              ])) : createCommentVNode("", true)
            ], 512), [
              [vShow, inputMode.value === "word"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_52, [
              createBaseVNode("div", _hoisted_53, [
                createBaseVNode("h3", null, [
                  _cache[31] || (_cache[31] = createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                    createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                  ], -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.pdf.title")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_54, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractNo")), 1),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: _ctx.$t("ai.reviewPage.contractNoPlaceholder"),
                  class: "form-input"
                }, null, 8, _hoisted_55), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_56, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.contractType")), 1),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [
                  createBaseVNode("option", _hoisted_57, toDisplayString(_ctx.$t("ai.reviewPage.contractTypePlaceholder")), 1),
                  createBaseVNode("option", _hoisted_58, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.purchase")), 1),
                  createBaseVNode("option", _hoisted_59, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.service")), 1),
                  createBaseVNode("option", _hoisted_60, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.rental")), 1),
                  createBaseVNode("option", _hoisted_61, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.labor")), 1),
                  createBaseVNode("option", _hoisted_62, toDisplayString(_ctx.$t("ai.reviewPage.contractTypes.other")), 1)
                ], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_63, [
                createBaseVNode("label", null, toDisplayString(_ctx.$t("ai.reviewPage.focusPoints")), 1),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => focusPoints.value = $event),
                  type: "text",
                  class: "form-input",
                  placeholder: _ctx.$t("ai.reviewPage.focusPointsPlaceholder")
                }, null, 8, _hoisted_64), [
                  [vModelText, focusPoints.value]
                ]),
                createBaseVNode("div", _hoisted_65, toDisplayString(_ctx.$t("ai.reviewPage.focusPointsHint")), 1)
              ]),
              createBaseVNode("div", _hoisted_66, [
                createBaseVNode("input", {
                  ref_key: "pdfFileInput",
                  ref: pdfFileInput,
                  type: "file",
                  accept: ".pdf",
                  style: { "display": "none" },
                  onChange: handlePdfFileChange
                }, null, 544),
                !pdfFile.value ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "upload-placeholder",
                  onClick: _cache[15] || (_cache[15] = ($event) => _ctx.$refs.pdfFileInput.click())
                }, [
                  _cache[32] || (_cache[32] = createBaseVNode("svg", {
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
                  createBaseVNode("p", null, toDisplayString(_ctx.$t("ai.reviewPage.pdf.uploadText")), 1),
                  createBaseVNode("span", null, toDisplayString(_ctx.$t("ai.reviewPage.pdf.uploadHint")), 1)
                ])) : (openBlock(), createElementBlock("div", _hoisted_67, [
                  _cache[34] || (_cache[34] = createStaticVNode('<div class="file-icon pdf" data-v-822f114c><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-822f114c><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-822f114c></path><polyline points="14,2 14,8 20,8" data-v-822f114c></polyline><path d="M9 15v-2h2a1 1 0 1 1 0 2H9z" data-v-822f114c></path></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_68, [
                    createBaseVNode("span", _hoisted_69, toDisplayString(pdfFile.value.name), 1),
                    createBaseVNode("span", _hoisted_70, toDisplayString(formatFileSize(pdfFile.value.size)), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-remove",
                    onClick: removePdfFile
                  }, [..._cache[33] || (_cache[33] = [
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
              ]),
              createBaseVNode("button", {
                class: "btn-review",
                disabled: loading.value || !pdfFile.value,
                onClick: handlePdfReview
              }, [
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_72)) : (openBlock(), createElementBlock("svg", _hoisted_73, [..._cache[35] || (_cache[35] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? _ctx.$t("ai.reviewPage.analyzing") : _ctx.$t("ai.reviewPage.startReview")), 1)
              ], 8, _hoisted_71)
            ], 512), [
              [vShow, inputMode.value === "pdf"]
            ]),
            !result.value ? (openBlock(), createElementBlock("div", _hoisted_74, [
              _cache[36] || (_cache[36] = createStaticVNode('<div class="tips-icon" data-v-822f114c><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><circle cx="12" cy="12" r="10" data-v-822f114c></circle><line x1="12" y1="16" x2="12" y2="12" data-v-822f114c></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-822f114c></line></svg></div>', 1)),
              createBaseVNode("div", _hoisted_75, [
                createBaseVNode("h4", null, toDisplayString(_ctx.$t("ai.reviewPage.tips.title")), 1),
                createBaseVNode("ul", null, [
                  createBaseVNode("li", null, toDisplayString(_ctx.$t("ai.reviewPage.tips.item1")), 1),
                  createBaseVNode("li", null, toDisplayString(_ctx.$t("ai.reviewPage.tips.item2")), 1),
                  createBaseVNode("li", null, toDisplayString(_ctx.$t("ai.reviewPage.tips.item3")), 1),
                  createBaseVNode("li", null, toDisplayString(_ctx.$t("ai.reviewPage.tips.item4")), 1)
                ])
              ])
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_76, [
            result.value ? (openBlock(), createElementBlock("div", _hoisted_77, [
              createBaseVNode("div", _hoisted_78, [
                createBaseVNode("div", {
                  class: normalizeClass(["risk-level", result.value.riskLevel])
                }, [
                  createBaseVNode("div", _hoisted_79, [
                    result.value.riskLevel === "high" ? (openBlock(), createElementBlock("svg", _hoisted_80, [..._cache[37] || (_cache[37] = [
                      createBaseVNode("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }, null, -1),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "9",
                        x2: "12",
                        y2: "13"
                      }, null, -1),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "17",
                        x2: "12.01",
                        y2: "17"
                      }, null, -1)
                    ])])) : result.value.riskLevel === "medium" ? (openBlock(), createElementBlock("svg", _hoisted_81, [..._cache[38] || (_cache[38] = [
                      createBaseVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                      }, null, -1),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "8",
                        x2: "12",
                        y2: "12"
                      }, null, -1),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "16",
                        x2: "12.01",
                        y2: "16"
                      }, null, -1)
                    ])])) : (openBlock(), createElementBlock("svg", _hoisted_82, [..._cache[39] || (_cache[39] = [
                      createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }, null, -1),
                      createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" }, null, -1)
                    ])]))
                  ]),
                  createBaseVNode("div", _hoisted_83, [
                    createBaseVNode("span", _hoisted_84, toDisplayString(getRiskLabel(result.value.riskLevel)), 1),
                    createBaseVNode("span", _hoisted_85, toDisplayString(getRiskDesc(result.value.riskLevel)), 1)
                  ])
                ], 2),
                createVNode(_component_i18n_t, {
                  keypath: "ai.reviewPage.issueCount",
                  tag: "div",
                  class: "issue-count"
                }, {
                  count: withCtx(() => {
                    var _a;
                    return [
                      createBaseVNode("strong", null, toDisplayString(((_a = result.value.issues) == null ? void 0 : _a.length) || 0), 1)
                    ];
                  }),
                  _: 1
                })
              ]),
              result.value.issues && result.value.issues.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_86, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(result.value.issues, (issue, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["issue-card", issue.severity])
                  }, [
                    createBaseVNode("div", _hoisted_87, [
                      createBaseVNode("span", _hoisted_88, [
                        _cache[40] || (_cache[40] = createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("circle", {
                            cx: "12",
                            cy: "12",
                            r: "10"
                          })
                        ], -1)),
                        createTextVNode(" " + toDisplayString(getSeverityText(issue.severity)), 1)
                      ]),
                      createBaseVNode("span", _hoisted_89, toDisplayString(issue.title), 1)
                    ]),
                    createBaseVNode("p", _hoisted_90, toDisplayString(issue.description), 1),
                    issue.suggestion ? (openBlock(), createElementBlock("div", _hoisted_91, [
                      _cache[41] || (_cache[41] = createBaseVNode("svg", {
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
                        createBaseVNode("line", {
                          x1: "12",
                          y1: "16",
                          x2: "12",
                          y2: "12"
                        }),
                        createBaseVNode("line", {
                          x1: "12",
                          y1: "8",
                          x2: "12.01",
                          y2: "8"
                        })
                      ], -1)),
                      createBaseVNode("span", null, toDisplayString(issue.suggestion), 1)
                    ])) : createCommentVNode("", true)
                  ], 2);
                }), 128))
              ])) : (openBlock(), createElementBlock("div", _hoisted_92, [
                _cache[42] || (_cache[42] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                  createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
                ], -1)),
                createBaseVNode("p", null, toDisplayString(_ctx.$t("ai.reviewPage.noIssues")), 1)
              ])),
              result.value.suggestions ? (openBlock(), createElementBlock("div", _hoisted_93, [
                createBaseVNode("h4", null, [
                  _cache[43] || (_cache[43] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-822f114c><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-822f114c></path><polyline points="14,2 14,8 20,8" data-v-822f114c></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-822f114c></line><line x1="16" y1="17" x2="8" y2="17" data-v-822f114c></line></svg>', 1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("ai.reviewPage.suggestions")), 1)
                ]),
                createBaseVNode("div", _hoisted_94, toDisplayString(result.value.suggestions), 1)
              ])) : createCommentVNode("", true)
            ])) : (openBlock(), createElementBlock("div", _hoisted_95, [
              _cache[45] || (_cache[45] = createStaticVNode('<div class="empty-illustration" data-v-822f114c><svg viewBox="0 0 120 120" fill="none" data-v-822f114c><circle cx="60" cy="60" r="50" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2" data-v-822f114c></circle><circle cx="60" cy="45" r="15" fill="#e0e7ff" data-v-822f114c></circle><path d="M45 75 Q60 90 75 75" stroke="#6366f1" stroke-width="3" stroke-linecap="round" fill="none" data-v-822f114c></path><circle cx="40" cy="35" r="4" fill="#f59e0b" data-v-822f114c></circle><circle cx="80" cy="35" r="4" fill="#22c55e" data-v-822f114c></circle></svg></div>', 1)),
              createBaseVNode("h3", null, toDisplayString(_ctx.$t("ai.reviewPage.empty.title")), 1),
              createBaseVNode("p", null, [
                createTextVNode(toDisplayString(_ctx.$t("ai.reviewPage.empty.line1")), 1),
                _cache[44] || (_cache[44] = createBaseVNode("br", null, null, -1)),
                createTextVNode(toDisplayString(_ctx.$t("ai.reviewPage.empty.line2")), 1)
              ])
            ]))
          ])
        ])
      ]);
    };
  }
};
const review = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-822f114c"]]);
export {
  review as default
};
