"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import {
  createRequestReviewSchema,
  type RequestReviewFormValues,
} from "../schemas/requestReviewSchema";

interface Options {
  defaultSessionId: string;
  onSubmitReview: (values: RequestReviewFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useRequestReviewForm = ({
  defaultSessionId,
  onSubmitReview,
  onClose,
}: Options) => {
  const t = useTranslations("dashboard.studentAttendanceReview.modal");
  const schema = useMemo(() => createRequestReviewSchema(t), [t]);

  const form = useForm<RequestReviewFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { sessionId: defaultSessionId, reason: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    form.reset({ sessionId: defaultSessionId, reason: "" });
  }, [defaultSessionId, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await onSubmitReview(values);
    } catch {
      return; // keep the modal open, the alert shows the error
    }
    form.reset();
    onClose();
  });

  return {
    register: form.register,
    setValue: form.setValue,
    watch: form.watch,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    onSubmit,
  };
};
