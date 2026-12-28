import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import type {
  ApiStudent,
  AttendanceRecord,
  Summary,
} from "../types/StudentType";

export type Period = "week" | "month";

export const getStudents = (orgId: string) =>
  apiClient.get<{ data: ApiStudent[] }>(`/orgs/${orgId}/members`, {
    role: "student",
  });

export const getSummary = (orgId: string, period: Period) => {
  const today = new Date();
  const from = addDays(today, period === "week" ? -6 : -29);

  return apiClient.get<{ data: Summary[] }>(
    `/orgs/${orgId}/attendance/summary`,
    {
      period,
      from: toYMD(from),
      to: toYMD(today),
    },
  );
};

export const getAttendance = (orgId: string, from: string, to: string) =>
  apiClient.get<{ data: AttendanceRecord[] }>(`/orgs/${orgId}/attendance`, {
    from,
    to,
  });
