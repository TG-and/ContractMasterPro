# AGENTS.md — ContractMasterPro

> 本文件是 dsh (DeepSeek Harness) 等 agent 在本仓库工作的首要指令。
> 若与其他说明冲突，以此文件为准。`CLAUDE.md` 中"必须使用 Agent Teams / superpowers"
> 等 Claude Code 专属流程**已废弃**，改用单 agent 直接实现。

## 1. 项目定位

**ContractMasterPro** — 企业级合同全生命周期管理系统（起草 → 审批 → 签署 → 归档）。
当前核心目标（2026-10 起）：把系统**底座化 / 平台化**——把「系统管理 + 权限 + 流程引擎 + 低代码配置(表单/列表/流程设计器) + 报表」
沉淀为可复用平台底座，合同业务作为**可插拔业务模块**挂在底座之上；同一底座将来可承载其他业务系统。

- 底座（技术底座，不得耦合合同业务）= `platform-common` / `platform-system` / `platform-security` / `platform-workflow` / `platform-report`
- 业务（可插拔）= `contract-application`（合同）
- 前端同理：`src/@platform/`（底座组件）与 `src/modules/@business/`（业务模块）

## 2. 技术栈

| 层 | 技术 |
|---|---|
| 后端 | Spring Boot 3.2 / Java 17 / Maven / Spring Security + JWT / Spring Data JPA / Flowable 6.8 |
| 数据库 | 开发 = H2 内存库；生产 = PostgreSQL |
| 前端 | Vue 3 + Vite + Pinia + Element Plus（部分页面 Ant Design Vue） |
| 工作流 | Flowable BPMN 6.8，前端 bpmn-js / Vue Flow 设计器 |

## 3. 常用命令

```bash
# 后端（Maven 多模块，聚合父 POM 在仓库根；端口 8080）
# 根目录执行，一次构建全部模块（platform-* + contract-application + backend）
mvn -q clean package -DskipTests     # 构建（在仓库根执行）
mvn -pl backend -am -DskipTests package   # 只构建 backend 及其依赖模块
java -jar backend/target/contract-management-1.0.0.jar   # 运行
mvn -pl backend spring-boot:run      # 运行（开发）
mvn test                             # 测试

# 模块：platform-common / platform-system / platform-security /
#       platform-workflow / platform-report / contract-application / backend
# 底座模块禁止依赖 contract-application。

# 前端 (端口 3005, /api 代理到 :8080)
cd frontend
npm install
npm run dev                          # 开发
npm run build                        # 生产构建（必须通过）
npm run test                         # vitest
npm run test:e2e                     # playwright

# 默认登录: admin / admin123
```

## 4. 架构与编码约定

- 后端分层：`controller → service → repository`，返回统一响应体；JWT 走 `Authorization: Bearer <token>`。
- 权限注解统一用 `资源:操作` 格式，如 `@RequiresPermissions("system:user:create")`；
  `SysRoleMenu.permissions` 必须存同一格式（历史 bug：存成 `view/edit` 导致永不匹配）。
- 用户-角色为多对多（`sys_user_role`）；角色含 `data_scope`（1 全部 / 2 本部门 / 3 本部门及子部门 / 4 仅本人 / 5 自定义）。
- 业务数据查询必须经数据权限过滤（`DataScopeCalculator`），不得直接 `findAll()` 返回全量。
- 流程统一走 `BusinessFlow`：`businessKey → processDefinitionKey → 流程实例`；BPMN 监听器类名必须真实存在。
- 前端 API 调用统一走 `src/api/` 或模块内 `api/`，用 `request` 封装。
- 提交前：后端 `mvn -q clean package -DskipTests` 通过；前端 `npm run build` 通过。

## 5. 工作方式（dsh）

- 一轮只做**一个内聚任务**，改完自测（编译/构建）后再结束。
- 改动尽量小而集中；不要顺手重构无关代码。
- 平台底座代码（`@platform` / `platform-*`）**禁止** import 合同业务代码；业务模块可依赖底座。
- 完成后在最终回复里列出：改了哪些文件、如何验证、遗留问题。

## 6. 已知遗留问题（优先修复）

1. 选择不同流程提交 API 路径错误：`/api/workflow/submit/{id}/with-process` 返回 "No static resource"。
2. 动态审批人未实现（当前审批人硬编码/按角色组，未按部门-职位找上级）。
3. `DataScopeInterceptor` 未注册 / JWT 未携带 `userId`，数据权限实际失效。
4. 权限代码格式不匹配（见 §4）。
