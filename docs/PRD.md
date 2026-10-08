# 合同管理系统 PRD (产品需求文档)

**版本**: 1.2
**创建日期**: 2026-03-15
**最后更新**: 2026-03-16

---

## 1. 产品概述

### 1.1 产品背景

合同管理系统是一套面向企业的数字化合同管理平台，旨在解决传统合同管理中存在的效率低、流程不规范、风险难以控制等问题。系统集成了合同全生命周期管理、智能审批流程、数据统计分析等功能，帮助企业实现合同管理的数字化转型。

### 1.2 产品定位

面向中大型企业的合同全生命周期管理平台，提供从合同起草、审批、签署、执行到归档的全流程数字化管理服务。

### 1.3 产品目标

- 实现合同管理流程的标准化、规范化
- 提高合同审批效率，缩短审批周期
- 降低合同管理风险，提升合同合规性
- 通过数据分析支持业务决策

---

## 2. 功能清单

### 2.1 用户认证模块

| 功能点 | 功能描述 | 优先级 | 状态 |
|--------|----------|--------|------|
| 用户登录 | 支持用户名密码登录，JWT token认证 | P0 | 已实现 |
| 用户登出 | 清除登录状态 | P0 | 已实现 |
| 获取当前用户信息 | 获取当前登录用户基本信息 | P0 | 已实现 |
| 获取完整用户信息 | 获取用户角色、菜单、权限等完整信息 | P0 | 已实现 |
| 修改密码 | 修改当前用户密码 | P1 | 已实现 |
| Token刷新 | 自动刷新过期Token | P1 | 已实现 |

### 2.2 个人中心模块

| 功能点 | 功能描述 | 优先级 | 状态 |
|--------|----------|--------|------|
| 个人信息 | 查看个人基本信息（姓名、邮箱、手机等） | P0 | 已实现 |
| 个人信息编辑 | 编辑个人基本信息 | P0 | 已实现 |
| 头像上传 | 上传和修改个人头像 | P1 | 已实现 |
| 登录日志 | 查看个人登录历史记录 | P1 | 已实现 |
| 个人设置 | 主题切换、语言选择、通知配置 | P1 | 已实现 |
| 修改密码 | 修改个人登录密码 | P0 | 已实现 |

### 2.3 系统管理模块

| 功能点 | 功能描述 | 优先级 | 状态 |
|--------|----------|--------|------|
| 用户管理 | 用户的增删改查、启用/禁用、重置密码 | P1 | 已实现 |
| 用户角色分配 | 为用户分配角色 | P1 | 已实现 |
| 用户部门分配 | 为用户分配部门 | P1 | 已实现 |
| 角色管理 | 角色的增删改查、启用/禁用 | P1 | 已实现 |
| 数据权限配置 | 角色数据范围配置（全部/本部门/本人等） | P1 | 已实现 |
| 菜单管理 | 菜单的增删改查、树形结构管理 | P1 | 已实现 |
| 部门管理 | 部门的增删改查、树形结构管理 | P1 | 已实现 |
| 角色菜单分配 | 为角色分配菜单和按钮权限 | P1 | 已实现 |
| 日志管理 | 系统操作日志查询、删除、统计 | P1 | 已实现 |
| 系统配置 | 主题、语言、通知等系统设置 | P1 | 已实现 |

### 2.2 合同管理模块

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 合同列表 | 分页展示所有合同，支持多种排序方式 | P0 |
| 合同创建 | 创建新合同，填写合同基本信息 | P0 |
| 合同编辑 | 编辑合同信息 | P0 |
| 合同删除 | 删除合同记录 | P0 |
| 合同详情 | 查看合同详细信息 | P0 |
| 合同搜索 | 关键字搜索合同 | P0 |
| 高级搜索 | 支持多条件组合搜索（状态、类型、金额范围、日期范围等） | P0 |
| 按状态查询 | 根据合同状态筛选 | P0 |
| 按类型查询 | 根据合同类型筛选 | P0 |
| 按创建人查询 | 根据合同创建人筛选 | P0 |
| 批量删除 | 批量删除合同 | P1 |
| 合同导出 | 导出合同数据 | P1 |
| 合同提交审批 | 提交合同进入审批流程 | P0 |

