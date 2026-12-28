
"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import type {
  ApiStudent,
  StudentItem,
  StudentStatus,
} from "../types/StudentType";
import useGetStudents from "./useGetStudents";
import useGetStudentsSummary from "./useGetStudentsSummary";

const getStudentStatus = (rate: number | null): StudentStatus => {
  if (rate === null) return "under_review";
  return rate >= 80 ? "on_track" : "below_min";
};

const useStudents = (orgId: string) => {
  const locale = useLocale();

  const [selectedCohort, setSelectedCohort] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const members = useGetStudents(orgId);
  const month = useGetStudentsSummary(orgId, "month");
  const week = useGetStudentsSummary(orgId, "week");

  const summaries = month.data?.data ?? [];
  const weeklySummaries = week.data?.data ?? [];

  const getStudentRecords = (member: ApiStudent) =>
    summaries.filter(
      (record) => record.membership.id === member.id,
    );

  const formatDate = (value: string | null) =>
    value ? new Date(value).toLocaleDateString(locale) : "—";

  const students: StudentItem[] = (members.data?.data ?? []).map(
    (member) => {
      const records = getStudentRecords(member);

      const rated = records.filter(
        (record) => record.attendance_rate !== null,
      );

      const expected = rated.reduce(
        (total, record) => total + record.expected,
        0,
      );

      const rate =
        expected > 0
          ? Math.round(
              rated.reduce(
                (total, record) =>
                  total +
                  (record.attendance_rate ?? 0) * record.expected,
                0,
              ) / expected,
            )
          : rated.length > 0
            ? Math.round(
                rated.reduce(
                  (total, record) =>
                    total + (record.attendance_rate ?? 0),
                  0,
                ) / rated.length,
              )
            : null;

      return {
        id: member.id,
        name: member.user.name,
        phone: member.user.phone,
        initials: member.user.name.trim().slice(0, 2).toUpperCase(),
        avatarBg: "bg-primary",
        cohort:
          member.teams?.map((team) => team.name).join(", ") || "—",
        mentor:
          member.mentors?.map((mentor) => mentor.name).join(", ") ||
          "—",
        joinedDate: formatDate(member.created_at),
        lastSeen: formatDate(member.last_seen_at),
        attendanceRate: rate ?? 0,
        hasRate: rate !== null,
        connectedHours: Math.round(
          records.reduce(
            (total, record) => total + record.connected_seconds,
            0,
          ) / 3600,
        ),
        lateCount: records.reduce(
          (total, record) => total + record.late,
          0,
        ),
        avatarFace: member.user.avatar?.face,
        avatarColor: member.user.avatar?.color,
        status: getStudentStatus(rate),
        last4Weeks: [],
      };
    },
  );

  const teams = [
    ...new Set(
      (members.data?.data ?? []).flatMap(
        (member) => member.teams?.map((team) => team.name) ?? [],
      ),
    ),
  ];

  const search = searchQuery.toLowerCase().trim();

  const filteredStudents = students.filter(
    (student) =>
      (selectedCohort === "all" ||
        student.cohort.split(", ").includes(selectedCohort)) &&
      [student.name, student.mentor, student.phone].some((value) =>
        value.toLowerCase().includes(search),
      ),
  );

  const selectedStudent =
    filteredStudents.find(
      (student) => student.id === selectedStudentId,
    ) ??
    filteredStudents[0] ??
    null;

  const ratedStudents = students.filter((student) => student.hasRate);

  const avgAttendance = ratedStudents.length
    ? Math.round(
        ratedStudents.reduce(
          (total, student) => total + student.attendanceRate,
          0,
        ) / ratedStudents.length,
      )
    : 0;

  const studentIds = new Set(students.map((student) => student.id));

  const lateThisWeek = weeklySummaries
    .filter((record) => studentIds.has(record.membership.id))
    .reduce((total, record) => total + record.late, 0);

  const handleExportCsv = () => {
    const rows = [
      ["Name", "Phone", "Team", "Mentor", "Attendance", "Late"],
      ...filteredStudents.map((student) => [
        student.name,
        student.phone,
        student.cohort,
        student.mentor,
        student.hasRate ? `${student.attendanceRate}%` : "—",
        student.lateCount,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], {
        type: "text/csv;charset=utf-8;",
      }),
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return {
    isPending: members.isPending || month.isPending || week.isPending,
    isError: members.isError || month.isError || week.isError,
    refetch: () =>
      Promise.all([
        members.refetch(),
        month.refetch(),
        week.refetch(),
      ]),
    teams,
    totalStudents: students.length,
    lateThisWeek,
    selectedCohort,
    setSelectedCohort,
    searchQuery,
    setSearchQuery,
    selectedStudent,
    setSelectedStudentId,
    filteredStudents,
    avgAttendance,
    belowMinimumCount: ratedStudents.filter(
      (student) => student.attendanceRate < 80,
    ).length,
    handleExportCsv,
  };
};

export default useStudents;
