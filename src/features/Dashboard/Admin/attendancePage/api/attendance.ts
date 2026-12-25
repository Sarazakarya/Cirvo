import apiClient from "@/services/ApiClient";
import type { AttendanceRow, AttendanceStatus } from "../types/attendancetype";
import { Role } from "../../AdminHome/data/session";

export type AttendanceRecord = {
  scheduled_session_id: string;
  attendance_session_id: string | null;
  membership: { id: string; name: string; role: Role };
  starts_at: string;
  ends_at: string;
  timezone: string;
  status: AttendanceStatus;
  counted_late_seconds: number | null;
  connected_seconds: number | null;
  disconnect_count: number | null;
  first_join_at: string | null;
};

export type Team = { id: string; name: string; members: { id: string }[] };

const toClock = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(new Date(iso));

export const toRow = (r: AttendanceRecord, teams: Team[]): AttendanceRow => {
  const { id, name, role } = r.membership;
  const mine = teams.filter((t) => t.members?.some((m) => m.id === id));

  return {
    id: r.attendance_session_id ?? r.scheduled_session_id,
    name,
    initials: name.trim().slice(0, 2).toUpperCase(),
    colorClass: "bg-primary",
    role,
    teamIds: mine.map((t) => t.id),
    teamName: mine.map((t) => t.name).join(", ") || "—",
    start: toClock(r.starts_at, r.timezone),
    end: toClock(r.ends_at, r.timezone),
    firstJoin: r.first_join_at ? toClock(r.first_join_at, r.timezone) : null,
    lateness: Math.round((r.counted_late_seconds ?? 0) / 60),
    connectedMin: Math.round((r.connected_seconds ?? 0) / 60),
    disconnects: r.disconnect_count ?? 0,
    status: r.status,
  };
};

export const getAttendance = (orgId: string, date: string) =>
  apiClient.get<{ data: AttendanceRecord[] }>(`/orgs/${orgId}/attendance`, {
    from: date,
    to: date,
  });

export const getTeams = (orgId: string) =>
  apiClient.get<{ data: Team[] }>(`/orgs/${orgId}/teams`);
