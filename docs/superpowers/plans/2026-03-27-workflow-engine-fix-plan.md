# 流程引擎修复与业务映射实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 修复流程设计器属性绑定、实现 BPMN 批量部署、初始化 Flowable Identity、完善业务映射

**Architecture:**
- 前端：修复 Vue Flow 的 shallowRef 属性绑定问题
- 后端：修改 FlowableConfig 批量加载 BPMN、新增 FlowableIdentityInitConfig 同步用户/角色、增强 FlowableWorkflowService 流程启动逻辑
- 数据库：BusinessFlow 和 Contract 实体增加字段

**Tech Stack:** Spring Boot 3.2, Flowable 6.8, Vue 3, Vue Flow

---

## Chunk 1: 设计器属性绑定修复

**Files:**
- Modify: `frontend/src/modules/workflow/views/designer.vue`

- [ ] **Step 1: 备份当前 designer.vue**

```bash
cp frontend/src/modules/workflow/views/designer.vue frontend/src/modules/workflow/views/designer.vue.bak
```

- [ ] **Step 2: 添加 import 语句**

在 `frontend/src/modules/workflow/views/designer.vue` 第 203 行附近，找到：
```javascript
import { ref, reactive, computed, onMounted, shallowRef } from 'vue'
```

修改为：
```javascript
import { ref, watch, shallowRef } from 'vue'
```

- [ ] **Step 3: 修改 selectedNode 为 shallowRef**

找到（约第 287 行）：
```javascript
const selectedNode = ref(null)
```

修改为：
```javascript
const selectedNode = shallowRef(null)
```

- [ ] **Step 4: 添加 watch 监听器**

在 `onMounted` 之前（约第 305 行）添加：
```javascript
// 深度监听 selectedNode 变化，同步属性变更回原始节点
watch(selectedNode, (newNode) => {
  if (newNode) {
    const originalNode = nodes.value.find(n => n.id === newNode.id)
    if (originalNode) {
      Object.assign(originalNode.data, newNode.data)
    }
  }
}, { deep: true })
```

- [ ] **Step 5: 修改 handleNodeClick 方法**

找到（约第 444-448 行）：
```javascript
const handleNodeClick = (event) => {
  selectedNode.value = event.node
  selectedEdge.value = null
}
```

修改为：
```javascript
const handleNodeClick = (event) => {
  selectedNode.value = JSON.parse(JSON.stringify(event.node))
  selectedEdge.value = null
}
```

- [ ] **Step 6: 修改 handlePaneClick 方法确保取消选中时同步**

找到（约第 456-459 行）：
```javascript
const handlePaneClick = () => {
  selectedNode.value = null
  selectedEdge.value = null
}
```

保持不变（因为清空不需要同步）

- [ ] **Step 7: 验证修改**

```bash
cd frontend && npm run dev
```

打开 http://localhost:3005/#/workflow/designer，拖拽审批节点到画布，点击节点，修改属性值，确认属性面板的修改能同步到节点。

- [ ] **Step 8: 提交**

```bash
git add frontend/src/modules/workflow/views/designer.vue
git commit -m "fix: 修复设计器属性面板双向绑定

- 使用 shallowRef 替代 ref 存储选中节点
- 添加 watch 深度监听同步属性变更
- handleNodeClick 使用深拷贝避免干扰 Vue Flow 内部状态
"
```

---

## Chunk 2: BPMN 批量自动部署

**Files:**
- Modify: `backend/src/main/java/com/contract/config/FlowableConfig.java`

- [ ] **Step 1: 读取当前 FlowableConfig.java**

确认当前实现（已在前面的会话中读取）

- [ ] **Step 2: 修改 processEngineConfiguration 方法**

找到（约第 27-48 行）：
```java
@Bean
public SpringProcessEngineConfiguration processEngineConfiguration() {
    SpringProcessEngineConfiguration config = new SpringProcessEngineConfiguration();
    config.setDataSource(dataSource);
    config.setTransactionManager(new DataSourceTransactionManager(dataSource));
    config.setDatabaseSchemaUpdate("true");
    config.setAsyncExecutorActivate(true);
    config.setHistory("full");

    // 部署流程
    try {
        Resource resource = resourceLoader.getResource("classpath:processes/contract-approval.bpmn20.xml");
        if (resource.exists()) {
            config.setDeploymentResources(new Resource[]{resource});
            config.setDeploymentName("contractApproval");
        }
    } catch (Exception e) {
        // 忽略，如果文件不存在
    }

    return config;
}
```

