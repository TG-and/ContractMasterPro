# 数据权限过滤实施计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan.

**Goal:** 实现基于角色的数据权限过滤：普通员工只能看到自己提交的合同，法务账号只能看到分配给自己的审批任务，法务总监可看到所有法务节点任务

**Architecture:** 在后端实现角色检测逻辑，根据用户角色Code(legal/employee/legal_director)决定查询范围；前端合同编辑页增加法务审批人下拉框

**Tech Stack:** Spring Boot 3.2 + Flowable 6.8 + Vue 3 + Element Plus

---

## Chunk 1: 后端 - 获取法务部成员列表API

**Files:**
- Create: `backend/src/main/java/com/contract/controller/UserController.java` (新增)
- Modify: `backend/src/main/java/com/contract/repository/UserRepository.java`
- Modify: `backend/src/main/java/com/contract/repository/SysRoleRepository.java`

### Task 1.1: 创建获取法务成员的API

**Files:**
- Create: `backend/src/main/java/com/contract/controller/UserController.java`

```java
package com.contract.controller;

import com.contract.entity.SysUser;
import com.contract.repository.SysRoleRepository;
import com.contract.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 用户管理控制器 - 提供法务成员列表等接口
 */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final SysRoleRepository roleRepository;

    /**
     * 获取法务部成员列表（legal和legal_director角色）
     */
    @GetMapping("/legal-members")
    public ResponseEntity<Map<String, Object>> getLegalMembers() {
        // 查找legal和legal_director角色
        var legalRole = roleRepository.findByCode("legal").orElse(null);
        var directorRole = roleRepository.findByCode("legal_director").orElse(null);

        List<SysUser> legalMembers = userRepository.findByStatus(1).stream()
                .filter(u -> {
                    if (legalRole != null && u.getRoleId() != null && u.getRoleId().equals(legalRole.getId())) {
                        return true;
                    }
                    if (directorRole != null && u.getRoleId() != null && u.getRoleId().equals(directorRole.getId())) {
                        return true;
                    }
                    return false;
                })
                .collect(Collectors.toList());

        List<Map<String, Object>> members = legalMembers.stream()
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "username", u.getUsername(),
                        "realName", u.getRealName() != null ? u.getRealName() : u.getUsername(),
                        "role", u.getRoleId() != null && directorRole != null && u.getRoleId().equals(directorRole.getId()) ? "legal_director" : "legal"
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(Map.of("data", members));
    }
}
```

**验证：**
```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/users/legal-members
```

Expected: `{"data":[{"id":3,"username":"legal","realName":"法务专员","role":"legal"},...]}` 或空数组 `{"data":[]}`

---

## Chunk 2: 后端 - 修改提交合同API支持指定审批人

**Files:**
- Modify: `backend/src/main/java/com/contract/controller/ContractController.java`
- Modify: `backend/src/main/java/com/contract/service/ContractApprovalService.java`

### Task 2.1: 修改ContractController的submit接口

**Files:**
- Modify: `backend/src/main/java/com/contract/controller/ContractController.java`

找到 `submitContract` 方法（约第87行），修改为：

```java
@PostMapping("/{id}/submit")
public ResponseEntity<Map<String, Object>> submitContract(
        @PathVariable Long id,
        @RequestBody(required = false) Map<String, String> request) {
    String assignedLegalUser = request != null ? request.get("assignedLegalUser") : null;
    Map<String, Object> result = contractApprovalService.submitForApprovalWithAssignee(id, assignedLegalUser);
    return ResponseEntity.ok(result);
}
```

### Task 2.2: 新增submitForApprovalWithAssignee方法

**Files:**
- Modify: `backend/src/main/java/com/contract/service/ContractApprovalService.java`

在文件末尾添加新方法：

