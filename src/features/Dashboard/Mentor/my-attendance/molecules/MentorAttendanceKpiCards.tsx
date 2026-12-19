"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";

const MentorAttendanceKpiCards = () => {
  const t = useTranslations("dashboard.mentorAttendance.kpi");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#081229] via-[#0d2442] to-[#114259] text-white shadow-sm">
        <CardContent className="p-5">
          <p className="text-xs font-medium text-white/75">
            {t("punctuality.label")}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight">96%</p>
          <p className="mt-2 text-[11px] font-medium text-emerald-300">
            {t("punctuality.delta")}
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-5">
          <p className="ds-text-secondary text-xs font-medium">
            {t("sessions.label")}
          </p>
          <p className="ds-text-primary mt-2 text-3xl font-bold tracking-tight">
            22 / 23
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-5">
          <p className="ds-text-secondary text-xs font-medium">
            {t("avgLateness.label")}
          </p>
          <p className="ds-text-primary mt-2 text-3xl font-bold tracking-tight">
            {t("avgLateness.value")}
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-5">
          <p className="ds-text-secondary text-xs font-medium">
            {t("connectedHours.label")}
          </p>
          <p className="ds-text-primary mt-2 text-3xl font-bold tracking-tight">
            84h
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MentorAttendanceKpiCards;