修改为：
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
        if (resources != null && resources.length > 0) {
            config.setDeploymentResources(resources);
            config.setDeploymentName("auto-deploy");
            log.info("发现 {} 个 BPMN 流程文件待部署", resources.length);
        }
    } catch (Exception e) {
        log.warn("BPMN 文件扫描失败: {}", e.getMessage());
    }

    return config;
}
```

- [ ] **Step 3: 验证 BPMN 文件存在**

```bash
ls -la backend/src/main/resources/processes/
```

应看到：`contract-approval.bpmn20.xml`, `contract-approval-2level.bpmn20.xml`, `contract-approval-3level.bpmn20.xml`

- [ ] **Step 4: 重启后端验证**

```bash
cd backend && mvn spring-boot:run
```

查看日志，确认：
```
发现 3 个 BPMN 流程文件待部署
```

- [ ] **Step 5: 通过 API 验证流程部署**

```bash
curl -X GET http://localhost:8080/api/flowable/process-definitions \
  -H "Authorization: Bearer $(curl -s -X POST http://localhost:8080/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"admin123"}' | jq -r '.data')"
```

确认返回 3 个流程定义

- [ ] **Step 6: 提交**

```bash
git add backend/src/main/java/com/contract/config/FlowableConfig.java
git commit -m "feat: 批量加载所有 BPMN 流程文件

- 使用 getResources 扫描 processes/*.bpmn20.xml
- 自动部署所有发现的流程文件
"
```

---

## Chunk 3: Flowable Identity 初始化

**Files:**
- Create: `backend/src/main/java/com/contract/config/FlowableIdentityInitConfig.java`
- Read: `backend/src/main/java/com/contract/service/SysUserService.java` (确认 userService.list() 方法)
- Read: `backend/src/main/java/com/contract/service/SysRoleService.java` (确认 roleService.list() 方法)

- [ ] **Step 1: 创建 FlowableIdentityInitConfig.java**

```java
package com.contract.config;

import com.contract.service.SysRoleService;
import com.contract.service.SysUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.flowable.engine.ProcessEngine;
import org.flowable.idm.api.Group;
import org.flowable.idm.api.Membership;
import org.flowable.idm.api.User;
import org.flowable.idm.api.IdentityService;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class FlowableIdentityInitConfig implements ApplicationListener<ContextRefreshedEvent> {

    private final ProcessEngine processEngine;
    private final SysUserService userService;
    private final SysRoleService roleService;

    @Override
    public void onApplicationEvent(ContextRefreshedEvent event) {
        // 避免重复初始化
        if (event.getApplicationContext().getParent() != null) {
            return;
        }

        IdentityService identityService = processEngine.getIdentityService();

        // 同步用户（幂等性：先检查是否存在）
        List<?> users = userService.list();
        for (Object userObj : users) {
            com.contract.entity.SysUser user = (com.contract.entity.SysUser) userObj;
            User existing = identityService.createUserQuery()
                    .userId(user.getUsername()).singleResult();
            if (existing == null) {
                User newUser = identityService.newUser(user.getUsername());
                newUser.setDisplayName(user.getName());
                newUser.setEmail(user.getEmail());
                newUser.setPassword(user.getPassword());
                identityService.saveUser(newUser);
            }
        }

        // 同步角色（幂等性：先检查是否存在）
        List<?> roles = roleService.list();
        for (Object roleObj : roles) {
            com.contract.entity.SysRole role = (com.contract.entity.SysRole) roleObj;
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
        for (Object userObj : users) {
            com.contract.entity.SysUser user = (com.contract.entity.SysUser) userObj;
            List<String> roleCodes = userService.getRoleCodesByUserId(user.getId());
            for (String roleCode : roleCodes) {
                List<?> memberships = identityService.createMembershipQuery()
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

- [ ] **Step 2: 验证 SysUserService 有 list() 方法**

```bash
grep -n "list()" backend/src/main/java/com/contract/service/SysUserService.java | head -5
```

如果没有，需要先确认方法名或创建

- [ ] **Step 3: 验证 SysUserService 有 getRoleCodesByUserId 方法**

如果没有，需要在 SysUserService 中添加：
```java
public List<String> getRoleCodesByUserId(Long userId) {
    // 实现获取用户角色代码列表
}
```

- [ ] **Step 4: 重启后端验证**

```bash
cd backend && mvn spring-boot:run
```

查看日志，确认：
```
Flowable Identity 初始化完成: 用户数=X, 角色数=Y
```

- [ ] **Step 5: 验证 Flowable 用户表**

```bash
# 登录后访问 Flowable API
curl -X GET "http://localhost:8080/api/flowable/users" \
  -H "Authorization: Bearer $TOKEN"
```

- [ ] **Step 6: 提交**

```bash
git add backend/src/main/java/com/contract/config/FlowableIdentityInitConfig.java
git commit -m "feat: 添加 Flowable Identity 初始化配置

- 实现 ApplicationListener<ContextRefreshedEvent>
- 启动时同步系统用户/角色到 Flowable
- 使用幂等性检查避免重复创建
"
```

---

## Chunk 4: BusinessFlow 实体增强

**Files:**
- Modify: `backend/src/main/java/com/contract/entity/BusinessFlow.java`
- Modify: `backend/src/main/java/com/contract/repository/BusinessFlowRepository.java`

- [ ] **Step 1: 读取 BusinessFlow.java**

确认当前字段（已在前面的会话中读取）

- [ ] **Step 2: 添加 processDefinitionKey 字段**

找到（约第 41-42 行）：
```java
@Column(name = "process_definition_id")
private String processDefinitionId;
```

在这之后添加：
```java
/**
 * 流程定义 Key（用于启动流程）
 */
