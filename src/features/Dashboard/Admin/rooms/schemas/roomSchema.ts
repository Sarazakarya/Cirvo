import { z } from "zod";

export const createNewRoomSchema = (t: (key: string) => string) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(2, { message: t("validation.nameMin") })
      .max(40, { message: t("validation.nameMax") }),
    privacy: z.enum(["public", "private", "invite_only", "guests_allowed"], {
      message: t("validation.privacyRequired"),
    }),
  });

export type NewRoomFormValues = z.infer<ReturnType<typeof createNewRoomSchema>>;

export const roomRulesSchema = z.object({
  isPrivate: z.boolean(),
  allowGuests: z.boolean(),
  microphone: z.boolean(),
  camera: z.boolean(),
  screenShare: z.boolean(),
  recordingAllowed: z.boolean(),
});

export type RoomRulesFormValues = z.infer<typeof roomRulesSchema>;
