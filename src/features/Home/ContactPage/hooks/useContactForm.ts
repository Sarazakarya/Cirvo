"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import { isAxiosError } from "axios";
import { useAlert } from "@/shared/hooks/useAlert";
import { postContact } from "../api/postContact";
import {
  createContactSchema,
  type ContactFormValues,
} from "../schemas/contactSchema";

interface UseContactFormOptions {
  onSuccess?: () => void;
}

const useContactForm = (options?: UseContactFormOptions) => {
  const { showAlert } = useAlert();
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const schema = useMemo(() => createContactSchema(t), [t]);

  const form = useForm<ContactFormValues>({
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

  const mutation = useMutation({
    mutationFn: (v: ContactFormValues) =>
      postContact({
        name: v.name,
        organization: v.organization,
        email: v.email,
        phone: v.phone.replace(/[\s-]/g, ""),
        team_size: v.teamSize,
        message: v.message,
        locale: locale === "ar" ? "ar" : "en",
      }),
    onSuccess: () => {
      showAlert("success", t("successMessage"));
      form.reset();
      options?.onSuccess?.();
    },
    onError: (error) => {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;

      showAlert(
        "error",
        message ??
          (locale === "ar" ? "الرسالة متبعتتش" : "Your message was not sent."),
      );
    },
  });

  return {
    register: form.register,
    control: form.control,
    watch: form.watch,
    setValue: form.setValue,
    handleSubmit: form.handleSubmit,
    errors: form.formState.errors,
    isSubmitting: mutation.isPending,
    isSubmitSuccessful: mutation.isSuccess,
    onSubmit: (values: ContactFormValues) => mutation.mutate(values),
  };
};

export default useContactForm;
