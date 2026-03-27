# 流程引擎修复与业务映射设计方案

## 1. 背景与目标

### 1.1 问题描述

当前系统存在以下问题：

| 问题 | 影响 |
|------|------|
| 设计器属性面板绑定失效 | 点击节点后属性显示正常，但修改值后节点数据未更新，设计器无法正常使用 |
| 流程引擎只加载一个 BPMN | `FlowableConfig` 硬编码只加载 `contract-approval.bpmn20.xml`，其他流程无法使用 |
| 多用户任务不可见 | Flowable identity service 未初始化，导致任务分配给用户/角色后，相关用户无法查询到待办任务 |

### 1.2 目标

1. 修复设计器属性面板的双向绑定问题
2. 实现 BPMN 流程文件自动批量加载
3. 完善合同类型 → 流程定义的业务映射机制
4. 初始化 Flowable identity service，实现用户-角色-任务正确映射
5. 验证多用户场景下的审批流程

---

## 2. 技术方案

### 2.1 设计器属性绑定修复

#### 问题根因

Vue Flow 内部使用 `shallowRef` 存储节点数据：
- 节点对象的引用是响应式的
- 但 `data` 对象的属性变更不会触发视图更新

#### 解决方案（统一方案）

采用 **shallowRef + watch 同步** 方案：

```javascript
import { ref, watch, shallowRef } from 'vue'

// 使用 shallowRef 存储选中节点，避免深度响应式开销
const selectedNode = shallowRef(null)
const nodes = ref([])
const edges = ref([])

// 监听 selectedNode 变化，同步属性变更回原始节点
watch(selectedNode, (newNode) => {
  if (newNode) {
    const originalNode = nodes.value.find(n => n.id === newNode.id)
    if (originalNode) {
      // 同步所有属性变更
      Object.assign(originalNode.data, newNode.data)
    }
  }
}, { deep: true })

// 点击节点时创建深拷贝，避免直接修改 Vue Flow 内部状态
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  selectedEdge.value = null
}
```

**原理说明：**
1. `shallowRef` 存储选中节点的拷贝
2. 用户在属性面板修改时，只更新 `selectedNode.value` 的属性
3. `watch` 深度监听检测到变化后，同步回 `nodes.value` 中的原始节点
4. `JSON.parse(JSON.stringify())` 确保是独立拷贝，不会干扰 Vue Flow 内部状态

### 2.2 BPMN 批量自动部署

#### 当前问题

`FlowableConfig` 只加载单个 BPMN 文件：
```java
Resource resource = resourceLoader.getResource("classpath:processes/contract-approval.bpmn20.xml");
```

#### 解决方案

修改 `FlowableConfig` 扫描并部署所有 BPMN 文件：

```java
@Bean
public SpringProcessEngineConfiguration processEngineConfiguration() {
    SpringProcessEngineConfiguration config = new SpringProcessEngineConfiguration();
    config.setDataSource(dataSource);
    config.setTransactionManager(new DataSourceTransactionManager(dataSource));
    config.setDatabaseSchemaUpdate("true");
    config.setAsyncExecutorActivate(true);
    config.setHistory("full");

    // 扫描并部署所有 BPMN 文件
    try {
        Resource[] resources = resourceLoader.getResources("classpath:processes/*.bpmn20.xml");
        if (resources.length > 0) {
            config.setDeploymentResources(resources);
            config.setDeploymentName("auto-deploy");
        }
    } catch (Exception e) {
        log.warn("BPMN 文件扫描失败", e);
    }

    return config;
}
```

### 2.3 业务映射完善

#### BusinessFlow 实体结构

现有 `BusinessFlow` 实体字段：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Long | 主键 |
| `businessKey` | String | 业务标识（唯一），如 `CONTRACT_APPROVAL` |
| `businessName` | String | 业务名称 |
| `processDefinitionId` | String | 流程定义 ID（Flowable 生成） |
| `processDefinitionName` | String | 流程定义名称 |
| `processDefinitionVersion` | Integer | 流程版本 |
| `processVariables` | TEXT | JSON 格式的流程变量配置 |

**需要新增字段：**

| 字段 | 类型 | 说明 |
|------|------|------|
| `processDefinitionKey` | String | 流程定义 Key（如 `contractApproval`），用于启动流程 |

#### 流程启动增强

```java
// FlowableWorkflowService.startProcessInstance() 增强
public Map<String, Object> startProcessInstance(String businessKey, Map<String, Object> variables) {
    // 1. 根据 businessKey 查询 BusinessFlow 配置
    BusinessFlow businessFlow = businessFlowRepository.findByBusinessKey(businessKey)
            .orElseThrow(() -> new RuntimeException("未找到业务流程配置: " + businessKey));

    // 2. 获取流程定义（使用 Key 而非 ID，支持版本管理）
    String processDefinitionKey = businessFlow.getProcessDefinitionKey();
    ProcessDefinition processDefinition = getProcessDefinitionByKey(processDefinitionKey);

    // 3. 合并流程变量（业务变量 + 配置变量）
    Map<String, Object> mergedVariables = new HashMap<>();
    if (businessFlow.getProcessVariables() != null) {
        // 解析 JSON 格式的流程变量
        Map<String, Object> configVars = parseJson(businessFlow.getProcessVariables());
        mergedVariables.putAll(configVars);
    }
    if (variables != null) {
        mergedVariables.putAll(variables);
    }

    // 4. 启动流程
    return doStartProcessInstance(processDefinitionKey, businessKey, mergedVariables);
}
```

