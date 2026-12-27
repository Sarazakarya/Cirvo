import apiClient from "@/services/ApiClient";

export type OrgStatus = "pending" | "active" | "suspended" | "rejected";
export type OrgAction = "approve" | "reject" | "suspend" | "reactivate";

export type Organization = { id: string; name: string; created_at?: string };

export const getOrganizations = (status: OrgStatus) =>
  apiClient.get<{ data: Organization[]; meta?: { total: number } }>(
    "/platform/organizations",
    { status },
  );

export const changeOrganization = (
  id: string,
  action: OrgAction,
  reason?: string,
) =>
  apiClient.post(
    `/platform/organizations/${id}/${action}`,
    reason ? { reason } : undefined,
  );
