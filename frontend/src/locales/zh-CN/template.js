// zh-CN - template
export default {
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
      "deleteConfirm": "确定删除模板\"{name}\"吗？",
      "useConfirm": "确定使用\"{name}\"创建合同吗？",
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
}
