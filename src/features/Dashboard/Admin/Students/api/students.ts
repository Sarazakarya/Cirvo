import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import { ApiStudent, Summary } from "../types/StudentType";

export const getStudents = (orgId: string) =>
  apiClient.get<{ data: ApiStudent[] }>(`/orgs/${orgId}/members`, {
    role: "student",
  });

export const getSummary = (orgId: string, period: "week" | "month") => {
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
