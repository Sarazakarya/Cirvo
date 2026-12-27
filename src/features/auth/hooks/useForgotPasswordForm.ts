"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  ForgotPasswordSchema,
  type ForgotPasswordValues,
} from "../schema/ForgotPasswordSchema";
import type {
  ForgotPasswordPayload,
  ForgotPasswordResponse,
} from "../types/PasswordRecoveryTypes";
import { postForgotPasswordCode } from "../api/postForgotPasswordCode";

const useForgotPasswordForm = () => {
  const { showAlert } = useAlert();
  const router = useRouter();
  const t = useTranslations("auth.forgotPassword");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      phone: "",
    },
  });

  const { isPending, mutate } = useApiMutation<
    ForgotPasswordPayload,
    ForgotPasswordResponse
  >({
    mutationFn: (data) => postForgotPasswordCode({ data }),
    options: {
      onSuccess: (response, variables) => {
        router.push(
          `/reset-password?phone=${encodeURIComponent(variables.phone)}`,
        );
        showAlert("success", response?.message ?? t("codeSent"));
      },
      onError: (error) => {
        const message = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data?.message ?? t("codeError"))
          : t("codeError");
        showAlert("error", message);
      },
    },
  });

  const onSubmit = (values: ForgotPasswordValues) => {
    mutate({
      phone: values.phone,
      country: "EG",
    });
  };

  return {
    register,
    handleSubmit,
    errors,
    control,
    isSubmitting: isPending,
    onSubmit,
  };
};

export default useForgotPasswordForm;
