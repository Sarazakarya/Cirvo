"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RoomRulesFormValues,
  roomRulesSchema,
} from "../schemas/roomSchema";

interface UseAccessRulesFormOptions {
  defaultValues: RoomRulesFormValues;
  onSave: (values: RoomRulesFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useAccessRulesForm = ({
  defaultValues,
  onSave,
  onClose,
}: UseAccessRulesFormOptions) => {
  const form = useForm<RoomRulesFormValues>({
    resolver: zodResolver(roomRulesSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  const onSubmit = form.handleSubmit(async (data) => {
    await onSave(data);
    onClose();
  });

  return {
    form,
    control: form.control,
    isSubmitting: form.formState.isSubmitting,
    onSubmit,
  };
};
