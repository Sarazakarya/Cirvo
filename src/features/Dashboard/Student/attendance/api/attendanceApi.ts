import apiClient from "@/services/ApiClient";
import type { AttendanceStatusKey } from "../types/StudentAttendanceReviewType";

export type AttendanceRecord = {
  id: string;
  status: AttendanceStatusKey;
  counted_late_seconds: number | null;
  scheduled_session: {
    local_date: string;
    room: { name: string } | null;
  };
};

export function getAttendance(from: string, to: string, orgId: string) {
  return apiClient.get<{ data: AttendanceRecord[] }>(
    `/orgs/${orgId}/attendance`,
    { from, to },
  );
}

export function getReviewRequests(orgId: string) {
  return apiClient.get<{ data: { attendance: { id: string } }[] }>(
    `/orgs/${orgId}/correction-requests`,
    { status: "pending" },
  );
}

export function postReviewRequest(
  orgId: string,
  data: { attendance_session_id: string; reason: string },
) {
  return apiClient.post(`/orgs/${orgId}/correction-requests`, data);
}