#### 合同与流程关联

在 `Contract` 实体中增加 `businessFlowId` 字段（可选），标识该合同使用的业务流程配置。如果不指定，则使用默认业务流程。

### 2.4 Flowable Identity 初始化

#### 问题根因

Flowable 内部的用户/角色表与系统数据库隔离，导致任务分配给 `candidateUser` 或 `candidateGroup` 时无法匹配。

#### 解决方案

实现 `FlowableAutoDeployConfig` 或 `FlowableIdentityInitConfig`，在启动时同步系统用户/角色到 Flowable：

```java
@Component
public class FlowableIdentityInitConfig implements ApplicationListener<ContextRefreshedEvent> {

    @Autowired
    private ProcessEngine processEngine;

    @Autowired
    private SysUserService userService;

    @Autowired
    private SysRoleService roleService;

    @Override
    public void onApplicationEvent(ContextRefreshedEvent event) {
        IdentityService identityService = processEngine.getIdentityService();

        // 同步用户（幂等性：先检查是否存在）
        List<SysUser> users = userService.list();
        for (SysUser user : users) {
            User existing = identityService.createUserQuery()
                    .userId(user.getUsername()).singleResult();
            if (existing == null) {
                User newUser = identityService.newUser(user.getUsername());
                newUser.setDisplayName(user.getName());
                newUser.setEmail(user.getEmail());
                newUser.setPassword(user.getPassword()); // 实际应用中应加密
                identityService.saveUser(newUser);
            }
        }

        // 同步角色（幂等性：先检查是否存在）
        List<SysRole> roles = roleService.list();
        for (SysRole role : roles) {
            Group existing = identityService.createGroupQuery()
                    .groupCode(role.getCode()).singleResult();
            if (existing == null) {
                Group group = identityService.newGroup(role.getCode());
                group.setName(role.getName());
                group.setType("assignment");
                identityService.saveGroup(group);
            }
        }

        // 关联用户-角色（幂等性：先检查是否已存在）
        for (SysUser user : users) {
            List<String> roleCodes = userService.getRoleCodesByUserId(user.getId());
            for (String roleCode : roleCodes) {
                // 检查 Membership 是否已存在
                List<Membership> memberships = identityService.createMembershipQuery()
                        .userId(user.getUsername())
                        .groupId(roleCode)
                        .list();
                if (memberships.isEmpty()) {
                    identityService.createMembership(user.getUsername(), roleCode);
                }
            }
        }

        log.info("Flowable Identity 初始化完成: 用户数={}, 角色数={}", users.size(), roles.size());
    }
}
```

### 2.5 条件表达式传递

#### 问题

流程网关的条件表达式如 `${amount > 100000}` 需要流程变量中包含 `amount`。

#### 解决方案

在启动流程时确保传递所有业务变量：

```java
// 启动合同审批流程
Map<String, Object> variables = new HashMap<>();
variables.put("amount", contract.getAmount());
variables.put("contractType", contract.getType());
variables.put("initiator", contract.getCreator());

ProcessInstance pi = runtimeService.startProcessInstanceByKey(
    "contractApproval",  // processDefinitionKey
    contract.getId().toString(),  // businessKey
    variables
);
```

---

## 3. 流程设计器修复细节

### 3.1 属性面板绑定修复

#### 修改文件
- `frontend/src/modules/workflow/views/designer.vue`

#### 核心修改

**方案：shallowRef + watch 同步（详细实现）**

```javascript
import { ref, watch, shallowRef } from 'vue'

// 1. 使用 shallowRef 存储选中节点
const selectedNode = shallowRef(null)
const selectedEdge = ref(null)

// 2. 原有节点数组
const nodes = ref([])
const edges = ref([])

// 3. 深度监听 selectedNode 变化，同步回原始节点
watch(selectedNode, (newNode) => {
  if (newNode) {
    const originalNode = nodes.value.find(n => n.id === newNode.id)
    if (originalNode) {
      // 使用 Object.assign 同步所有属性变更
      Object.assign(originalNode.data, newNode.data)
    }
  }
}, { deep: true })

// 4. 点击节点时创建深拷贝
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  selectedEdge.value = null
}

// 5. 取消选中
const handlePaneClick = () => {
  selectedNode.value = null
  selectedEdge.value = null
}
```

**为什么这样设计：**
- `shallowRef` 避免 Vue Flow 节点整体被深度响应式化
- `JSON.parse(JSON.stringify())` 创建独立拷贝，修改不会影响原 Vue Flow 状态
- `watch` + `Object.assign` 确保属性变更同步回原始节点

