import { z } from "zod";

export const createRequestReviewSchema = () =>
  z.object({
    session_id: z.preprocess(
      (val) =>
        val === "" || val === null || val === undefined
          ? undefined
          : Number(val),
      z
        .number("Invalid session id")
        .int("Invalid session id")
        .positive("Session is required"),
    ),
    reason: z
      .string("Reason is required")
      .trim()
      .min(5, "Reason must be at least 5 characters")
      .max(500, "Reason must be at most 500 characters"),
  });

export type RequestReviewFormValues = z.infer<
  ReturnType<typeof createRequestReviewSchema>
>;
