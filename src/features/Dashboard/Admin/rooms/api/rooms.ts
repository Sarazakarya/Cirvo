import apiClient from "@/services/ApiClient";
import type { RoomPrivacy, RoomRules } from "../types/RoomType";

export type Box = { x: number; y: number; w: number; h: number };

export type ApiRoom = RoomRules & {
  id: string;
  name: string;
  privacy: RoomPrivacy;
  bounds: Box;
};

export type ApiOffice = {
  id: string;
  map: { width: number; height: number };
  rooms: ApiRoom[];
};

const base = (orgId: string) => `/orgs/${orgId}/workspaces`;

export const getOffices = (orgId: string) =>
  apiClient.get<{ data: { id: string }[] }>(base(orgId));

export const getOffice = (orgId: string, officeId: string) =>
  apiClient.get<{ data: ApiOffice }>(`${base(orgId)}/${officeId}`);

export const createRoom = (
  orgId: string,
  officeId: string,
  data: { name: string; privacy: RoomPrivacy; bounds: Box },
) => apiClient.post(`${base(orgId)}/${officeId}/rooms`, data);

export const updateRoom = (
  orgId: string,
  officeId: string,
  roomId: string,
  rules: RoomRules,
) => apiClient.put(`${base(orgId)}/${officeId}/rooms/${roomId}`, rules);
