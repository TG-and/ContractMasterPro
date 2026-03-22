# 数据权限过滤设计方案

> **Goal:** 实现基于角色的数据权限过滤：1) 普通员工只能看到自己提交的合同；2) 法务账号只能看到分配给自己的审批任务；3) 法务总经理可看到所有法务节点任务

## 权限模型

### 角色定义

| 角色 | 角色Code | 说明 |
|------|---------|------|
| 普通员工 | `employee` | 普通员工，可创建合同 |
| 法务专员 | `legal` | 法务人员，审批合同 |
| 法务总监 | `legal_director` | 法务部门负责人，可审批所有法务任务 |

### 数据权限矩阵

| 角色 | 合同列表（谁能看） | 审批任务（谁能审批） |
|------|-------------------|---------------------|
| 普通员工 | 只看自己创建的 | 不能审批 |
| 法务专员 | 看所有pending + 自己签收的 | 只看分配给自己的任务 |
| 法务总监 | 看所有pending + 自己签收的 | 看所有法务节点任务 |

### 审批流程任务分配

**提交流程：**
```
用户提交合同 → 选择法务审批人（下拉列表）→ 任务直接分配给指定人
```

**任务分配方式：**
- 指定到具体账号：`taskService.setAssignee(taskId, "zhangsan")`
- 不是角色组抢任务模式

---

## 功能详情

### 1. 提交合同时选择审批人

**位置**：合同编辑页面 - 审批流程配置区

**UI**：
- 下拉框显示法务部成员列表（张三、李四、法务总监）
- 默认选中第一个

**数据**：
```json
{
  "assignedLegalUser": "zhangsan"
}
```

**API**：
```
POST /api/contracts/{id}/submit
{
  "assignedLegalUser": "zhangsan"
}
```

### 2. 审批任务查询

**普通法务账号（zhangsan/lisi）**：
```java
// 只查分配给自己的任务
taskService.createTaskQuery()
    .taskAssignee(username)
    .taskDefinitionKey("legalApproval")
```

**法务总监（legal_director）**：
```java
// 查所有法务节点任务，不按assignee过滤
taskService.createTaskQuery()
    .taskDefinitionKey("legalApproval")
    .processDefinitionKey("contractApproval")
```

### 3. 合同列表过滤

**普通员工**：
```sql
WHERE created_by = #{currentUserId}
```

**法务账号**：
```sql
WHERE status = 'pending' OR created_by = #{currentUserId}
```

**管理员**：
```sql
-- 无过滤，看全部
```

---

## API设计

### 1. 获取法务部成员列表

```
GET /api/users/legal-members
```

**响应**：
```json
{
  "data": [
    { "id": 3, "username": "zhangsan", "realName": "张三", "role": "legal" },
    { "id": 4, "username": "lisi", "realName": "李四", "role": "legal" },
    { "id": 5, "username": "legal_director", "realName": "法务总监", "role": "legal_director" }
  ]
}
```

### 2. 提交合同（带审批人）

```
POST /api/contracts/{id}/submit
{
  "assignedLegalUser": "zhangsan"
}
```

### 3. 获取待办任务（按角色过滤）

```
GET /api/approval/todo
```

**查询逻辑（后端根据用户角色决定）**：
- 法务专员：返回 `assignee = 当前用户` 的任务
- 法务总监：返回所有 `taskDefinitionKey = 'legalApproval'` 的任务
- 普通员工：返回空（不能审批）

---

## 数据模型

### 用户表增强

```sql
ALTER TABLE sys_user ADD COLUMN role_code VARCHAR(50);
-- employee, legal, legal_director
```

### 审批任务表

```java
// 已在Flowable中，可直接使用
Task {
    String assignee;        // 分配给谁
    String taskDefinitionKey; // 节点Key：deptManagerApproval, legalApproval, financeApproval, generalManagerApproval
}
```

---

## 实施步骤

### 后端

1. **新增API**：`GET /api/users/legal-members` 返回法务部成员
2. **修改提交逻辑**：接受 `assignedLegalUser` 参数，提交时设置assignee
3. **修改任务查询**：
   - `ApprovalController` 根据用户角色Code判断查询逻辑
   - 法务专员：按 assignee 查询
   - 法务总监：按 taskDefinitionKey 查询

### 前端

1. **合同编辑页面**：新增"选择法务审批人"下拉框
2. **审批中心**：根据用户角色显示不同内容
   - 普通员工：提示"您没有审批权限"
   - 法务专员：显示分配给自己的任务
   - 法务总监：显示所有法务节点任务

---

## 验证方案

1. **普通员工(zhangsan)登录**
   - 合同列表：只看到自己创建的合同
   - 审批中心：提示无审批权限

2. **法务专员(legal)登录**
   - 合同列表：看到所有pending + 自己创建的
   - 审批中心：只看到分配给自己的任务

3. **法务总监(legal_director)登录**
   - 合同列表：看到所有pending + 自己创建的
   - 审批中心：看到所有法务节点任务（无论分配给谁）

4. **提交时选择不同审批人**
   - 选择张三 → 任务分配给张三
   - 选择李四 → 任务分配给李四
   - 只有被分配的人能在审批中心看到
