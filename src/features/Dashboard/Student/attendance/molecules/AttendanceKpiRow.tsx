"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { AttendanceKpiData } from "../types/StudentAttendanceReviewType";

interface AttendanceKpiRowProps {
  data: AttendanceKpiData;
}

const AttendanceKpiRow = ({ data }: AttendanceKpiRowProps) => {
  const t = useTranslations("dashboard.studentAttendanceReview.kpi");

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#070b1e] via-[#0c1d3d] to-[#08556b] text-white shadow-sm">
        <CardContent className="p-4">
          <p className="text-xs font-medium text-white/75">{t("rate.label")}</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight">
            {data.rate}%
          </p>
          <p className="mt-1 text-[11px] text-white/75">{t("rate.sub")}</p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-4">
          <p className="ds-text-secondary text-xs font-medium">{t("onTime")}</p>
          <p className="ds-text-primary mt-1.5 text-2xl font-bold tracking-tight">
            {data.onTime}
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-4">
          <p className="ds-text-secondary text-xs font-medium">{t("late")}</p>
          <p className="ds-text-primary mt-1.5 text-2xl font-bold tracking-tight">
            {data.late}
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-4">
          <p className="ds-text-secondary text-xs font-medium">{t("absent")}</p>
          <p className="ds-text-primary mt-1.5 text-2xl font-bold tracking-tight">
            {data.absent}
          </p>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
        <CardContent className="p-4">
          <p className="ds-text-secondary text-xs font-medium">
            {t("excused")}
          </p>
          <p className="ds-text-primary mt-1.5 text-2xl font-bold tracking-tight">
            {data.excused}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AttendanceKpiRow;
