"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

import { useAlert } from "@/shared/hooks/useAlert";

import {
  ResetPasswordSchema,
  type ResetPasswordValues,
} from "../schema/ResetPasswordSchema";

const useResetPasswordForm = () => {
  const router = useRouter();
  const t = useTranslations("auth.resetPassword");
  const { showAlert } = useAlert();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      code: "",
      newPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordValues) => {
    console.log(data);
    showAlert("success", t("alert.successTitle"));

    router.push("/reset-password/success");
  };

  return {
    register,
    control,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  };
};

export default useResetPasswordForm;