```java
/**
 * 提交合同审批（指定审批人）
 * @param contractId 合同ID
 * @param assignedLegalUser 指定的法律审批人用户名
 */
@Transactional
public Map<String, Object> submitForApprovalWithAssignee(Long contractId, String assignedLegalUser) {
    Contract contract = contractRepository.findById(contractId)
            .orElseThrow(() -> new RuntimeException("合同不存在: " + contractId));

    if (!"draft".equals(contract.getStatus())) {
        throw new RuntimeException("只有草稿状态的合同才能提交审批");
    }

    // 获取流程定义Key
    String processDefinitionKey = getProcessDefinitionKeyByContractType(contract.getType());

    // 启动流程
    Map<String, Object> variables = new HashMap<>();
    variables.put("contractId", contractId);
    variables.put("contractTitle", contract.getTitle());
    variables.put("contractNo", contract.getContractNo());
    variables.put("contractAmount", contract.getAmount() != null ? contract.getAmount().toString() : "0");
    variables.put("initiator", contract.getCreatedBy());
    variables.put("contract_applicant", getApplicantUserId(contract));
    variables.put("submitTime", LocalDateTime.now().toString());

    String businessKey = String.valueOf(contractId);
    Map<String, Object> processInstance = flowableWorkflowService.startProcessInstance(
            processDefinitionKey,
            businessKey,
            variables
    );

    String processInstanceId = (String) processInstance.get("id");

    // 如果指定了法律审批人，设置为第一个任务的 assignee
    if (assignedLegalUser != null && !assignedLegalUser.isEmpty()) {
        setTaskAssignee(processInstanceId, assignedLegalUser);
    }

    // 更新合同状态
    contract.setStatus("pending");
    contract.setUpdatedAt(LocalDateTime.now());
    contractRepository.save(contract);

    // 创建本地流程实例记录
    WorkflowInstance instance = new WorkflowInstance();
    instance.setWorkflowId(1L);
    instance.setContractId(contractId);
    instance.setProcessInstanceId(processInstanceId);
    instance.setStatus("running");
    instance.setStartUserId(contract.getCreatedBy());
    instance.setStartTime(LocalDateTime.now());
    workflowInstanceRepository.save(instance);

    Map<String, Object> result = new HashMap<>();
    result.put("contractId", contractId);
    result.put("processInstanceId", processInstanceId);
    result.put("status", "pending");
    return result;
}

/**
 * 设置流程实例第一个任务的审批人
 */
private void setTaskAssignee(String processInstanceId, String assignee) {
    List<org.flowable.task.api.Task> tasks = taskService.createTaskQuery()
            .processInstanceId(processInstanceId)
            .list();
    if (!tasks.isEmpty()) {
        taskService.setAssignee(tasks.get(0).getId(), assignee);
    }
}

/**
 * 根据合同类型获取流程定义Key
 */
private String getProcessDefinitionKeyByContractType(String type) {
    if (type == null) {
        return "contractApproval";
    }
    return contractTypeWorkflowMappingRepository
            .findByContractTypeAndStatus(type, 1)
            .map(m -> m.getProcessDefinitionKey())
            .orElse("contractApproval");
}
```

**验证：**
```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')

# 先创建一个草稿合同
CONTRACT_RESPONSE=$(curl -s -X POST http://localhost:8080/api/contracts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "测试合同-权限测试", "status": "draft", "type": "服务合同", "partyA": "甲方", "partyB": "乙方", "amount": 100000}')
CONTRACT_ID=$(echo "$CONTRACT_RESPONSE" | jq -r '.id')
echo "Created contract: $CONTRACT_ID"

# 提交时指定审批人
curl -s -X POST "http://localhost:8080/api/contracts/$CONTRACT_ID/submit" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"assignedLegalUser": "legal"}'
```

Expected: `{"contractId":X,"processInstanceId":"Y","status":"pending"}`

---

## Chunk 3: 后端 - 修改审批任务查询根据角色过滤

**Files:**
- Modify: `backend/src/main/java/com/contract/controller/ApprovalController.java`
- Modify: `backend/src/main/java/com/contract/service/FlowableWorkflowService.java`

### Task 3.1: 修改ApprovalController的任务查询

**Files:**
- Modify: `backend/src/main/java/com/contract/controller/ApprovalController.java`

修改 `getFlowableTasks` 方法，移除assignee参数，改为从SecurityContext获取当前用户：

```java
import org.springframework.security.core.context.SecurityContextHolder;

// 获取当前登录用户的用户名
private String getCurrentUsername() {
    return SecurityContextHolder.getContext().getAuthentication().getName();
}
```

修改 `getFlowableTasks` 方法：

```java
@GetMapping("/flowable/tasks")
public ResponseEntity<Map<String, Object>> getFlowableTasks() {
    String username = getCurrentUsername();

    // 根据用户角色决定查询范围
    List<Map<String, Object>> tasks;

    // 判断用户是否是法务总监
    boolean isLegalDirector = isUserInRole(username, "legal_director");

    if (isLegalDirector) {
        // 法务总监：查所有法务节点任务
        tasks = flowableWorkflowService.getTasksByTaskDefinitionKey("legalApproval");
    } else {
        // 普通法务专员：查分配给自己的任务
        tasks = flowableWorkflowService.getTasks(username);
    }

    return ResponseEntity.ok(Map.of(
            "tasks", tasks,
            "total", (long) tasks.size()
    ));
}

private boolean isUserInRole(String username, String roleCode) {
    SysUser user = userRepository.findByUsername(username).orElse(null);
    if (user == null || user.getRoleId() == null) {
        return false;
    }
    SysRole role = roleRepository.findByCode(roleCode).orElse(null);
    return role != null && role.getId().equals(user.getRoleId());
}
```

