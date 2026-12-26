import { z } from "zod";

export const createPreferencesSchema = (t: (key: string) => string) => {
  // A number of days, or empty
  const days = z
    .union([z.literal(""), z.coerce.number().min(1, t("validation.days"))])
    .optional();

  return z.object({
    name: z.string().min(1, t("validation.name")).max(120),
    timezone: z.string().min(1, t("validation.timezone")),
    minimumAttendance: z.coerce
      .number()
      .min(1, t("validation.minimumAttendance"))
      .max(100, t("validation.minimumAttendance")),
    recordingRetentionDays: days,
    attendanceRetentionDays: days,
    trackIdleSeparately: z.boolean(),
    allowBreaks: z.boolean(),
    latenessAlerts: z.boolean(),
    recordingConsentNotice: z.boolean(),
    twoStepVerification: z.boolean(),
  });
};

export type PreferencesFormInput = z.input<
  ReturnType<typeof createPreferencesSchema>
>;

export type PreferencesFormValues = z.output<
  ReturnType<typeof createPreferencesSchema>
>;
