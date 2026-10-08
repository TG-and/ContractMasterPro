# 企业合同管理系统 - Playwright E2E 测试

## 概述

本测试套件为企业合同管理系统提供端到端（E2E）自动化测试，覆盖登录、仪表盘、合同管理、审批流程和模板管理等核心功能。

## 测试文件结构

```
tests/
├── playwright.config.js    # Playwright 配置文件
├── package.json            # 测试依赖配置
└── e2e/
    ├── login.spec.js       # 登录功能测试
    ├── dashboard.spec.js   # 仪表盘页面测试
    ├── contracts.spec.js   # 合同管理功能测试
    ├── approval.spec.js    # 审批流程测试
    ├── template.spec.js    # 合同模板测试
    ├── user.spec.js       # 用户管理测试
    ├── role.spec.js       # 角色管理测试
    ├── menu.spec.js       # 菜单管理测试
    ├── workflow.spec.js   # 流程管理测试
    ├── stats.spec.js      # 数据统计测试
    └── milestone.spec.js  # 里程碑测试
```

## 后端测试

后端测试位于 `backend/src/test/` 目录：

```
backend/src/test/
├── java/com/contract/
│   ├── service/
│   │   ├── ContractServiceTest.java       # 合同服务单元测试
│   │   ├── ContractServiceBoundaryTest.java # 合同服务边界测试
│   │   ├── AuthServiceTest.java           # 认证服务单元测试
│   │   ├── AuthServiceBoundaryTest.java   # 认证服务边界测试
│   │   ├── UserServiceTest.java           # 用户服务单元测试
│   │   ├── ApprovalServiceTest.java       # 审批服务单元测试
│   │   └── MilestoneServiceTest.java     # 里程碑服务单元测试
│   ├── controller/
│   │   ├── ContractControllerTest.java    # 合同控制器集成测试
│   │   └── AuthControllerTest.java       # 认证控制器集成测试
│   └── entity/
│       ├── ContractTest.java             # 合同实体测试
│       └── SysUserTest.java              # 用户实体测试
└── resources/
    └── application.properties             # 测试配置
```

## 快速开始

### 前置条件

1. Node.js (v16+)
2. npm 或 yarn

### 安装依赖

```bash
cd tests
npm install
npx playwright install chromium
```

### 配置说明

测试配置文件位于 `tests/playwright.config.js`，主要配置项：

- **baseURL**: http://localhost:3001 (前端开发服务器地址)
- **浏览器**: 支持 Chromium、Firefox、Webkit
- **语言**: 中文 (zh-CN)
- **时区**: Asia/Shanghai

### 启动开发服务器

在运行测试之前，需要先启动前端开发服务器：

```bash
cd frontend
npm run dev
```

开发服务器默认运行在 http://localhost:3001

### 运行测试

#### 运行所有测试

```bash
cd tests
npm run test:e2e
```

#### 运行特定模块测试

```bash
# 登录测试
npm run test:e2e:login

# 仪表盘测试
npm run test:e2e:dashboard

# 合同管理测试
npm run test:e2e:contracts

# 审批流程测试
npm run test:e2e:approval

# 模板管理测试
npm run test:e2e:template
```

#### 交互模式（带UI）

```bash
npm run test:e2e:ui
```

#### 有头模式（显示浏览器）

```bash
npm run test:e2e:headed
```

#### 调试模式

```bash
npm run test:e2e:debug
```

## 测试用例说明

### 1. login.spec.js - 登录功能测试

- 登录页面正常显示
- 正确账号密码登录成功
- 错误密码显示错误提示
- 空用户名和密码提示输入
- 快速预览体验功能
- 记住我复选框功能
- 语言切换功能

### 2. dashboard.spec.js - 仪表盘测试

- 仪表盘页面正常加载
- 显示统计数据卡片
- 显示快捷入口
- 显示最近活动/待办事项
- 导航到合同列表
- 导航到创建合同页面
- 导航到待审批页面
- 侧边栏功能
- 用户菜单显示

### 3. contracts.spec.js - 合同管理测试

#### 合同列表
- 列表页面正常加载
- 显示搜索和筛选功能
- 显示新建合同按钮
- 显示数据表格
- 搜索操作

