import apiClient from "@/services/ApiClient";
import type {
  ResetPasswordPayload,
  ResetPasswordResponse,
} from "../types/PasswordRecoveryTypes";

export async function postResetPassword({
  data,
}: {
  data: ResetPasswordPayload;
}) {
  return await apiClient.post<ResetPasswordResponse>(
    "/auth/password/reset",
    data
  );
}
