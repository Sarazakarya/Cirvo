import apiClient from "@/services/ApiClient";
import type { ReportFilters, ReportPeriod } from "../types/report";

export interface ReportSettings {
  send_time?: string;
  weekly_day?: number; // 1-7
}

export interface ReportRecipientPayload {
  email: string;
  daily_summary?: boolean;
  weekly_summary?: boolean;
  alerts?: boolean;
}

const mapPeriodToApi = (period?: ReportPeriod): string | undefined => {
  if (!period) return undefined;
  if (period === "daily") return "day";
  if (period === "weekly") return "week";
  if (period === "monthly") return "month";
  return period;
};

export const getAttendanceDashboard = (orgId: string) =>
  apiClient.get<{ data: Record<string, unknown> }>(
    `/orgs/${orgId}/attendance/dashboard`,
  );

export const getAttendanceSummary = (
  orgId: string,
  period?: ReportPeriod,
  _filters?: ReportFilters,
) =>
  apiClient.get<{ data: unknown[] }>(
    `/orgs/${orgId}/attendance/summary`,
    period ? { period: mapPeriodToApi(period) } : undefined,
  );

export const updateReportSettings = (orgId: string, payload: ReportSettings) =>
  apiClient.put<{ data: ReportSettings }>(
    `/orgs/${orgId}/report-settings`,
    payload,
  );

export const addReportRecipient = (
  orgId: string,
  payload: ReportRecipientPayload,
) =>
  apiClient.post<{ data: Record<string, unknown> }>(
    `/orgs/${orgId}/report-recipients`,
    payload,
  );
