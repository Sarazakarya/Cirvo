import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import {
  AttendanceDashboard,
  Chat,
  Rec,
  Session,
} from "../types/StudentHomeType";

export const getSessions = (orgId: string) =>
  apiClient.get<{ data: Session[] }>(`/orgs/${orgId}/attendance`, {
    from: toYMD(new Date()),
    to: toYMD(addDays(new Date(), 7)),
  });

export const getRecordings = (orgId: string) =>
  apiClient.get<{ data: Rec[] }>(`/orgs/${orgId}/recordings`);

export const getChats = (orgId: string) =>
  apiClient.get<{ data: Chat[] }>(`/orgs/${orgId}/conversations`);

export const getAttendanceDashboard = (orgId: string) =>
  apiClient.get<{ data: AttendanceDashboard }>(
    `/orgs/${orgId}/attendance/dashboard`,
    {
      from: toYMD(addDays(new Date(), -30)),
      to: toYMD(new Date()),
    },
  );
