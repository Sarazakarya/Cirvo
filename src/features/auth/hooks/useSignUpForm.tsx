"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { useAlert } from "@/shared/hooks/useAlert";
import { SignUpSchema, type SignUpValues } from "../schema/SignUpSchema";
import type { RegisterPayload, RegisterResponse } from "../types/SignUptype";
import { postSignup } from "../api/postSignup";

function mapStudentCount(value: string): RegisterPayload["student_count"] {
  const n = Number(value);

  if (n <= 20) return "1-20";
  if (n <= 50) return "21-50";
  if (n <= 200) return "51-200";

  return "201+";
}

const useSignUpForm = () => {
  const { showAlert } = useAlert();
  const router = useRouter();
  const t = useTranslations("auth.register");

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<SignUpValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      companyName: "",
      fullName: "",
      phone: "",
      password: "",
      confirmPassword: "",
      studentsNumber: "",
      acceptTerms: false,
    },
  });

  const { isPending, mutate } = useApiMutation<
    RegisterPayload,
    RegisterResponse
  >({
    mutationFn: (data) => postSignup({ data }),
    options: {
      onSuccess: (response) => {
        showAlert("success", response?.message ?? t("registerSuccess"));
        router.push("/sign-in");
      },
      onError: (error) => {
        const message = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data?.message ?? t("registerError"))
          : t("registerError");

        showAlert("error", message);
      },
    },
  });

  const onSubmit = (values: SignUpValues) => {
    mutate({
      company_name: values.companyName,
      name: values.fullName,
      phone: values.phone,
      password: values.password,
      password_confirmation: values.confirmPassword,
      student_count: mapStudentCount(values.studentsNumber),
      terms: values.acceptTerms,
    });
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

export default useSignUpForm;