### 3.2 审批节点属性配置

#### 当前状态
- ✅ 审批人类型选择（用户/角色）
- ✅ 用户选择器
- ✅ 角色选择器
- ✅ 审批期限

#### 待增强
- ❌ 会签/或签配置
- ❌ 抄送人配置
- ❌ 催办提醒配置

---

## 4. 测试方案

### 4.1 测试场景

| 场景 | 测试步骤 | 预期结果 |
|------|---------|---------|
| 属性绑定 | 在设计器拖拽审批节点 → 点击节点 → 修改名称 → 保存 → 重新加载 | 节点名称正确保存和显示 |
| 流程发布 | 设计包含条件分支的流程 → 发布 → 查看 Flowable 管理后台 | 流程定义正确部署 |
| 单用户审批 | 用户 A 提交合同 → 用户 A 查看待办 → 审批通过 | 待办列表正确显示，状态正确更新 |
| 多角色审批 | 提交合同 → 部门经理审批 → 财务经理审批 → 总经理审批 | 每个角色的待办正确显示 |
| 条件分支 | 提交金额 15 万合同 → 查看流程走向 | 流程正确进入二级审批分支 |

### 4.2 测试数据准备

```sql
-- 测试用户（假设表结构：id, username, password, name, email, dept_id, status, create_time）
INSERT INTO sys_user (id, username, password, name, email, dept_id, status) VALUES
(2, 'dept_manager', '$2a$10$xxx', '部门经理', 'dept@example.com', 1, 1),
(3, 'finance_manager', '$2a$10$xxx', '财务经理', 'finance@example.com', 1, 1),
(4, 'general_manager', '$2a$10$xxx', '总经理', 'gm@example.com', 1, 1);

-- 测试角色（假设表结构：id, code, name, description, status）
INSERT INTO sys_role (id, code, name, description, status) VALUES
(2, 'DEPT_MANAGER', '部门经理', '部门经理角色', 1),
(3, 'FINANCE_MANAGER', '财务经理', '财务经理角色', 1),
(4, 'GENERAL_MANAGER', '总经理', '总经理角色', 1);

-- 用户角色关联（假设表结构：user_id, role_id）
INSERT INTO sys_user_role (user_id, role_id) VALUES
(2, 2),  -- 部门经理
(3, 3),  -- 财务经理
(4, 4);  -- 总经理

-- 业务流程配置（注意：字段名与设计文档保持一致）
INSERT INTO sys_business_flow (id, business_key, business_name, process_definition_key, status, create_time) VALUES
(1, 'CONTRACT_APPROVAL', '合同审批', 'contractApproval', 1, NOW());
```

### 4.3 验证命令

```bash
# 1. 启动后端
cd backend && mvn spring-boot:run

# 2. 登录管理员账号，创建测试用户和角色
# POST /api/auth/login
# Body: { "username": "admin", "password": "admin123" }

# 3. 创建合同并启动审批流程
# POST /api/contracts
# Body: { "name": "测试合同", "amount": 150000, "type": "PURCHASE" }

# 4. 使用部门经理账号登录，查看待办
# GET /api/approval/tasks?assignee=dept_manager

# 5. 审批后，使用财务经理账号查看待办
# GET /api/approval/tasks?assignee=finance_manager
```

---

## 5. 文件修改清单

| 文件 | 修改类型 | 修改内容 |
|------|---------|---------|
| `backend/src/main/java/com/contract/config/FlowableConfig.java` | 修改 | 批量加载 BPMN 文件 |
| `backend/src/main/java/com/contract/config/FlowableIdentityInitConfig.java` | 新增 | 用户/角色同步（幂等） |
| `backend/src/main/java/com/contract/service/FlowableWorkflowService.java` | 修改 | 增强流程启动逻辑 |
| `backend/src/main/java/com/contract/entity/BusinessFlow.java` | 修改 | 增加 processDefinitionKey 字段 |
| `backend/src/main/java/com/contract/entity/Contract.java` | 修改 | 增加 businessFlowId 字段 |
| `frontend/src/modules/workflow/views/designer.vue` | 修改 | 修复属性绑定（shallowRef + watch） |
| `backend/src/main/java/com/contract/controller/FlowableController.java` | 修改 | 增加批量部署 API |

---

## 6. 风险与约束

### 6.1 风险

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| Flowable 表结构变更 | 可能导致数据丢失 | 测试环境先验证 |
| 身份同步冲突 | 重复同步 | 使用 upsert 逻辑 |

### 6.2 约束

- Flowable 6.8 与 Spring Boot 3.2 兼容
- Vue Flow 版本需与当前版本兼容
- 测试需使用独立 H2 数据库

---

## 7. 验收标准

1. **设计器可用** - 拖拽节点、配置属性、保存、发布全流程正常
2. **多流程加载** - 三个 BPMN 文件都能被加载和部署
3. **业务映射** - 合同能正确关联并启动对应流程
4. **多用户审批** - 不同角色能看到自己的待办并完成审批
5. **条件分支** - 金额条件能正确触发不同审批路径
