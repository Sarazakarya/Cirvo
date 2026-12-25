import apiClient from "@/services/ApiClient";
import {
  CorrectionRequestsResponse,
  DashboardResponse,
  PresenceResponse,
} from "../types/overView";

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
