"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import {
  createScheduleSchema,
  type ScheduleValues,
} from "../schema/createScheduleSchema";

const buildDefaultValues = (timezone?: string): ScheduleValues => ({
  target: "",
  start: "",
  end: "",
  grace: 10,
  timezone: timezone ?? "",
  days: ["sat", "mon", "tue", "thu"],
});

const useNewScheduleForm = (
  open: boolean,
  onCreate: (values: ScheduleValues) => void | Promise<void>,
  timezone?: string,
) => {
  const tv = useTranslations("dashboard.schedules.dialog.validation");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ScheduleValues>({
    resolver: zodResolver(createScheduleSchema((key) => tv(key))),
    defaultValues: buildDefaultValues(timezone),
  });

  useEffect(() => {
    if (open) reset(buildDefaultValues(timezone));
  }, [open, reset, timezone]);

  const onSubmit = async (values: ScheduleValues) => {
    await onCreate(values);
  };

  return { register, handleSubmit, control, errors, isSubmitting, onSubmit };
};

export default useNewScheduleForm;
