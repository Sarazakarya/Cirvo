import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";

export type Session = {
  scheduled_session_id: string;
  schedule_name: string;
  local_date: string;
  starts_at: string;
  ends_at: string;
};

export type Rec = {
  id: string;
  room_name: string;
  duration_seconds: number | null;
  drive_url: string | null;
};

export type Chat = {
  kind: string;
  other: { name: string; role: string } | null;
  last_message: { body: string; created_at: string } | null;
};

export const getSessions = (orgId: string) =>
  apiClient.get<{ data: Session[] }>(`/orgs/${orgId}/attendance`, {
    from: toYMD(new Date()),
    to: toYMD(addDays(new Date(), 7)),
  });

export const getRecordings = (orgId: string) =>
  apiClient.get<{ data: Rec[] }>(`/orgs/${orgId}/recordings`);

export const getChats = (orgId: string) =>
  apiClient.get<{ data: Chat[] }>(`/orgs/${orgId}/conversations`);
