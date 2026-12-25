"use client";

import { useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAttendance, getTeams, toRow } from "../api/attendance";
import { STATUS_ORDER } from "../data/attendance";
import type { AttendanceStatus, Filters } from "../types/attendancetype";
import { toYMD } from "@/shared/utils/data";

const subscribe = () => () => {};
const getToday = () => toYMD(new Date());
const getServerToday = () => "";

export const useAttendance = (orgId: string) => {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const [selected, setSelected] = useState<Filters>({
    date: "",
    team: "all",
    role: "all",
    status: "all",
  });

  const filters = { ...selected, date: selected.date || today };

  const query = useQuery({
    queryKey: ["attendance", orgId, filters.date],
    queryFn: () => getAttendance(orgId, filters.date),
    enabled: !!filters.date,
  });

  const teamsQuery = useQuery({
    queryKey: ["teams", orgId],
    queryFn: () => getTeams(orgId),
  });

  const teams = teamsQuery.data?.data ?? [];
  const allRows = (query.data?.data ?? []).map((r) => toRow(r, teams));

  const rows = allRows.filter(
    (row) =>
      (filters.team === "all" || row.teamIds.includes(filters.team)) &&
      (filters.role === "all" || row.role === filters.role) &&
      (filters.status === "all" || row.status === filters.status),
  );

  const stats = STATUS_ORDER.map((status: AttendanceStatus) => ({
    status,
    count: allRows.filter((row) => row.status === status).length,
  }));

  const setFilter = (key: keyof Filters, value: string) =>
    setSelected((previous) => ({ ...previous, [key]: value }));

  return {
    filters,
    setFilter,
    rows,
    stats,
    teams,
    isPending: query.isPending,
    isError: query.isError,
  };
};