@Column(name = "process_definition_key")
private String processDefinitionKey;
```

- [ ] **Step 3: 在 BusinessFlowRepository 添加查询方法**

```java
Optional<BusinessFlow> findByBusinessKey(String businessKey);
```

检查是否已存在（可能已存在）

- [ ] **Step 4: 重启后端并通过 API 创建测试数据**

```bash
curl -X POST "http://localhost:8080/api/business-flows" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "businessKey": "CONTRACT_APPROVAL",
    "businessName": "合同审批",
    "processDefinitionKey": "contractApproval",
    "status": 1
  }'
```

- [ ] **Step 5: 提交**

```bash
git add backend/src/main/java/com/contract/entity/BusinessFlow.java
git commit -m "feat: BusinessFlow 增加 processDefinitionKey 字段

- 用于存储流程定义 Key，支持版本管理
"
```

---

## Chunk 5: FlowableWorkflowService 流程启动增强

**Files:**
- Modify: `backend/src/main/java/com/contract/service/FlowableWorkflowService.java`

- [ ] **Step 1: 读取 FlowableWorkflowService.java**

确认 startProcessInstance 方法（约第 189-217 行）

- [ ] **Step 2: 添加 BusinessFlowRepository 注入**

找到（约第 39-46 行），在类中添加：
```java
@Autowired
private BusinessFlowRepository businessFlowRepository;
```

- [ ] **Step 3: 添加 parseJson 辅助方法**

在类末尾添加：
```java
private Map<String, Object> parseJson(String json) {
    if (json == null || json.isEmpty()) {
        return new HashMap<>();
    }
    try {
        return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {});
    } catch (Exception e) {
        log.warn("JSON 解析失败: {}", e.getMessage());
        return new HashMap<>();
    }
}
```

- [ ] **Step 4: 修改 startProcessInstance 方法**

找到（约第 189-217 行），替换为：
```java
public Map<String, Object> startProcessInstance(String businessKey, Map<String, Object> variables) {
    // 1. 根据 businessKey 查询 BusinessFlow 配置
    BusinessFlow businessFlow = businessFlowRepository.findByBusinessKey(businessKey)
            .orElseThrow(() -> new RuntimeException("未找到业务流程配置: " + businessKey));

    // 2. 获取流程定义（使用 Key 而非 ID，支持版本管理）
    String processDefinitionKey = businessFlow.getProcessDefinitionKey();
    if (processDefinitionKey == null || processDefinitionKey.isEmpty()) {
        throw new RuntimeException("业务流程未配置流程定义 Key: " + businessKey);
    }

    ProcessDefinition processDefinition = getProcessDefinitionByKey(processDefinitionKey);
    if (processDefinition == null) {
        throw new RuntimeException("流程定义不存在: " + processDefinitionKey);
    }

    // 3. 合并流程变量（配置变量 + 传入变量）
    Map<String, Object> mergedVariables = new HashMap<>();
    if (businessFlow.getProcessVariables() != null) {
        Map<String, Object> configVars = parseJson(businessFlow.getProcessVariables());
        mergedVariables.putAll(configVars);
    }
    if (variables != null) {
        mergedVariables.putAll(variables);
    }

    // 4. 启动流程
    return startProcessInstance(processDefinitionKey, businessKey, mergedVariables);
}
```

- [ ] **Step 5: 添加 ObjectMapper 字段**

在类顶部添加：
```java
@Autowired
private ObjectMapper objectMapper;
```

或使用构造器注入

- [ ] **Step 6: 重启后端验证**

创建合同并启动流程，确认使用 BusinessFlow 配置的 processDefinitionKey

- [ ] **Step 7: 提交**

```bash
git add backend/src/main/java/com/contract/service/FlowableWorkflowService.java
git commit -m "feat: 增强 FlowableWorkflowService 流程启动逻辑

