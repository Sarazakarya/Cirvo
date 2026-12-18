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
