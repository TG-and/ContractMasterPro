# 低代码平台技术底座设计方案

## 1. 目标

将技术底座完全配置化，实现：
- **流程配置化** - 审批节点、网关条件、分支逻辑可通过界面配置
- **表单配置化** - 表单字段、验证规则、布局通过拖拽设计
- **权限配置化** - 角色、数据权限、菜单权限可视化配置
- **页面配置化** - 列表列、搜索条件、详情布局可配置

---

## 2. 模块拆分

```
contract-management-system/
│
├── [已完善] platform-security/          # 权限体系（数据权限、角色权限）
├── [待完善] platform-workflow/          # 流程引擎（网关条件、分支配置）
├── [待开发] platform-form/             # 表单设计器
├── [待开发] platform-page/             # 页面配置器（列表/详情）
├── [待开发] platform-dict/             # 数据字典
│
└── [业务模块]
    └── contract-app/                 # 合同管理（使用平台组件）
```

---

## 3. 流程引擎可配置化

### 3.1 当前问题
- 网关条件在 BPMN 里写死 `${approved == true/false}`
- 没有金额条件分支
- 流程走向无法通过界面配置

### 3.2 设计方案

#### 3.2.1 边缘条件配置

在 Vue Flow 设计器中，边缘支持条件表达式：

```javascript
// 边缘数据模型
{
  id: 'edge-1',
  source: 'gateway-1',
  target: 'approval-1',
  data: {
    conditionType: 'amount',  // amount | type | expression
    // 当 conditionType = amount 时
    amountOperator: 'gt',    // gt(>), lt(<), gte(>=), lte(<=), eq(=)
    amountValue: 100000,
    // 当 conditionType = expression 时
    expression: '${amount > 100000 && type == "PURCHASE"}'
  }
}
```

#### 3.2.2 BPMN 生成增强

```java
// VueFlowToBpmnConverter 增强
private String convertToSequenceFlow(Edge edge) {
    ConditionConfig condition = edge.getData();

    if (condition.getConditionType() == null) {
        // 无条件流
        return "<sequenceFlow id=\"{}\" sourceRef=\"{}\" targetRef=\"{}\"/>";
    }

    String conditionExpr = buildConditionExpression(condition);
    return String.format("""
        <sequenceFlow id="%s" sourceRef="%s" targetRef="%s">
            <conditionExpression xsi:type="tFormalExpression">%s</conditionExpression>
        </sequenceFlow>
        """,
        edge.getId(),
        edge.getSource(),
        edge.getTarget(),
        conditionExpr
    );
}

private String buildConditionExpression(ConditionConfig config) {
    if ("amount".equals(config.getConditionType())) {
        return String.format("${amount %s %d}",
            mapOperator(config.getAmountOperator()),
            config.getAmountValue());
    } else if ("expression".equals(config.getConditionType())) {
        return config.getExpression();
    }
    return "${approved == true}";
}
```

#### 3.2.3 流程变量配置

在 BusinessFlow 中配置流程需要的变量：

```json
{
  "businessKey": "CONTRACT_APPROVAL",
  "processDefinitionKey": "contractApproval",
  "processVariables": {
    "amount": {"type": "BigDecimal", "source": "contract.amount"},
    "type": {"type": "String", "source": "contract.type"},
    "initiator": {"type": "String", "source": "contract.creator"}
  }
}
```

---

## 4. 表单设计器

### 4.1 技术选型

集成 **vue-form-making** 或自研拖拽表单：

| 方案 | 优点 | 缺点 |
|-----|------|------|
| vue-form-making | 功能完善，开源 | UI 可能不符合需求 |
| 自研 | 完全可控 | 开发周期长 |
| form-generator | 轻量，易集成 | 功能较少 |

**推荐：自研轻量表单设计器**（基于现有组件）

### 4.2 表单字段类型

| 类型 | 说明 |
|-----|------|
| input | 单行文本 |
| textarea | 多行文本 |
| number | 数字输入 |
| select | 下拉选择 |
| radio | 单选 |
| checkbox | 多选 |
| date | 日期 |
| datetime | 日期时间 |
| file | 文件上传 |
| currency | 金额（带货币符号） |
| percentage | 百分比 |

### 4.3 表单配置数据结构

```javascript
{
  "formId": "contract-basic-info",
  "formName": "合同基本信息",
  "fields": [
    {
      "type": "input",
      "label": "合同名称",
      "field": "title",
      "rules": [{"required": true, "message": "请输入合同名称"}],
      "props": {"placeholder": "请输入", "maxLength": 200}
    },
    {
      "type": "currency",
      "label": "合同金额",
      "field": "amount",
      "rules": [{"required": true}, {"pattern": /^\d+$/, "message": "请输入数字"}],
      "props": {"precision": 2}
    },
    {
      "type": "select",
      "label": "合同类型",
      "field": "type",
      "options": [],  // 动态从数据字典加载
      "props": {"placeholder": "请选择"}
    }
  ],
  "layout": "horizontal",  // horizontal | vertical
  "labelWidth": 120
}
```

