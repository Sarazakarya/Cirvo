"use client";
import { useState } from "react";
import { useLocale } from "next-intl";
import type { StudentItem } from "../types/StudentType";
import useGetStudents from "./useGetStudents";
import useGetStudentsSummary from "./useGetStudentsSummary";

const mentorNames = (mentors: unknown) =>
  Array.isArray(mentors)
    ? mentors
        .map((m) => m?.name ?? m?.user?.name)
        .filter(Boolean)
        .join(", ")
    : "";

const useStudents = (orgId: string) => {
  const locale = useLocale();

  const [selectedCohort, setSelectedCohort] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const members = useGetStudents(orgId);
  const month = useGetStudentsSummary(orgId, "month");
  const week = useGetStudentsSummary(orgId, "week");

  const date = (value: string | null) =>
    value ? new Date(value).toLocaleDateString(locale) : "—";

  const students = (members.data?.data ?? []).map((m) => {
    const records = (month.data?.data ?? []).filter(
      (r) => r.membership.id === m.id,
    );

    const rated = records.filter((r) => r.attendance_rate !== null);
    const weight = rated.reduce((n, r) => n + r.expected, 0);

    const rate = weight
      ? Math.round(
          rated.reduce((n, r) => n + r.attendance_rate! * r.expected, 0) /
            weight,
        )
      : null;

    return {
      id: m.id,
      name: m.user.name,
      phone: m.user.phone,
      initials: m.user.name.trim().slice(0, 2).toUpperCase(),
      avatarBg: "bg-primary",
      cohort: (m.teams?.[0]?.name ?? "—") as StudentItem["cohort"],
      mentor: mentorNames(m.mentors) || "—",
      joinedDate: date(m.created_at),
      lastSeen: date(m.last_seen_at),
      attendanceRate: rate ?? 0,
      hasRate: rate !== null,
      connectedHours: Math.round(
        records.reduce((n, r) => n + r.connected_seconds, 0) / 3600,
      ),
      lateCount: records.reduce((n, r) => n + r.late, 0),
      avatarFace: m.user.avatar?.face,
      avatarColor: m.user.avatar?.color,
      status: "active" as StudentItem["status"],
      last4Weeks: [] as StudentItem["last4Weeks"],
    };
  });

  const teams = [
    ...new Set(
      (members.data?.data ?? []).flatMap(
        (m) => m.teams?.map((t) => t.name) ?? [],
      ),
    ),
  ];

  const search = searchQuery.toLowerCase().trim();

  const filteredStudents = students.filter(
    (s) =>
      (selectedCohort === "all" || s.cohort === selectedCohort) &&
      [s.name, s.mentor, s.phone].some((v) => v.toLowerCase().includes(search)),
  );

  const selectedStudent =
    filteredStudents.find((s) => s.id === selectedStudentId) ??
    filteredStudents[0] ??
    null;

  const rated = students.filter((s) => s.hasRate);

  const avgAttendance = rated.length
    ? Math.round(rated.reduce((n, s) => n + s.attendanceRate, 0) / rated.length)
    : 0;

  const handleExportCsv = () => {
    const rows = [
      ["Name", "Phone", "Team", "Mentor", "Attendance", "Late"],
      ...filteredStudents.map((s) => [
        s.name,
        s.phone,
        s.cohort,
        s.mentor,
        `${s.attendanceRate}%`,
        s.lateCount,
      ]),
    ];

    const csv = rows
      .map((r) =>
        r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }),
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    isPending: members.isPending || month.isPending,
    isError: members.isError || month.isError,
    refetch: members.refetch,
    teams,
    totalStudents: students.length,
    lateThisWeek: (week.data?.data ?? [])
      .filter((r) => students.some((s) => s.id === r.membership.id))
      .reduce((n, r) => n + r.late, 0),
    selectedCohort,
    setSelectedCohort,
    searchQuery,
    setSearchQuery,
    selectedStudent,
    setSelectedStudentId,
    filteredStudents,
    avgAttendance,
    belowMinimumCount: rated.filter((s) => s.attendanceRate < 80).length,
    handleExportCsv,
  };
};

export default useStudents;
