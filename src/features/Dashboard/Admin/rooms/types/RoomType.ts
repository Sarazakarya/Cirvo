export type RoomPrivacy = "public" | "private";

export type RoomRules = {
  guests_allowed: boolean;
  microphone_allowed: boolean;
  camera_allowed: boolean;
  screen_share_allowed: boolean;
  recording_allowed: boolean;
};

export type RoomItem = {
  id: string;
  name: string;
  privacy: RoomPrivacy;
  rules: RoomRules;
  themeBg: string;
  tileColor: string;
  badgeBg: string;
  badgeText: string;
  insideCount: number;
  avatars: { initials: string; bg: string }[];
};
