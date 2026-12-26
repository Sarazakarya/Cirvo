"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { toYMD } from "@/shared/utils/data";
import useMyAttendance from "../hooks/useMyAttendance";

const MentorAttendanceKpiCards = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorAttendance.kpi");
  const { data = [] } = useMyAttendance(orgId);

  const month = toYMD(new Date()).slice(0, 7);
  const records = data.filter(
    (r) =>
      r.local_date.startsWith(month) &&
      !["upcoming", "excused", "pending_review"].includes(r.status),
  );
  const attended = records.filter((r) => r.status !== "absent");
  const onTime = records.filter((r) => r.status === "on_time").length;
  const lateSeconds = attended.reduce(
    (n, r) => n + (r.counted_late_seconds ?? 0),
    0,
  );
  const connected = records.reduce((n, r) => n + (r.connected_seconds ?? 0), 0);

  const cards = [
    {
      label: t("sessions.label"),
      value: `${attended.length} / ${records.length}`,
    },
    {
      label: t("avgLateness.label"),
      value: attended.length
        ? `${Math.round(lateSeconds / attended.length / 60)}m`
        : "—",
    },
    {
      label: t("connectedHours.label"),
      value: `${Math.round(connected / 3600)}h`,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#081229] via-[#0d2442] to-[#114259] text-white shadow-sm">
        <CardContent className="p-5">
          <p className="text-xs font-medium text-white/75">
            {t("punctuality.label")}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight">
            {attended.length
              ? `${Math.round((onTime / attended.length) * 100)}%`
              : "—"}
          </p>
        </CardContent>
      </Card>

      {cards.map((card) => (
        <Card
          key={card.label}
          className="ds-bg-card border-border rounded-2xl shadow-xs"
        >
          <CardContent className="p-5">
            <p className="ds-text-secondary text-xs font-medium">
              {card.label}
            </p>
            <p className="ds-text-primary mt-2 text-3xl font-bold tracking-tight">
              {card.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MentorAttendanceKpiCards;
