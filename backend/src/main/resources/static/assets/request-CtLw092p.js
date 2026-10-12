import { d as axios, u as useAuthStore } from "./index-Ekw3mdIN.js";
import { f as ElMessage } from "./element-plus-GodikQFf.js";
const service = axios.create({
  baseURL: "/api",
  timeout: 3e4,
  headers: {
    "Content-Type": "application/json"
  }
});
service.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    if (authStore.token) {
      config.headers["Authorization"] = `Bearer ${authStore.token}`;
    }
    return config;
  },
  (error) => {
    console.error("请求错误:", error);
    return Promise.reject(error);
  }
);
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (response.config.responseType === "blob" || response.config.responseType === "arraybuffer") {
      return response;
    }
    if (res.success !== void 0) {
      if (res.success) {
        return res.data !== void 0 ? res.data : res;
      } else {
        ElMessage.error(res.message || "请求失败");
        return Promise.reject(new Error(res.message || "请求失败"));
      }
    }
    return res;
  },
  (error) => {
    var _a;
    console.error("响应错误:", error);
    if (error.response) {
      const status = error.response.status;
      const authStore = useAuthStore();
      switch (status) {
        case 401:
          ElMessage.error("登录已过期，请重新登录");
          authStore.logout();
          window.location.href = "/login";
          break;
        case 403:
          ElMessage.error("没有权限执行此操作");
          break;
        case 404:
          ElMessage.error("请求的资源不存在");
          break;
        case 500:
          ElMessage.error("服务器内部错误");
          break;
        default:
          ElMessage.error(((_a = error.response.data) == null ? void 0 : _a.message) || "请求失败");
      }
    } else if (error.code === "ECONNABORTED") {
      ElMessage.error("请求超时，请稍后重试");
    } else {
      ElMessage.error("网络错误，请检查网络连接");
    }
    return Promise.reject(error);
  }
);
export {
  service as s
};
