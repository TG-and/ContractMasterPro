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

#### 解决方案

在 `designer.vue` 中，使用 `markRaw` 包裹静态配置对象，并确保属性更新时触发响应：

```javascript
// 修改前
const selectedNode = ref(null)

// 修改后
import { markRaw, triggerRef } from 'vue'

const selectedNode = ref(null)

// 在 handleNodeClick 中深拷贝数据，确保属性修改触发更新
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  // 或者直接引用并手动触发
  selectedNode.value = event.node
}
```

对于复杂属性（如 `approvers` 数组），使用 `watch` 深度监听并同步回节点：

```javascript
watch(selectedNode, (newVal) => {
  if (newVal && selectedNode.value) {
    // 同步属性变更回原始节点
    const originalNode = nodes.value.find(n => n.id === newVal.id)
    if (originalNode) {
      originalNode.data = { ...newVal.data }
    }
  }
}, { deep: true })
```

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

#### BusinessFlow 实体增强

当前 `BusinessFlow` 已支持基础映射，需要在流程启动时正确查询和使用：

```java
// FlowableWorkflowService.startProcessInstance() 增强
public Map<String, Object> startProcessInstance(String businessKey, Map<String, Object> variables) {
    // 1. 根据 businessKey 查询 BusinessFlow 配置
    BusinessFlow businessFlow = businessFlowRepository.findByBusinessKey(businessKey)
            .orElseThrow(() -> new RuntimeException("未找到业务流程配置: " + businessKey));

    // 2. 获取流程定义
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

在 `Contract` 实体中增加 `businessFlowId` 字段，标识该合同使用的业务流程配置。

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

        // 同步用户
        List<SysUser> users = userService.list();
        for (SysUser user : users) {
            identityService.saveUser(identityService.newUser(user.getUsername()));
        }

        // 同步角色
        List<SysRole> roles = roleService.list();
        for (SysRole role : roles) {
            Group group = identityService.newGroup(role.getCode());
            group.setName(role.getName());
            identityService.saveGroup(group);
        }

        // 关联用户-角色
        for (SysUser user : users) {
            List<String> roleCodes = userService.getRoleCodesByUserId(user.getId());
            for (String roleCode : roleCodes) {
                identityService.createMembership(user.getUsername(), roleCode);
            }
        }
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

```javascript
import { ref, watch, shallowRef } from 'vue'

// 使用 shallowRef 存储节点，避免深度响应式开销
const selectedNode = shallowRef(null)
const nodes = ref([])
const edges = ref([])

// 深度监听 selectedNode 变化，同步回原始节点
watch(selectedNode, (newNode) => {
  if (newNode) {
    const originalNode = nodes.value.find(n => n.id === newNode.id)
    if (originalNode) {
      originalNode.data = { ...newNode.data }
    }
  }
}, { deep: true })

// 点击节点时创建深拷贝
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  selectedEdge.value = null
}
```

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
-- 测试用户
INSERT INTO sys_user (username, name, dept_id) VALUES
('dept_manager', '部门经理', 1),
('finance_manager', '财务经理', 1),
('general_manager', '总经理', 1);

-- 测试角色
INSERT INTO sys_role (code, name) VALUES
('DEPT_MANAGER', '部门经理'),
('FINANCE_MANAGER', '财务经理'),
('GENERAL_MANAGER', '总经理');

-- 用户角色关联
INSERT INTO sys_user_role (user_id, role_id) VALUES
(2, 2),  -- 部门经理
(3, 3),  -- 财务经理
(4, 4);  -- 总经理

-- 业务流程配置
INSERT INTO sys_business_flow (business_key, business_name, process_definition_key, status) VALUES
('CONTRACT_APPROVAL', '合同审批', 'contractApproval', 1);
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
| `FlowableConfig.java` | 修改 | 批量加载 BPMN 文件 |
| `FlowableIdentityInitConfig.java` | 新增 | 用户/角色同步 |
| `FlowableWorkflowService.java` | 修改 | 增强流程启动逻辑 |
| `BusinessFlow.java` | 修改 | 增加 processDefinitionKey 字段 |
| `Contract.java` | 修改 | 增加 businessFlowId 字段 |
| `designer.vue` | 修改 | 修复属性绑定 |
| `FlowableController.java` | 修改 | 增加批量部署 API |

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