#### 创建合同
- 创建页面正常加载
- 显示表单字段
- 输入合同名称
- 选择合同类型
- 填写合同金额
- 保存和提交按钮

#### 编辑合同
- 从列表进入编辑页面
- 修改合同信息
- 保存修改

#### 合同详情
- 查看合同详情
- 显示完整信息

### 4. approval.spec.js - 审批流程测试

#### 审批待办
- 待审批页面加载
- 显示待审批列表
- 显示待审批数量统计
- 查看审批详情

#### 已审批
- 已审批页面加载
- 显示已审批列表
- 显示审批结果筛选

#### 审批任务
- 我发起的审批页面
- 显示审批列表

#### 审批操作
- 通过审批
- 拒绝审批
- 转审
- 填写审批意见

### 5. template.spec.js - 合同模板测试

#### 模板列表
- 列表页面加载
- 显示新建模板按钮
- 显示模板列表
- 搜索和筛选功能

#### 创建模板
- 创建页面加载
- 显示表单字段
- 输入模板名称
- 选择模板类型
- 编辑模板内容
- 保存和发布按钮
- 添加模板变量

#### 编辑模板
- 进入编辑页面
- 修改模板信息
- 更新模板

#### 模板详情
- 查看模板详情
- 显示完整信息
- 显示预览

#### 模板操作
- 删除模板
- 复制模板
- 禁用/启用模板

### 6. user.spec.js - 用户管理测试

- 用户列表加载
- 创建用户
- 编辑用户
- 禁用/启用用户
- 重置密码
- 用户搜索

### 7. role.spec.js - 角色管理测试

- 角色列表加载
- 创建角色
- 编辑角色
- 权限分配
- 删除角色
- 启用/禁用角色

### 8. menu.spec.js - 菜单管理测试

- 菜单列表加载
- 树形结构显示
- 创建菜单
- 编辑菜单
- 添加子菜单
- 删除菜单

### 9. workflow.spec.js - 流程管理测试

- 流程定义列表
- 流程部署
- 流程实例管理
- 流程任务列表
- 流程设计器
- 流程监控

### 10. stats.spec.js - 数据统计测试

- 统计页面加载
- 统计卡片显示
- 合同状态统计
- 合同类型统计
- 图表展示
- 时间范围筛选

### 11. milestone.spec.js - 里程碑测试

- 里程碑列表加载
- 创建里程碑
- 编辑里程碑
- 标记完成
- 删除里程碑
- 状态筛选

## 后端测试用例说明

### Service层测试

| 测试类 | 测试范围 |
|--------|---------|
| ContractServiceTest | 合同创建、更新、删除、查询、提交审批 |
| ContractServiceBoundaryTest | 空值、大额、负数、特殊字符等边界条件 |
| AuthServiceTest | 登录、登出、获取当前用户 |
| AuthServiceBoundaryTest | 空用户名、空密码、特殊字符、超长输入 |
| UserServiceTest | 用户CRUD、状态更新、密码重置 |
| ApprovalServiceTest | 审批通过、驳回、转审、会签、或签 |
| MilestoneServiceTest | 里程碑CRUD、状态管理 |

### Controller层测试

| 测试类 | 测试范围 |
|--------|---------|
| ContractControllerTest | 合同REST API完整测试 |
| AuthControllerTest | 认证REST API完整测试 |

## 注意事项

1. **测试数据**: 部分测试需要登录后才能执行，测试会自动使用"快速预览体验"功能进行登录。

2. **网络要求**: 测试需要连接到 http://localhost:3001，确保开发服务器正常运行。

3. **浏览器兼容性**: 推荐使用 Chromium 浏览器进行测试以获得最佳兼容性。

4. **时区和语言**: 测试默认使用中文界面和北京时间。

## 常见问题

### 测试失败

如果测试失败，请检查：
- 开发服务器是否运行在正确端口 (3001)
- 是否有其他进程占用了端口
- 网络连接是否正常

### 浏览器未安装

如果浏览器未安装，运行：
```bash
npx playwright install chromium
```

### 超时错误

如果遇到超时错误，可以增加超时时间或检查服务器响应速度。

## 报告

测试完成后，会生成 HTML 报告：
- 位置: `tests/playwright-report/`
- 打开方式: 在浏览器中打开 `playwright-report/index.html`
