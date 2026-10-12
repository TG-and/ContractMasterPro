// zh-CN - ai.errors（AI 服务错误消息，按语言返回）
export default {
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
}
