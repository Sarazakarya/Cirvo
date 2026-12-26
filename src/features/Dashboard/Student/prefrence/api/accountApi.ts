import apiClient from "@/services/ApiClient";

export type Account = {
  name: string;
  two_factor_enabled: boolean;
  avatar: { color: string; face: string | null } | null;
};

export type Device = {
  id: string;
  ip_address: string;
  user_agent: string;
  last_active_at: string;
  current: boolean;
};

export const getAccount = () => apiClient.get<{ data: Account }>("/me");

export const patchTwoStep = (data: {
  two_factor_enabled: boolean;
  password: string;
}) => apiClient.patch("/me", data);

export const getDevices = () =>
  apiClient.get<{ data: Device[] }>("/auth/sessions");

export const deleteDevice = (id: string) =>
  apiClient.delete(`/auth/sessions/${id}`);

export const getCalendar = (orgId: string) =>
  apiClient.get<{ data: { state: string; account_email?: string } }>(
    `/orgs/${orgId}/calendar`,
  );

export const connectCalendar = (orgId: string, returnPath: string) =>
  apiClient.post<{ data: { authorization_url: string } }>(
    `/orgs/${orgId}/calendar/connect`,
    { return_path: returnPath },
  );

export const deleteCalendar = (orgId: string) =>
  apiClient.delete(`/orgs/${orgId}/calendar`);
