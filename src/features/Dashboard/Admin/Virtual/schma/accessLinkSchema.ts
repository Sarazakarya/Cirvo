
import { z } from "zod";
import { LINK_ROOMS, LINK_TYPES } from "../data/virtualOffice";
import { toYMD } from "@/shared/utils/data";


export type Translate = (key: string) => string;

export const createAccessLinkSchema = (t: Translate) =>
  z.object({
    type: z.enum(LINK_TYPES, { message: t("type") }),

    room: z.enum(LINK_ROOMS, { message: t("room") }),

    expires: z
      .string()
      .min(1, t("expires"))
      .refine(
        (value) => value >= toYMD(new Date()),
        t("expiresPast"),
      ),

    participantCap: z.number().min(1, t("cap")).max(100, t("cap")),

    hostApproval: z.boolean(),
    microphone: z.boolean(),
    camera: z.boolean(),
    screenShare: z.boolean(),
    chat: z.boolean(),
  });

export type AccessLinkValues = z.infer<
  ReturnType<typeof createAccessLinkSchema>
>;
