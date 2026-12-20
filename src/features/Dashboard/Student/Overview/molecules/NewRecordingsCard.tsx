"use client";

import Link from "next/link";
import { Video } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { studentNewRecordings } from "../data/studentHome";

const NewRecordingsCard = () => {
  const t = useTranslations("dashboard.studentHome.newRecordings");

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="ds-text-sm ds-text-primary font-bold">{t("title")}</h3>
          <Link
            href="/student/recordings"
            className="text-xs font-medium text-[#2563eb] hover:underline"
          >
            {t("allRecordings")}
          </Link>
        </div>

        <div className="divide-border divide-y">
          {studentNewRecordings.map((rec) => (
            <div
              key={rec.id}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#edf5ff] text-[#2563eb]">
                  <Video className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="ds-text-primary truncate text-xs font-semibold">
                    {t(`items.${rec.titleKey}`)}
                  </p>
                  <p className="ds-text-secondary text-[11px]">
                    {rec.duration}
                  </p>
                </div>
              </div>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 shrink-0 rounded-lg px-3 text-xs font-medium"
              >
                <Link href={rec.href}>{t("watch")}</Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default NewRecordingsCard;
