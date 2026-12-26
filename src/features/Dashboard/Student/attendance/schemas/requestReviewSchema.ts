import { z } from "zod";

export const createRequestReviewSchema = (t: (key: string) => string) =>
  z.object({
    sessionId: z.string().min(1, { message: t("validation.sessionRequired") }),
    reason: z
      .string()
      .trim()
      .min(5, { message: t("validation.reasonMin") })
      .max(500, { message: t("validation.reasonMax") }),
  });

export type RequestReviewFormValues = z.infer<
  ReturnType<typeof createRequestReviewSchema>
>;
