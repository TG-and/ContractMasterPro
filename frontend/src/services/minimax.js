/**
 * MiniMax API 服务
 * 用于调用MiniMax大模型进行AI分析
 */
import axios from 'axios'
import i18n from '@/i18n'

// 本地化翻译（服务层错误消息随当前语言）
const tr = (key, params) => i18n.global.t(key, params)

// MiniMax API 配置
// 请在环境变量中配置: VITE_MINIMAX_API_KEY
const MINI_MAX_CONFIG = {
  // MiniMax模型配置
  getModel() {
    return {
      baseURL: 'https://api.minimax.chat/v1',
      model: 'MiniMax-M2.5'
    }
  },
  // 从环境变量或配置中获取API Key
  get apiKey() {
    return import.meta.env.VITE_MINIMAX_API_KEY || ''
  }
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
        const result = await mammoth.extractRawText({ arrayBuffer })
        resolve(result.value)
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

/**
 * 调用MiniMax API进行文本分析
 * @param {string} text - 要分析的文本
 * @param {string} prompt - 分析提示词
 * @returns {Promise<string>} - AI返回的分析结果
 */
export async function callMiniMax(text, prompt) {
  if (!MINI_MAX_CONFIG.apiKey) {
    throw new Error(tr('ai.errors.minimaxApiKey'))
  }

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
    const config = MINI_MAX_CONFIG.getModel()
    const response = await axios.post(
      `${config.baseURL}/text/chatcompletion_v2`,
      {
        model: config.model,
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
          'Authorization': `Bearer ${MINI_MAX_CONFIG.apiKey}`
        },
        timeout: 60000
      }
    )

    console.log('MiniMax API Response:', response.data)

    if (response.data?.choices?.[0]?.message?.content) {
      return response.data.choices[0].message.content
    }

    if (response.data?.base_resp?.status_code) {
      throw new Error(tr('ai.errors.apiError', { message: response.data.base_resp.status_msg || tr('ai.errors.unknownError') }))
    }

    throw new Error(tr('ai.errors.invalidResponse'))
  } catch (error) {
    console.error('MiniMax API调用失败:', error.response?.data || error.message)

    // 提供更详细的错误信息
    if (error.response?.data?.base_resp?.status_msg) {
      throw new Error(tr('ai.errors.apiError', { message: error.response.data.base_resp.status_msg }))
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error(tr('ai.errors.timeout'))
    }
    throw new Error(error.message || tr('ai.errors.callFailed'))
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
 * @param {File} params.file - Word文件（可选）
 * @param {string} params.contractType - 合同类型
 * @returns {Promise<Object>} - 审核结果
 */
export async function reviewContractWithAI({ text, file, contractType }) {
  let contractText = text

  // 如果提供了Word文件，提取文本
  if (file) {
    contractText = await readWordFile(file)
  }

  if (!contractText || contractText.trim().length === 0) {
    throw new Error(tr('ai.errors.emptyContent'))
  }

  // 构建提示词
  const contractTypeHint = contractType ? `合同类型：${contractType}` : ''
  const prompt = `请对以下合同进行全面的法律风险审核。${contractTypeHint}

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
  const result = await callMiniMax(contractText, prompt)

  // 解析结果
  return parseAIReviewResult(result)
}
