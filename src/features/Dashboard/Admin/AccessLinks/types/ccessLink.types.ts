export type AccessLinkType =
  | "privateSpace"
  | "publicGuest"
  | "memberInvite"
  | "passwordless";

export type AccessLinkStatus = "active" | "used" | "expired" | "revoked";

export interface AccessLink {
  id: string;
  url: string;
  type: AccessLinkType;
  destination: string;
  expires: string;
  usage: string;
  status: AccessLinkStatus;
}

export interface CreateAccessLinkValues {
  type: AccessLinkType;
  destination: string;
  expires: string;
}
export type ApiLink = {
  id: string;
  type: "private" | "guest" | "invite" | "passwordless";
  label: string | null;
  room: { id: string; name: string } | null;
  max_uses: number | null;
  uses_count: number;
  status: string;
  expires_at: string | null;
  token?: string;
  url?: string;
};

export type NewLink = {
  type: "private" | "guest";
  room_id: string;
  expires_at: string | null;
  max_uses?: number;
};
