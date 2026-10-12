import { s as service } from "./request-CtLw092p.js";
function getProcessDefinitions$1(params) {
  return service({
    url: "/workflow/process-definitions",
    method: "get",
    params
  });
}
function getProcessDefinition(processDefinitionId) {
  return service({
    url: `/workflow/process-definitions/${processDefinitionId}`,
    method: "get"
  });
}
function deployProcess(data) {
  return service({
    url: "/workflow/process-definitions/deploy",
    method: "post",
    data
  });
}
function deleteProcessDefinition$1(processDefinitionId, cascade = false) {
  return service({
    url: `/workflow/process-definitions/${processDefinitionId}`,
    method: "delete",
    params: { cascade }
  });
}
function activateProcessDefinition$1(processDefinitionId) {
  return service({
    url: `/workflow/process-definitions/${processDefinitionId}/activate`,
    method: "post"
  });
}
function suspendProcessDefinition$1(processDefinitionId) {
  return service({
    url: `/workflow/process-definitions/${processDefinitionId}/suspend`,
    method: "post"
  });
}
function convertAndDeploy(data) {
  return service({
    url: "/workflow/process-definitions/convert-and-deploy",
    method: "post",
    data
  });
}
function copyProcess$1(processDefinitionId, data) {
  return service({
    url: `/workflow/process-definitions/${processDefinitionId}/copy`,
    method: "post",
    data
  });
}
function getRunningProcessInstances$1(processDefinitionKey) {
  return service({
    url: "/workflow/instances",
    method: "get",
    params: { processDefinitionKey }
  });
}
function getProcessInstance$1(processInstanceId) {
  return service({
    url: `/workflow/instances/${processInstanceId}`,
    method: "get"
  });
}
function terminateProcessInstance$1(processInstanceId, reason) {
  return service({
    url: `/workflow/instances/${processInstanceId}`,
    method: "delete",
    params: { reason }
  });
}
function suspendProcessInstance$1(processInstanceId) {
  return service({
    url: `/workflow/instances/${processInstanceId}/suspend`,
    method: "post"
  });
}
function activateProcessInstance$1(processInstanceId) {
  return service({
    url: `/workflow/instances/${processInstanceId}/activate`,
    method: "post"
  });
}
function getHistoricProcessInstances$1(params) {
  return service({
    url: "/workflow/instances/history",
    method: "get",
    params
  });
}
function getTasks$1(params) {
  return service({
    url: "/workflow/tasks",
    method: "get",
    params
  });
}
function claimTask$1(taskId, userId) {
  return service({
    url: `/workflow/tasks/${taskId}/claim`,
    method: "post",
    data: { userId }
  });
}
function approveTask$1(taskId, data) {
  return service({
    url: `/workflow/tasks/${taskId}/approve`,
    method: "post",
    data
  });
}
function rejectTask$1(taskId, data) {
  return service({
    url: `/workflow/tasks/${taskId}/reject`,
    method: "post",
    data
  });
}
function getHistoricTasks$1(processInstanceId) {
  return service({
    url: `/workflow/tasks/history/${processInstanceId}`,
    method: "get"
  });
}
const mockWorkflows = [
  {
    id: 1,
    name: "标准审批流程",
    key: "standard_approval",
    category: "审批流程",
    description: "适用于一般合同的审批流程，包含部门经理、法务、财务等多个节点",
    version: 1,
    status: 1,
    deploymentId: "dep_001",
    deploymentTime: "2026-01-10 10:00:00",
    nodes: [
      { id: "start", name: "开始", type: "start" },
      { id: "manager_review", name: "部门经理审批", type: "userTask", assigneeType: "manager" },
      { id: "legal_review", name: "法务审核", type: "userTask", assigneeType: "role", assignee: "legal" },
      { id: "finance_review", name: "财务审批", type: "userTask", assigneeType: "role", assignee: "finance" },
      { id: "end", name: "结束", type: "end" }
    ]
  },
  {
    id: 2,
    name: "简易审批流程",
    key: "simple_approval",
    category: "审批流程",
    description: "适用于小额合同的简易审批流程",
    version: 1,
    status: 1,
    deploymentId: "dep_002",
    deploymentTime: "2026-01-15 14:30:00",
    nodes: [
      { id: "start", name: "开始", type: "start" },
      { id: "manager_review", name: "部门经理审批", type: "userTask", assigneeType: "manager" },
      { id: "end", name: "结束", type: "end" }
    ]
  }
];
function handleMockList(params, data) {
  const page = (params == null ? void 0 : params.page) || 0;
  const size = (params == null ? void 0 : params.size) || 20;
  const start = page * size;
  const end = start + size;
  return {
    data: {
      content: data.slice(start, end),
      totalElements: data.length,
      totalPages: Math.ceil(data.length / size),
      number: page,
      size
    }
  };
}
function withMockBackup(apiFunc, mockHandler) {
  return async (...args) => {
    try {
      return await apiFunc(...args);
    } catch (error) {
      console.log(`[Workflow API] 使用Mock数据 - ${apiFunc.name}`);
      if (mockHandler) {
        return mockHandler(...args);
      }
      return { data: {} };
    }
  };
}
const getProcessDefinitions = withMockBackup(
  getProcessDefinitions$1,
  (params) => handleMockList(params, mockWorkflows)
);
const deleteProcessDefinition = withMockBackup(
  deleteProcessDefinition$1,
  () => ({ success: true })
);
const activateProcessDefinition = withMockBackup(
  activateProcessDefinition$1,
  () => ({ success: true })
);
const suspendProcessDefinition = withMockBackup(
  suspendProcessDefinition$1,
  () => ({ success: true })
);
const copyProcess = withMockBackup(
  copyProcess$1,
  (id, data) => ({
    deploymentId: `dep_copy_${Date.now()}`,
    name: (data == null ? void 0 : data.newName) || "复制流程",
    key: `copied_${Date.now()}`
  })
);
const convertAndDeployProcess = withMockBackup(
  convertAndDeploy,
  (data) => ({
    deploymentId: `dep_${Date.now()}`,
    name: data.processName,
    key: data.processKey,
    bpmnXml: ""
  })
);
const getWorkflow = withMockBackup(
  getProcessDefinition
);
const createWorkflow = withMockBackup(
  deployProcess,
  (data) => ({
    id: Date.now(),
    ...data,
    version: 1,
    status: 0,
    deploymentId: null
  })
);
const updateWorkflow = withMockBackup(
  deployProcess,
  (id, data) => ({ id, ...data })
);
const getWorkflowList = withMockBackup(
  getProcessDefinitions$1,
  (params) => {
    let filtered = mockWorkflows;
    if ((params == null ? void 0 : params.status) === 1) {
      filtered = mockWorkflows.filter((w) => w.status === 1);
    }
    return handleMockList(params, filtered);
  }
);
const getRunningProcessInstances = withMockBackup(
  getRunningProcessInstances$1,
  (params) => handleMockList(params, [])
);
const getProcessInstance = withMockBackup(
  getProcessInstance$1
);
const suspendProcessInstance = withMockBackup(
  suspendProcessInstance$1,
  () => ({ success: true })
);
const activateProcessInstance = withMockBackup(
  activateProcessInstance$1,
  () => ({ success: true })
);
const terminateProcessInstance = withMockBackup(
  terminateProcessInstance$1,
  () => ({ success: true })
);
const getTasks = withMockBackup(
  getTasks$1,
  (params) => handleMockList(params, [])
);
const getFlowableTasks = withMockBackup(
  () => getTasks$1(),
  () => ({ tasks: [], total: 0 })
);
const claimTask = withMockBackup(
  claimTask$1,
  () => ({ success: true })
);
const approveTask = withMockBackup(
  approveTask$1,
  (taskId) => ({ success: true, taskId })
);
const rejectTask = withMockBackup(
  rejectTask$1,
  (taskId) => ({ success: true, taskId })
);
const getHistoricProcessInstances = withMockBackup(
  getHistoricProcessInstances$1,
  (params) => handleMockList(params, [])
);
const getHistoricTasks = withMockBackup(
  getHistoricTasks$1,
  () => ({ data: [] })
);
const mockBusinessFlow = [
  {
    id: 1,
    businessKey: "contract_approval",
    businessName: "合同审批",
    description: "普通合同的审批流程",
    processDefinitionKey: "contractApproval",
    processDefinitionName: "合同审批流程",
    processDefinitionVersion: 1,
    status: 1
  },
  {
    id: 2,
    businessKey: "contract_template_approval",
    businessName: "合同模板审批",
    description: "合同模板的审批流程",
    processDefinitionKey: "templateApproval",
    processDefinitionName: "模板审批流程",
    processDefinitionVersion: 1,
    status: 1
  }
];
const getBusinessFlowList = withMockBackup(
  () => service.get("/business-flow"),
  () => ({ data: mockBusinessFlow })
);
const saveBusinessFlow = withMockBackup(
  (id, data) => id ? service.put(`/business-flow/${id}`, data) : service.post("/business-flow", data),
  (id, data) => ({ success: true, data: { id: id || Date.now(), ...data } })
);
const deleteBusinessFlow = withMockBackup(
  (id) => service.delete(`/business-flow/${id}`),
  () => ({ success: true })
);
const toggleBusinessFlowStatus = withMockBackup(
  (id, status) => service.put(`/business-flow/${id}/status`, { status }),
  (id, status) => ({ success: true })
);
export {
  getFlowableTasks as a,
  getBusinessFlowList as b,
  getRunningProcessInstances as c,
  getHistoricProcessInstances as d,
  getTasks as e,
  deleteBusinessFlow as f,
  getWorkflowList as g,
  copyProcess as h,
  activateProcessDefinition as i,
  suspendProcessDefinition as j,
  deleteProcessDefinition as k,
  getProcessDefinitions as l,
  getProcessInstance as m,
  suspendProcessInstance as n,
  activateProcessInstance as o,
  terminateProcessInstance as p,
  claimTask as q,
  getHistoricTasks as r,
  saveBusinessFlow as s,
  toggleBusinessFlowStatus as t,
  approveTask as u,
  rejectTask as v,
  getWorkflow as w,
  updateWorkflow as x,
  createWorkflow as y,
  convertAndDeployProcess as z
};
