"use client";
import { useMemo } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  createRequestReviewSchema,
  type RequestReviewFormValues,
} from "../schemas/requestReviewSchema";
import { submitAttendanceReview } from "../api/attendanceApi";

interface UseRequestReviewFormParams {
  defaultSessionId: string | number;
  onSubmitReview?: (values: RequestReviewFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useRequestReviewForm = ({
  defaultSessionId,
  onSubmitReview,
  onClose,
}: UseRequestReviewFormParams) => {
  const schema = useMemo(() => createRequestReviewSchema(), []);
  const normalizedDefaultSessionId = Number(defaultSessionId) || 0;

  const form = useForm<RequestReviewFormValues>({
    resolver: zodResolver(schema) as Resolver<RequestReviewFormValues>,
    defaultValues: {
      session_id: normalizedDefaultSessionId,
      reason: "",
    },
  });

  const mutation = useMutation({
    mutationFn: submitAttendanceReview,
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      if (onSubmitReview) {
        await onSubmitReview(values);
      } else {
        await mutation.mutateAsync(values);
      }

      form.reset({ session_id: normalizedDefaultSessionId, reason: "" });
      onClose();
    } catch {
      // اترك المودال مفتوحًا؛ اعرض رسالة الخطأ عبر toast أو حالة خارجية
    }
  });

  return {
    register: form.register,
    reset: form.reset,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting || mutation.isPending,
    onSubmit,
  };
};
