import apiClient from "@/services/ApiClient";
import type { MeResponse } from "../types/SignInType";

export async function getMe() {
  return await apiClient.get<MeResponse>("/me");
}
