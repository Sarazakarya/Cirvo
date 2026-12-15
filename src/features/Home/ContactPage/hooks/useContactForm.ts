"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import {
  createContactSchema,
  type ContactFormValues,
} from "../schemas/contactSchema";

import { useAlert } from "@/shared/hooks/useAlert";

interface UseContactFormOptions {
  onSuccess?: () => void;
}

const useContactForm = (options?: UseContactFormOptions) => {
  const { showAlert } = useAlert();
  const t = useTranslations("contact.form");

  const schema = useMemo(() => createContactSchema(t), [t]);

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      organization: "",
      phone: "+20",
      email: "",
      teamSize: "1-15",
      message: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    console.log(values);

    await new Promise((resolve) => setTimeout(resolve, 600));

    showAlert("success", t("successMessage"));

    reset();
    options?.onSuccess?.();
  };

  return {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
    isSubmitSuccessful,
  };
};

export default useContactForm;
