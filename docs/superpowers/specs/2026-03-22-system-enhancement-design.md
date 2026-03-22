# 系统增强设计规格

**日期**: 2026-03-22
**版本**: v1.0
**状态**: 待评审

---

## 1. 概述

### 1.1 背景

当前系统存在以下问题：
1. 系统设置菜单结构不完善，用户管理和权限管理入口不清晰
2. 权限体系仅支持菜单级权限，缺少按钮级权限和数据权限控制
3. 合同创建流程分散，用户体验不统一
4. AI模块未形成可复用服务，其他模块无法便捷调用
5. 系统配置硬编码，无法通过界面管理调整

### 1.2 目标

1. 重构系统设置菜单，形成完整的系统管理入口
2. 实现完整的RBAC权限体系（菜单+按钮+数据权限）
3. 构建可配置的系统配置中心，支持AI服务等配置管理
4. 优化合同创建流程，支持多入口+AI智能解析Word文档
5. 重构AI模块为可复用服务，支持配置化管理
6. 完善审批流程可配置性，与业务流程配置联动

---

## 2. 系统设置菜单重构

### 2.1 菜单结构

```
系统设置（顶level菜单）
├── 用户管理
├── 角色权限
│   ├── 角色管理
│   └── 权限分配
├── 组织架构
│   ├── 部门管理
│   └── 岗位管理
├── 菜单管理
├── 系统配置
│   ├── AI服务配置
│   ├── 审批规则配置
│   ├── 文件存储配置
│   └── 通知配置
└── 操作日志
```

### 2.2 实现方式

**前端实现：**
- 使用 Element Plus 的 `el-sub-menu` + `el-popover` 组合
- 二级菜单通过 `el-popover` 浮层展示，避免菜单层级过深
- 菜单数据从后端动态加载，支持配置化

**路由配置：**
- `/system` - 系统设置首页（仪表盘）
- `/system/users` - 用户管理
- `/system/roles` - 角色管理
- `/system/roles/permissions/:id` - 权限分配
- `/system/departments` - 部门管理
- `/system/menus` - 菜单管理
- `/system/config` - 系统配置
- `/system/config/ai` - AI服务配置
- `/system/config/approval` - 审批规则配置
- `/system/config/file` - 文件存储配置
- `/system/config/notification` - 通知配置
- `/system/logs` - 操作日志

---

## 3. 权限体系设计

### 3.1 权限模型

采用 **RBAC + 数据权限** 混合模型：

```
用户 → 角色 → 菜单权限 + 按钮权限 + 数据范围
                ↓
           数据范围配置（部门ID列表或范围类型）
```

### 3.2 权限类型

| 权限类型 | 说明 | 实现方式 |
|---------|------|---------|
| 菜单权限 | 用户可访问的页面 | SysMenu.permission 标识 |
| 按钮权限 | 页面内的操作按钮 | SysPermission.code (view,add,edit,delete,export,approve等) |
| 数据权限 | 用户可查看的数据范围 | SysRole.dataScope + dataDeptIds |

### 3.3 数据权限范围

| 范围类型 | code | 说明 |
|---------|------|------|
| 全部数据 | 1 | 可查看所有数据 |
| 本部门 | 2 | 仅可查看本部门数据 |
| 本部门及子部门 | 3 | 可查看本部门及下属子部门数据 |
| 仅本人 | 4 | 仅可查看本人创建的数据 |
| 指定部门 | 5 | 仅可查看指定的部门数据（dataDeptIds存储部门ID列表） |

### 3.4 审批节点数据权限Override

在审批流程配置中，支持为每个审批节点设置数据权限范围，覆盖角色的默认数据范围：

```java
// 审批节点数据权限配置
@Data
public class ApprovalNodeDataScope {
    Long nodeId;           // 审批节点ID
    Integer dataScope;     // 覆盖的数据范围类型
    String dataDeptIds;    // 指定部门ID列表（JSON格式）
    Boolean override;      // 是否覆盖角色的默认数据范围
}
```

### 3.5 按钮权限设计

**按钮权限标识定义：**
- `view` - 查看
- `add` - 新增
- `edit` - 编辑
- `delete` - 删除
- `export` - 导出
- `approve` - 审批
- `submit` - 提交
- `reject` - 驳回

