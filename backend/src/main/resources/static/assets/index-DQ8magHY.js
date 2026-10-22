import { s as service } from "./request-DKh8fNSS.js";
const getTemplateList = (params) => service.get("/templates", { params });
const getTemplateById = (id) => service.get(`/templates/${id}`);
const deleteTemplate = (id) => service.delete(`/templates/${id}`);
const createContractFromTemplate = (templateId, data) => service.post(`/templates/${templateId}/create`, data);
const downloadTemplate = (id) => service.get(`/templates/${id}/download`, { responseType: "blob" });
export {
  getTemplateList as a,
  downloadTemplate as b,
  createContractFromTemplate as c,
  deleteTemplate as d,
  getTemplateById as g
};
