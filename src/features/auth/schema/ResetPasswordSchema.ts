import { z } from "zod";

export const ResetPasswordSchema = z.object({
  code: z
    .string()
    .length(4, "codeInvalid")
    .regex(/^\d{4}$/, "codeInvalid"),

  newPassword: z.string().min(8, "passwordMinLength"),
});

export type ResetPasswordValues = z.infer<typeof ResetPasswordSchema>;
