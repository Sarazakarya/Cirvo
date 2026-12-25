import apiClient from "@/services/ApiClient";
import type { LogoutResponse } from "../types/logOutType";

export async function postLogout() {
  return await apiClient.post<LogoutResponse>("/auth/logout");
}
