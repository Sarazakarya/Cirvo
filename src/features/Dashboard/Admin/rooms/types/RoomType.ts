export type RoomPrivacy = "public" | "private" | "invite_only" | "guests_allowed";

export interface RoomRules {
  isPrivate: boolean;
  allowGuests: boolean;
  microphone: boolean;
  camera: boolean;
  screenShare: boolean;
  recordingAllowed: boolean;
}

export interface RoomAvatar {
  initials: string;
  bg: string;
}

export interface RoomItem {
  id: string;
  name: string;
  privacy: RoomPrivacy;
  insideCount: number;
  maxCapacity: number;
  themeBg: string;
  tileColor: string;
  badgeBg: string;
  badgeText: string;
  avatars: RoomAvatar[];
  rules: RoomRules;
}
