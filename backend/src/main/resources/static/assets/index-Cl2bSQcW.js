import { s as service } from "./request-DKh8fNSS.js";
const reviewContract = (data) => service.post("/ai/review", data);
const getReviewHistory = (params) => service.get("/ai/history", { params });
const getContractReviewHistory = (contractId, params) => service.get(`/ai/contract/${contractId}/history`, { params });
export {
  getReviewHistory as a,
  getContractReviewHistory as g,
  reviewContract as r
};
