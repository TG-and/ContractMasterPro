import { s as service } from "./request-CtLw092p.js";
const mockUsers = [
  { id: 1, name: "张三", username: "zhangsan", department: "技术研发部", role: "管理员", email: "zhangsan@company.com" },
  { id: 2, name: "李四", username: "lisi", department: "市场部", role: "业务人员", email: "lisi@company.com" },
  { id: 3, name: "王五", username: "wangwu", department: "财务部", role: "审批人", email: "wangwu@company.com" },
  { id: 4, name: "赵六", username: "zhaoliu", department: "法务部", role: "法务专员", email: "zhaoliu@company.com" },
  { id: 5, name: "孙七", username: "sunqi", department: "技术研发部", role: "开发工程师", email: "sunqi@company.com" }
];
const getUserList = async (params) => {
  try {
    return await service.get("/system/users", { params });
  } catch (error) {
    console.log("[System API] 使用Mock数据 - getUserList");
    const page = (params == null ? void 0 : params.page) || 0;
    const size = (params == null ? void 0 : params.size) || 20;
    const start = page * size;
    const end = start + size;
    return {
      data: {
        list: mockUsers.slice(start, end),
        total: mockUsers.length
      }
    };
  }
};
const createUser = (data) => service.post("/system/users", data);
const updateUser = (id, data) => service.put(`/system/users/${id}`, data);
const deleteUser = (id) => service.delete(`/system/users/${id}`);
const getRoleList = (params) => service.get("/roles", { params });
const getRoles = getRoleList;
const createRole = (data) => service.post("/roles", data);
const updateRole = (id, data) => service.put(`/roles/${id}`, data);
const deleteRole = (id) => service.delete(`/roles/${id}`);
const getRoleMenus = (id) => service.get(`/roles/${id}/menus/tree`);
const assignRoleMenus = (id, menuIds, permissions) => service.post(`/roles/${id}/menus`, { menuIds, permissions });
const assignMenus = assignRoleMenus;
const getMenuList = (flat = false) => service.get("/menus", { params: { flat } });
const getAllMenus = () => service.get("/menus", { params: { flat: true } });
const getDepartmentList = (flat = false) => service.get("/depts", { params: { flat } });
const createDepartment = (data) => service.post("/depts", data);
const updateDepartment = (id, data) => service.put(`/depts/${id}`, data);
const deleteDepartment = (id) => service.delete(`/depts/${id}`);
const getOperationLogs = async (params) => {
  try {
    return await service.get("/system/logs", { params });
  } catch (error) {
    console.log("[System API] 使用Mock数据 - getOperationLogs");
    const mockLogs = [
      { id: 1, createdAt: "2026-03-16 14:30:25", username: "admin", realName: "系统管理员", module: "contract", action: "create", description: "创建合同：软件开发服务合同（CT-20260316-001）", ipAddress: "192.168.1.100", status: "success" },
      { id: 2, createdAt: "2026-03-16 14:28:10", username: "lisi", realName: "李四", module: "approval", action: "approve", description: "审批通过合同：办公设备采购合同", ipAddress: "192.168.1.101", status: "success" },
      { id: 3, createdAt: "2026-03-16 14:25:45", username: "wangwu", realName: "王五", module: "template", action: "edit", description: "更新模板：软件开发服务合同", ipAddress: "192.168.1.102", status: "success" },
      { id: 4, createdAt: "2026-03-16 14:20:30", username: "zhaoliu", realName: "赵六", module: "auth", action: "login", description: "用户登录系统", ipAddress: "192.168.1.103", status: "success" },
      { id: 5, createdAt: "2026-03-16 14:18:15", username: "lisi", realName: "李四", module: "contract", action: "delete", description: "删除合同草稿", ipAddress: "192.168.1.101", status: "success" },
      { id: 6, createdAt: "2026-03-16 14:15:00", username: "sunqi", realName: "孙七", module: "contract", action: "create", description: "创建合同：办公楼租赁合同", ipAddress: "192.168.1.104", status: "failed" },
      { id: 7, createdAt: "2026-03-16 14:10:20", username: "admin", realName: "系统管理员", module: "approval", action: "approve", description: "审批驳回合同：劳动合同", ipAddress: "192.168.1.100", status: "success" },
      { id: 8, createdAt: "2026-03-16 14:05:55", username: "zhouba", realName: "周八", module: "auth", action: "login", description: "用户登录系统", ipAddress: "192.168.1.105", status: "success" },
      { id: 9, createdAt: "2026-03-16 13:50:30", username: "wujiu", realName: "吴九", module: "contract", action: "create", description: "创建合同：云计算服务合同", ipAddress: "192.168.1.106", status: "success" },
      { id: 10, createdAt: "2026-03-16 13:45:20", username: "zhengshi", realName: "郑十", module: "template", action: "create", description: "创建模板：采购合同模板", ipAddress: "192.168.1.107", status: "success" }
    ];
    const page = (params == null ? void 0 : params.page) || 0;
    const size = (params == null ? void 0 : params.size) || 20;
    const start = page * size;
    const end = start + size;
    let filteredLogs = mockLogs;
    if (params == null ? void 0 : params.module) {
      filteredLogs = filteredLogs.filter((log) => log.module === params.module);
    }
    if (params == null ? void 0 : params.action) {
      filteredLogs = filteredLogs.filter((log) => log.action === params.action);
    }
    if (params == null ? void 0 : params.status) {
      filteredLogs = filteredLogs.filter((log) => log.status === params.status);
    }
    if (params == null ? void 0 : params.username) {
      filteredLogs = filteredLogs.filter(
        (log) => {
          var _a, _b;
          return ((_a = log.username) == null ? void 0 : _a.toLowerCase().includes(params.username.toLowerCase())) || ((_b = log.realName) == null ? void 0 : _b.toLowerCase().includes(params.username.toLowerCase()));
        }
      );
    }
    return {
      content: filteredLogs.slice(start, end),
      totalElements: filteredLogs.length,
      totalPages: Math.ceil(filteredLogs.length / size),
      number: page,
      size
    };
  }
};
export {
  getRoles as a,
  getAllMenus as b,
  createUser as c,
  deleteUser as d,
  getRoleMenus as e,
  deleteRole as f,
  getUserList as g,
  updateRole as h,
  createRole as i,
  assignMenus as j,
  getDepartmentList as k,
  deleteDepartment as l,
  updateDepartment as m,
  createDepartment as n,
  getMenuList as o,
  getOperationLogs as p,
  updateUser as u
};
