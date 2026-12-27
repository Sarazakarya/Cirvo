import apiClient from "@/services/ApiClient";
import {
  CorrectionRequestsResponse,
  DashboardResponse,
  PresenceResponse,
} from "../types/overView";

export type AttendanceRecord = {
  scheduled_session_id: string;
  membership: { id: string; name: string; role: string };
  schedule_name: string;
  local_date: string;
  status: string;
};

export type AttendanceSummary = {
  membership: { id: string; name: string; role: string };
  period: string;
  expected: number;
  on_time: number;
  late: number;
  absent: number;
  punctuality_rate: number | null;
  attendance_rate: number | null;
};

export type Team = {
  id: string;
  name: string;
  members: { id: string }[];
};

export function getDashboard(orgId: string, from: string, to: string) {
  return apiClient.get<DashboardResponse>(
    `/orgs/${orgId}/attendance/dashboard`,
    { from, to },
  );
}

export function getPresence(orgId: string) {
  return apiClient.get<PresenceResponse>(`/orgs/${orgId}/presence`);
}

export function getPendingRequests(orgId: string) {
  return apiClient.get<CorrectionRequestsResponse>(
    `/orgs/${orgId}/correction-requests`,
    { status: "pending" },
  );
}

export function getAttendance(orgId: string, from: string, to: string) {
  return apiClient.get<{ data: AttendanceRecord[] }>(
    `/orgs/${orgId}/attendance`,
    { from, to },
  );
}

export function getAttendanceSummary(
  orgId: string,
  period: "day" | "week" | "month",
  from: string,
  to: string,
) {
  return apiClient.get<{ data: AttendanceSummary[] }>(
    `/orgs/${orgId}/attendance/summary`,
    { period, from, to },
  );
}

export function getTeams(orgId: string) {
  return apiClient.get<{ data: Team[] }>(`/orgs/${orgId}/teams`);
}
