import { z } from "zod";

export const roomRulesSchema = z.object({
  guests_allowed: z.boolean(),
  microphone_allowed: z.boolean(),
  camera_allowed: z.boolean(),
  screen_share_allowed: z.boolean(),
  recording_allowed: z.boolean(),
});

export const createNewRoomSchema = (t: (key: "nameRequired") => string) =>
  z.object({
    name: z.string().trim().min(1, t("nameRequired")).max(120),
    privacy: z.enum(["public", "private"]),
  });

export type RoomRulesFormValues = z.infer<typeof roomRulesSchema>;
export type NewRoomFormValues = z.infer<ReturnType<typeof createNewRoomSchema>>;
