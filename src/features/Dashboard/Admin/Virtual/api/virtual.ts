
import apiClient from "@/services/ApiClient";
import type { Office, OfficesResponse } from "../types/officeType";

export function getOffices(orgId: string) {
  return apiClient.get<OfficesResponse>(`/orgs/${orgId}/workspaces`);
}

// One office, with its rooms
export function getOffice(orgId: string, officeId: string) {
  return apiClient.get<{ data: Office }>(
    `/orgs/${orgId}/workspaces/${officeId}`,
  );
}
