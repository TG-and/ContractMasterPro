# AGENTS.md — ContractMasterPro

> 本文件是 dsh (DeepSeek Harness) 等 agent 在本仓库工作的首要指令。
> 若与其他说明冲突，以此文件为准。`CLAUDE.md` 中"必须使用 Agent Teams / superpowers"
> 等 Claude Code 专属流程**已废弃**，改用单 agent 直接实现。

## 1. 项目定位与当前目标

**ContractMasterPro** — 面向**全球化**的企业合同全生命周期平台（起草 → 审批 → 签署 → 履约/里程碑 → 归档）。

两层目标：
1. **平台化 / 底座化**：把「系统管理 + 权限 + 流程引擎 + 低代码配置(表单/列表/流程设计器) + 报表 + 系统设置」
   沉淀为可复用底座，合同业务作为可插拔模块挂在其上，同一底座将来可承载其他业务系统。
2. **全球化**：多语言（zh-CN / en-US 起步，语言包可扩展）、多币种、多时区、本地化日期/数字/金额格式、多区域合规可配置项。

**当前阶段（2026-10）**：按最佳实践全面优化 —— 功能点、系统设置、平台化、**可配置性**、UI/用户交互、组件现代化；
并以完整测试（数据 + 流程 + e2e）验证后交付。

- 底座（技术底座，不得耦合合同业务）= `platform-common` / `platform-system` / `platform-security` / `platform-workflow` / `platform-report`
- 业务（可插拔）= `contract-application`（合同）
- 前端同理：`src/@platform/`（底座组件）与 `src/modules/@business/`（业务模块）

## 2. 技术栈

| 层 | 技术 |
|---|---|
| 后端 | Spring Boot 3.2 / Java 17 / Maven / Spring Security + JWT / Spring Data JPA / Flowable 6.8 |
| 数据库 | 开发/演示 = H2 **文件库**（持久化 `./data/contractdb`）；生产 = PostgreSQL |
| 前端 | Vue 3 + Vite + Pinia + **Element Plus（唯一 UI 库）** + vue-i18n |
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
npm run dev                          # 开发服务器
# ⚠️ 不要用默认 `npm run build`：vite 的 esbuild 压缩子进程会卡死（CPU 0%，非内存问题）。
#    可靠构建方式（约 30 秒）：
NODE_OPTIONS=--max-old-space-size=3072 npx vite build --minify=false
npm run test                         # vitest
npm run test:e2e                     # playwright

# ---- 部署（单端口：SPA + /api 由同一端口提供）----
bash scripts/start-deploy.sh --no-build

# ---- 针对已部署系统跑 e2e ----
# ⚠️ 必须用本地 binary；npx 会卡在网络上
cd tests && export npm_config_offline=true
BASE_URL=http://localhost:8080 ./node_modules/.bin/playwright test --config=playwright.deploy.config.js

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

## 6. 已修复（不要再当作待办）

1. ✅ 分模块提交合同审批的 API 路径错误：`/api/workflow/submit/{id}/with-process` 返回 "No static resource"。
2. ✅ 动态审批人 —— 已实现 `ApproverResolver` SPI + 部门→上级逐级上溯 + 兜底角色。
3. ✅ `DataScopeInterceptor` 未注册 / JWT 未携带 `userId` —— 已修，数据权限已生效。
4. ✅ 权限代码格式不匹配 —— 已统一为 `资源:操作`。
5. ✅ 流程结束监听器 / 重复 workflow 类 / 硬编码密码 —— 已清理。
6. ✅ 未知路径返回 500 —— 已改为 404（`NoResourceFoundException`）。
7. ✅ 前端 `/api` 双前缀（21 处）、按钮权限接口缺失 —— 已修。
8. ✅ API 限流硬编码 60/分钟且忽略配置 —— 已改为读配置（默认 600/分钟）。

## 7. 当前待办（按优先级）

1. **全球化**：i18n 覆盖（zh-CN / en-US 起步，语言包可扩展）、多币种、多时区、本地化日期/数字/金额格式。
2. **可配置性**：系统设置中心（参数 / 字典 / 审批矩阵 / 流程可配），尽量做到 UI 可配而非改代码。
3. **UI/UX 与组件现代化**：统一设计系统、加载/错误/空状态反馈、响应式与交互细节。
4. **测试**：e2e 全绿 + 数据测试 + 流程端到端测试；补齐后端单测。
5. H2 版本较老（1.4.200，靠 `LegacyH2Dialect` 兼容）；条件成熟时评估升级到 2.x。
