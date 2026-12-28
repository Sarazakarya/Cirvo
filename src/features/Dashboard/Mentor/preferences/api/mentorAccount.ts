import apiClient from "@/services/ApiClient";

export type Session = {
  id: string;
  ip_address: string;
  user_agent: string;
  last_active_at: string;
  current: boolean;
};

export const getSessions = () =>
  apiClient.get<{ data: Session[] }>("/auth/sessions");

export const deleteSession = (id: string) =>
  apiClient.delete(`/auth/sessions/${id}`);

export const deleteOtherSessions = () => apiClient.delete("/auth/sessions");

export const exportMyData = () => apiClient.get<unknown>("/me/export");

export const deleteAccount = (password: string) =>
  apiClient.delete(`/me?password=${encodeURIComponent(password)}`);
