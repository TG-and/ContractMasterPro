import { s as service } from "./index-Cvd6M3M0.js";
const reviewContract = (data) => service.post("/ai/review", data);
const getReviewHistory = (params) => service.get("/ai/history", { params });
const getContractReviewHistory = (contractId, params) => service.get(`/ai/contract/${contractId}/history`, { params });
export {
  getReviewHistory as a,
  getContractReviewHistory as g,
  reviewContract as r
};
