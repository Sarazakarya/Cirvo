"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInSchema, SignInValues } from "../schema/SignInSchema";

import { useAlert } from "@/shared/hooks/useAlert";
import { useRouter } from "next/navigation";

const useSignInForm = () => {
  const { showAlert } = useAlert();
  const router =useRouter()
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (values: SignInValues) => {
    showAlert("success", "Login successful!");
    router.push("/admin")
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
    control,
  };
};

export default useSignInForm;
