export type ReportPeriod = "daily" | "weekly" | "monthly";

export type MemberRole = "mentor" | "student" | "admin" | string;
export type ReportMemberRole = MemberRole;

export interface HoursData {
  label: string;
  scheduled: number;
  connected: number;
}

export interface PunctualityData {
  label: string;
  value: number;
}

export interface ReportMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  role: ReportMemberRole;
  team?: string;
  workspace?: string;
  sessions: string | number;
  punctuality: number | null;
  late?: number;
  connected?: string;
  disconnected?: number;
  avgLateness: string;
  connectedScheduled: string;
  leftEarly: number;
}

export interface ReportFilters {
  team?: string;
  workspace?: string;
  role?: string;
}

export interface AdminReportsSummary {
  period: ReportPeriod;
  hours: HoursData[];
  punctuality: PunctualityData[];
  members: ReportMember[];
}

export interface ScheduleReportEmailPayload {
  frequency: ReportPeriod;
  recipient: string;
  period: ReportPeriod;
}

export interface ReportEmailSchedule {
  id: string;
  frequency: ReportPeriod;
  recipient: string;
  period: ReportPeriod;
  createdAt?: string;
}