### 2.3 合同模板管理模块

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 模板列表 | 展示所有合同模板 | P1 |
| 模板使用 | 使用模板创建合同 | P1 |
| 模板创建 | 创建新的合同模板 | P1 |
| 模板编辑 | 编辑合同模板内容 | P1 |

### 2.4 审批流程模块

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 待办任务列表 | 获取当前用户的待审批任务 | P0 |
| 已办任务列表 | 获取当前用户已审批完成的任务 | P0 |
| 待办数量统计 | 获取待办任务数量 | P0 |
| 审批通过 | 批准任务申请 | P0 |
| 审批驳回 | 拒绝任务申请 | P0 |
| 转审 | 将任务转交给其他用户审批 | P1 |
| 任务认领 | 认领候选任务 | P1 |
| 取消认领 | 取消已认领的任务 | P1 |
| 任务委派 | 将任务委派给其他用户 | P1 |
| 任务转办 | 将任务转办给其他用户 | P1 |
| 任务详情 | 获取任务详细信息 | P1 |
| 历史任务记录 | 获取流程的历史处理记录 | P1 |
| 审批意见 | 审批时可填写审批意见 | P0 |

### 2.5 工作流管理模块（Flowable）

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 流程定义列表 | 获取所有流程定义（支持分页） | P1 |
| 流程定义详情 | 获取流程定义详细信息 | P1 |
| 流程部署 | 通过BPMN XML部署流程 | P1 |
| 删除流程定义 | 删除指定的流程定义 | P1 |
| 激活流程定义 | 激活指定的流程定义 | P1 |
| 挂起流程定义 | 挂起指定的流程定义 | P1 |
| 流程实例列表 | 获取所有运行中的流程实例 | P1 |
| 启动流程实例 | 启动一个新的流程实例 | P1 |
| 流程实例详情 | 获取流程实例详细信息 | P1 |
| 终止流程实例 | 手动终止流程实例 | P1 |
| 暂停/激活流程实例 | 暂停或激活流程实例 | P1 |
| 历史流程实例 | 获取历史流程实例记录 | P1 |
| 任务管理 | 获取用户待办任务、支持按角色/候选人查询 | P1 |
| 流程版本管理 | 获取流程定义的版本列表 | P1 |
| 流程复制 | 复制现有流程定义 | P1 |
| 部署管理 | 获取部署列表、删除部署 | P1 |
| Vue Flow设计器集成 | 支持可视化流程设计并转换为BPMN | P1 |

### 2.6 消息通知模块

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 消息列表 | 获取用户消息列表（分页） | P0 |
| 未读消息 | 获取用户未读消息列表 | P0 |
| 未读数量 | 获取未读消息数量 | P0 |
| 消息详情 | 获取消息详细内容 | P0 |
| 标记已读 | 将消息标记为已读 | P0 |
| 全部已读 | 将所有消息标记为已读 | P0 |
| 删除消息 | 删除指定消息 | P1 |
| 发送消息 | 手动发送消息 | P1 |
| 消息统计 | 获取消息统计数据 | P1 |
| 审批待办通知 | 发送审批待办通知 | P0 |
| 审批通过通知 | 发送审批通过通知 | P0 |
| 审批驳回通知 | 发送审批驳回通知 | P0 |

### 2.7 权限管理模块

| 功能点 | 功能描述 | 优先级 | 状态 |
|--------|----------|--------|------|
| 角色列表 | 获取所有角色列表 | P0 | 已实现 |
| 角色创建 | 创建新角色 | P0 | 已实现 |
| 角色编辑 | 编辑角色信息 | P0 | 已实现 |
| 角色删除 | 删除角色 | P0 | 已实现 |
| 角色启用/禁用 | 启用或禁用角色 | P0 | 已实现 |
| 角色菜单分配 | 为角色分配菜单权限 | P0 | 已实现 |
| 角色按钮权限 | 获取角色按钮级别权限 | P0 | 已实现 |
| 数据权限配置 | 配置角色数据范围 | P0 | 已实现 |
| 部门权限树 | 获取部门权限树结构 | P1 | 已实现 |
| 权限继承 | 子部门自动继承父部门权限 | P1 | 已实现 |

