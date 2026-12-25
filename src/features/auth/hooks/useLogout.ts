"use client";

import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { useAlert } from "@/shared/hooks/useAlert";
import type { LogoutResponse } from "../types/logOutType";
import { postLogout } from "../api/postLogout";

export const useLogout = () => {
  const router = useRouter();
  const { showAlert } = useAlert();
  const t = useTranslations("auth.logout");

  const { mutate, isPending } = useApiMutation<void, LogoutResponse>({
    mutationFn: () => postLogout(),
    options: {
      onSuccess: (response) => {
        showAlert("success", response?.message ?? t("success"));
        router.replace("/sign-in");
      },
      onError: (error) => {
        const message = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data?.message ?? t("error"))
          : t("error");
        showAlert("error", message);
        router.replace("/sign-in");
      },
    },
  });

  return { logout: mutate, isLoggingOut: isPending };
};
