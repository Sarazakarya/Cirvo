import { z } from "zod";

export const createContactSchema = (t: (key: string) => string) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(2, { message: t("validation.nameRequired") }),

    organization: z
      .string()
      .trim()
      .min(2, { message: t("validation.organizationRequired") }),

    phone: z
      .string()
      .trim()
      .min(8, { message: t("validation.phoneInvalid") }),

    email: z
      .string()
      .trim()
      .min(1, { message: t("validation.emailRequired") })
      .email({ message: t("validation.emailInvalid") }),

    teamSize: z.enum(["1-15", "16-50", "51-200", "200+"], {
      message: t("validation.teamSizeRequired"),
    }),

    message: z
      .string()
      .trim()
      .min(10, { message: t("validation.messageMin") }),
  });

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
