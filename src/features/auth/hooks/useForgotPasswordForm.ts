"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotPasswordSchema } from "../schema/ForgotPasswordSchema";
import type { ForgotPasswordValues } from "../schema/ForgotPasswordSchema";
import { useAlert } from "@/shared/hooks/useAlert";
import { useRouter } from "next/navigation";

const useForgotPasswordForm = () => {
  const { showAlert } = useAlert();
  const router = useRouter()

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      phone: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    try {
      await showAlert("success", "OTP sent successfully");
      router.push("reset-password")
    } catch {
      await showAlert("error", "Something went wrong");
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    control,
    isSubmitting,
    onSubmit,
  };
};

export default useForgotPasswordForm;
