export type ReportPeriod = "daily" | "weekly" | "monthly";

export type MemberRole = "mentor" | "student";

export interface ReportMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  role: MemberRole;
  sessions: number;
  punctuality: number;
  late: number;
  connected: string;
  disconnected: number;
}

export interface HoursData {
  label: string;
  scheduled: number;
  connected: number;
}

export interface PunctualityData {
  label: string;
  value: number;
}