### Task 3.2: 添加FlowableWorkflowService的新方法

**Files:**
- Modify: `backend/src/main/java/com/contract/service/FlowableWorkflowService.java`

在文件中添加：

```java
/**
 * 按任务定义Key查询任务（用于法务总监查看所有法务任务）
 */
public List<Map<String, Object>> getTasksByTaskDefinitionKey(String taskDefinitionKey) {
    List<Task> tasks = taskService.createTaskQuery()
            .taskDefinitionKey(taskDefinitionKey)
            .orderByTaskCreateTime().desc()
            .list();

    return tasks.stream()
            .map(this::convertTask)
            .collect(Collectors.toList());
}
```

**验证：**
```bash
# 使用admin登录测试（管理员能看到所有）
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')

curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/approval/flowable/tasks | jq '.tasks | length'

# 使用legal登录测试（应该只能看到分配给自己的）
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"legal","password":"legal123"}' | jq -r '.data.token')

curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/approval/flowable/tasks | jq '.tasks | length'
```

---

## Chunk 4: 前端 - 合同编辑页增加法务审批人下拉框

**Files:**
- Modify: `frontend/src/modules/contract/views/edit.vue`

### Task 4.1: 添加法务成员API

**Files:**
- Modify: `frontend/src/modules/contract/api/index.js`

添加：

```javascript
/**
 * 获取法务部成员列表
 */
export const getLegalMembers = () => request.get('/users/legal-members')
```

### Task 4.2: 修改合同编辑页面

**Files:**
- Modify: `frontend/src/modules/contract/views/edit.vue`

在 `handleSubmit` 方法旁边添加：

```javascript
import { getLegalMembers } from '../api'

// 添加
const legalMembers = ref([])

// 在 onMounted 或初始化时获取
async function fetchLegalMembers() {
  try {
    const res = await getLegalMembers()
    legalMembers.value = res.data || []
  } catch (error) {
    console.warn('获取法务成员列表失败:', error)
  }
}
```

在表单中添加审批人选择下拉框（位置在审批流程配置区域）：

```vue
<el-form-item label="法务审批人" prop="assignedLegalUser">
  <el-select v-model="formData.assignedLegalUser" placeholder="请选择法务审批人">
    <el-option
      v-for="member in legalMembers"
      :key="member.username"
      :label="member.realName"
      :value="member.username"
    />
  </el-select>
</el-form-item>
```

修改 `handleSubmit` 中的提交数据：

```javascript
const submitData = {
  ...formData,
  status: 'pending'
}

// 如果选择了法务审批人，添加到提交数据
if (formData.assignedLegalUser) {
  submitData.assignedLegalUser = formData.assignedLegalUser
}
```

**验证：**
- 访问合同编辑页面
- 检查是否有法务审批人下拉框
- 下拉框应显示法务部成员

---

## Chunk 5: 前端 - 审批中心根据角色显示不同内容

**Files:**
- Modify: `frontend/src/modules/approval/views/todo.vue`

### Task 5.1: 修改审批中心任务查询

**Files:**
- Modify: `frontend/src/modules/approval/views/todo.vue`

修改 `loadTasks` 方法：

```javascript
async function loadTasks() {
  loading.value = true
  try {
    const res = await getFlowableTasks()
    taskList.value = res.tasks || res.data?.tasks || []
    todoCount.value = res.total || res.data?.total || taskList.value.length
  } catch (error) {
    console.error('加载任务失败:', error)
    taskList.value = []
  } finally {
    loading.value = false
  }
}
```

移除原来的 `assignee` 参数传递。

**验证：**
- 使用admin登录：应看到所有待办任务
- 使用legal登录：应只能看到分配给自己的任务

---

## 验证清单

- [ ] `GET /api/users/legal-members` 返回法务成员列表
- [ ] `POST /api/contracts/{id}/submit` 支持 `assignedLegalUser` 参数
- [ ] 提交合同后，任务被分配给指定的法务用户
- [ ] `GET /api/approval/flowable/tasks` 根据用户角色返回不同结果
- [ ] 法务总监能看所有法务节点任务
- [ ] 法务专员只能看分配给自己的任务
- [ ] 前端合同编辑页有法务审批人下拉框
- [ ] 前端审批中心正确显示对应任务
