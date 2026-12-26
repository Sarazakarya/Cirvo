"use client";

import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/services/ApiClient";
import { addDays, toYMD } from "@/shared/utils/data";
import StatTile from "../molecules/StatTile";

type Person = { id: string; role: string };

const MentorStats = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorHome.stats");
  const today = toYMD(new Date());
  const base = `/orgs/${orgId}`;

  const { data } = useQuery({
    queryKey: ["mentor-stats", orgId, today],
    refetchInterval: 30000,
    queryFn: async () => {
      const [presence, attendance, summary, recordings, org] =
        await Promise.all([
          apiClient.get<{ data: unknown[] }>(`${base}/presence`),
          apiClient.get<{ data: { membership: Person; status: string }[] }>(
            `${base}/attendance`,
            { from: today, to: today },
          ),
          apiClient.get<{
            data: {
              membership: Person;
              expected: number;
              attendance_rate: number | null;
            }[];
          }>(`${base}/attendance/summary`, {
            period: "month",
            from: toYMD(addDays(new Date(), -29)),
            to: today,
          }),
          apiClient.get<{ data: { started_at: string }[] }>(
            `${base}/recordings`,
          ),
          apiClient.get<{ data: { min_attendance_percent: number } }>(base),
        ]);

      const students = summary.data.filter(
        (r) => r.membership.role === "student",
      );
      const rated = students.filter((r) => r.attendance_rate !== null);
      const weight = rated.reduce((n, r) => n + r.expected, 0);
      const weekAgo = addDays(new Date(), -7);

      return {
        presentNow: presence.data.length,
        total: new Set(students.map((r) => r.membership.id)).size,
        lateToday: attendance.data.filter(
          (r) => r.membership.role === "student" && r.status === "late",
        ).length,
        attendanceMonth: weight
          ? Math.round(
              rated.reduce((n, r) => n + r.attendance_rate! * r.expected, 0) /
                weight,
            )
          : null,
        recordings: recordings.data.filter(
          (r) => new Date(r.started_at) >= weekAgo,
        ).length,
        minimum: org.data.min_attendance_percent,
      };
    },
  });

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile
        label={t("presentNow")}
        value={data?.presentNow ?? 0}
        hint={t("ofTotal", { total: data?.total ?? 0 })}
        hintClassName="ds-text-success"
      />
      <StatTile
        label={t("lateToday")}
        value={data?.lateToday ?? 0}
        hint={t("afterGrace")}
        hintClassName="ds-text-warning"
      />
      <StatTile
        label={t("attendanceMonth")}
        value={data?.attendanceMonth == null ? "—" : `${data.attendanceMonth}%`}
        hint={t("minimum", { value: data?.minimum ?? 0 })}
        hintClassName="ds-text-success"
      />
      <StatTile
        label={t("recordings")}
        value={data?.recordings ?? 0}
        hint={t("uploadedToDrive")}
      />
    </div>
  );
};

export default MentorStats;
