"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const ScheduleTodayCard = () => {
  const t = useTranslations("dashboard.studentHome.scheduleToday");

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <Title as="h3" size="sm" variant="primary" className="font-bold">
            {t("title")}
          </Title>

          <Link
            href="/student/my-schedules"
            className="text-xs font-medium text-[#2563eb] hover:underline"
          >
            {t("fullSchedule")}
          </Link>
        </div>

        <div className="flex items-start justify-between gap-3 border-s-2 border-[#6254e7] ps-3">
          <div>
            <Text size="xs" variant="primary" className="font-semibold">
              {t("sessionName")}
            </Text>

            <Text size="xs" variant="secondary" className="mt-0.5 text-[11px]">
              {t("sessionMeta")}
            </Text>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#edf5ff] px-2.5 py-0.5 text-[11px] font-medium text-[#2563eb]">
            <span className="size-1.5 rounded-full bg-[#2563eb]" />
            {t("nextBadge")}
          </span>
        </div>

        <div className="bg-muted/60 rounded-xl p-3.5">
          <Text
            size="xs"
            variant="secondary"
            className="text-[11px] leading-relaxed"
          >
            {t("attendanceNote")}
          </Text>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleTodayCard;
