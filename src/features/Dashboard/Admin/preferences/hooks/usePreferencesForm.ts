"use client";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import {
  createPreferencesSchema,
  PreferencesFormInput,
  PreferencesFormValues,
} from "../schemas/preferencesSchema";

export const usePreferencesForm = () => {
  const t = useTranslations("dashboard.preferences");
  const [savedNotice, setSavedNotice] = useState(false);

  const schema = useMemo(() => createPreferencesSchema(t), [t]);

  const form = useForm<PreferencesFormInput, unknown, PreferencesFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      timezone: "Africa/Cairo (UTC+2)",
      gracePeriod: 10,
      heartbeatSec: 30,
      minimumAttendance: 80,
      trackIdleSeparately: true,
      allowBreaks: true,
      latenessAlerts: false,
      darkMode: true,
      arabicInterface: true,
      recordingConsentNotice: true,
      dailyEmailSummary: true,
      twoStepVerification: false,
    },
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setSavedNotice(false);

    await new Promise((resolve) => setTimeout(resolve, 400));

    setSavedNotice(true);
  });

  return {
    register: form.register,
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    savedNotice,
    onSubmit,
  };
};
