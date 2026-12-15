import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

export const ForgotPasswordSchema = z.object({
  phone: z
    .string()
    .min(1, "phoneRequired")
    .refine((value) => isValidPhoneNumber(value), "phoneInvalid"),
});

export type ForgotPasswordValues = z.infer<typeof ForgotPasswordSchema>;
