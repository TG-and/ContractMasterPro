/**
 * DeepSeek API 服务
 * 用于调用DeepSeek大模型进行AI分析
 */
import axios from 'axios'

// DeepSeek API 配置
const DEEPSEEK_CONFIG = {
  baseURL: 'https://api.deepseek.com/v1',
  model: 'deepseek-chat'
}

/**
 * 读取Word文件内容
 * @param {File} file - Word文件
 * @returns {Promise<string>} - 提取的文本内容
 */
export async function readWordFile(file) {
  const mammoth = await import('mammoth')
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target.result

        let fullText = ''

        // 1. 尝试提取纯文本
        try {
          const textResult = await mammoth.extractRawText({ arrayBuffer })
          fullText = textResult.value || ''
        } catch (textError) {
          console.warn('文本提取失败:', textError)
        }

        // 2. 如果文本为空或很短，尝试提取图片进行OCR
        if (!fullText || fullText.trim().length < 50) {
          console.log('文本内容较少，尝试提取图片进行OCR...')
          try {
            const images = await extractImagesFromWord(arrayBuffer)
            if (images.length > 0) {
              console.log(`发现 ${images.length} 张图片，开始OCR识别...`)
              const ocrText = await recognizeImagesWithOCR(images)
              if (ocrText && ocrText.trim().length > 0) {
                fullText = ocrText
                console.log('OCR识别完成')
              }
            } else {
              console.log('未发现图片')
            }
          } catch (ocrError) {
            console.warn('图片OCR识别失败:', ocrError)
          }
        } else {
          // 3. 如果有文本，也尝试提取图片追加（对于图片形式的合同）
          try {
            console.log('开始提取Word中的图片...')
            const images = await extractImagesFromWord(arrayBuffer)
            if (images.length > 0) {
              console.log(`发现 ${images.length} 张图片，尝试OCR识别...`)
              const ocrText = await recognizeImagesWithOCR(images)
              if (ocrText && ocrText.trim().length > 0) {
                fullText += '\n\n===== 图片OCR识别结果 =====\n\n' + ocrText
                console.log('图片OCR识别完成')
              }
            }
          } catch (ocrError) {
            console.warn('图片OCR识别失败:', ocrError)
          }
        }

        resolve(fullText)
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

/**
 * 从Word文档中提取图片
 * @param {ArrayBuffer} arrayBuffer - Word文件的ArrayBuffer
 * @returns {Promise<Array>} - 图片数据数组
 */
async function extractImagesFromWord(arrayBuffer) {
  const PizZip = (await import('pizzip')).default
  const zip = new PizZip(arrayBuffer)

  const images = []
  const imageExtensions = ['png', 'jpeg', 'jpg', 'gif', 'bmp']

  // 获取所有文件列表
  const files = zip.file(/.*/)
  if (!files || files.length === 0) {
    return images
  }

  // 遍历zip中的所有文件
  for (const zipEntry of files) {
    const relativePath = zipEntry.name
    if (!relativePath) continue

    const ext = relativePath.split('.').pop().toLowerCase()
    if (imageExtensions.includes(ext)) {
      // 检查是否在media目录下（Word图片通常在这里）
      if (relativePath.includes('word/media') || relativePath.includes('media/')) {
        try {
          const content = zipEntry.asUint8Array()
          // 转换为base64
          const base64 = uint8ArrayToBase64(content)
          const mimeType = getMimeType(ext)
          images.push({
            data: base64,
            mimeType: mimeType,
            name: relativePath
          })
        } catch (e) {
          console.warn('读取图片失败:', relativePath, e)
        }
      }
    }
  }

  return images
}

/**
 * 使用Tesseract.js对图片进行OCR识别
 * @param {Array} images - 图片数组
 * @returns {Promise<string>} - 识别出的文字
 */
async function recognizeImagesWithOCR(images) {
  // tesseract.js v6 只导出 createWorker，已不再提供顶层 recognize，
  // 因此改为复用一个 worker，顺带避免每张图重复初始化
  const { createWorker } = await import('tesseract.js')

  let allText = ''
  let worker = null

  try {
    worker = await createWorker('chi_sim+eng', 1, {
      logger: m => {
        if (m && m.status === 'recognizing text') {
          console.log(`OCR进度: ${Math.round((m.progress || 0) * 100)}%`)
        }
      }
    })

    for (let i = 0; i < images.length; i++) {
      const img = images[i]
      console.log(`识别图片 ${i + 1}/${images.length}...`)

      try {
        // 创建图片URL
        const imageUrl = `data:${img.mimeType};base64,${img.data}`

        const { data } = await worker.recognize(imageUrl)
        const text = (data && data.text ? data.text : '').trim()
        if (text) {
          allText += `[图片${i + 1}识别结果]\n${text}\n\n`
        }
      } catch (error) {
        console.warn(`图片${i + 1} OCR识别失败:`, error)
      }
    }
  } finally {
    if (worker) {
      try {
        await worker.terminate()
      } catch (e) {
        // 忽略销毁异常
      }
    }
  }

  return allText
}

/**
 * Uint8Array转Base64
 */
function uint8ArrayToBase64(uint8Array) {
  let binary = ''
  const len = uint8Array.byteLength
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(uint8Array[i])
  }
  return btoa(binary)
}