---

## 5. 页面配置器

### 5.1 列表配置

```javascript
{
  "tableId": "contract-list",
  "columns": [
    {
      "prop": "title",
      "label": "合同名称",
      "width": 200,
      "sortable": true,
      "fixed": false
    },
    {
      "prop": "amount",
      "label": "金额",
      "width": 150,
      "align": "right",
      "formatter": "currency"
    },
    {
      "prop": "status",
      "label": "状态",
      "width": 100,
      "tag": true,  // 显示为标签
      "options": [
        {"label": "草稿", "value": "draft", "type": "info"},
        {"label": "待审批", "value": "pending", "type": "warning"},
        {"label": "已通过", "value": "approved", "type": "success"}
      ]
    }
  ],
  "search": [
    {"field": "title", "label": "合同名称", "type": "input"},
    {"field": "type", "label": "合同类型", "type": "select", "options": []},
    {"field": "amount", "label": "金额", "type": "range"}
  ],
  "operations": [
    {"action": "view", "label": "查看", "icon": "View"},
    {"action": "edit", "label": "编辑", "icon": "Edit"},
    {"action": "delete", "label": "删除", "icon": "Delete"}
  ]
}
```

### 5.2 详情配置

```javascript
{
  "formId": "contract-detail",
  "sections": [
    {
      "title": "基本信息",
      "fields": ["title", "contractNo", "type", "amount"]
    },
    {
      "title": "合同内容",
      "fields": ["content"]
    },
    {
      "title": "附件",
      "fields": ["fileUrl"]
    }
  ]
}
```

---

## 6. 数据字典

### 6.1 数据结构

```sql
CREATE TABLE sys_dict_type (
    id BIGINT PRIMARY KEY,
    name VARCHAR(100),      -- 字典名称
    code VARCHAR(100),      -- 字典编码
    description VARCHAR(500),
    status INT DEFAULT 1,
    create_time DATETIME
);

CREATE TABLE sys_dict_data (
    id BIGINT PRIMARY KEY,
    dict_id BIGINT,         -- 关联 dict_type
    label VARCHAR(100),     -- 显示标签
    value VARCHAR(100),     -- 值
    sort INT DEFAULT 0,
    status INT DEFAULT 1
);
```

### 6.2 预置字典

| 字典编码 | 说明 |
|---------|------|
| contract_type | 合同类型 |
| contract_status | 合同状态 |
| approval_status | 审批状态 |
| currency | 货币 |
| yes_no | 是/否 |

---

## 7. 菜单动态配置

### 7.1 菜单配置数据模型

```sql
CREATE TABLE sys_menu (
    id BIGINT PRIMARY KEY,
    name VARCHAR(100),      -- 菜单名称
    parent_id BIGINT,        -- 父菜单
    path VARCHAR(200),      -- 路由路径
    component VARCHAR(200),  -- Vue 组件路径
    redirect VARCHAR(200),   -- 重定向
    icon VARCHAR(50),        -- 图标
    permission VARCHAR(100),-- 权限标识
    type INT,               -- 0=目录, 1=菜单, 2=按钮
    sort INT DEFAULT 0,
    visible INT DEFAULT 1,  -- 是否显示
    keep_alive INT DEFAULT 1,
    status INT DEFAULT 1
);
```

### 7.2 动态路由

前端根据用户菜单权限动态生成路由：

```javascript
// 路由生成
function generateRoutes(menus) {
  return menus.filter(menu => menu.type !== 2)
    .map(menu => ({
      path: menu.path,
      component: () => import(`@/${menu.component}`),
      meta: {
        title: menu.name,
        icon: menu.icon,
        permission: menu.permission
      }
    }));
}
```

---

## 8. 实施计划

### 阶段一：流程引擎可配置化（3天）

| 任务 | 说明 |
|-----|------|
| 1.1 | 边缘条件表达式 UI 配置 |
| 1.2 | BPMN 生成器支持金额条件 |
| 1.3 | 流程变量映射配置 |
| 1.4 | 测试金额条件分支 |

### 阶段二：表单设计器（3天）

| 任务 | 说明 |
|-----|------|
| 2.1 | 表单设计器组件开发 |
| 2.2 | 字段属性面板开发 |
| 2.3 | 表单配置存储 |
| 2.4 | 表单渲染器 |

### 阶段三：页面配置器（2天）

| 任务 | 说明 |
|-----|------|
| 3.1 | 列表配置器 |
| 3.2 | 搜索条件配置 |
| 3.3 | 操作按钮配置 |

### 阶段四：数据字典（1天）

| 任务 | 说明 |
|-----|------|
| 4.1 | 字典管理 CRUD |
| 4.2 | 字典数据 CRUD |
| 4.3 | 前端组件集成 |

---

## 9. 验收标准

- [ ] 流程设计器可配置金额条件分支
- [ ] 表单设计器可拖拽生成表单
- [ ] 列表可配置显示列和搜索条件
- [ ] 数据字典支持动态下拉
- [ ] 所有配置持久化到数据库
