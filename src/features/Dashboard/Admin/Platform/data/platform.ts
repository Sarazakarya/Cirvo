import { Ban, CheckCircle2, Clock, XCircle } from "lucide-react";
import type { OrgAction, OrgStatus } from "../api/platform";

export const PAGES = [
  { status: "pending", icon: Clock },
  { status: "active", icon: CheckCircle2 },
  { status: "suspended", icon: Ban },
  { status: "rejected", icon: XCircle },
] as const;

export const ACTIONS: Record<OrgStatus, OrgAction[]> = {
  pending: ["approve", "reject"],
  active: ["suspend"],
  suspended: ["reactivate"],
  rejected: ["approve"],
};

export const isDanger = (action: OrgAction) =>
  action === "reject" || action === "suspend";