/**
 * 根据文件扩展名获取MIME类型
 */
function getMimeType(ext) {
  const mimeTypes = {
    png: 'image/png',
    jpeg: 'image/jpeg',
    jpg: 'image/jpeg',
    gif: 'image/gif',
    bmp: 'image/bmp'
  }
  return mimeTypes[ext] || 'image/png'
}

/**
 * 读取PDF文件内容
 * @param {File} file - PDF文件
 * @returns {Promise<string>} - 提取的文本内容
 */
export async function readPdfFile(file) {
  try {
    const pdfjsLib = await import('pdfjs-dist')
    // 设置worker
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.mjs',
      import.meta.url
    ).toString()

    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

    let fullText = ''
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items.map(item => item.str).join(' ')
      fullText += pageText + '\n'
    }

    return fullText
  } catch (error) {
    console.error('PDF解析失败:', error)
    throw new Error('PDF文件解析失败: ' + error.message)
  }
}

/**
 * 调用DeepSeek API进行文本分析
 * @param {string} text - 要分析的文本
 * @param {string} prompt - 分析提示词
 * @returns {Promise<string>} - AI返回的分析结果
 */
export async function callDeepSeek(text, prompt) {
  console.log('callDeepSeek 被调用')
  console.log('文本长度:', text?.length)
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY

  if (!apiKey) {
    throw new Error('请配置 DeepSeek API Key (环境变量: VITE_DEEPSEEK_API_KEY)')
  }

  console.log('API Key 存在:', !!apiKey)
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
}`

  const userMessage = `${prompt}

请分析以下合同内容：

${text}`

  try {
    const response = await axios.post(
      `${DEEPSEEK_CONFIG.baseURL}/chat/completions`,
      {
        model: DEEPSEEK_CONFIG.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 4096
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        timeout: 120000
      }
    )

    console.log('DeepSeek API Response:', response.data)

    if (response.data?.choices?.[0]?.message?.content) {
      return response.data.choices[0].message.content
    }

    if (response.data?.error) {
      throw new Error(`API错误: ${response.data.error.message}`)
    }

    throw new Error('API返回格式异常')
  } catch (error) {
    console.error('DeepSeek API调用失败:', error.response?.data || error.message)

    if (error.response?.data?.error?.message) {
      throw new Error(`API错误: ${error.response.data.error.message}`)
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('API请求超时，请检查网络连接')
    }
    throw new Error(error.message || 'API调用失败')
  }
}

/**
 * 解析AI返回的JSON结果
 * @param {string} content - AI返回的内容
 * @returns {Object} - 解析后的JSON对象
 */
export function parseAIReviewResult(content) {
  try {
    // 尝试提取JSON部分（可能有markdown标记）
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return JSON.parse(content)
  } catch (error) {
    console.error('解析AI返回结果失败:', error)
    // 返回默认结果
    return {
      riskLevel: 'medium',
      issues: [],
      suggestions: 'AI返回格式解析失败，请查看原始结果'
    }
  }
}

/**
 * 合同审核主函数
 * @param {Object} params - 审核参数
 * @param {string} params.text - 合同文本内容
 * @param {File} params.file - Word或PDF文件（可选）
 * @param {string} params.contractType - 合同类型
 * @param {string} params.focusPoints - 重点关注点
 * @returns {Promise<Object>} - 审核结果
 */
export async function reviewContractWithAI({ text, file, contractType, focusPoints }) {
  let contractText = text

  // 如果提供了文件，提取文本
  if (file) {
    const fileName = file.name.toLowerCase()
    if (fileName.endsWith('.pdf')) {
      contractText = await readPdfFile(file)
    } else if (fileName.endsWith('.docx') || fileName.endsWith('.doc')) {
      contractText = await readWordFile(file)
    } else {
      throw new Error('不支持的文件格式')
    }
  }

  if (!contractText || contractText.trim().length === 0) {
    throw new Error('合同内容不能为空')
  }

  console.log('合同文本长度:', contractText.length)

  // 如果文本过长，截断它（DeepSeek对输入有限制）
  const MAX_TEXT_LENGTH = 8000
  if (contractText.length > MAX_TEXT_LENGTH) {
    contractText = contractText.substring(0, MAX_TEXT_LENGTH) + '\n\n[内容已截断...]'
    console.log('文本已截断到:', contractText.length)
  }

  console.log('合同文本前100字:', contractText.substring(0, 100))

  // 构建提示词
  const contractTypeHint = contractType ? `合同类型：${contractType}` : ''
  const focusPointsHint = focusPoints ? `用户重点关注：${focusPoints}` : ''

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
8. 合同变更和终止条件`

  // 调用API
  const result = await callDeepSeek(contractText, prompt)

  // 解析结果
  return parseAIReviewResult(result)
}

