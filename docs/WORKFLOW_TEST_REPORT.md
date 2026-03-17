# Flowable 工作流引擎测试报告

## 测试日期
2026-03-17

## 测试结果摘要

| 测试项 | 状态 | 说明 |
|--------|------|------|
| 流程定义查询 | ✅ 通过 | 可获取流程定义列表和详情 |
| 流程实例管理 | ✅ 通过 | 可查看、创建流程实例 |
| 任务创建 | ✅ 通过 | 提交合同时自动创建审批任务 |
| 任务完成（通过） | ✅ 通过 | 多级审批全部通过 |
| 任务完成（驳回） | ✅ 通过 | 任意阶段驳回直接结束流程 |
| BPMN XML导出 | ✅ 通过 | 可导出流程定义的BPMN XML |
| 流程历史记录 | ✅ 通过 | 可查看已完成的任务历史 |
| 任务变量传递 | ✅ 通过 | 审批意见正确传递 |

## 流程设计

### 审批流程图
```
开始 → 部门经理审批 → 法务审核 → 财务审批 → 总经理审批 → 审批通过
              ↓ (驳回)        ↓ (驳回)      ↓ (驳回)      ↓ (驳回)
           审批拒绝       审批拒绝      审批拒绝      审批拒绝
```

### 流程配置
- **流程Key**: contractApproval
- **流程名称**: 合同审批流程
- **版本**: 1
- **任务数量**: 4级审批

### 任务分配
| 任务节点 | 分配方式 | 角色组 |
|----------|----------|--------|
| 部门经理审批 | TaskListener动态分配 | 动态分配给申请人 |
| 法务审核 | candidateGroups | legal |
| 财务审批 | candidateGroups | finance |
| 总经理审批 | candidateGroups | general_manager |

## API测试结果

### 1. 流程定义查询
```bash
GET /api/workflow/process-definitions
```
返回：流程定义列表，包含名称、版本、部署ID等信息

### 2. 流程实例查询
```bash
GET /api/workflow/instances
GET /api/workflow/instances/{id}
```
返回：流程实例详情，包括开始时间、结束时间、状态等

### 3. 任务查询
```bash
GET /api/workflow/tasks/process/{processInstanceId}
```
返回：当前待办任务列表，包含任务ID、名称、描述等信息

### 4. 任务完成（通过）
```bash
POST /api/workflow/tasks/{taskId}/complete
Content-Type: application/json
{
  "variables": {
    "approved": true,
    "comment": "同意"
  }
}
```

### 5. 任务完成（驳回）
```bash
POST /api/workflow/tasks/{taskId}/complete
Content-Type: application/json
{
  "variables": {
    "approved": false,
    "comment": "需要修改条款"
  }
}
```

### 6. 流程历史
```bash
GET /api/workflow/tasks/history/{processInstanceId}
```
返回：已完成的任务历史记录

### 7. BPMN XML导出
```bash
GET /api/workflow/process-definitions/key/{processDefinitionKey}/bpmn-xml
```
返回：流程定义的BPMN XML内容

## 修复的问题

### 问题1：事务回滚错误
- **症状**: `Transaction silently rolled back because it has been marked as rollback-only`
- **原因**: FlowableWorkflowService方法使用了@Transactional注解，与Flowable内部事务冲突
- **修复**: 移除@Transactional注解，Flowable自己管理事务

### 问题2：TaskListener配置错误
- **症状**: 流程启动失败
- **原因**: BPMN中使用class属性配置TaskListener无法引用Spring Bean
- **修复**: 改用delegateExpression="${contractApprovalTaskListener}"

### 问题3：条件表达式位置错误
- **症状**: 驳回时出现 "No outgoing sequence flow" 错误
- **原因**: 条件表达式放在了任务到网关的连线上，应该放在网关到下一节点的连线上
- **修复**: 修正BPMN中条件表达式的位置

## 关键文件

- **BPMN流程定义**: `backend/src/main/resources/processes/contract-approval.bpmn20.xml`
- **任务监听器**: `backend/src/main/java/com/contract/listener/ContractApprovalTaskListener.java`
- **流程服务**: `backend/src/main/java/com/contract/service/FlowableWorkflowService.java`
- **审批服务**: `backend/src/main/java/com/contract/service/ContractApprovalService.java`
- **流程控制器**: `backend/src/main/java/com/contract/controller/FlowableController.java`

## 结论

Flowable工作流引擎现已完全正常工作：

1. ✅ 流程自动部署
2. ✅ 合同提交审批
3. ✅ 多级审批（4级）
4. ✅ 通过/驳回流程
5. ✅ 任务分配到角色组
6. ✅ 流程历史记录
7. ✅ BPMN XML导出

系统可以支持完整的合同审批流程，包括：
- 部门经理 → 法务 → 财务 → 总经理 四级审批
- 任意阶段驳回功能
- 审批意见记录
- 流程历史追踪
