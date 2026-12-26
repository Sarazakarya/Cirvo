import apiClient from "@/services/ApiClient";
import { ApiLink, NewLink } from "../types/ccessLink.types";

export const getLinks = (orgId: string) =>
  apiClient.get<{ data: ApiLink[] }>(`/orgs/${orgId}/access-links`);

export const createLink = (orgId: string, data: NewLink) =>
  apiClient.post<{ data: ApiLink; meta?: { token?: string; url?: string } }>(
    `/orgs/${orgId}/access-links`,
    data,
  );

export const revokeLink = (orgId: string, id: string) =>
  apiClient.delete(`/orgs/${orgId}/access-links/${id}`);
