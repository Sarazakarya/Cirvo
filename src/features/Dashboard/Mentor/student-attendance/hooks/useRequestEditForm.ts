"use client";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  createRequestEditSchema,
  type RequestEditFormValues,
} from "../schemas/requestEditSchema";
import type { AttendanceRowStatus } from "../types/StudentAttendanceType";

interface UseRequestEditFormOptions {
  initialStatus: AttendanceRowStatus;
  onSubmitEdit: (values: RequestEditFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useRequestEditForm = ({
  initialStatus,
  onSubmitEdit,
  onClose,
}: UseRequestEditFormOptions) => {
  const t = useTranslations("dashboard.studentsAttendance.requestModal");
  const { showAlert } = useAlert();

  const schema = useMemo(() => createRequestEditSchema(t), [t]);

  const form = useForm<RequestEditFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      requestedStatus: initialStatus,
      reason: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    form.reset({
      requestedStatus: initialStatus,
      reason: "",
    });
  }, [initialStatus, form]);

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      await onSubmitEdit(data);
      form.reset();
      showAlert("success", t("successMessage"));

      onClose();
    } catch {
      showAlert("error", t("errorMessage"));
    }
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
