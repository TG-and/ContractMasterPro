# 合同管理系统功能增强实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** 实现权限管理、审批流程引擎、AI审核增强三大功能模块

**Architecture:** 前端使用Vue3+Pinia，后端使用Spring Boot，采用前后分离架构。权限控制采用RBAC模型，审批流程采用状态机+流程引擎设计。

**Tech Stack:** Vue3, Pinia, Element Plus, Vue Flow (流程设计器), docxtemplater, Spring Boot, JPA

---

## Phase 1: 权限管理系统

### Task 1.1: 后端 - 角色管理CRUD

**Files:**
- Create: `backend/src/main/java/com/contract/entity/SysRole.java`
- Create: `backend/src/main/java/com/contract/repository/SysRoleRepository.java`
- Create: `backend/src/main/java/com/contract/service/SysRoleService.java`
- Create: `backend/src/main/java/com/contract/controller/SysRoleController.java`

**Step 1: Create SysRole entity**

```java
@Entity
@Table(name = "sys_role")
public class SysRole {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(nullable = false, unique = true)
    private String code;

    private String description;

    private Integer status = 1;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // getters/setters
}
```

**Step 2: Create repository**

```java
public interface SysRoleRepository extends JpaRepository<SysRole, Long> {
    Optional<SysRole> findByCode(String code);
    boolean existsByCode(String code);
}
```

**Step 3: Create service and controller**

Implement standard CRUD operations with validation.

**Step 4: Test with curl**

```bash
curl -X POST http://localhost:8080/api/roles -H "Content-Type: application/json" -d '{"name":"法务","code":"legal","description":"法务人员"}'
```

---

### Task 1.2: 后端 - 菜单与权限管理

**Files:**
- Create: `backend/src/main/java/com/contract/entity/SysMenu.java`
- Create: `backend/src/main/java/com/contract/entity/SysPermission.java`
- Create: `backend/src/main/java/com/contract/entity/SysRoleMenu.java`
- Create: `backend/src/main/java/com/contract/repository/SysMenuRepository.java`
- Create: `backend/src/main/java/com/contract/service/SysMenuService.java`
- Create: `backend/src/main/java/com/contract/controller/SysMenuController.java`

**Step 1: Create entities**

```java
@Entity
@Table(name = "sys_menu")
public class SysMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long parentId;
    private String name;
    private String path;
    private String icon;
    private Integer sort;
    private String type; // page, button
    private String permission;

    // getters/setters
}
```

**Step 2: Create permission entity**

```java
@Entity
@Table(name = "sys_permission")
public class SysPermission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long menuId;
    private String name;
    private String code; // view, add, edit, delete, export
    private String type;

    // getters/setters
}
```

**Step 3: Create role-menu association**

```java
@Entity
@Table(name = "sys_role_menu")
public class SysRoleMenu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long roleId;
    private Long menuId;

    @Column(columnDefinition = "JSON")
    private String permissions; // ["view","edit","delete"]

    // getters/setters
}
```

---

### Task 1.3: 前端 - 角色管理页面

**Files:**
- Create: `frontend/src/modules/system/views/roles.vue` (modify existing)
- Modify: `frontend/src/modules/system/api/index.js`
- Modify: `frontend/src/router/index.js`

**Step 1: Add API methods**

```javascript
// api/system.js
export const getRoles = () => request.get('/api/roles')
export const createRole = (data) => request.post('/api/roles', data)
export const updateRole = (id, data) => request.put(`/api/roles/${id}`, data)
export const deleteRole = (id) => request.delete(`/api/roles/${id}`)
export const getRoleMenus = (id) => request.get(`/api/roles/${id}/menus`)
export const assignMenus = (id, menus) => request.post(`/api/roles/${id}/menus`, menus)
```

**Step 2: Create role management page**

Build a table with columns: 角色名称、编码、描述、状态、操作
Add dialog for create/edit role
Add menu permission assignment (tree selection)

**Step 3: Test**

Navigate to /system/roles, verify CRUD works

---

### Task 1.4: 前端 - 菜单权限管理

**Files:**
- Create: `frontend/src/modules/system/views/menus.vue`
- Modify: `frontend/src/router/index.js`

