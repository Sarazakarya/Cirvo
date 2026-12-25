import apiClient from "@/services/ApiClient";
import { OfficesResponse } from "../types/officeType";

export type Permissions = {
  microphone: boolean;
  camera: boolean;
  screen_share: boolean;
  chat: boolean;
};

export type LinkPayload =
  | {
      type: "guest";
      expires_at: string;
      room_id: string | null;
      requires_approval: boolean;
      max_uses: number;
      permissions: Permissions;
    }
  | { type: "private"; room_id: string | null; expires_at: string | null };

export type CreatedLink = { id: string; token?: string; url?: string };

export type CreateLinkResponse = {
  data: CreatedLink;
  meta?: { token?: string; url?: string };
};

export const createAccessLink = (orgId: string, data: LinkPayload) =>
  apiClient.post<CreateLinkResponse>(`/orgs/${orgId}/access-links`, data);
export const getOffices = (orgId: string) =>
  apiClient.get<OfficesResponse>(`/orgs/${orgId}/workspaces`);
