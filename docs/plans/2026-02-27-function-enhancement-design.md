# 合同管理系统功能增强设计文档

**日期**: 2026-02-27
**版本**: v1.0

---

## 1. 项目概述

在现有合同管理系统基础上，增加权限管理、审批流程引擎、AI审核增强三大核心功能模块。

---

## 2. 模块设计

### 2.1 权限管理系统

#### 数据结构

```
SysRole (角色表)
- id: Long
- name: String 角色名称
- code: String 角色编码(如: admin, legal, business)
- description: String 描述
- status: Integer 状态(0禁用/1启用)
- createdAt: DateTime
- updatedAt: DateTime

SysMenu (菜单表)
- id: Long
- parentId: Long 父菜单ID
- name: String 菜单名称
- path: String 路由路径
- icon: String 图标
- sort: Integer 排序
- type: String 类型(page/button)
- permission: String 权限标识

SysPermission (权限表)
- id: Long
- menuId: Long 菜单ID
- name: String 权限名称
- code: String 权限编码(view/add/edit/delete/export)
- type: String 权限类型

SysRoleMenu (角色菜单关联)
- id: Long
- roleId: Long
- menuId: Long
- permissions: JSON 权限数组["view","edit","delete"]

SysUserRole (用户角色关联)
- id: Long
- userId: Long
- roleId: Long
```

#### 前端组件

1. **角色管理页面** (`/system/roles`)
   - 角色列表（表格）
   - 新增/编辑角色弹窗
   - 分配菜单权限（树形选择）

2. **菜单管理页面** (`/system/menus`)
   - 菜单树形列表
   - 新增/编辑菜单
   - 配置按钮权限

3. **权限矩阵页面** (`/system/permissions`)
   - 角色 × 菜单 × 操作 矩阵表格
   - 批量修改权限

#### 权限控制实现

- **路由守卫**：根据用户角色过滤可访问菜单
- **按钮级控制**：v-permission指令控制按钮显隐
- **API级控制**：后端注解@RequiresPermissions

---

### 2.2 审批流程引擎

#### 数据结构

```
Workflow (流程定义)
- id: Long
- name: String 流程名称
- description: String 描述
- nodes: JSON 节点配置[{id, name, type, approvers, condition}]
- edges: JSON 连线配置[{source, target, condition}]
- status: Integer 状态
- createdAt: DateTime

WorkflowInstance (流程实例)
- id: Long
- workflowId: Long 流程定义ID
- contractId: Long 合同ID
- status: String running/completed/rejected
- currentNodeId: String 当前节点
- startUserId: Long 发起人
- startTime: DateTime
- endTime: DateTime

ApprovalTask (审批任务)
- id: Long
- instanceId: Long 流程实例ID
- nodeId: String 节点ID
- assigneeId: Long 审批人ID
- type: String approve(审批)/sign(会签)/or(或签)
- status: String pending/completed/transferred
- comment: String 审批意见
- action: String approve/reject/transfer
- createdAt: DateTime
- completedAt: DateTime
```

#### 流程设计器

- **左侧组件栏**：审批节点、会签节点、或签节点、路由节点、条件节点、结束节点
- **中间画布**：拖拽式流程配置，支持节点连线
- **右侧属性栏**：节点属性配置（审批人、条件、抄送等）

#### 审批类型支持

- **普通审批**：单人顺序审批
- **会签**：多人同时审批，全部通过才通过
- **或签**：多人中任意一人通过即可
- **转审**：审批人可转给其他人代为审批

---

### 2.3 AI审核增强

#### 数据结构

```
AIReviewRecord (审核记录)
- id: Long
- contractId: Long 合同ID(可选)
- reviewerId: Long 审核人ID
- focusPoints: String 用户输入的关注点
- result: JSON AI审核结果
- fileUrl: String 生成的Word文件URL
- createdAt: DateTime
```

#### 功能设计

**审核关注点输入：**
- 在审核界面增加"重点关注"文本输入框
- 提示：请输入您希望AI重点关注的方面，用逗号分隔
- 传给AI作为prompt的一部分

**审核历史：**
- **独立页面** (`/ai/history`)：
  - 列表展示所有审核记录
  - 支持筛选：日期范围、合同、审核人
  - 支持查看详情和下载Word报告
- **合同详情页**：
  - 显示该合同的所有审核历史
  - 卡片形式展示审核结果概览

**Word批注报告：**
- 使用docxtemplater加载原Word模板
- 保留原文档所有样式、字体、格式
- 在文档末尾添加审核结果（不影响原格式）
- 生成新文件供下载

---

## 3. 实现顺序

| Phase | 模块 | 优先级 |
|-------|------|--------|
| 1 | 权限管理（角色、菜单、权限） | P0 |
| 2 | 审批流程引擎（流程设计器、基础审批） | P0 |
| 3 | 审批流程与会签/或签/转审 | P1 |
| 4 | AI审核增强（关注点、历史） | P1 |
| 5 | 合同挂接审批流程 | P2 |

---

## 4. 技术选型

| 功能 | 技术方案 |
|------|----------|
| 前端流程设计 | Vue Flow / Bpmn.js |
| Word处理 | docxtemplater + pizzip |
| AI调用 | DeepSeek API |
| 后端流程引擎 | Flowable / 自研 |

---

## 5. 验收标准

1. 角色可配置菜单级权限，权限精确到按钮级
2. 可视化配置审批流程，支持会签/或签/转审
3. AI审核时可输入关注点，审核结果可追溯
4. 审核历史在独立页面和合同详情页均可查看
5. Word报告保持原文档格式

---

## 6. 实际实现补充

### 6.1 BPMN流程设计器实现

**技术栈**：bpmn-js v15.x

**功能特性**：
- 拖拽式流程设计
- 支持开始事件、结束事件、用户任务、排他网关、并行网关
- 属性面板实时编辑
- 快速模板功能：
  - 一级审批：开始 → 审批节点 → 结束
  - 二级审批：开始 → 部门审批 → 总经理审批 → 结束
  - 三级审批：开始 → 部门审批 → 法务审批 → 总经理审批 → 结束
- XML导入导出

**核心文件**：
- `frontend/src/modules/workflow/views/bpmn-designer.vue`

### 6.2 业务流配置实现

**功能**：将业务类型映射到具体的流程定义

**数据模型**：
```
BusinessFlow
- id: Long
- businessKey: String (唯一，如：contract_approval)
- businessName: String (如：合同审批流程)
- description: String
- processDefinitionId: String (Flowable流程定义ID)
- processDefinitionName: String
- processDefinitionVersion: Integer
- processVariables: JSON (流程变量配置)
- status: Integer (0禁用/1启用)
- createdAt: DateTime
- updatedAt: DateTime
```

**API端点**：
- `GET /api/business-flow` - 获取所有配置
- `POST /api/business-flow` - 创建配置
- `PUT /api/business-flow/{id}` - 更新配置
- `DELETE /api/business-flow/{id}` - 删除配置
- `PUT /api/business-flow/{id}/status` - 启用/禁用

**前端页面**：
- 列表页：显示所有业务流配置，支持启用/禁用
- 编辑弹窗：配置业务标识、名称、关联流程

### 6.3 工作流API

**核心端点**：
- `GET /api/workflow/process-definitions` - 获取流程定义列表
- `GET /api/workflow/instances` - 获取流程实例列表
- `GET /api/workflow/tasks` - 获取任务列表
- `POST /api/workflow/tasks/{taskId}/complete` - 完成任务
- `POST /api/workflow/convert-and-deploy` - 部署BPMN XML

---

**文档版本**：v1.1
**更新日期**：2026-03-22
