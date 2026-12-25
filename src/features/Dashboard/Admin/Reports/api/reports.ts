import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import type { ReportPeriod } from "../types/report";

const API_PERIOD: Record<ReportPeriod, "day" | "week" | "month"> = {
  daily: "day",
  weekly: "week",
  monthly: "month",
};

const DAYS_BACK: Record<ReportPeriod, number> = {
  daily: 0,
  weekly: 6,
  monthly: 29,
};

export type Recipient = {
  email: string;
  daily_summary: boolean;
  weekly_summary: boolean;
};

export function getSummary(orgId: string, period: ReportPeriod) {
  const today = new Date();

  return apiClient.get<{ data: unknown }>(`/orgs/${orgId}/attendance/summary`, {
    period: API_PERIOD[period],
    from: toYMD(addDays(today, -DAYS_BACK[period])),
    to: toYMD(today),
  });
}

export function postRecipient(orgId: string, recipient: Recipient) {
  return apiClient.post(`/orgs/${orgId}/report-recipients`, recipient);
}
