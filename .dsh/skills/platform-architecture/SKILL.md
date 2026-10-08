---
name: platform-architecture
description: ContractMasterPro 平台底座化的架构与编码铁律（分层、权限、数据范围、工作流、构建）。改任何后端/前端代码前先加载。
whenToUse: 修改 ContractMasterPro 的后端或前端代码之前。
---

# 平台底座化规则 — ContractMasterPro

## 总目标
把「系统管理 + 权限 + 流程引擎 + 低代码配置(表单/列表/流程设计器) + 报表」沉淀为**可复用底座**；
合同业务作为**可插拔业务模块**。同一底座将来要能承载别的业务系统（订单、供应商…）。

## 分层（铁律）
- 底座，**不得依赖合同业务**：`platform-common` / `platform-system` / `platform-security` / `platform-workflow` / `platform-report`
- 业务，**可依赖底座**：`contract-application`
- 前端：`src/@platform/**` 为底座组件，`src/modules/**` 为业务模块

**底座代码里出现 `contract` 字样 = bug。** 底座要泛化（用 `businessKey`、`entityType` 等抽象，
不要写死 contractId）。

## 权限
- 权限码统一 **`资源:操作`** 格式，如 `system:role:create`、`contract:approve`。
  禁止 `view` / `edit` / `add` 这类裸动作（历史 bug：与 `@RequiresPermissions` 永不匹配）。
- 判定以 `sys_menu.permission` 为权威来源；`sys_role_menu.permissions` 只存合法 `资源:操作`。
- 用户↔角色**多对多**(`sys_user_role`)。
- 角色数据范围 `data_scope`：1=全部 / 2=本部门 / 3=本部门及子部门 / 4=仅本人 / 5=自定义。
  多角色取**最宽松**：优先级 `1 > 3 > 2/5 > 4`。
- **任何业务列表/统计查询都必须经数据权限过滤**，禁止裸 `findAll()` 返回全量。

## 工作流（只有一条路径）
`BusinessFlow(businessKey → processDefinitionKey)` → Flowable 流程实例。
- 不要再引入自定义 `Workflow` 实体/服务；已被删除的
  `Workflow` / `WorkflowService` / `WorkflowController` / `ContractTypeWorkflowMapping` **不要恢复**。
- BPMN 里引用的监听器/delegate bean 名必须真实存在于 Spring 容器，否则部署即报错。
- 流程结束**只在一处**更新业务状态（`ProcessEndListener`），禁止多处重复更新。

## 构建
- 后端：`cd backend && mvn -q clean package -DskipTests`
- 前端：`cd frontend && npm run build`（先读 `build-verify` skill 的环境注意）
