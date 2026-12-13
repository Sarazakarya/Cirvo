"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpSchema, SignUpValues } from "../schema/SignUpSchema";
import { useAlert } from "@/shared/hooks/useAlert";

const useSignUpForm = () => {
  const { showAlert } = useAlert();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      companyName: "",
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      studentsNumber: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    await showAlert("success", "Registration request submitted successfully");
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  };
};

export default useSignUpForm;