**Step 1: Create menu management page**

Tree structure display with drag-drop reorder
Add/edit dialog for menu items
Permission code configuration per menu

**Step 2: Test**

Navigate to /system/menus, verify menu CRUD

---

### Task 1.5: 前端 - 权限控制指令

**Files:**
- Create: `frontend/src/directives/permission.js`
- Modify: `frontend/src/main.js` (register directive)

**Step 1: Create permission directive**

```javascript
import { useAuthStore } from '@/stores/auth'

export default {
  mounted(el, binding) {
    const authStore = useAuthStore()
    const requiredPermission = binding.value

    if (!hasPermission(requiredPermission)) {
      el.parentNode?.removeChild(el)
    }
  }
}

function hasPermission(permission) {
  const authStore = useAuthStore()
  const userPermissions = authStore.userInfo.permissions || []
  return userPermissions.includes(permission)
}
```

**Step 2: Register directive in main.js**

```javascript
import permission from '@/directives/permission'
app.directive('permission', permission)
```

**Step 3: Use in templates**

```vue
<button v-permission="'contract:delete'">删除</button>
```

---

### Task 1.6: 后端 - 权限校验注解

**Files:**
- Create: `backend/src/main/java/com/contract/config/PermissionInterceptor.java`
- Create: `backend/src/main/java/com/contract/annotation/RequiresPermissions.java`
- Modify: `backend/src/main/java/com/contract/config/WebConfig.java`

**Step 1: Create annotation**

```java
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface RequiresPermissions {
    String[] value();
}
```

**Step 2: Create interceptor**

Parse token, get user permissions from DB, validate against annotation

**Step 3: Register interceptor**

