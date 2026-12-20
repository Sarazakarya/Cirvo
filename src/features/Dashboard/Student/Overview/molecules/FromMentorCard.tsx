"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";

const FromMentorCard = () => {
  const t = useTranslations("dashboard.studentHome.fromMentor");

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="space-y-4 p-5">
        <h3 className="ds-text-sm ds-text-primary font-bold">{t("title")}</h3>

        <div className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#6254e7] text-[11px] font-semibold text-white">
            OH
          </span>
          <div className="min-w-0">
            <p className="ds-text-primary truncate text-xs font-semibold">
              {t("mentorName")}
            </p>
            <p className="ds-text-secondary text-[11px]">{t("timeAgo")}</p>
          </div>
        </div>

        <p className="ds-text-primary text-xs leading-relaxed">
          {t("message")}
        </p>
      </CardContent>
    </Card>
  );
};

export default FromMentorCard;