**前端实现：**
```javascript
// 权限指令
const hasPermission = (code) => {
  const permissions = authStore.userInfo?.permissions || []
  return permissions.includes(code) || permissions.includes('*')
}

// 模板中使用
<el-button v-if="hasPermission('contract:add')">新增合同</el-button>
<el-button v-if="hasPermission('contract:delete')">删除</el-button>
```

---

## 4. 系统配置中心

### 4.1 配置数据模型

```java
@Entity
@Table(name = "sys_config")
public class SysConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String configKey;      // 配置项唯一标识

    @Column(nullable = false, length = 200)
    private String configName;     // 配置项名称

    @Column(length = 50)
    private String configType;     // 类型：text, number, boolean, json, file

    @Column(columnDefinition = "TEXT")
    private String configValue;    // 配置值

    @Column(length = 500)
    private String description;    // 配置描述

    private Integer status = 1;     // 0禁用 1启用

    private Integer sort;          // 排序

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

### 4.2 配置分类

| 配置分类 | 配置Key前缀 | 说明 |
|---------|------------|------|
| AI服务配置 | `ai.*` | AI服务地址、密钥、模型等 |
| 审批规则配置 | `approval.*` | 审批超时、催办规则等 |
| 文件存储配置 | `file.*` | 上传大小限制、允许类型等 |
| 通知配置 | `notification.*` | 邮件、短信通知设置 |
| 系统基础配置 | `system.*` | 公司名称、Logo等 |

### 4.3 AI服务配置项

| 配置项 | Key | 类型 | 说明 |
|-------|-----|------|------|
| AI服务地址 | `ai.api_url` | text | 如：http://localhost:11434/v1/chat/completions |
| AI密钥 | `ai.api_key` | text | API密钥 |
| 默认模型 | `ai.default_model` | text | 如：qwen2.5 |
| 超时时间(秒) | `ai.timeout` | number | 默认30 |
| 最大Token | `ai.max_tokens` | number | 默认2048 |

### 4.4 审批规则配置项

| 配置项 | Key | 类型 | 说明 |
|-------|-----|------|------|
| 审批超时时间 | `approval.timeout_hours` | number | 小时，默认72 |
| 自动催办间隔 | `approval.reminder_interval` | number | 小时，默认24 |
| 允许驳回次数 | `approval.max_reject_count` | number | 默认3 |
| 驳回后处理 | `approval.reject_action` | text | back_to_draft/back_to_applicant |

### 4.5 文件存储配置项

| 配置项 | Key | 类型 | 说明 |
|-------|-----|------|------|
| 最大文件大小(MB) | `file.max_size` | number | 默认50 |
| 允许的文件类型 | `file.allowed_types` | text | 逗号分隔：doc,docx,pdf |
| 存储路径 | `file.storage_path` | text | 本地存储路径 |

---

## 5. AI模块重构

### 5.1 模块架构

```
┌─────────────────────────────────────┐
│           AI Service                │
│  (可复用服务，配置化管理)            │
├─────────────────────────────────────┤
│  AIProviders (策略模式)              │
│  ├── OllamaProvider                 │
│  ├── OpenAIProvider                 │
│  └── CustomProvider                 │
├─────────────────────────────────────┤
│  AI能力                            │
│  ├── 合同解析 (ContractParser)      │
│  ├── 智能审核 (SmartReview)         │
│  └── 通用对话 (Chat)                │
└─────────────────────────────────────┘
```

### 5.2 AI服务接口

```java
public interface AIService {
    /**
     * 通用对话
     */
    String chat(String prompt, Map<String, Object> options);

    /**
     * 合同解析 - 从Word文档中提取合同要素
     */
    ContractParseResult parseContract(String fileContent, Map<String, Object> context);

