"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Session } from "../types/StudentHomeType";


const ScheduleTodayCard = ({ sessions }: { sessions: Session[] }) => {
  const t = useTranslations("dashboard.studentHome.scheduleToday");
  const locale = useLocale();
  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString(locale, { timeStyle: "short" });

  return (
    <Card className="ds-bg-card rounded-2xl border-border">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="ds-text-sm ds-text-primary font-bold">{t("title")}</h3>
          <Link href="/student/my-schedules" className="text-xs text-[#2563eb]">
            {t("fullSchedule")}
          </Link>
        </div>

        {sessions.length === 0 && (
          <p className="ds-text-secondary text-xs">—</p>
        )}

        {sessions.map((s) => (
          <div
            key={s.scheduled_session_id}
            className="border-s-2 border-[#6254e7] ps-3"
          >
            <p className="ds-text-primary text-xs font-semibold">
              {s.schedule_name}
            </p>
            <p className="ds-text-secondary text-[11px]">
              {time(s.starts_at)} – {time(s.ends_at)}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ScheduleTodayCard;
