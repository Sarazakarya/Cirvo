import apiClient from "@/services/ApiClient";
import type { LoginPayload, LoginResponse } from "../types/SignInType";

export async function postSignin({ data }: { data: LoginPayload }) {
  return await apiClient.post<LoginResponse>("/auth/login", data);
}
