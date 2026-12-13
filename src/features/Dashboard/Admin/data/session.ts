export type Role = "admin" | "mentor" | "student";

export interface SessionUser {
  name: string;
  initials: string;
  role: Role;
  workspace: string;
  timezone: string;
}

export async function getCurrentUser(): Promise<SessionUser> {
  return {
    name: "Sara Al-Amri",
    initials: "SA",
    role: "admin",
    workspace: "Mentorship HQ",
    timezone: "Asia/Riyadh",
  };
}
