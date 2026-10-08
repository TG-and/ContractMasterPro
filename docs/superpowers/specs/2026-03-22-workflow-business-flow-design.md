# 业务流程配置与设计器属性面板 - 设计规格

**日期**: 2026-03-22
**版本**: v1.0

---

## 1. 概述

### 1.1 背景

当前系统存在以下问题：
1. BPMN 设计器属性面板在点击节点后不显示任何内容
2. 业务流程配置没有入口，用户无法将业务类型关联到具体的流程定义

### 1.2 目标

1. 修复 BPMN 设计器属性面板，使其能正确显示选中节点的属性
2. 在工作流管理页面添加"业务流程配置"作为第一个 Tab
3. 实现业务类型与 Flowable 流程定义的关联配置

---

## 2. 技术方案

### 2.1 问题根因

**属性面板不显示的原因：**
- bpmn-js 版本为 18.13.1（新版本）
- 事件监听器 `selection.changed` 的 API 发生了变化
- 旧版本直接调用 `modeler.get('selection')`，新版本需要从事件参数获取

**修复方案：**
```javascript
// 旧写法 (bpmn-js < 18)
modeler.on('selection.changed', () => {
  const selection = modeler.get('selection')
  const element = selection[0]
})

// 新写法 (bpmn-js >= 18)
modeler.on('selection.changed', (event) => {
  const element = event.selection[0]
})
```

### 2.2 业务流程配置 Tab

**文件修改：** `frontend/src/modules/workflow/views/manage.vue`

**Tab 顺序调整：**
1. 业务流程配置（新增）
2. 流程定义
3. 流程实例
4. 我的任务
5. 流程监控
6. 历史记录

---

## 3. 功能详细设计

### 3.1 业务流程配置 Tab

#### 3.1.1 页面布局

```
┌─────────────────────────────────────────────────────────────────┐
│ 业务流程配置                                            [+ 新增业务] │
├─────────────────────────────────────────────────────────────────┤
│ 说明：在此配置系统中各业务类型对应的审批流程。当业务触发审批时，      │
│       系统将根据此配置自动选择对应的流程模板。                       │
├─────────────────────────────────────────────────────────────────┤
│  业务标识  │  业务名称  │  关联流程  │ 状态  │  操作             │
├─────────────────────────────────────────────────────────────────┤
│ contract   │ 合同审批   │ 合同审批V1 │ 启用  │ [编辑] [禁用]     │
│ _approval  │            │            │       │                  │
├─────────────────────────────────────────────────────────────────┤
│ contract   │ 合同模板   │ 未配置     │ 禁用  │ [编辑] [启用]     │
│ _template  │ 审批       │            │       │                  │
├─────────────────────────────────────────────────────────────────┤
│ ...                                                            │
└─────────────────────────────────────────────────────────────────┘
```

#### 3.1.2 数据结构

**BusinessFlow 实体：**
```java
@Entity
public class BusinessFlow {
    Long id;
    String businessKey;      // 唯一标识，如 "contract_approval"
    String businessName;     // 显示名称，如 "合同审批"
    String description;      // 描述
    String processDefinitionId;  // 关联的流程定义ID
    String processDefinitionName; // 流程定义名称
    Integer processDefinitionVersion; // 流程版本
    String processVariables;  // JSON格式的流程变量
    Integer status;          // 0=禁用, 1=启用
    LocalDateTime createdAt;
    LocalDateTime updatedAt;
}
```

#### 3.1.3 预置业务类型

| businessKey | businessName | description |
|-------------|--------------|-------------|
| contract_approval | 合同审批 | 合同签订前的审批流程 |
| contract_template_approval | 合同模板审批 | 合同模板的审批流程 |
| contract_renewal_approval | 合同续签审批 | 合同到期续签的审批流程 |
| contract_termination_approval | 合同终止审批 | 合同提前终止的审批流程 |

#### 3.1.4 功能清单

1. **列表展示** - 显示所有业务类型配置
2. **新增业务** - 弹窗选择流程定义进行关联
3. **编辑业务** - 修改关联的流程定义
4. **启用/禁用** - 切换业务配置状态
5. **删除业务** - 删除业务配置
6. **初始化常用业务** - 一键添加预置业务类型

### 3.2 业务流程与审批流关联机制

#### 3.2.1 关联流程