### 2.8 AI辅助模块

| 功能点 | 功能描述 | 优先级 | 状态 |
|--------|----------|--------|------|
| 合同审查 | AI智能审查合同内容 | P1 | 已实现 |
| 审查历史 | 获取AI审查历史记录（分页） | P1 | 已实现 |
| 审查详情 | 获取单次审查的详细信息 | P1 | 已实现 |
| 合同审查历史 | 获取特定合同的审查历史 | P1 | 已实现 |

### 2.8 报表中心模块

| 功能点 | 功能描述 | 优先级 |
|--------|----------|--------|
| 合同统计 | 获取合同统计数据（总数、状态分布、金额等） | P0 |
| 类型分布 | 获取各类型合同的数量和金额统计 | P0 |
| 金额统计 | 获取合同金额相关统计（总额、平均、最大、最小） | P0 |
| 月度统计 | 获取按月份的合同数量和金额趋势 | P0 |
| 审批时效统计 | 获取审批平均耗时等审批效率统计 | P0 |
| 状态类型交叉统计 | 各状态各类型的合同数量统计 | P0 |
| 金额区间分布 | 不同金额区间的合同数量分布 | P0 |
| 仪表盘概览 | 获取仪表盘所需的综合数据 | P0 |
| 即将到期提醒 | 获取即将到期的合同列表 | P0 |

---

## 3. 用户角色说明

### 3.1 系统角色

| 角色 | 描述 | 权限范围 |
|------|------|----------|
| 系统管理员 | 拥有系统最高权限 | 系统管理、全功能访问 |
| 部门经理 | 管理部门内合同审批 | 本部门合同审批 |
| 合同管理员 | 负责合同管理操作 | 合同增删改查、模板管理 |
| 财务人员 | 合同财务相关操作 | 合同查看、财务审批 |
| 普通员工 | 基本合同操作 | 创建合同、查看自己的合同 |

### 3.2 审批角色

| 角色 | 描述 | 审批权限 |
|------|------|----------|
| 初审员 | 合同初稿审核 | 初步审查 |
| 法务审核 | 合同法务合规性审核 | 法务意见 |
| 财务审核 | 合同财务审核 | 财务意见 |
| 部门负责人 | 部门合同审批 | 部门审批 |
| 分管领导 | 高级别合同审批 | 最终审批 |

---

## 4. 技术架构

### 4.1 整体架构

