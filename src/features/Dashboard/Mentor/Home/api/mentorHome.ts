import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";

export type Record = {
  scheduled_session_id: string;
  membership: { id: string; role: string };
  schedule_name: string;
  local_date: string;
  starts_at: string;
  ends_at: string;
};

export type Session = Record & { expected: number };

export const getRecords = (orgId: string) =>
  apiClient.get<{ data: Record[] }>(`/orgs/${orgId}/attendance`, {
    from: toYMD(new Date()),
    to: toYMD(addDays(new Date(), 7)),
  });
