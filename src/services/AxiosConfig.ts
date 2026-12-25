// services/AxiosConfig.ts
import axios, { AxiosInstance } from "axios";
import { ENV } from "@/config/env";

/**
 * ===============================
 * Axios Instance
 * ===============================
 * Auth is cookie based (Laravel Sanctum), so there is no access token.
 * The browser stores and sends the cookies automatically.
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT ?? 30000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
  },
});

/**
 * ===============================
 * Request Interceptor
 * ===============================
 * - Get the CSRF cookie before any request that changes data
 * - Axios then sends the X-XSRF-TOKEN header by itself
 */
axiosInstance.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase() ?? "get";

  if (["post", "put", "patch", "delete"].includes(method)) {
    // Plain axios: the path is outside /api/v1
    await axios.get("/sanctum/csrf-cookie", { timeout: config.timeout });
  }

  return config;
});

export default axiosInstance;
