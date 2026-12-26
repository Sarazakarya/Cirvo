import apiClient from "@/services/ApiClient";
import { ScheduledSession } from "../types/StudentScheduleType";



export function getScheduledSessions(orgId: string, from: string, to: string) {
  return apiClient.get<{ data: ScheduledSession[] }>(
    `/orgs/${orgId}/scheduled-sessions`,
    { from, to },
  );
}
