import { AccessLinkStatus } from "../types/ccessLink.types";

export const STATUS_STYLES: Record<AccessLinkStatus, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-100",
  used: "bg-blue-50 text-blue-700 border-blue-100",
  expired: "bg-orange-50 text-orange-700 border-orange-100",
  revoked: "bg-red-50 text-red-700 border-red-100",
};

export const DOT_STYLES: Record<AccessLinkStatus, string> = {
  active: "bg-emerald-500",
  used: "bg-blue-500",
  expired: "bg-orange-500",
  revoked: "bg-red-500",
};

export const columns = [
  "link",
  "type",
  "destination",
  "expires",
  "usage",
  "status",
  "actions",
] as const;
