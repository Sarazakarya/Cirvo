"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  ResetPasswordSchema,
  type ResetPasswordValues,
} from "../schema/ResetPasswordSchema";
import type {
  ResetPasswordPayload,
  ResetPasswordResponse,
} from "../types/PasswordRecoveryTypes";
import { postResetPassword } from "../api/postResetPassword";

const useResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("auth.resetPassword");
  const { showAlert } = useAlert();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      code: "",
      newPassword: "",
    },
  });

  const { isPending, mutate } = useApiMutation<
    ResetPasswordPayload,
    ResetPasswordResponse
  >({
    mutationFn: (data) => postResetPassword({ data }),
    options: {
      onSuccess: (response) => {
        showAlert("success", response?.message ?? t("alert.successTitle"));
        router.push("/reset-password/success");
      },
      onError: (error) => {
        const message = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data?.message ?? t("alert.errorTitle"))
          : t("alert.errorTitle");
        showAlert("error", message);
      },
    },
  });

  const onSubmit = (data: ResetPasswordValues) => {
    const phone = searchParams.get("phone") ?? "";

    mutate({
      phone,
      code: data.code,
      password: data.newPassword,
      password_confirmation: data.newPassword,
      country: "EG",
    });
  };

  return {
    register,
    control,
    handleSubmit,
    errors,
    isSubmitting: isPending,
    onSubmit,
  };
};

export default useResetPasswordForm;