```
┌─────────────────────────────────────────────────────────────┐
│                      前端 (Vue 3 + Element Plus)            │
├─────────────────────────────────────────────────────────────┤
│   页面组件   │   状态管理(Pinia)   │   路由(vue-router)    │
│   UI组件库   │   HTTP客户端(axios) │   国际化(vue-i18n)   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      后端 (Spring Boot 3.2)                  │
├─────────────────────────────────────────────────────────────┤
│   控制层    │    业务层(Service)    │    数据访问层(Repository)│
│   REST API  │    事务管理           │    JPA/Hibernate       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      流程引擎 (Flowable 6.8)                  │
├─────────────────────────────────────────────────────────────┤
│   流程定义   │   流程实例          │   任务管理              │
│   BPMN2.0   │   历史记录          │   变量管理              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      数据库 (H2)                              │
├─────────────────────────────────────────────────────────────┤
│   业务数据   │   流程数据          │   历史数据              │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 技术栈详情

#### 后端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Java | 17+ | 编程语言 |
| Spring Boot | 3.2 | 快速开发框架 |
| Spring Security | 6.x | 安全认证框架 |
| Flowable | 6.8 | 工作流引擎 |
| Spring Data JPA | - | 数据持久化 |
| H2 Database | - | 嵌入式数据库 |
| JWT | - | Token认证 |

#### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | 3.x | 渐进式前端框架 |
| Element Plus | - | UI组件库 |
| Vue Flow | 3.x | 流程设计器 |
| vue-i18n | - | 国际化 |
| Pinia | - | 状态管理 |
| vue-router | 4.x | 路由管理 |
| axios | - | HTTP客户端 |

### 4.3 核心模块设计

#### 认证模块
- JWT Token 生成与验证
- Token 存储于 Authorization Header
- 支持登录、登出、Token刷新

#### 权限模块
- 基于角色的访问控制(RBAC)
- 数据权限支持5种范围
- 菜单、按钮级别权限控制

#### 工作流模块
- Flowable BPMN2.0流程引擎
- 支持流程设计器可视化设计
- 自动将Vue Flow设计转换为BPMN XML

---

## 5. 界面原型描述

### 5.1 整体布局

系统采用左侧导航+顶部Header+主内容区的经典布局：

```
┌────────────────────────────────────────────────────────────┐
│  Logo  │              系统名称              │  用户信息   │
├────────┴─────────────────────────────────────────────────┤
│        │                                                   │
│  侧    │              主内容区域                            │
│  边    │                                                   │
│  导    │                                                   │
│  航    │                                                   │
│        │                                                   │
└────────┴─────────────────────────────────────────────────┘
```

### 5.2 主要页面描述

#### 5.2.1 登录页面
- 居中卡片布局
- 用户名、密码输入框
- 登录按钮
- 记住我选项

#### 5.2.2 仪表盘页面
- 顶部统计卡片（合同总数、待审批、已通过、已拒绝等）
- 本月新增趋势图
- 合同状态分布饼图
- 金额统计卡片
- 即将到期合同列表

#### 5.2.3 合同列表页面
- 顶部搜索栏（支持关键字搜索）
- 筛选条件（状态、类型、日期范围）
- 表格展示（合同编号、名称、类型、金额、状态、创建时间等）
- 操作列（查看、编辑、删除、提交审批）
- 分页控件

#### 5.2.4 合同创建/编辑页面
- 表单布局，分为多个区块：
  - 基本信息（合同编号、名称、类型、签订日期等）
  - 合同方信息（甲方、乙方）
  - 金额信息（合同金额、付款方式）
  - 时间信息（开始日期、结束日期）
  - 合同附件上传
  - 备注说明

#### 5.2.5 审批任务页面
- 待办任务Tab：展示待审批的合同列表
- 已办任务Tab：展示已审批的合同列表
- 任务列表包含：合同名称、当前节点、提交人、提交时间
- 操作：审批通过、审批驳回、转审

#### 5.2.6 工作流设计器页面
- 左侧：节点组件面板（开始、结束、审批节点、网关等）
- 中间：流程画布（Vue Flow拖拽设计区）
- 右侧：节点属性配置面板
- 顶部：工具栏（保存、部署、预览等）

#### 5.2.7 消息通知页面
- 左侧：消息分类（全部、已读、未读）
- 右侧：消息列表
- 点击消息可查看详情，并自动标记为已读

#### 5.2.8 报表中心页面
- 多维度统计卡片
- 柱状图：月度合同趋势
- 饼图：合同类型分布
- 表格：详细数据列表
- 支持时间范围筛选

#### 5.2.9 系统管理页面
- 用户管理：用户列表、增删改查、角色分配
- 角色管理：角色列表、权限配置
- 菜单管理：菜单树形结构、配置菜单和按钮权限
- 部门管理：部门树形结构、增删改查

---

## 6. API接口清单

### 6.1 认证接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| POST | /api/auth/login | 用户登录 | 否 |
| POST | /api/auth/logout | 用户登出 | 是 |
| GET | /api/auth/current | 获取当前用户基本信息 | 是 |
| GET | /api/auth/current/full | 获取当前用户完整信息 | 是 |

### 6.2 系统管理接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/system/users | 获取用户列表（分页） | 是 |
| GET | /api/system/users/{id} | 获取用户详情 | 是 |
| POST | /api/system/users | 创建用户 | 是 |
| PUT | /api/system/users/{id} | 更新用户 | 是 |
| DELETE | /api/system/users/{id} | 删除用户 | 是 |
| PUT | /api/system/users/{id}/status | 启用/禁用用户 | 是 |
| POST | /api/system/users/{id}/reset-password | 重置用户密码 | 是 |
| POST | /api/system/users/{id}/role | 分配用户角色 | 是 |
| POST | /api/system/users/{id}/dept | 分配用户部门 | 是 |
| GET | /api/system/users/stats | 获取用户统计数据 | 是 |
| GET | /api/roles | 获取角色列表 | 是 |
| GET | /api/roles/{id} | 获取角色详情 | 是 |
| POST | /api/roles | 创建角色 | 是 |
| PUT | /api/roles/{id} | 更新角色 | 是 |
| DELETE | /api/roles/{id} | 删除角色 | 是 |
| PUT | /api/roles/{id}/status | 启用/禁用角色 | 是 |
| GET | /api/roles/data-scope/options | 获取数据范围选项 | 是 |
| GET | /api/menus | 获取菜单列表 | 是 |
| GET | /api/menus/tree | 获取菜单树 | 是 |
| GET | /api/menus/{id} | 获取菜单详情 | 是 |
| POST | /api/menus | 创建菜单 | 是 |
| PUT | /api/menus/{id} | 更新菜单 | 是 |
| DELETE | /api/menus/{id} | 删除菜单 | 是 |
| PUT | /api/menus/{id}/status | 启用/禁用菜单 | 是 |
| GET | /api/roles/{roleId}/menus | 获取角色菜单权限 | 是 |
| GET | /api/roles/{roleId}/permissions | 获取角色按钮权限 | 是 |
| POST | /api/roles/{roleId}/menus | 分配角色菜单权限 | 是 |
| GET | /api/depts | 获取部门列表 | 是 |
| GET | /api/depts/tree | 获取部门树 | 是 |
| GET | /api/depts/{id} | 获取部门详情 | 是 |
| POST | /api/depts | 创建部门 | 是 |
| PUT | /api/depts/{id} | 更新部门 | 是 |
| DELETE | /api/depts/{id} | 删除部门 | 是 |
| GET | /api/depts/enabled | 获取启用的部门列表 | 是 |

### 6.3 合同管理接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/contracts | 获取合同列表（分页） | 是 |
| GET | /api/contracts/search/advanced | 高级搜索 | 是 |
| GET | /api/contracts/all | 获取所有合同（不分页） | 是 |
| GET | /api/contracts/status/{status} | 按状态获取合同 | 是 |
| GET | /api/contracts/type/{type} | 按类型获取合同 | 是 |
| GET | /api/contracts/creator/{userId} | 按创建人获取合同 | 是 |
| GET | /api/contracts/date-range | 按日期范围查询 | 是 |
| GET | /api/contracts/search | 关键字搜索 | 是 |
| GET | /api/contracts/{id} | 获取合同详情 | 是 |
| POST | /api/contracts | 创建合同 | 是 |
| PUT | /api/contracts/{id} | 更新合同 | 是 |
| DELETE | /api/contracts/{id} | 删除合同 | 是 |
| POST | /api/contracts/{id}/submit | 提交合同审批 | 是 |
| DELETE | /api/contracts/batch | 批量删除合同 | 是 |
| GET | /api/contracts/export | 导出合同 | 是 |

### 6.4 审批流程接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/approval/todo | 获取待办任务列表 | 是 |
| GET | /api/approval/flowable/tasks | 获取Flowable待办任务 | 是 |
| GET | /api/approval/flowable/candidate-tasks/{userId} | 获取候选任务 | 是 |
| GET | /api/approval/flowable/user-tasks/{userId} | 获取用户所有任务 | 是 |
| GET | /api/approval/done | 获取已办任务列表 | 是 |
| GET | /api/approval/todo/count | 获取待办数量 | 是 |
| GET | /api/approval/flowable/todo/count | 获取Flowable待办数量 | 是 |
| POST | /api/approval/tasks/{id}/approve | 审批通过（本地） | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/approve | 审批通过（Flowable） | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/reject | 审批驳回（Flowable） | 是 |
| POST | /api/approval/tasks/{id}/reject | 审批驳回（本地） | 是 |
| POST | /api/approval/tasks/{id}/transfer | 转审 | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/claim | 认领任务 | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/unclaim | 取消认领 | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/delegate | 委派任务 | 是 |
| POST | /api/approval/flowable/tasks/{taskId}/transfer | 转办任务 | 是 |
| GET | /api/approval/flowable/tasks/{taskId} | 获取任务详情 | 是 |
| GET | /api/approval/flowable/process/{processInstanceId}/tasks | 获取流程任务列表 | 是 |
| GET | /api/approval/flowable/history/tasks/{processInstanceId} | 获取历史任务 | 是 |
| GET | /api/approval/flowable/history/variables/{processInstanceId} | 获取历史变量 | 是 |

### 6.5 工作流管理接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/workflow/process-definitions | 获取流程定义列表 | 是 |
| GET | /api/workflow/process-definitions/{processDefinitionId} | 获取流程定义详情 | 是 |
| POST | /api/workflow/process-definitions/deploy | 部署流程定义 | 是 |
| DELETE | /api/workflow/process-definitions/{processDefinitionId} | 删除流程定义 | 是 |
| POST | /api/workflow/process-definitions/{processDefinitionId}/activate | 激活流程定义 | 是 |
| POST | /api/workflow/process-definitions/{processDefinitionId}/suspend | 挂起流程定义 | 是 |
| GET | /api/workflow/instances | 获取流程实例列表 | 是 |
| POST | /api/workflow/instances | 启动流程实例 | 是 |
| GET | /api/workflow/instances/{processInstanceId} | 获取流程实例详情 | 是 |
| DELETE | /api/workflow/instances/{processInstanceId} | 终止流程实例 | 是 |
| POST | /api/workflow/instances/{processInstanceId}/suspend | 暂停流程实例 | 是 |
| POST | /api/workflow/instances/{processInstanceId}/activate | 激活流程实例 | 是 |
| GET | /api/workflow/instances/history/{businessKey} | 获取历史流程实例 | 是 |
| GET | /api/workflow/tasks | 获取待办任务 | 是 |
| GET | /api/workflow/tasks/{taskId} | 获取任务详情 | 是 |
| POST | /api/workflow/tasks/{taskId}/claim | 认领任务 | 是 |
| POST | /api/workflow/tasks/{taskId}/unclaim | 取消认领 | 是 |
| POST | /api/workflow/tasks/{taskId}/delegate | 委派任务 | 是 |
| POST | /api/workflow/tasks/{taskId}/transfer | 转办任务 | 是 |
| POST | /api/workflow/tasks/{taskId}/complete | 完成任务 | 是 |
| POST | /api/workflow/tasks/{taskId}/approve | 审批通过 | 是 |
| POST | /api/workflow/tasks/{taskId}/reject | 审批驳回 | 是 |
| GET | /api/workflow/tasks/history/{processInstanceId} | 获取历史任务 | 是 |
| GET | /api/workflow/process-definitions/{processDefinitionId}/bpmn-xml | 获取BPMN XML | 是 |
| POST | /api/workflow/process-definitions/convert-and-deploy | 设计并部署流程 | 是 |
| GET | /api/workflow/process-definitions/versions/{key} | 获取流程版本列表 | 是 |
| GET | /api/workflow/deployments | 获取部署列表 | 是 |
| DELETE | /api/workflow/deployments/{deploymentId} | 删除部署 | 是 |

### 6.6 消息通知接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/messages | 获取消息列表 | 是 |
| GET | /api/messages/unread | 获取未读消息 | 是 |
| GET | /api/messages/unread-count | 获取未读数量 | 是 |
| GET | /api/messages/{id} | 获取消息详情 | 是 |
| PUT | /api/messages/{id}/read | 标记消息已读 | 是 |
| PUT | /api/messages/read-all | 全部标记已读 | 是 |
| DELETE | /api/messages/{id} | 删除消息 | 是 |
| POST | /api/messages | 发送消息 | 是 |
| GET | /api/messages/stats | 获取消息统计 | 是 |
| POST | /api/messages/approval-pending | 发送待审批通知 | 是 |
| POST | /api/messages/approval-passed | 发送审批通过通知 | 是 |
| POST | /api/messages/approval-rejected | 发送审批驳回通知 | 是 |

### 6.7 AI辅助接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| POST | /api/ai/review | 合同AI审查 | 是 |
| GET | /api/ai/history | 获取审查历史 | 是 |
| GET | /api/ai/history/{id} | 获取审查详情 | 是 |
| GET | /api/ai/contract/{contractId}/history | 获取合同审查历史 | 是 |

### 6.8 报表统计接口

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | /api/contracts/stats | 获取合同统计数据 | 是 |
| GET | /api/contracts/type-distribution | 获取类型分布 | 是 |
| GET | /api/contracts/amount-stats | 获取金额统计 | 是 |
| GET | /api/contracts/monthly-stats | 获取月度统计 | 是 |
| GET | /api/contracts/approval-time-stats | 获取审批时效统计 | 是 |
| GET | /api/contracts/status-type-stats | 获取状态类型统计 | 是 |
| GET | /api/contracts/amount-range-distribution | 获取金额区间分布 | 是 |
| GET | /api/contracts/dashboard | 获取仪表盘数据 | 是 |
| GET | /api/contracts/expiring | 获取即将到期合同 | 是 |

---

## 7. 附录

### 7.1 数据字典

#### 合同状态
| 状态码 | 状态名 | 描述 |
|--------|--------|------|
| draft | 草稿 | 合同尚未提交审批 |
| pending | 待审批 | 等待审批中 |
| reviewing | 审批中 | 正在审批流程中 |
| approved | 已通过 | 审批通过 |
| rejected | 已驳回 | 审批被拒绝 |
| terminated | 已终止 | 合同已终止 |
| completed | 已完成 | 合同执行完成 |

#### 菜单类型
| 类型码 | 类型名 | 描述 |
|--------|--------|------|
| 0 | 目录 | 菜单目录 |
| 1 | 菜单 | 菜单项 |
| 2 | 按钮 | 按钮权限 |

#### 数据权限范围
| 范围码 | 范围名 | 描述 |
|--------|--------|------|
| 1 | 全部数据 | 可访问所有数据 |
| 2 | 本部门数据 | 仅可访问本部门数据 |
| 3 | 本部门及子部门 | 可访问本部门及子部门数据 |
| 4 | 仅本人数据 | 仅可访问自己创建的数据 |
| 5 | 自定义数据 | 按自定义规则访问数据 |

### 7.2 版本历史

| 版本 | 日期 | 作者 | 变更内容 |
|------|------|------|----------|
| 1.0 | 2026-03-15 | 系统 | 初始版本 |
| 1.1 | 2026-03-16 | 系统 | 完善权限管理、个人中心、消息通知、工作流模块功能说明 |
| 1.2 | 2026-03-16 | 系统 | 添加权限管理模块功能说明、测试账号信息 |

### 7.3 测试账号

| 角色 | 用户名 | 密码 | 权限说明 |
|------|--------|------|----------|
| 系统管理员 | admin | admin123 | 全部权限，可访问所有功能 |
| 法务人员 | legal | legal123 | 法务审批权限 |
| 业务人员 | business | business123 | 业务合同管理权限 |
| 财务人员 | finance | finance123 | 财务审批权限 |

---

**文档结束**
