import apiClient from "@/services/ApiClient";
import type { ApiDrive, ApiRecording } from "../types/RecordingType";

export const getRecordings = (orgId: string) =>
  apiClient.get<{ data: ApiRecording[] }>(`/orgs/${orgId}/recordings`);

export const retryRecording = (orgId: string, id: string) =>
  apiClient.post(`/orgs/${orgId}/recordings/${id}/retry`);

export const getDrive = (orgId: string) =>
  apiClient.get<{ data: ApiDrive }>(`/orgs/${orgId}/drive`);

export const connectDrive = (orgId: string, folderName: string) =>
  apiClient.post<{ data: { authorization_url: string } }>(
    `/orgs/${orgId}/drive/connect`,
    { return_path: "/admin/recordings", folder_name: folderName },
  );

export const disconnectDrive = (orgId: string) =>
  apiClient.delete(`/orgs/${orgId}/drive`);
