import apiClient from "@/services/ApiClient";
import type {
  ForgotPasswordPayload,
  ForgotPasswordResponse,
} from "../types/PasswordRecoveryTypes";

export async function postForgotPasswordCode({
  data,
}: {
  data: ForgotPasswordPayload;
}) {
  return await apiClient.post<ForgotPasswordResponse>(
    "/auth/password/code",
    data
  );
}
