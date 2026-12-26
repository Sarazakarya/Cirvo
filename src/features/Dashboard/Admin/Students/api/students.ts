import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import { ApiStudent, Summary } from "../types/StudentType";

export const getStudents = (orgId: string) =>
  apiClient.get<{ data: ApiStudent[] }>(`/orgs/${orgId}/members`, {
    role: "student",
  });

export const getSummary = (orgId: string, period: "week" | "month") =>
  apiClient.get<{ data: Summary[] }>(`/orgs/${orgId}/attendance/summary`, {
    period,
    from: toYMD(addDays(new Date(), period === "week" ? -6 : -29)),
    to: toYMD(new Date()),
  });
