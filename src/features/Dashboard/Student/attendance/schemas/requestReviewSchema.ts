import { z } from "zod";

export const createRequestReviewSchema = (t: (key: string) => string) =>
  z.object({
    sessionId: z.string().min(1, { message: t("validation.sessionRequired") }),
    requestedStatus: z.enum(["on_time", "late", "absent", "excused", "partial"], {
      message: t("validation.statusRequired"),
    }),
    reason: z
      .string()
      .trim()
      .min(5, { message: t("validation.reasonMin") })
      .max(300, { message: t("validation.reasonMax") }),
  });

export type RequestReviewFormValues = z.infer<
  ReturnType<typeof createRequestReviewSchema>
>;
