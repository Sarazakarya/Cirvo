import { z } from "zod";

export const SignUpSchema = z
  .object({
    companyName: z
      .string()
      .min(2, "Company name must be at least 2 characters"),

    fullName: z.string().min(3, "Full name must be at least 3 characters"),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),

    password: z.string().min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string().min(1, "Please confirm your password"),

    studentsNumber: z
      .string()
      .min(1, "Number of students is required")
      .regex(/^[1-9]\d*$/, "Enter a valid number"),

    acceptTerms: z.boolean().refine((value) => value === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type SignUpValues = z.infer<typeof SignUpSchema>;