- 根据 BusinessFlow 配置获取流程定义 Key
- 合并配置变量和传入变量
- 支持流程版本管理
"
```

---

## Chunk 6: 多用户测试验证

**Files:**
- 使用现有 API 进行测试

- [ ] **Step 1: 启动后端（如果未运行）**

```bash
cd backend && mvn spring-boot:run
```

- [ ] **Step 2: 以 admin 登录并创建测试用户**

```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data')

# 创建测试用户
curl -X POST "http://localhost:8080/api/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "dept_manager",
    "password": "password123",
    "name": "部门经理",
    "email": "dept@example.com"
  }'
```

- [ ] **Step 3: 创建测试角色并分配给用户**

在系统管理界面创建：
- 角色：DEPT_MANAGER (部门经理)
- 角色：FINANCE_MANAGER (财务经理)
- 角色：GENERAL_MANAGER (总经理)

并将角色分配给相应用户

- [ ] **Step 4: 创建合同并启动审批流程**

```bash
curl -X POST "http://localhost:8080/api/contracts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试合同-金额15万",
    "amount": 150000,
    "type": "PURCHASE"
  }'
```

- [ ] **Step 5: 以部门经理身份查看待办**

```bash
DEPT_TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"dept_manager","password":"password123"}' | jq -r '.data')

curl -X GET "http://localhost:8080/api/approval/tasks?assignee=dept_manager" \
  -H "Authorization: Bearer $DEPT_TOKEN"
```

确认部门经理能看到待办

- [ ] **Step 6: 部门经理审批**

```bash
# 获取任务 ID
TASK_ID=$(curl -s -X GET "http://localhost:8080/api/approval/tasks?assignee=dept_manager" \
  -H "Authorization: Bearer $DEPT_TOKEN" | jq -r '.data[0].id')

curl -X POST "http://localhost:8080/api/approval/approve" \
  -H "Authorization: Bearer $DEPT_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"taskId\": \"$TASK_ID\",
    \"comment\": \"同意\"
  }"
```

- [ ] **Step 7: 以财务经理身份验证待办传递**

```bash
FINANCE_TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"finance_manager","password":"password123"}' | jq -r '.data')

curl -X GET "http://localhost:8080/api/approval/tasks?assignee=finance_manager" \
  -H "Authorization: Bearer $FINANCE_TOKEN"
```

确认财务经理能看到待办（如果条件分支走到财务审批）

- [ ] **Step 8: 提交测试结果**

```bash
git add -A
git commit -m "test: 多用户审批流程验证完成
- 部门经理可以查看并审批待办
- 审批后流程正确传递到下一节点
"
```

---

## Chunk 7: 条件分支验证（可选，如果时间允许）

**Files:**
- 查看现有 BPMN 文件中的条件表达式

- [ ] **Step 1: 查看 contract-approval-2level.bpmn20.xml 中的条件配置**

```bash
cat backend/src/main/resources/processes/contract-approval-2level.bpmn20.xml | grep -A5 "conditionExpression"
```

- [ ] **Step 2: 创建不同金额的合同测试分支**

```bash
# 测试金额 < 100000 (一级审批)
curl -X POST "http://localhost:8080/api/contracts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试合同-金额5万",
    "amount": 50000,
    "type": "PURCHASE"
  }'

# 测试金额 >= 100000 (二级审批)
curl -X POST "http://localhost:8080/api/contracts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试合同-金额20万",
    "amount": 200000,
    "type": "PURCHASE"
  }'
```

- [ ] **Step 3: 验证流程走向**

检查不同金额的合同是否走不同的审批路径

---

## 验收标准检查

- [ ] **设计器可用** - 拖拽节点到画布后，点击节点，属性面板显示正确，点击属性值可以编辑，修改后节点数据同步更新
- [ ] **多流程加载** - 后端启动后，日志显示 "发现 3 个 BPMN 流程文件待部署"，API 能查询到 3 个流程定义
- [ ] **业务映射** - 创建合同并启动审批流程时，根据 BusinessFlow 配置的 processDefinitionKey 正确启动对应流程
- [ ] **多用户审批** - 不同角色的用户登录后只能看到分配给自己的待办，审批后流程正确传递
- [ ] **条件分支** - 不同金额的合同走不同的审批路径（如果 BPMN 配置了条件表达式）
