"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { useAlert } from "@/shared/hooks/useAlert";
import { SignInSchema, type SignInValues } from "../schema/SignInSchema";
import type { LoginPayload, LoginResponse } from "../types/SignInType";
import { postSignin } from "../api/postSignin";

const useSignInForm = () => {
  const { showAlert } = useAlert();
  const router = useRouter();
  const t = useTranslations("auth.login");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: { phone: "", password: "" },
  });

  const { isPending, mutate } = useApiMutation<LoginPayload, LoginResponse>({
    mutationFn: (data) => postSignin({ data }),
    options: {
      onSuccess: (response) => {
        if (!response?.data) {
          showAlert("success", response?.message ?? t("loginSuccess"));
          router.push("/verify-code");
          return;
        }

        showAlert("success", t("loginSuccess"));

        const data = response.data as typeof response.data & {
          is_platform_admin?: boolean;
        };
        const role = data.memberships?.[0]?.role;

        if (role) router.replace(`/${role}`);
        else if (data.is_platform_admin) router.replace("/platform");
        else router.replace("/");
      },
      onError: (error) => {
        const message = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data?.message ?? t("loginError"))
          : t("loginError");
        showAlert("error", message);
      },
    },
  });

  const onSubmit = (values: SignInValues) => {
    mutate({ phone: values.phone, password: values.password });
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting: isPending,
    onSubmit,
    control,
  };
};

export default useSignInForm;
