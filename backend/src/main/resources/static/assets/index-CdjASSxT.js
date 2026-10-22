import { s as service } from "./request-DKh8fNSS.js";
const getTodoList = (params) => service.get("/approval/todo", { params });
const getDoneList = (params) => service.get("/approval/done", { params });
const getTodoCount = (assignee) => service.get("/approval/todo/count", { params: { assignee } });
const approve = (id, data) => service.post(`/approval/tasks/${id}/approve`, data);
const reject = (id, data) => service.post(`/approval/tasks/${id}/reject`, data);
const transfer = (id, data) => service.post(`/approval/tasks/${id}/transfer`, data);
export {
  approve as a,
  getTodoCount as b,
  getDoneList as c,
  getTodoList as g,
  reject as r,
  transfer as t
};
