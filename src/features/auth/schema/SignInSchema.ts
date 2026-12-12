import { z } from "zod";

export const SignInSchema = z.object({
  phone: z
    .string()
    .min(1, "phoneRequired")
    .refine(
      (value) => /^\+20?1[0125][0-9]{8}$/.test(value.replace(/\s/g, "")),
      "phoneInvalid",
    ),

  password: z.string().min(1, "passwordRequired"),
});
export type SignInValues = z.infer<typeof SignInSchema>;
6