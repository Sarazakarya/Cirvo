"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import { createNewRoomSchema, NewRoomFormValues } from "../schemas/roomSchema";

interface UseNewRoomFormOptions {
  onCreate: (values: NewRoomFormValues) => void | Promise<void>;
  onClose: () => void;
}

export const useNewRoomForm = ({
  onCreate,
  onClose,
}: UseNewRoomFormOptions) => {
  const t = useTranslations("dashboard.rooms.newRoomModal");

  const schema = useMemo(() => createNewRoomSchema(t), [t]);

  const form = useForm<NewRoomFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      privacy: "public",
    },
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (data) => {
    await onCreate(data);
    form.reset();
    onClose();
  });

  return {
    form,
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    onSubmit,
    setValue: form.setValue,
    watch: form.watch,
  };
};