    /**
     * 合同智能审核
     */
    ReviewResult smartReview(Long contractId, String reviewType);
}
```

### 5.3 合同解析结果

```java
@Data
public class ContractParseResult {
    private String partyA;           // 甲方
    private String partyB;           // 乙方
    private BigDecimal amount;       // 合同金额
    private LocalDate signingDate;   // 签订日期
    private LocalDate startDate;     // 生效日期
    private LocalDate endDate;       // 终止日期
    private String contractType;      // 合同类型
    private String paymentTerms;     // 付款条款
    private String deliveryTerms;    // 交付条款
    private Map<String, Object> extraData;  // 其他提取的字段
    private Double confidence;        // 解析置信度
    private List<String> warnings;   // 解析警告
}
```

### 5.4 配置化实现

```java
@Service
public class ConfigurableAIService implements AIService {
    private final SysConfigService configService;
    private AIProvider currentProvider;

    @PostConstruct
    public void init() {
        String apiUrl = configService.getValue("ai.api_url");
        String apiKey = configService.getValue("ai.api_key");
        String model = configService.getValue("ai.default_model");

        // 根据配置创建对应的AI Provider
        this.currentProvider = AIProviderFactory.create(apiUrl, apiKey, model);
    }

    @Override
    public String chat(String prompt, Map<String, Object> options) {
        return currentProvider.chat(prompt, options);
    }

    @Override
    public ContractParseResult parseContract(String content, Map<String, Object> context) {
        // 构建解析提示词
        String prompt = buildContractParsePrompt(content, context);
        String result = chat(prompt, null);
        return parseAIResponse(result);
    }
}
```

---

## 6. 合同创建流程优化

### 6.1 多入口创建流程

```
┌──────────────────────────────────────────────────────────┐
│                    合同创建入口                            │
├──────────────────────────────────────────────────────────┤
│                                                          │
│   [从模板创建]          [上传Word]           [空白合同]    │
│        │                    │                    │      │
│        ▼                    ▼                    ▼      │
│   选择模板 ──────→   AI智能解析填充  ─────→  手动填写    │
│        │                    │                    │      │
│        └────────────────────┼────────────────────┘      │
│                             ▼                            │
│                    合同信息编辑页                          │
│                             │                            │
│              ┌──────────────┼──────────────┐             │
│              ▼              ▼              ▼             │
│         [保存草稿]    [上传附件]    [提交审批]            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 6.2 Word解析流程

```
用户上传Word文件
       │
       ▼
文件解析（mammoth.js 提取文本内容）
       │
       ▼
调用AI服务解析合同要素
       │
       ├── 甲方、乙方、金额、日期等字段
       │
       ▼
返回解析结果，高亮显示置信度低的字段
       │
       ▼
用户确认/修改AI解析结果
       │
       ▼
填充到合同表单
```

### 6.3 合同表单字段

```java
@Data
public class ContractCreateDTO {
    private String contractNo;        // 合同编号
    private String title;            // 合同标题
    private String type;             // 合同类型（关联BusinessFlow.businessKey）
    private String partyA;            // 甲方
    private String partyB;            // 乙方
    private BigDecimal amount;       // 合同金额
    private String currency;          // 币种
    private LocalDate signingDate;    // 签订日期
    private LocalDate startDate;     // 开始日期
    private LocalDate endDate;       // 结束日期
    private String paymentTerms;      // 付款条款
    private String deliveryTerms;     // 交付条款
    private String content;           // 合同内容（富文本）
    private List<Long> attachmentIds; // 附件ID列表
    private String businessKey;       // 业务类型标识（关联审批流程）
}
```

---

## 7. 审批流程可配置化

### 7.1 审批流程数据结构

```java
@Entity
@Table(name = "approval_flow_config")
public class ApprovalFlowConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String flowKey;           // 流程标识

    @Column(nullable = false, length = 100)
    private String flowName;         // 流程名称

    @Column(length = 500)
    private String description;       // 描述

    @Column(columnDefinition = "TEXT")
    private String flowDefinition;   // BPMN流程定义JSON

    private Integer status = 1;      // 0禁用 1启用

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
```

### 7.2 审批节点配置

