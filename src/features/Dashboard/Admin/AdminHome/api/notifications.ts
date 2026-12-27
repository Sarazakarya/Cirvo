import apiClient from "@/services/ApiClient";
import type { NotificationsResponse } from "../types/Notification";

export const getNotifications = (orgId: string) => {
  return apiClient.get<NotificationsResponse>(`/orgs/${orgId}/notifications`);
};

export const markAllNotificationsRead = (orgId: string) => {
  return apiClient.post(`/orgs/${orgId}/notifications/read`);
};