/**
 * 生成带AI批注的Word文档（在原Word文件中添加真正的批注）
 * @param {Object} params - 参数
 * @param {File} params.originalFile - 原始Word文件
 * @param {string} params.originalText - 原始文本内容
 * @param {Object} params.reviewResult - AI审核结果
 * @returns {Promise<Blob>} - 带批注的Word文档
 */
export async function generateWordWithComments({ originalFile, originalText, reviewResult }) {
  const PizZip = (await import('pizzip')).default
  const { Docxtemplater } = await import('docxtemplater')

  // 读取原始文件
  const arrayBuffer = await originalFile.arrayBuffer()

  // 使用pizzip加载
  const zip = new PizZip(arrayBuffer)

  // 创建docxtemplater实例
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true
  })

  // 获取文档XML
  const docXml = zip.file('word/document.xml')?.asText() || ''

  // 生成批注内容
  const comments = reviewResult.issues || []
  const commentTexts = comments.map((issue, idx) => {
    return `[AI审核-${idx + 1}] ${issue.title}\n问题: ${issue.description}\n建议: ${issue.suggestion}`
  }).join('\n\n')

  // 构建批注XML
  const commentsXml = generateCommentsXml(reviewResult)

  // 添加或更新comments.xml
  if (zip.file('word/comments.xml')) {
    zip.remove('word/comments.xml')
  }
  zip.file('word/comments.xml', commentsXml)

  // 添加commentsExtended.xml（Word批注扩展数据）
  const commentsExtendedXml = generateCommentsExtendedXml(comments.length)
  if (zip.file('word/commentsExtended.xml')) {
    zip.remove('word/commentsExtended.xml')
  }
  zip.file('word/commentsExtended.xml', commentsExtendedXml)

  // 在文档中添加批注引用
  let modifiedDocXml = docXml

  // 在文档末尾添加批注引用标记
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
    `).join('')}
  `

  // 在最后一个段落后插入批注区域
  modifiedDocXml = modifiedDocXml.replace('</w:body>', commentRefSection + '</w:body>')

  // 更新document.xml
  zip.remove('word/document.xml')
  zip.file('word/document.xml', modifiedDocXml)

  // 生成最终的Blob
  const out = zip.generate({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  })

  return out
}

/**
 * 生成Word批注XML
 */
function generateCommentsXml(reviewResult) {
  const issues = reviewResult.issues || []
  const date = new Date().toISOString()

  let comments = ''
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
          <w:t>风险等级: ${issue.severity === 'high' ? '高' : issue.severity === 'medium' ? '中' : '低'}</w:t>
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
    `
  })

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:comments xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${comments}
</w:comments>`
}

/**
 * 生成Word批注扩展XML
 */
function generateCommentsExtendedXml(count) {
  let items = ''
  for (let i = 0; i < count; i++) {
    items += `
    <r:commentExt xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="${i}" w:idx="${i}">
      <w:rsids xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:rsidR>00000000</w:rsidR>
        <w:rsidRPr>00000000</w:rsidRPr>
      </w:rsids>
    </r:commentExt>
    `
  }

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<r:commentsExt xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  ${items}
</r:commentsExt>`
}

/**
 * 下载Word文档
 * @param {Blob} blob - 文档Blob
 * @param {string} filename - 文件名
 */
export function downloadWord(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
