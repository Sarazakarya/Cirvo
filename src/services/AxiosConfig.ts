// services/AxiosConfig.ts
import axios, { AxiosInstance } from "axios";
import { ENV } from "@/config/env";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT ?? 30000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase() ?? "get";

  if (["post", "put", "patch", "delete"].includes(method)) {
    await axios.get("/sanctum/csrf-cookie", { timeout: config.timeout });
  }

  return config;
});

export default axiosInstance;
