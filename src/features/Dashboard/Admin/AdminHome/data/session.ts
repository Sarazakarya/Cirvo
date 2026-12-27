export type Role = "admin" | "mentor" | "student";

export interface SessionUser {
  name: string;
  initials: string;
  role: Role;
  workspace: string;
  timezone: string;
  organizationId?: string;
  isPlatformAdmin?: boolean;
}
