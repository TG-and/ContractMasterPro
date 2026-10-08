# Flowable 工作流引擎测试报告

## 测试日期
2026-03-17

## 测试结果摘要

| 测试项 | 状态 | 说明 |
|--------|------|------|
| 流程部署 | ✅ 通过 | BPMN文件成功部署到Flowable引擎 |
| 流程提交 | ✅ 通过 | 合同可以成功提交到审批流程 |
| 任务创建 | ✅ 通过 | 流程启动后自动创建审批任务 |
| 多级审批 | ✅ 通过 | 支持部门经理→法务→财务→总经理多级审批 |

## 修复的问题

### 1. 事务回滚问题
- **问题**：提交审批时出现 `Transaction silently rolled back` 错误
- **原因**：FlowableWorkflowService 方法使用了 `@Transactional` 注解，与Flowable内部事务冲突
- **修复**：移除 `@Transactional` 注解，Flowable自己管理事务

### 2. TaskListener配置问题
- **问题**：使用 `class` 属性配置TaskListener导致流程启动失败
- **原因**：Spring Bean 无法通过 `class` 属性直接实例化
- **修复**：改用 `delegateExpression="${contractApprovalTaskListener}"` 引用Spring Bean

## 合同审批流程

```
开始 → 部门经理审批 → 法务审核 → 财务审批 → 总经理审批 → 结束
              ↓ (驳回)        ↓ (驳回)      ↓ (驳回)      ↓ (驳回)
           审批拒绝       审批拒绝      审批拒绝      审批拒绝
```

## API测试示例

```bash
# 提交合同审批
curl -X POST http://localhost:8080/api/contracts/8/submit \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json"

# 查看待办任务
curl http://localhost:8080/api/workflow/tasks \
  -H "Authorization: Bearer <token>"

# 审批任务
curl -X POST http://localhost:8080/api/workflow/tasks/10/complete \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"approved": true, "comment": "同意"}'
```

## 关键文件

- BPMN流程定义：`backend/src/main/resources/processes/contract-approval.bpmn20.xml`
- 任务监听器：`backend/src/main/java/com/contract/listener/ContractApprovalTaskListener.java`
- 流程服务：`backend/src/main/java/com/contract/service/FlowableWorkflowService.java`
- 审批服务：`backend/src/main/java/com/contract/service/ContractApprovalService.java`

## 结论

Flowable工作流引擎现已正常工作，能够：
1. 自动部署流程定义
2. 启动审批流程
3. 创建待办任务
4. 支持多级审批
5. 任务分配到角色组（manager, legal, finance, general_manager）
