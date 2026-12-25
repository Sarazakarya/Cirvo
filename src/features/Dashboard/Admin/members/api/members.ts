import apiClient from "@/services/ApiClient";

export type ApiMember = {
  id: string;
  role: "admin" | "mentor" | "student";
  status: "invited" | "active" | "suspended" | "deactivated";
  user: { name: string; phone: string };
  teams?: { id: string; name: string }[];
};

export const getMembers = (orgId: string) =>
  apiClient.get<{ data: ApiMember[] }>(`/orgs/${orgId}/members`);

export const inviteMember = (
  orgId: string,
  data: { name: string; phone: string; role: "mentor" | "student" },
) => apiClient.post<{ data: ApiMember }>(`/orgs/${orgId}/members`, data);
