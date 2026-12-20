"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import {
  createRequestReviewSchema,
  type RequestReviewFormValues,
} from "../schemas/requestReviewSchema";

import type { AttendanceStatusKey } from "../types/StudentAttendanceReviewType";

interface UseRequestReviewFormOptions {
  defaultSessionId: string;
  defaultStatus: AttendanceStatusKey;
  onSubmitReview: (values: RequestReviewFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useRequestReviewForm = ({
  defaultSessionId,
  defaultStatus,
  onSubmitReview,
  onClose,
}: UseRequestReviewFormOptions) => {
  const t = useTranslations("dashboard.studentAttendanceReview.modal");

  const schema = useMemo(() => createRequestReviewSchema(t), [t]);

  const form = useForm<RequestReviewFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      sessionId: defaultSessionId,
      requestedStatus: defaultStatus,
      reason: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    form.reset({
      sessionId: defaultSessionId,
      requestedStatus: defaultStatus,
      reason: "",
    });
  }, [defaultSessionId, defaultStatus, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    await onSubmitReview(values);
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
