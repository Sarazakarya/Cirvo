import apiClient from "@/services/ApiClient";

export const searchMembers = (orgId: string, search: string) =>
  apiClient.get<{ data: { id: string; user: { name: string } }[] }>(
    `/orgs/${orgId}/members`,
    { search },
  );

export const searchRecordings = (orgId: string, search: string) =>
  apiClient.get<{ data: { id: string; room_name: string }[] }>(
    `/orgs/${orgId}/recordings`,
    { search },
  );
