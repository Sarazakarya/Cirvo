"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { createScheduleSchema, type ScheduleValues } from "../schema/createScheduleSchema";

const DEFAULT_VALUES: ScheduleValues = {
  target: "",
  start: "",
  end: "",
  grace: 10,
  timezone: "",
  days: ["sat", "mon", "tue", "thu"],
};

const useNewScheduleForm = (open: boolean, onCreate: (values: ScheduleValues) => void) => {
  const tv = useTranslations("dashboard.schedules.dialog.validation");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ScheduleValues>({
    resolver: zodResolver(createScheduleSchema((key) => tv(key))),
    defaultValues: DEFAULT_VALUES,
  });

  // every time the dialog opens, start with an empty form
  useEffect(() => {
    if (open) reset(DEFAULT_VALUES);
  }, [open, reset]);

  const onSubmit = (values: ScheduleValues) => {
    onCreate(values);
  };

  return { register, handleSubmit, control, errors, isSubmitting, onSubmit };
};

export default useNewScheduleForm;
