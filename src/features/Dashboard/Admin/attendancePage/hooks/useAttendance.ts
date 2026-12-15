"use client";
import { useEffect, useMemo, useState } from "react";
import { AttendanceFilters, AttendanceStatus } from "../types/attendancetype";
import { toYMD } from "@/shared/utils/data";
import { attendance_rows, STATUS_ORDER } from "../data/attendance";


export const useAttendance = () => {
  const [filters, setFilters] = useState<AttendanceFilters>({
    date: "",
    team: "all",
    role: "all",
    status: "all",
  });

 
  useEffect(() => {
    setFilters((previous) => ({ ...previous, date: toYMD(new Date()) }));
  }, []);

  const setFilter = <K extends keyof AttendanceFilters>(key: K, value: AttendanceFilters[K]) =>
    setFilters((previous) => ({ ...previous, [key]: value }));

  const rows = useMemo(
    () =>
      attendance_rows.filter(
        (row) =>
          (filters.team === "all" || row.team === filters.team) &&
          (filters.role === "all" || row.role === filters.role) &&
          (filters.status === "all" || row.status === filters.status),
      ),
    [filters.team, filters.role, filters.status],
  );

  const stats = useMemo(
    () =>
      STATUS_ORDER.map((status: AttendanceStatus) => ({
        status,
        count: attendance_rows.filter((row) => row.status === status).length,
      })),
    [],
  );

  return { filters, setFilter, rows, stats };
};