```java
@Data
public class ApprovalNodeConfig {
    private String nodeId;            // 节点ID
    private String nodeName;          // 节点名称
    private String nodeType;          // approval/discard/auto

    // 审批人配置
    private String assigneeType;      // role/user/dept_leader/expression
    private String assigneeValue;     // 具体值（角色ID/用户ID/表达式）

    // 数据权限覆盖（可选）
    private Integer dataScope;        // 覆盖的数据范围类型
    private String dataDeptIds;       // 指定部门ID列表
    private Boolean override = false; // 是否覆盖

    // 会签/或签配置
    private Boolean counterSign;      // 是否会签（所有人通过才继续）
    private Integer passRate;         // 通过率（用于会签）

    // 超时配置
    private Integer timeoutHours;     // 超时时间（小时）
    private String timeoutAction;     // 超时动作：auto_pass/notify/skip
}
```

### 7.3 与业务流程配置联动

```java
// BusinessFlow 实体增加字段
public class BusinessFlow {
    // ... 现有字段 ...

    @Column(name = "approval_flow_key")
    private String approvalFlowKey;   // 关联的审批流程Key

    // 启动审批时，根据businessKey查找对应的审批流程
    public String findApprovalFlowKey() {
        return this.approvalFlowKey;
    }
}
```

### 7.4 审批流程执行

```java
@Service
public class ApprovalFlowExecutor {

    public void startApproval(Long businessId, String businessKey) {
        // 1. 根据businessKey查找BusinessFlow
        BusinessFlow flow = businessFlowService.getByBusinessKey(businessKey);

        // 2. 获取对应的审批流程配置
        ApprovalFlowConfig config = approvalFlowConfigService.getByKey(flow.getApprovalFlowKey());

        // 3. 解析流程定义，构建审批链
        List<ApprovalNodeConfig> nodes = parseFlowDefinition(config.getFlowDefinition());

        // 4. 启动Flowable流程实例
        RuntimeService runtimeService = flowableEngine.getRuntimeService();
        ProcessInstance instance = runtimeService.startProcessInstanceByKey(
            config.getFlowKey(),
            Collections.singletonMap("businessId", businessId)
        );

        // 5. 设置第一个任务的候选人/ assignee
        Task firstTask = taskService.createTaskQuery()
            .processInstanceId(instance.getId())
            .singleResult();
        setTaskAssignee(firstTask, nodes.get(0));
    }

    public void completeTask(String taskId, Map<String, Object> variables) {
        // 1. 获取当前任务节点配置
        Task task = taskService.createTaskQuery().taskId(taskId).singleResult();
        ApprovalNodeConfig nodeConfig = getNodeConfig(task.getTaskDefinitionKey());

        // 2. 执行数据权限检查
        checkDataScopePermission(task, nodeConfig);

        // 3. 完成任务
        taskService.complete(taskId, variables);

        // 4. 检查是否是会签节点，计算是否通过
        if (nodeConfig.getCounterSign()) {
            if (!checkCounterSignPass(task.getProcessInstanceId())) {
                // 会签未通过，驳回到发起人
                rejectToApplicant(task.getProcessInstanceId());
                return;
            }
        }

        // 5. 设置下一个任务的审批人
        Task nextTask = taskService.createTaskQuery()
            .processInstanceId(task.getProcessInstanceId())
            .singleResult();
        if (nextTask != null) {
            ApprovalNodeConfig nextNode = getNextNodeConfig(nodeConfig);
            setTaskAssignee(nextTask, nextNode);
        }
    }
}
```

---

## 8. 文件变更清单

### 8.1 前端变更

| 文件 | 变更类型 | 说明 |
|------|----------|------|
| `frontend/src/views/layout/components/Sidebar.vue` | 修改 | 系统设置菜单重构，添加子菜单浮层 |
| `frontend/src/modules/system/views/users.vue` | 修改 | 用户管理页面，按钮权限控制 |
| `frontend/src/modules/system/views/roles.vue` | 修改 | 角色管理页面 |
| `frontend/src/modules/system/views/role-permissions.vue` | 新增 | 权限分配页面 |
| `frontend/src/modules/system/views/departments.vue` | 修改 | 部门管理页面 |
| `frontend/src/modules/system/views/menus.vue` | 修改 | 菜单管理页面 |
| `frontend/src/modules/system/views/config.vue` | 新增 | 系统配置首页 |
| `frontend/src/modules/system/views/config-ai.vue` | 新增 | AI服务配置页面 |
| `frontend/src/modules/system/views/config-approval.vue` | 新增 | 审批规则配置页面 |
| `frontend/src/modules/system/views/config-file.vue` | 新增 | 文件存储配置页面 |
| `frontend/src/modules/system/views/config-notification.vue` | 新增 | 通知配置页面 |
| `frontend/src/modules/system/views/logs.vue` | 修改 | 操作日志页面 |
| `frontend/src/modules/contract/views/edit.vue` | 修改 | 合同创建优化，AI解析 |
| `frontend/src/modules/ai/` | 重构 | AI模块重构为可复用服务 |
| `frontend/src/stores/auth.js` | 修改 | 添加按钮权限、数据权限检查 |
| `frontend/src/directives/permission.js` | 新增 | 权限指令 |

