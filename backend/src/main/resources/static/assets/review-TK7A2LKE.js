const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CGiU0z2x.js","assets/element-plus-GodikQFf.js","assets/vue-vendor-QebvTgFF.js","assets/document-utils-DomoE00V.js","assets/index-CEglUT32.js","assets/index-CduZYf2e.js","assets/docxtemplater-CYBA8a2A.js"])))=>i.map(i=>d[i]);
import { aV as useI18n, H as openBlock, L as createElementBlock, aW as createStaticVNode, P as createBaseVNode, R as normalizeClass, Y as createTextVNode, V as withDirectives, _ as vShow, ap as vModelText, aY as vModelSelect, Z as toDisplayString, al as vModelCheckbox, X as createCommentVNode, F as Fragment, ab as renderList, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
import { r as reviewContract } from "./index-Cl2bSQcW.js";
import { _ as __vitePreload, d as axios } from "./index-Cf__Nic5.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
const DEEPSEEK_CONFIG = {
  baseURL: "https://api.deepseek.com/v1",
  model: "deepseek-chat"
};
async function readWordFile(file) {
  const mammoth = await __vitePreload(() => import("./index-CGiU0z2x.js").then((n) => n.i), true ? __vite__mapDeps([0,1,2,3]) : void 0);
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
    const { default: __vite_default__ } = await import("./index-CEglUT32.js").then((n) => n.i);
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
  const Tesseract = await __vitePreload(() => import("./index-CduZYf2e.js").then((n) => n.i), true ? __vite__mapDeps([5,1,2,3]) : void 0);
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
    throw new Error("PDF文件解析失败: " + error.message);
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
      throw new Error(`API错误: ${response.data.error.message}`);
    }
    throw new Error("API返回格式异常");
  } catch (error) {
    console.error("DeepSeek API调用失败:", ((_f = error.response) == null ? void 0 : _f.data) || error.message);
    if ((_i = (_h = (_g = error.response) == null ? void 0 : _g.data) == null ? void 0 : _h.error) == null ? void 0 : _i.message) {
      throw new Error(`API错误: ${error.response.data.error.message}`);
    }
    if (error.code === "ECONNABORTED") {
      throw new Error("API请求超时，请检查网络连接");
    }
    throw new Error(error.message || "API调用失败");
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
      throw new Error("不支持的文件格式");
    }
  }
  if (!contractText || contractText.trim().length === 0) {
    throw new Error("合同内容不能为空");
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
    const { default: __vite_default__ } = await import("./index-CEglUT32.js").then((n) => n.i);
    return { default: __vite_default__ };
  }, true ? __vite__mapDeps([4,1,2,3]) : void 0)).default;
  const { Docxtemplater } = await __vitePreload(async () => {
    const { Docxtemplater: Docxtemplater2 } = await import("./docxtemplater-CYBA8a2A.js").then((n) => n.d);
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
const _hoisted_2 = { class: "main-content" };
const _hoisted_3 = { class: "input-section" };
const _hoisted_4 = { class: "input-tabs" };
const _hoisted_5 = { class: "section-card" };
const _hoisted_6 = { class: "form-group" };
const _hoisted_7 = { class: "form-group" };
const _hoisted_8 = { class: "form-group" };
const _hoisted_9 = { class: "form-group" };
const _hoisted_10 = { class: "word-count" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_13 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_14 = { class: "section-card" };
const _hoisted_15 = { class: "form-group" };
const _hoisted_16 = { class: "form-group" };
const _hoisted_17 = { class: "word-upload-area" };
const _hoisted_18 = {
  key: 1,
  class: "uploaded-file"
};
const _hoisted_19 = { class: "file-info" };
const _hoisted_20 = { class: "file-name" };
const _hoisted_21 = { class: "file-size" };
const _hoisted_22 = { class: "review-options" };
const _hoisted_23 = { class: "checkbox-label" };
const _hoisted_24 = { class: "checkbox-label" };
const _hoisted_25 = ["disabled"];
const _hoisted_26 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_27 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_28 = {
  key: 0,
  class: "comment-info"
};
const _hoisted_29 = { class: "section-card" };
const _hoisted_30 = { class: "form-group" };
const _hoisted_31 = { class: "form-group" };
const _hoisted_32 = { class: "form-group" };
const _hoisted_33 = { class: "word-upload-area" };
const _hoisted_34 = {
  key: 1,
  class: "uploaded-file"
};
const _hoisted_35 = { class: "file-info" };
const _hoisted_36 = { class: "file-name" };
const _hoisted_37 = { class: "file-size" };
const _hoisted_38 = ["disabled"];
const _hoisted_39 = {
  key: 0,
  class: "loading-spinner"
};
const _hoisted_40 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_41 = {
  key: 0,
  class: "tips-card"
};
const _hoisted_42 = { class: "result-section" };
const _hoisted_43 = {
  key: 0,
  class: "result-card"
};
const _hoisted_44 = { class: "risk-header" };
const _hoisted_45 = { class: "risk-icon" };
const _hoisted_46 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_47 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_48 = {
  key: 2,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_49 = { class: "risk-info" };
const _hoisted_50 = { class: "risk-label" };
const _hoisted_51 = { class: "risk-desc" };
const _hoisted_52 = { class: "issue-count" };
const _hoisted_53 = {
  key: 0,
  class: "issues-list"
};
const _hoisted_54 = { class: "issue-header" };
const _hoisted_55 = { class: "issue-severity" };
const _hoisted_56 = { class: "issue-title" };
const _hoisted_57 = { class: "issue-desc" };
const _hoisted_58 = {
  key: 0,
  class: "issue-suggestion"
};
const _hoisted_59 = {
  key: 1,
  class: "no-issues"
};
const _hoisted_60 = {
  key: 2,
  class: "suggestions-section"
};
const _hoisted_61 = { class: "suggestions-content" };
const _hoisted_62 = {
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
        ElMessage.warning("请输入合同内容");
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
        ElMessage.success("AI审核完成");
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
        ElMessage.error(error.message || "AI审核失败，请重试");
      } finally {
        loading.value = false;
      }
    }
    function getRiskLabel(level) {
      const labels = {
        high: "高风险",
        medium: "中等风险",
        low: "低风险"
      };
      return labels[level] || "待评估";
    }
    function getRiskDesc(level) {
      const descs = {
        high: "存在较多风险点，建议仔细修改",
        medium: "存在一些风险点，建议适当完善",
        low: "风险较低，条款较为完善"
      };
      return descs[level] || "";
    }
    function getSeverityText(severity) {
      const texts = {
        high: "严重",
        medium: "中等",
        low: "轻微"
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
        ElMessage.warning("请上传 .docx 或 .doc 格式的Word文件");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        ElMessage.warning("文件大小不能超过10MB");
        return;
      }
      uploadedFile.value = file;
      ElMessage.success("文件上传成功: " + file.name);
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
          ElMessage.warning("请上传PDF文件");
          return;
        }
        if (file.size > 10 * 1024 * 1024) {
          ElMessage.warning("文件大小不能超过10MB");
          return;
        }
        pdfFile.value = file;
        ElMessage.success("PDF文件上传成功");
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
        ElMessage.warning("请先上传PDF文档");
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
        ElMessage.success("PDF文档审核完成");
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
        const errorMsg = error.message || "审核失败，请重试";
        ElMessage.error(errorMsg);
      } finally {
        loading.value = false;
      }
    }
    async function handleWordReview() {
      if (!uploadedFile.value) {
        ElMessage.warning("请先上传Word文档");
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
          const fileName = uploadedFile.value.name.replace(".docx", "_审核报告.docx");
          downloadWord(wordBlob, fileName);
          ElMessage.success("审核完成！已生成带审核报告的Word文档");
        } else {
          ElMessage.success("AI审核完成");
        }
      } catch (error) {
        console.error("审核失败:", error);
        ElMessage.error(error.message || "AI审核失败，请重试");
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[62] || (_cache[62] = createStaticVNode('<div class="page-header" data-v-403a7b75><div class="header-icon" data-v-403a7b75><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" data-v-403a7b75></path><path d="M8.5 8.5v.01" data-v-403a7b75></path><path d="M16 15.5v.01" data-v-403a7b75></path><path d="M12 12v.01" data-v-403a7b75></path><path d="M11 17v.01" data-v-403a7b75></path><path d="M7 14v.01" data-v-403a7b75></path></svg></div><div class="header-info" data-v-403a7b75><h1 class="page-title" data-v-403a7b75>AI 智能审核</h1><p class="page-desc" data-v-403a7b75>智能分析合同风险，提供专业修改建议</p></div></div>', 1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "text" }]),
                onClick: _cache[0] || (_cache[0] = ($event) => inputMode.value = "text")
              }, [..._cache[16] || (_cache[16] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                  createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                ], -1),
                createTextVNode(" 文本输入 ", -1)
              ])], 2),
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "word" }]),
                onClick: _cache[1] || (_cache[1] = ($event) => inputMode.value = "word")
              }, [..._cache[17] || (_cache[17] = [
                createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-403a7b75></path><polyline points="14,2 14,8 20,8" data-v-403a7b75></polyline><path d="M12 18v-6" data-v-403a7b75></path><path d="m9 15 3 3 3-3" data-v-403a7b75></path></svg> Word上传 ', 2)
              ])], 2),
              createBaseVNode("button", {
                class: normalizeClass(["tab-btn", { active: inputMode.value === "pdf" }]),
                onClick: _cache[2] || (_cache[2] = ($event) => inputMode.value = "pdf")
              }, [..._cache[18] || (_cache[18] = [
                createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-403a7b75></path><polyline points="14,2 14,8 20,8" data-v-403a7b75></polyline><path d="M10 12h4" data-v-403a7b75></path><path d="M10 16h4" data-v-403a7b75></path></svg> PDF上传 ', 2)
              ])], 2)
            ]),
            withDirectives(createBaseVNode("div", _hoisted_5, [
              createBaseVNode("div", { class: "card-header" }, [
                _cache[20] || (_cache[20] = createStaticVNode('<h3 data-v-403a7b75><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-403a7b75></path><polyline points="14,2 14,8 20,8" data-v-403a7b75></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-403a7b75></line><line x1="16" y1="17" x2="8" y2="17" data-v-403a7b75></line></svg> 合同内容 </h3>', 1)),
                createBaseVNode("button", {
                  class: "btn-clear",
                  onClick: handleClear
                }, [..._cache[19] || (_cache[19] = [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                    createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                  ], -1),
                  createTextVNode(" 清空 ", -1)
                ])])
              ]),
              createBaseVNode("div", _hoisted_6, [
                _cache[21] || (_cache[21] = createBaseVNode("label", null, "合同编号（可选）", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: "请输入合同编号",
                  class: "form-input"
                }, null, 512), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_7, [
                _cache[23] || (_cache[23] = createBaseVNode("label", null, "合同类型", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [..._cache[22] || (_cache[22] = [
                  createStaticVNode('<option value="" data-v-403a7b75>请选择合同类型</option><option value="采购合同" data-v-403a7b75>采购合同</option><option value="服务合同" data-v-403a7b75>服务合同</option><option value="租赁合同" data-v-403a7b75>租赁合同</option><option value="劳动合同" data-v-403a7b75>劳动合同</option><option value="其他" data-v-403a7b75>其他</option>', 6)
                ])], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_8, [
                _cache[24] || (_cache[24] = createBaseVNode("label", null, "重点关注（可选）", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => focusPoints.value = $event),
                  type: "text",
                  class: "form-input",
                  placeholder: "请输入希望AI重点关注的方面，用逗号分隔，如：违约责任、付款条款"
                }, null, 512), [
                  [vModelText, focusPoints.value]
                ]),
                _cache[25] || (_cache[25] = createBaseVNode("div", { class: "input-hint" }, "例如：违约责任、付款条款、争议解决、知识产权", -1))
              ]),
              createBaseVNode("div", _hoisted_9, [
                _cache[26] || (_cache[26] = createBaseVNode("label", null, "合同正文", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.content = $event),
                  class: "form-textarea",
                  placeholder: "请粘贴合同正文内容，AI将自动分析风险点并提供修改建议...",
                  maxlength: 5e4
                }, null, 512), [
                  [vModelText, form.content]
                ]),
                createBaseVNode("div", _hoisted_10, toDisplayString(form.content.length) + " / 50000", 1)
              ]),
              createBaseVNode("button", {
                class: "btn-review",
                disabled: loading.value,
                onClick: handleReview
              }, [
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_12)) : (openBlock(), createElementBlock("svg", _hoisted_13, [..._cache[27] || (_cache[27] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? "分析中..." : "开始AI审核"), 1)
              ], 8, _hoisted_11)
            ], 512), [
              [vShow, inputMode.value === "text"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_14, [
              _cache[40] || (_cache[40] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h3", null, [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                    createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                  ]),
                  createTextVNode(" Word文档审核 ")
                ])
              ], -1)),
              createBaseVNode("div", _hoisted_15, [
                _cache[28] || (_cache[28] = createBaseVNode("label", null, "合同编号（可选）", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: "请输入合同编号",
                  class: "form-input"
                }, null, 512), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_16, [
                _cache[30] || (_cache[30] = createBaseVNode("label", null, "合同类型", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [..._cache[29] || (_cache[29] = [
                  createStaticVNode('<option value="" data-v-403a7b75>请选择合同类型</option><option value="采购合同" data-v-403a7b75>采购合同</option><option value="服务合同" data-v-403a7b75>服务合同</option><option value="租赁合同" data-v-403a7b75>租赁合同</option><option value="劳动合同" data-v-403a7b75>劳动合同</option><option value="其他" data-v-403a7b75>其他</option>', 6)
                ])], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_17, [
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
                }, [..._cache[31] || (_cache[31] = [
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
                  createBaseVNode("p", null, "点击上传Word文档", -1),
                  createBaseVNode("span", null, "支持 .docx, .doc 格式", -1)
                ])])) : (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[33] || (_cache[33] = createBaseVNode("div", { class: "file-icon docx" }, [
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
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("span", _hoisted_20, toDisplayString(uploadedFile.value.name), 1),
                    createBaseVNode("span", _hoisted_21, toDisplayString(formatFileSize(uploadedFile.value.size)), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-remove",
                    onClick: removeUploadedFile
                  }, [..._cache[32] || (_cache[32] = [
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
              createBaseVNode("div", _hoisted_22, [
                createBaseVNode("label", _hoisted_23, [
                  withDirectives(createBaseVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => addComments.value = $event)
                  }, null, 512), [
                    [vModelCheckbox, addComments.value]
                  ]),
                  _cache[34] || (_cache[34] = createBaseVNode("span", { class: "checkbox-custom" }, null, -1)),
                  _cache[35] || (_cache[35] = createTextVNode(" 在Word中添加批注 ", -1))
                ]),
                createBaseVNode("label", _hoisted_24, [
                  withDirectives(createBaseVNode("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => highlightIssues.value = $event)
                  }, null, 512), [
                    [vModelCheckbox, highlightIssues.value]
                  ]),
                  _cache[36] || (_cache[36] = createBaseVNode("span", { class: "checkbox-custom" }, null, -1)),
                  _cache[37] || (_cache[37] = createTextVNode(" 高亮显示风险条款 ", -1))
                ])
              ]),
              createBaseVNode("button", {
                class: "btn-review",
                disabled: loading.value || !uploadedFile.value,
                onClick: handleWordReview
              }, [
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_26)) : (openBlock(), createElementBlock("svg", _hoisted_27, [..._cache[38] || (_cache[38] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? "分析中..." : "开始AI审核并添加批注"), 1)
              ], 8, _hoisted_25),
              addComments.value && uploadedFile.value ? (openBlock(), createElementBlock("div", _hoisted_28, [..._cache[39] || (_cache[39] = [
                createBaseVNode("svg", {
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
                ], -1),
                createBaseVNode("span", null, "审核完成后，AI将在Word文档中以批注形式添加修改建议", -1)
              ])])) : createCommentVNode("", true)
            ], 512), [
              [vShow, inputMode.value === "word"]
            ]),
            withDirectives(createBaseVNode("div", _hoisted_29, [
              _cache[50] || (_cache[50] = createBaseVNode("div", { class: "card-header" }, [
                createBaseVNode("h3", null, [
                  createBaseVNode("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                    createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
                  ]),
                  createTextVNode(" PDF文档审核 ")
                ])
              ], -1)),
              createBaseVNode("div", _hoisted_30, [
                _cache[41] || (_cache[41] = createBaseVNode("label", null, "合同编号（可选）", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => form.contractNo = $event),
                  type: "text",
                  placeholder: "请输入合同编号",
                  class: "form-input"
                }, null, 512), [
                  [vModelText, form.contractNo]
                ])
              ]),
              createBaseVNode("div", _hoisted_31, [
                _cache[43] || (_cache[43] = createBaseVNode("label", null, "合同类型", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => form.contractType = $event),
                  class: "form-select"
                }, [..._cache[42] || (_cache[42] = [
                  createStaticVNode('<option value="" data-v-403a7b75>请选择合同类型</option><option value="采购合同" data-v-403a7b75>采购合同</option><option value="服务合同" data-v-403a7b75>服务合同</option><option value="租赁合同" data-v-403a7b75>租赁合同</option><option value="劳动合同" data-v-403a7b75>劳动合同</option><option value="其他" data-v-403a7b75>其他</option>', 6)
                ])], 512), [
                  [vModelSelect, form.contractType]
                ])
              ]),
              createBaseVNode("div", _hoisted_32, [
                _cache[44] || (_cache[44] = createBaseVNode("label", null, "重点关注（可选）", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => focusPoints.value = $event),
                  type: "text",
                  class: "form-input",
                  placeholder: "请输入希望AI重点关注的方面，用逗号分隔，如：违约责任、付款条款"
                }, null, 512), [
                  [vModelText, focusPoints.value]
                ]),
                _cache[45] || (_cache[45] = createBaseVNode("div", { class: "input-hint" }, "例如：违约责任、付款条款、争议解决、知识产权", -1))
              ]),
              createBaseVNode("div", _hoisted_33, [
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
                }, [..._cache[46] || (_cache[46] = [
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
                  createBaseVNode("p", null, "点击上传PDF文档", -1),
                  createBaseVNode("span", null, "支持 .pdf 格式", -1)
                ])])) : (openBlock(), createElementBlock("div", _hoisted_34, [
                  _cache[48] || (_cache[48] = createStaticVNode('<div class="file-icon pdf" data-v-403a7b75><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-403a7b75><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-403a7b75></path><polyline points="14,2 14,8 20,8" data-v-403a7b75></polyline><path d="M9 15v-2h2a1 1 0 1 1 0 2H9z" data-v-403a7b75></path></svg></div>', 1)),
                  createBaseVNode("div", _hoisted_35, [
                    createBaseVNode("span", _hoisted_36, toDisplayString(pdfFile.value.name), 1),
                    createBaseVNode("span", _hoisted_37, toDisplayString(formatFileSize(pdfFile.value.size)), 1)
                  ]),
                  createBaseVNode("button", {
                    class: "btn-remove",
                    onClick: removePdfFile
                  }, [..._cache[47] || (_cache[47] = [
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
                loading.value ? (openBlock(), createElementBlock("span", _hoisted_39)) : (openBlock(), createElementBlock("svg", _hoisted_40, [..._cache[49] || (_cache[49] = [
                  createBaseVNode("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }, null, -1)
                ])])),
                createTextVNode(" " + toDisplayString(loading.value ? "分析中..." : "开始AI审核"), 1)
              ], 8, _hoisted_38)
            ], 512), [
              [vShow, inputMode.value === "pdf"]
            ]),
            !result.value ? (openBlock(), createElementBlock("div", _hoisted_41, [..._cache[51] || (_cache[51] = [
              createStaticVNode('<div class="tips-icon" data-v-403a7b75><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><circle cx="12" cy="12" r="10" data-v-403a7b75></circle><line x1="12" y1="16" x2="12" y2="12" data-v-403a7b75></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-403a7b75></line></svg></div><div class="tips-content" data-v-403a7b75><h4 data-v-403a7b75>使用提示</h4><ul data-v-403a7b75><li data-v-403a7b75>支持粘贴合同正文进行AI智能分析</li><li data-v-403a7b75>AI将识别潜在法律风险点和合规性问题</li><li data-v-403a7b75>提供针对性修改建议，帮助完善合同条款</li><li data-v-403a7b75>支持中英文合同内容分析</li></ul></div>', 2)
            ])])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_42, [
            result.value ? (openBlock(), createElementBlock("div", _hoisted_43, [
              createBaseVNode("div", _hoisted_44, [
                createBaseVNode("div", {
                  class: normalizeClass(["risk-level", result.value.riskLevel])
                }, [
                  createBaseVNode("div", _hoisted_45, [
                    result.value.riskLevel === "high" ? (openBlock(), createElementBlock("svg", _hoisted_46, [..._cache[52] || (_cache[52] = [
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
                    ])])) : result.value.riskLevel === "medium" ? (openBlock(), createElementBlock("svg", _hoisted_47, [..._cache[53] || (_cache[53] = [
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
                    ])])) : (openBlock(), createElementBlock("svg", _hoisted_48, [..._cache[54] || (_cache[54] = [
                      createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }, null, -1),
                      createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" }, null, -1)
                    ])]))
                  ]),
                  createBaseVNode("div", _hoisted_49, [
                    createBaseVNode("span", _hoisted_50, toDisplayString(getRiskLabel(result.value.riskLevel)), 1),
                    createBaseVNode("span", _hoisted_51, toDisplayString(getRiskDesc(result.value.riskLevel)), 1)
                  ])
                ], 2),
                createBaseVNode("div", _hoisted_52, [
                  _cache[55] || (_cache[55] = createTextVNode(" 发现 ", -1)),
                  createBaseVNode("strong", null, toDisplayString(((_a = result.value.issues) == null ? void 0 : _a.length) || 0), 1),
                  _cache[56] || (_cache[56] = createTextVNode(" 个风险点 ", -1))
                ])
              ]),
              result.value.issues && result.value.issues.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_53, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(result.value.issues, (issue, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["issue-card", issue.severity])
                  }, [
                    createBaseVNode("div", _hoisted_54, [
                      createBaseVNode("span", _hoisted_55, [
                        _cache[57] || (_cache[57] = createBaseVNode("svg", {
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
                      createBaseVNode("span", _hoisted_56, toDisplayString(issue.title), 1)
                    ]),
                    createBaseVNode("p", _hoisted_57, toDisplayString(issue.description), 1),
                    issue.suggestion ? (openBlock(), createElementBlock("div", _hoisted_58, [
                      _cache[58] || (_cache[58] = createBaseVNode("svg", {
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
              ])) : (openBlock(), createElementBlock("div", _hoisted_59, [..._cache[59] || (_cache[59] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                  createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
                ], -1),
                createBaseVNode("p", null, "未发现风险项", -1)
              ])])),
              result.value.suggestions ? (openBlock(), createElementBlock("div", _hoisted_60, [
                _cache[60] || (_cache[60] = createStaticVNode('<h4 data-v-403a7b75><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-403a7b75><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-403a7b75></path><polyline points="14,2 14,8 20,8" data-v-403a7b75></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-403a7b75></line><line x1="16" y1="17" x2="8" y2="17" data-v-403a7b75></line></svg> 综合修改建议 </h4>', 1)),
                createBaseVNode("div", _hoisted_61, toDisplayString(result.value.suggestions), 1)
              ])) : createCommentVNode("", true)
            ])) : (openBlock(), createElementBlock("div", _hoisted_62, [..._cache[61] || (_cache[61] = [
              createStaticVNode('<div class="empty-illustration" data-v-403a7b75><svg viewBox="0 0 120 120" fill="none" data-v-403a7b75><circle cx="60" cy="60" r="50" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2" data-v-403a7b75></circle><circle cx="60" cy="45" r="15" fill="#e0e7ff" data-v-403a7b75></circle><path d="M45 75 Q60 90 75 75" stroke="#6366f1" stroke-width="3" stroke-linecap="round" fill="none" data-v-403a7b75></path><circle cx="40" cy="35" r="4" fill="#f59e0b" data-v-403a7b75></circle><circle cx="80" cy="35" r="4" fill="#22c55e" data-v-403a7b75></circle></svg></div><h3 data-v-403a7b75>等待分析</h3><p data-v-403a7b75>请在左侧输入合同内容<br data-v-403a7b75>开始AI智能审核</p>', 3)
            ])]))
          ])
        ])
      ]);
    };
  }
};
const review = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-403a7b75"]]);
export {
  review as default
};
