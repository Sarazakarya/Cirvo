import apiClient from "@/services/ApiClient";

export function getAccount() {
  return apiClient.get<{ data: { two_factor_enabled: boolean } }>("/me");
}

export function patchTwoStep(data: {
  two_factor_enabled: boolean;
  password: string;
}) {
  return apiClient.patch("/me", data);
}
