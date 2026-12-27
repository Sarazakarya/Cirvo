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
  email?: string;
  department?: string;
  role: ReportMemberRole;
  team?: string;
  workspace?: string;
  sessions: string | number;
  hoursWorked?: number;
  punctuality: number | null;
  late?: number;
  connected?: string;
  disconnected?: number;
  avgLateness: string;
  connectedScheduled: string;
  leftEarly: number;
}

export interface SummaryRecord {
  id?: string | number;
  member_id?: string | number;
  user_id?: string | number;
  name?: string;
  full_name?: string;
  email?: string;
  department?: string;
  color?: string;
  role?: ReportMemberRole;
  team?: string;
  workspace?: string;
  sessions?: string | number;
  sessions_count?: number;
  hours_worked?: number;
  total_hours?: number;
  punctuality?: number | null;
  punctuality_score?: number | null;
  late?: number;
  late_count?: number;
  connected?: string;
  disconnected?: number;
  disconnected_count?: number;
  avg_lateness?: string;
  avgLateness?: string;
  connected_scheduled?: string;
  connectedScheduled?: string;
  left_early?: number;
  leftEarly?: number;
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
