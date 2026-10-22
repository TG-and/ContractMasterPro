import { s as service } from "./index-Bypkg7xv.js";
import "./vue-vendor-BdjcYOWI.js";
import "./element-plus-Umc74ZnZ.js";
const mockContracts = [
  { id: 1, contractNo: "CTR-20260227001", title: "软件开发服务合同", type: "服务合同", partyA: "阿里巴巴（中国）有限公司", partyB: "杭州科技有限公司", amount: 5e5, currency: "CNY", status: "approved", endDate: "2026-12-31" },
  { id: 2, contractNo: "CTR-20260227002", title: "办公设备采购合同", type: "采购合同", partyA: "上海分公司", partyB: "京东集团", amount: 128e3, currency: "CNY", status: "pending", endDate: "2026-06-30" },
  { id: 3, contractNo: "CTR-20260227003", title: "办公楼租赁合同", type: "租赁合同", partyA: "北京万达广场", partyB: "某某科技有限公司", amount: 36e5, currency: "CNY", status: "draft", endDate: "2027-02-28" }
];
const mockStats = {
  total: 156,
  pending: 8,
  approved: 124,
  expiring: 5,
  typeDistribution: [
    { name: "服务合同", value: 45 },
    { name: "采购合同", value: 38 },
    { name: "租赁合同", value: 28 },
    { name: "劳动合同", value: 18 }
  ]
};
const getContractList = async (params) => {
  try {
    return await service.get("/contracts", { params });
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getContractList");
    const page = (params == null ? void 0 : params.page) || 0;
    const size = (params == null ? void 0 : params.size) || 20;
    const start = page * size;
    const end = start + size;
    return {
      content: mockContracts.slice(start, end),
      totalElements: mockContracts.length,
      totalPages: Math.ceil(mockContracts.length / size),
      number: page,
      size
    };
  }
};
const getContractById = (id) => service.get(`/contracts/${id}`);
const createContract = (data) => service.post("/contracts", data);
const updateContract = (id, data) => service.put(`/contracts/${id}`, data);
const deleteContract = (id) => service.delete(`/contracts/${id}`);
const submitContract = (id, data) => service.post(`/contracts/${id}/submit`, data || {});
const submitContractWithProcess = (id, processDefinitionKey, data = {}) => service.post(`/contract-approval/submit/${id}/with-process`, {
  processDefinitionKey,
  ...data
});
const cancelContractApproval = (id, reason = "") => service.post(`/approval/cancel/${id}`, { reason });
const searchContracts = (keyword) => service.get("/contracts/search", { params: { keyword } });
const advancedSearch = async (params) => {
  try {
    return await service.get("/contracts/search/advanced", { params });
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - advancedSearch");
    const page = (params == null ? void 0 : params.page) || 0;
    const size = (params == null ? void 0 : params.size) || 10;
    return {
      content: mockContracts,
      totalElements: mockContracts.length,
      totalPages: Math.ceil(mockContracts.length / size),
      number: page,
      size
    };
  }
};
const getContractStats = async () => {
  try {
    return await service.get("/contracts/stats");
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getContractStats");
    return mockStats;
  }
};
const getContractTypeDistribution = async () => {
  try {
    return await service.get("/contracts/type-distribution");
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getContractTypeDistribution");
    return mockStats.typeDistribution;
  }
};
const getExpiringContracts = async (days = 30) => {
  try {
    return await service.get("/contracts/expiring", { params: { days } });
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getExpiringContracts");
    return [
      { id: 1, title: "办公楼租赁合同", endDate: "2026-03-05", daysLeft: 5 },
      { id: 2, title: "设备维护服务合同", endDate: "2026-03-15", daysLeft: 15 },
      { id: 3, title: "办公用品采购合同", endDate: "2026-03-20", daysLeft: 20 }
    ];
  }
};
const mockMilestones = [
  { id: 1, contractId: 1, name: "需求分析完成", plannedDate: "2026-03-15", actualDate: "2026-03-14", status: "completed", remark: "已完成需求调研" },
  { id: 2, contractId: 1, name: "UI设计完成", plannedDate: "2026-04-01", actualDate: null, status: "pending", remark: "" },
  { id: 3, contractId: 1, name: "开发完成", plannedDate: "2026-06-30", actualDate: null, status: "pending", remark: "" },
  { id: 4, contractId: 1, name: "测试通过", plannedDate: "2026-09-30", actualDate: null, status: "pending", remark: "" },
  { id: 5, contractId: 1, name: "项目上线", plannedDate: "2026-12-31", actualDate: null, status: "pending", remark: "" }
];
const getMilestones = async (contractId) => {
  try {
    return await service.get(`/contracts/${contractId}/milestones`);
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getMilestones");
    return mockMilestones.filter((m) => m.contractId === Number(contractId));
  }
};
const getMilestoneById = async (contractId, id) => {
  try {
    return await service.get(`/contracts/${contractId}/milestones/${id}`);
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - getMilestoneById");
    return mockMilestones.find((m) => m.id === Number(id));
  }
};
const createMilestone = async (contractId, data) => {
  try {
    return await service.post(`/contracts/${contractId}/milestones`, data);
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - createMilestone");
    const newMilestone = {
      id: Date.now(),
      contractId: Number(contractId),
      ...data,
      status: data.status || "pending"
    };
    mockMilestones.push(newMilestone);
    return newMilestone;
  }
};
const updateMilestone = async (contractId, id, data) => {
  try {
    return await service.put(`/contracts/${contractId}/milestones/${id}`, data);
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - updateMilestone");
    const index = mockMilestones.findIndex((m) => m.id === Number(id));
    if (index !== -1) {
      mockMilestones[index] = { ...mockMilestones[index], ...data };
      return mockMilestones[index];
    }
    return null;
  }
};
const deleteMilestone = async (contractId, id) => {
  try {
    return await service.delete(`/contracts/${contractId}/milestones/${id}`);
  } catch (error) {
    console.log("[Contract API] 使用Mock数据 - deleteMilestone");
    const index = mockMilestones.findIndex((m) => m.id === Number(id));
    if (index !== -1) {
      mockMilestones.splice(index, 1);
    }
    return { success: true };
  }
};
const getLegalMembers = () => service.get("/users/legal-members");
const getObligations = (contractId, params) => service.get(`/contracts/${contractId}/obligations`, { params });
const createObligation = (contractId, data) => service.post(`/contracts/${contractId}/obligations`, data);
const getObligationById = (id) => service.get(`/contracts/obligations/${id}`);
const updateObligation = (id, data) => service.put(`/contracts/obligations/${id}`, data);
const deleteObligation = (id) => service.delete(`/contracts/obligations/${id}`);
const completeObligation = (id, data) => service.post(`/contracts/obligations/${id}/complete`, data || {});
const cancelObligation = (id) => service.post(`/contracts/obligations/${id}/cancel`);
const reopenObligation = (id) => service.post(`/contracts/obligations/${id}/reopen`);
const getUpcomingObligations = (days = 30) => service.get("/contracts/obligations/upcoming", { params: { days } });
const getOverdueObligations = () => service.get("/contracts/obligations/overdue");
const getObligationStats = (days = 30) => service.get("/contracts/obligations/stats", { params: { days } });
const refreshOverdueObligations = () => service.post("/contracts/obligations/refresh-overdue");
const getRenewals = (contractId, params) => service.get(`/contracts/${contractId}/renewals`, { params });
const createRenewal = (contractId, data) => service.post(`/contracts/${contractId}/renewals`, data);
const getRenewalById = (id) => service.get(`/contracts/renewals/${id}`);
const updateRenewal = (id, data) => service.put(`/contracts/renewals/${id}`, data);
const deleteRenewal = (id) => service.delete(`/contracts/renewals/${id}`);
const executeRenewal = (id, data) => service.post(`/contracts/renewals/${id}/execute`, data);
const getRenewalHistory = (id) => service.get(`/contracts/renewals/${id}/history`);
const getUpcomingRenewals = () => service.get("/contracts/renewals/upcoming");
const getRenewalStats = () => service.get("/contracts/renewals/stats");
export {
  advancedSearch,
  cancelContractApproval,
  cancelObligation,
  completeObligation,
  createContract,
  createMilestone,
  createObligation,
  createRenewal,
  deleteContract,
  deleteMilestone,
  deleteObligation,
  deleteRenewal,
  executeRenewal,
  getContractById,
  getContractList,
  getContractStats,
  getContractTypeDistribution,
  getExpiringContracts,
  getLegalMembers,
  getMilestoneById,
  getMilestones,
  getObligationById,
  getObligationStats,
  getObligations,
  getOverdueObligations,
  getRenewalById,
  getRenewalHistory,
  getRenewalStats,
  getRenewals,
  getUpcomingObligations,
  getUpcomingRenewals,
  refreshOverdueObligations,
  reopenObligation,
  searchContracts,
  submitContract,
  submitContractWithProcess,
  updateContract,
  updateMilestone,
  updateObligation,
  updateRenewal
};
