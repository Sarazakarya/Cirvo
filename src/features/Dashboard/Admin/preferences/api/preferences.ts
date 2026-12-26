// preferences/api/organizationApi.ts
import apiClient from "@/services/ApiClient";

export type OrganizationSettings = {
  min_attendance_percent: number;
  idle_tracking: boolean;
  breaks_allowed: boolean;
  mentor_lateness_alerts: boolean;
  recording_consent_notice: boolean;
  two_factor_required: boolean;
  recording_retention_days: number | null;
  attendance_retention_days: number | null;
};

export type OrganizationResponse = {
  data: {
    id: string;
    name: string;
    timezone: string;
    min_attendance_percent: number;
    rules: Omit<
      OrganizationSettings,
      | "min_attendance_percent"
      | "recording_retention_days"
      | "attendance_retention_days"
    >;
    settings: {
      recording_retention_days?: number | null;
      attendance_retention_days?: number | null;
    };
  };
};

export function getOrganization(orgId: string) {
  return apiClient.get<OrganizationResponse>(`/orgs/${orgId}`);
}

export function patchOrganization(
  orgId: string,
  data: { name: string; timezone: string; settings: OrganizationSettings },
) {
  return apiClient.patch<OrganizationResponse>(`/orgs/${orgId}`, data);
}
