"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import {
  createPreferencesSchema,
  PreferencesFormInput,
  PreferencesFormValues,
} from "../schemas/preferencesSchema";

type Organization = {
  name: string;
  timezone: string;
  min_attendance_percent: number;
  settings?: {
    recording_retention_days?: number | null;
    attendance_retention_days?: number | null;
  };
  rules: {
    idle_tracking: boolean;
    breaks_allowed: boolean;
    mentor_lateness_alerts: boolean;
    recording_consent_notice: boolean;
    two_factor_required: boolean;
  };
};

export const usePreferencesForm = (orgId: string) => {
  const t = useTranslations("dashboard.preferences");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const [savedNotice, setSavedNotice] = useState(false);

  const schema = useMemo(() => createPreferencesSchema(t), [t]);

  const query = useApiQuery({
    queryKey: ["organization", orgId],
    queryFn: () => apiClient.get<{ data: Organization }>(`/orgs/${orgId}`),
  });

  const org = query.data?.data;

  const form = useForm<PreferencesFormInput, unknown, PreferencesFormValues>({
    resolver: zodResolver(schema),
    values: org && {
      name: org.name,
      timezone: org.timezone,
      minimumAttendance: org.min_attendance_percent,
      recordingRetentionDays: org.settings?.recording_retention_days ?? "",
      attendanceRetentionDays: org.settings?.attendance_retention_days ?? "",
      trackIdleSeparately: org.rules.idle_tracking,
      allowBreaks: org.rules.breaks_allowed,
      latenessAlerts: org.rules.mentor_lateness_alerts,
      recordingConsentNotice: org.rules.recording_consent_notice,
      twoStepVerification: org.rules.two_factor_required,
    },
    resetOptions: { keepDirtyValues: true },
    mode: "onTouched",
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setSavedNotice(false);

    try {
      await apiClient.patch(`/orgs/${orgId}`, {
        name: data.name,
        timezone: data.timezone,
        settings: {
          min_attendance_percent: data.minimumAttendance,
          ...(data.recordingRetentionDays && {
            recording_retention_days: data.recordingRetentionDays,
          }),
          ...(data.attendanceRetentionDays && {
            attendance_retention_days: data.attendanceRetentionDays,
          }),
          idle_tracking: data.trackIdleSeparately,
          breaks_allowed: data.allowBreaks,
          mentor_lateness_alerts: data.latenessAlerts,
          recording_consent_notice: data.recordingConsentNotice,
          two_factor_required: data.twoStepVerification,
        },
      });

      await queryClient.invalidateQueries({
        queryKey: ["organization", orgId],
      });

      setSavedNotice(true);
    } catch (error) {
      console.error(error);
      showAlert("error", "failed to save");
    }
  });

  return {
    isPending: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
    register: form.register,
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    savedNotice,
    onSubmit,
  };
};
