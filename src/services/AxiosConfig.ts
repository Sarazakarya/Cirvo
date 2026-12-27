import axios, { AxiosInstance } from "axios";
import { ENV } from "@/config/env";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase() ?? "get";

  if (["post", "put", "patch", "delete"].includes(method)) {
    await axios.get("/sanctum/csrf-cookie", {
      timeout: config.timeout,
      withCredentials: true,
    });
  }

  return config;
});

export default axiosInstance;
