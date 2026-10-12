// zh-CN - ai
export default {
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
}