Add to WebConfig for path /api/**

---

## Phase 2: 审批流程引擎

### Task 2.1: 后端 - 流程定义与实例

**Files:**
- Create: `backend/src/main/java/com/contract/entity/Workflow.java`
- Create: `backend/src/main/java/com/contract/entity/WorkflowInstance.java`
- Create: `backend/src/main/java/com/contract/repository/WorkflowRepository.java`
- Create: `backend/src/main/java/com/contract/service/WorkflowService.java`
- Create: `backend/src/main/java/com/contract/controller/WorkflowController.java`

**Step 1: Create Workflow entity**

```java
@Entity
@Table(name = "workflow")
public class Workflow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;

    @Column(columnDefinition = "JSON")
    private String nodes; // [{id, name, type, approvers, condition}]

    @Column(columnDefinition = "JSON")
    private String edges; // [{source, target, condition}]

    private Integer status;
    private LocalDateTime createdAt;

    // getters/setters
}
```

**Step 2: Create WorkflowInstance entity**

```java
@Entity
@Table(name = "workflow_instance")
public class WorkflowInstance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long workflowId;
    private Long contractId;
    private String status; // running, completed, rejected
    private String currentNodeId;
    private Long startUserId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;

    // getters/setters
}
```

---

### Task 2.2: 前端 - 流程设计器

**Files:**
- Create: `frontend/src/modules/workflow/views/designer.vue`
- Create: `frontend/src/modules/workflow/api/index.js`
- Modify: `frontend/src/router/index.js`

**Step 1: Install Vue Flow**

```bash
npm install @vue-flow/core @vue-flow/background @vue-flow/controls
```

**Step 2: Create basic flow designer**

```vue
<template>
  <div class="workflow-designer">
    <div class="toolbar">
      <el-button @click="addNode('approval')">审批节点</el-button>
      <el-button @click="addNode('sign')">会签节点</el-button>
      <el-button @click="addNode('or')">或签节点</el-button>
      <el-button @click="saveWorkflow">保存</el-button>
    </div>
    <VueFlow v-model="nodes" :edges="edges" @connect="onConnect">
      <Background />
      <Controls />
    </VueFlow>
  </div>
</template>
```

**Step 3: Configure node types**

Create custom node components for approval, sign, or, condition nodes

**Step 4: Add properties panel**

Right sidebar for configuring selected node properties (approvers, conditions)

---

### Task 2.3: 后端 - 审批任务处理

**Files:**
- Modify: `backend/src/main/java/com/contract/entity/ApprovalTask.java`
- Modify: `backend/src/main/java/com/contract/service/ApprovalService.java`
- Create: `backend/src/main/java/com/contract/controller/WorkflowTaskController.java`

**Step 1: Update ApprovalTask entity**

```java
private String taskType; // approve, sign, or
private String status; // pending, completed, transferred
private String action; // approve, reject, transfer
private String comment;
private Long transferredTo; // 转审目标用户
```

**Step 2: Implement approval actions**

```java
public void approve(Long taskId, Long userId, String comment) { }
public void reject(Long taskId, Long userId, String comment) { }
public void transfer(Long taskId, Long userId, Long toUserId, String comment) { }
```

**Step 3: Implement sign/or logic**

- Sign: wait for all approvers, pass only if all approve
- Or: pass if any approver approves

---

### Task 2.4: 前端 - 审批中心

**Files:**
- Create: `frontend/src/modules/approval/views/tasks.vue` (modify existing)
- Create: `frontend/src/modules/approval/views/process.vue`

**Step 1: Modify approval center page**

Add tabs: 待办任务、已办任务、转办任务
Each task shows: 合同名称、当前节点、申请人、时间

**Step 2: Create approval dialog**

```vue
<el-dialog v-model="approvalDialogVisible" title="审批">
  <div class="contract-info">...</div>
  <el-input type="textarea" v-model="comment" placeholder="审批意见" />
  <template #footer>
    <el-button @click="handleApprove">通过</el-button>
    <el-button @click="handleReject">驳回</el-button>
    <el-button @click="handleTransfer">转审</el-button>
  </template>
</el-dialog>
```

---

## Phase 3: AI审核增强

### Task 3.1: 后端 - 审核记录存储

**Files:**
- Create: `backend/src/main/java/com/contract/entity/AIReviewRecord.java`
- Create: `backend/src/main/java/com/contract/repository/AIReviewRecordRepository.java`
- Modify: `backend/src/main/java/com/contract/service/AIReviewService.java`
- Modify: `backend/src/main/java/com/contract/controller/AIController.java`

**Step 1: Create entity**

```java
@Entity
@Table(name = "ai_review_record")
public class AIReviewRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long contractId;
    private Long reviewerId;
    private String focusPoints;

    @Column(columnDefinition = "JSON")
    private String result;

    private String fileUrl;
    private LocalDateTime createdAt;

    // getters/setters
}
```

**Step 2: Modify AI service to save record**

```java
public AIReviewResult review(String content, String focusPoints) {
    // Call AI API
    // Save record to DB
    // Return result
}
```

---

### Task 3.2: 前端 - 审核关注点输入

**Files:**
- Modify: `frontend/src/modules/ai-assistant/views/review.vue`

**Step 1: Add focus points input**

```vue
<div class="form-group">
  <label>重点关注</label>
  <el-input
    v-model="focusPoints"
    type="textarea"
    placeholder="请输入您希望AI重点关注的方面，用逗号分隔，如：违约责任、付款条款、争议解决"
    :rows="2"
  />
</div>
```

**Step 2: Pass to API**

```javascript
const aiResult = await reviewContractWithAI({
  text: form.content,
  contractType: form.contractType,
  focusPoints: focusPoints.value
})
```

---

### Task 3.3: 前端 - 审核历史页面

**Files:**
- Create: `frontend/src/modules/ai-assistant/views/history.vue`
- Modify: `frontend/src/router/index.js`
- Create: `frontend/src/modules/ai-assistant/api/index.js` (add history API)

**Step 1: Create history API**

```javascript
export const getReviewHistory = (params) =>
  request.get('/api/ai/history', { params })
export const getReviewDetail = (id) =>
  request.get(`/api/ai/history/${id}`)
```

**Step 2: Create history page**

```vue
<template>
  <div class="ai-history-page">
    <div class="filters">
      <el-date-picker v-model="dateRange" type="daterange" />
      <el-input v-model="contractKeyword" placeholder="合同关键词" />
      <el-select v-model="reviewerFilter">
        <el-option label="全部" value="" />
        <el-option label="管理员" value="admin" />
      </el-select>
    </div>
    <el-table :data="historyList">
      <el-table-column prop="contractNo" label="合同编号" />
      <el-table-column prop="focusPoints" label="关注点" />
      <el-table-column prop="riskLevel" label="风险等级" />
      <el-table-column prop="createdAt" label="审核时间" />
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button @click="viewDetail(row)">详情</el-button>
          <el-button v-if="row.fileUrl" @click="downloadFile(row)">下载</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
```

---

### Task 3.4: 合同详情页 - 审核历史

**Files:**
- Modify: `frontend/src/modules/contract/views/detail.vue`

**Step 1: Add AI review section**

```vue
<div class="contract-detail-section">
  <h3>AI审核历史</h3>
  <div v-if="reviewHistory.length > 0" class="review-cards">
    <el-card v-for="record in reviewHistory" :key="record.id" class="review-card">
      <template #header>
        <span>{{ record.createdAt }}</span>
        <el-tag :type="getRiskTagType(record.riskLevel)">
          {{ getRiskLabel(record.riskLevel) }}
        </el-tag>
      </template>
      <div class="focus-points" v-if="record.focusPoints">
        关注点：{{ record.focusPoints }}
      </div>
      <div class="issues-summary">
        发现 {{ record.issues?.length || 0 }} 个风险点
      </div>
    </el-card>
  </div>
  <el-empty v-else description="暂无审核记录" />
</div>
```

**Step 2: Load history on mount**

```javascript
async function loadContractDetail() {
  // ... existing load
  reviewHistory.value = await getContractReviewHistory(contractId)
}
```

---

## Phase 4: 流程挂接合同

### Task 4.1: 合同选择流程

**Files:**
- Modify: `frontend/src/modules/contract/views/edit.vue`
- Modify: `backend/src/main/java/com/contract/entity/Contract.java`

**Step 1: Add workflow field to Contract**

```java
private Long workflowId;
private Long workflowInstanceId;
```

**Step 2: Add workflow selection in contract create/edit**

```vue
<div class="form-group">
  <label>审批流程</label>
  <el-select v-model="form.workflowId" placeholder="选择审批流程">
    <el-option
      v-for="wf in workflowList"
      :key="wf.id"
      :label="wf.name"
      :value="wf.id"
    />
  </el-select>
</div>
```

---

### Task 4.2: 合同详情页 - 审批流程状态

**Files:**
- Modify: `frontend/src/modules/contract/views/detail.vue`

**Step 1: Add approval flow section**

```vue
<div class="contract-detail-section">
  <h3>审批流程</h3>
  <div class="flow-status">
    <div class="current-node">
      当前节点: {{ currentNodeName }}
    </div>
    <el-steps :active="currentStepIndex" finish-status="success">
      <el-step v-for="node in flowNodes" :key="node.id" :title="node.name" />
    </el-steps>
  </div>
</div>
```

---

## 实施顺序

| 顺序 | 任务 | 预计文件数 |
|------|------|-----------|
| 1 | 后端角色CRUD | 4 |
| 2 | 后端菜单权限 | 6 |
| 3 | 前端角色管理 | 3 |
| 4 | 前端菜单管理 | 2 |
| 5 | 权限指令 | 2 |
| 6 | 后端权限校验 | 3 |
| 7 | 后端流程定义 | 5 |
| 8 | 前端流程设计器 | 3 |
| 9 | 后端审批处理 | 3 |
| 10 | 前端审批中心 | 2 |
| 11 | 后端审核记录 | 4 |
| 12 | 前端审核关注点 | 1 |
| 13 | 前端审核历史 | 3 |
| 14 | 合同详情审核历史 | 1 |
| 15 | 合同挂接流程 | 4 |

---

## Plan complete

Saved to `docs/plans/2026-02-27-function-enhancement-plan.md`

**Two execution options:**

1. **Subagent-Driven (this session)** - I dispatch fresh subagent per task, review between tasks, fast iteration

2. **Parallel Session (separate)** - Open new session with executing-plans, batch execution with checkpoints

Which approach?
