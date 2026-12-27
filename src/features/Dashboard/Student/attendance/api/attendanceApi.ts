import apiClient from "@/services/ApiClient";
import type { AttendanceStatusKey } from "../types/StudentAttendanceReviewType";
import { RequestReviewFormValues } from "../schemas/requestReviewSchema";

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

export const submitAttendanceReview = async (
  payload: RequestReviewFormValues,
) => {
  return await apiClient.post("/api/v1/attendance/reviews", {
    session_id: payload.session_id,
    reason: payload.reason,
  });
};