### 8.2 后端变更

| 文件 | 变更类型 | 说明 |
|------|----------|------|
| `backend/.../entity/SysConfig.java` | 新增 | 系统配置实体 |
| `backend/.../entity/SysRoleMenu.java` | 修改 | 添加按钮权限JSON字段 |
| `backend/.../entity/ApprovalFlowConfig.java` | 新增 | 审批流程配置实体 |
| `backend/.../repository/SysConfigRepository.java` | 新增 | 配置数据访问 |
| `backend/.../repository/ApprovalFlowConfigRepository.java` | 新增 | 审批流程配置数据访问 |
| `backend/.../service/SysConfigService.java` | 新增 | 系统配置服务 |
| `backend/.../service/ApprovalFlowService.java` | 新增 | 审批流程服务 |
| `backend/.../service/AIService.java` | 重构 | AI服务重构为可复用服务 |
| `backend/.../service/impl/AIServiceImpl.java` | 重构 | 支持多Provider配置化 |
| `backend/.../service/impl/ContractService.java` | 修改 | 添加AI解析合同功能 |
| `backend/.../service/impl/ApprovalFlowExecutor.java` | 新增 | 审批流程执行器 |
| `backend/.../controller/SysConfigController.java` | 新增 | 系统配置API |
| `backend/.../controller/ApprovalFlowController.java` | 新增 | 审批流程配置API |
| `backend/.../security/DataScopeInterceptor.java` | 新增 | 数据权限拦截器 |
| `backend/.../config/SecurityConfig.java` | 修改 | 添加数据权限过滤器 |

---

## 9. API 接口设计

### 9.1 系统配置API

```
GET    /api/system/config              # 获取所有配置
GET    /api/system/config/{key}        # 获取单个配置
PUT    /api/system/config/{key}       # 更新配置
DELETE /api/system/config/{key}       # 删除配置
GET    /api/system/config/type/{type} # 按类型获取配置
```

### 9.2 权限API

```
GET    /api/system/permissions/menu    # 获取菜单权限树
GET    /api/system/permissions/button # 获取按钮权限列表
POST   /api/system/roles/{roleId}/permissions  # 分配权限
GET    /api/system/roles/{roleId}/data-scope    # 获取数据范围配置
PUT    /api/system/roles/{roleId}/data-scope    # 更新数据范围配置
```

### 9.3 AI服务API

```
POST   /api/ai/chat                   # 通用对话
POST   /api/ai/parse-contract         # 解析合同Word文档
POST   /api/ai/review                 # 合同智能审核
GET    /api/ai/models                 # 获取可用模型列表
```

### 9.4 审批流程API

```
GET    /api/approval/flows            # 获取所有审批流程
POST   /api/approval/flows            # 创建审批流程
PUT    /api/approval/flows/{id}       # 更新审批流程
DELETE /api/approval/flows/{id}       # 删除审批流程
GET    /api/approval/flows/{key}/nodes # 获取流程节点配置
POST   /api/approval/flows/{key}/deploy # 部署流程
```

---

## 10. 数据库变更

### 10.1 新增表

