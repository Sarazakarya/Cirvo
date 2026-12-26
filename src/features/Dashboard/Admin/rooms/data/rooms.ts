import type { RoomPrivacy, RoomRules } from "../types/RoomType";

export const roomPrivacyOptions: RoomPrivacy[] = ["public", "private"];

export const DEFAULT_RULES: RoomRules = {
  guests_allowed: false,
  microphone_allowed: true,
  camera_allowed: true,
  screen_share_allowed: true,
  recording_allowed: false,
};

export const RULE_KEYS = Object.keys(DEFAULT_RULES) as (keyof RoomRules)[];
