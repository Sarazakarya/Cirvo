import { z } from "zod";

// The messages come from the translation files, so we pass "t" in
export type Translate = (key: string) => string;

export const createScheduleSchema = (t: Translate) =>
  z
    .object({
      target: z.string().min(1, t("target")),
      start: z.string().min(1, t("start")),
      end: z.string().min(1, t("end")),
      grace: z.number().min(0, t("grace")).max(60, t("grace")),
      timezone: z.string().min(1, t("timezone")),
      days: z.array(z.string()).min(1, t("days")),
    })
    .refine((data) => !data.start || !data.end || data.end > data.start, {
      path: ["end"],
      message: t("endAfterStart"),
    });

export type ScheduleValues = z.infer<ReturnType<typeof createScheduleSchema>>;
