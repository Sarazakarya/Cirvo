import apiClient from "@/services/ApiClient";

export const getMediaToken = (
  orgId: string,
  officeId: string,
  roomId: string,
) =>
  apiClient.post<{
    data: { token: string; url: string; sources?: string[] };
  }>(`/orgs/${orgId}/workspaces/${officeId}/media-token`, { room_id: roomId });