**API 端点：**
- `GET /api/business-flow` - 获取所有业务配置
- `POST /api/business-flow` - 创建业务配置
- `PUT /api/business-flow/{id}` - 更新业务配置
- `DELETE /api/business-flow/{id}` - 删除业务配置
- `PUT /api/business-flow/{id}/status` - 启用/禁用

#### 3.2.2 启动审批流程时查找对应流程

```java
public String findProcessDefinitionKeyByBusinessKey(String businessKey) {
    BusinessFlow bf = businessFlowRepository.findByBusinessKeyAndStatus(businessKey, 1);
    if (bf == null) {
        throw new RuntimeException("未找到业务类型对应的流程配置: " + businessKey);
    }
    return bf.getProcessDefinitionId();
}
```

### 3.3 BPMN 设计器属性面板（已修复）

#### 3.3.1 修复的问题

事件监听器签名已更新为 bpmn-js 18.x 兼容写法。

#### 3.3.2 userTask 节点属性

| 属性 | 说明 | UI组件 |
|------|------|--------|
| id | 节点ID | el-input (disabled) |
| name | 节点名称 | el-input |
| assignee | 指定审批人 | el-select (单选用户) |
| candidateUsers | 候选用户 | el-select (多选用户) |
| candidateGroups | 候选角色 | el-select (多选角色) |
| documentation | 文档说明 | el-input (textarea) |

---

## 4. 文件变更清单

### 4.1 前端

| 文件 | 变更类型 | 说明 |
|------|----------|------|
| `frontend/src/modules/workflow/views/manage.vue` | 修改 | 添加业务流程配置 Tab |
| `frontend/src/modules/workflow/views/bpmn-designer.vue` | 修复 | 修复 selection.changed 事件处理 |

### 4.2 后端

| 文件 | 变更类型 | 说明 |
|------|----------|------|
| `backend/src/.../entity/BusinessFlow.java` | 已存在 | 业务流实体 |
| `backend/src/.../repository/BusinessFlowRepository.java` | 已存在 | 数据访问层 |
| `backend/src/.../service/BusinessFlowService.java` | 已存在 | 业务服务 |
| `backend/src/.../controller/BusinessFlowController.java` | 已存在 | REST API |

---

## 5. API 接口设计

### 5.1 业务流程配置 API

#### GET /api/business-flow
获取所有业务配置

**响应：**
```json
[
  {
    "id": 1,
    "businessKey": "contract_approval",
    "businessName": "合同审批",
    "description": "合同签订前的审批流程",
    "processDefinitionId": "ContractApproval:1",
    "processDefinitionName": "合同审批流程",
    "processDefinitionVersion": 1,
    "status": 1,
    "createdAt": "2026-03-22T10:00:00",
    "updatedAt": "2026-03-22T10:00:00"
  }
]
```

#### POST /api/business-flow
创建业务配置

**请求：**
```json
{
  "businessKey": "contract_approval",
  "businessName": "合同审批",
  "description": "合同签订前的审批流程",
  "processDefinitionId": "ContractApproval:1",
  "status": 1
}
```

#### PUT /api/business-flow/{id}
更新业务配置

#### PUT /api/business-flow/{id}/status
启用/禁用业务配置

**请求：**
```json
{
  "status": 0
}
```

---

## 6. 测试计划

### 6.1 属性面板测试

1. 打开流程设计器
2. 点击空白处 → 属性面板应显示空状态提示
3. 点击开始事件 → 应显示开始事件属性
4. 点击用户任务 → 应显示用户任务属性，包含审批人选择框
5. 修改属性后点击"应用修改" → 应保存成功

### 6.2 业务流程配置测试

1. 进入工作流管理页面
2. 默认显示"业务流程配置" Tab
3. 点击"初始化常用业务" → 应添加预置业务类型
4. 点击某行业务的"编辑" → 弹出流程选择框
5. 选择流程定义后保存 → 应更新关联的流程
6. 启用/禁用业务配置 → 状态应正确切换

---

## 7. 验收标准

1. ✅ BPMN 设计器点击节点后，属性面板正确显示节点属性
2. ✅ userTask 节点可以设置审批人（指定审批人、候选用户、候选角色）
3. ✅ 工作流管理页面第一个 Tab 为"业务流程配置"
4. ✅ 可以新增、编辑、删除业务配置
5. ✅ 可以将业务类型关联到具体的流程定义
6. ✅ 可以启用/禁用业务配置
7. ✅ "初始化常用业务"按钮可以一键添加预置业务类型

---

**编写日期**: 2026-03-22
**状态**: 待实现
