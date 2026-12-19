import { z } from "zod";

export const createRequestEditSchema = (t: (key: string) => string) =>
  z.object({
    requestedStatus: z.enum(
      ["on_time", "excused", "late", "absent", "partial"],
      {
        message: t("validation.statusRequired"),
      },
    ),

    reason: z
      .string()
      .trim()
      .min(5, {
        message: t("validation.reasonMin"),
      })
      .max(300, {
        message: t("validation.reasonMax"),
      }),
  });

export type RequestEditFormValues = z.infer<
  ReturnType<typeof createRequestEditSchema>
>;
