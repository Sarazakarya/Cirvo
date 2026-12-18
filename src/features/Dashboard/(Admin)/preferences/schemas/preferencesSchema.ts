import { z } from "zod";

export const createPreferencesSchema = (t: (key: string) => string) =>
  z.object({
    timezone: z.string().min(1, t("validation.timezone")),
    gracePeriod: z.coerce.number().min(0, t("validation.gracePeriod")),
    heartbeatSec: z.coerce.number().min(1, t("validation.heartbeatSec")),
    minimumAttendance: z.coerce
      .number()
      .min(0, t("validation.minimumAttendance"))
      .max(100, t("validation.minimumAttendance")),

    trackIdleSeparately: z.boolean(),
    allowBreaks: z.boolean(),
    latenessAlerts: z.boolean(),
    darkMode: z.boolean(),
    arabicInterface: z.boolean(),
    recordingConsentNotice: z.boolean(),
    dailyEmailSummary: z.boolean(),
    twoStepVerification: z.boolean(),
  });

export type PreferencesFormInput = z.input<
  ReturnType<typeof createPreferencesSchema>
>;

export type PreferencesFormValues = z.output<
  ReturnType<typeof createPreferencesSchema>
>;