```sql
-- 系统配置表
CREATE TABLE sys_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_name VARCHAR(200) NOT NULL,
    config_type VARCHAR(50),
    config_value TEXT,
    description VARCHAR(500),
    status INT DEFAULT 1,
    sort INT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- 审批流程配置表
CREATE TABLE approval_flow_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flow_key VARCHAR(100) NOT NULL UNIQUE,
    flow_name VARCHAR(200) NOT NULL,
    description VARCHAR(500),
    flow_definition TEXT,
    status INT DEFAULT 1,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- 审批节点数据权限表
CREATE TABLE approval_node_data_scope (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_id BIGINT NOT NULL,
    node_id VARCHAR(100),
    data_scope INT,
    data_dept_ids TEXT,
    override BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (config_id) REFERENCES approval_flow_config(id)
);

-- 角色按钮权限表（扩展sys_role_menu）
ALTER TABLE sys_role_menu ADD COLUMN button_permissions TEXT COMMENT '按钮权限JSON';
```

### 10.2 数据初始化

```sql
-- 初始化系统配置项
INSERT INTO sys_config (config_key, config_name, config_type, config_value, description, sort) VALUES
('ai.api_url', 'AI服务地址', 'text', '', 'AI服务API地址', 1),
('ai.api_key', 'AI服务密钥', 'text', '', 'AI服务密钥', 2),
('ai.default_model', '默认模型', 'text', 'qwen2.5', '默认使用的AI模型', 3),
('ai.timeout', '超时时间(秒)', 'number', '30', 'AI请求超时时间', 4),
('approval.timeout_hours', '审批超时时间', 'number', '72', '审批超时时间（小时）', 10),
('approval.reminder_interval', '催办间隔', 'number', '24', '自动催办间隔（小时）', 11),
('file.max_size', '文件大小限制', 'number', '50', '最大上传文件大小（MB）', 20),
('file.allowed_types', '允许文件类型', 'text', 'doc,docx,pdf', '允许上传的文件类型', 21);
```

---

## 11. 验收标准

### 11.1 系统设置重构

- [ ] 系统设置作为顶级菜单显示在下拉中
- [ ] 二级菜单通过浮层/标签页形式展示
- [ ] 所有子页面可正常访问

### 11.2 权限体系

- [ ] 用户管理页面正确显示所有用户
- [ ] 角色管理可创建、编辑、删除角色
- [ ] 权限分配页面可分配菜单权限和按钮权限
- [ ] 数据权限配置正确生效（部门范围过滤）
- [ ] 审批节点可覆盖默认数据权限

### 11.3 系统配置中心

- [ ] 系统配置页面显示所有配置项
- [ ] AI服务配置可保存并生效
- [ ] 审批规则配置可保存并生效
- [ ] 配置文件大小、类型限制生效

### 11.4 AI模块

- [ ] AI服务通过配置动态切换Provider
- [ ] Word文档上传后可调用AI解析
- [ ] 解析结果正确填充到表单
- [ ] 合同智能审核功能可用

### 11.5 合同创建

- [ ] 支持从模板创建
- [ ] 支持上传Word自动解析
- [ ] 支持空白合同手动填写
- [ ] 合同提交后正确触发审批流程

### 11.6 审批流程

- [ ] 审批流程可配置（节点、审批人、超时等）
- [ ] 业务流程配置可关联审批流程
- [ ] 审批任务正确推送给对应审批人
- [ ] 会签/或签逻辑正确执行

---

## 12. 实施计划

### Phase 1: 系统设置重构与权限体系（预计3-4天）

1. 前端菜单结构重构
2. 后端SysConfig实体与API
3. RBAC完整实现（菜单+按钮+数据权限）
4. 权限指令与前端集成

### Phase 2: 系统配置中心（预计1-2天）

1. 配置管理页面开发
2. AI服务配置集成
3. 各类型配置保存与读取

### Phase 3: AI模块重构（预计2-3天）

1. AI服务接口抽象
2. Provider策略模式实现
3. 合同Word解析功能
4. 与现有AI审核功能整合

### Phase 4: 合同创建优化（预计2-3天）

1. 多入口创建流程整合
2. Word上传与AI解析集成
3. 表单与AI解析结果联动

### Phase 5: 审批流程完善（预计2-3天）

1. 审批流程配置页面
2. 审批流程执行器完善
3. 业务流程配置联动
4. 会签/或签逻辑实现

**总预计工期**: 10-15个工作日

---

**编写日期**: 2026-03-22
**状态**: 待评审
