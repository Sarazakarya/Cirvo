"use client";

import Link from "next/link";
import { Video } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Rec } from "../types/StudentHomeType";

const NewRecordingsCard = ({ recordings }: { recordings: Rec[] }) => {
  const t = useTranslations("dashboard.studentHome.newRecordings");

  return (
    <Card className="ds-bg-card rounded-2xl border-border">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="ds-text-sm ds-text-primary font-bold">{t("title")}</h3>
          <Link href="/student/recordings" className="text-xs text-[#2563eb]">
            {t("allRecordings")}
          </Link>
        </div>

        {recordings.length === 0 && (
          <p className="ds-text-secondary text-xs">—</p>
        )}

        {recordings.map((rec) => (
          <div key={rec.id} className="flex items-center gap-3">
            <Video className="size-4 text-[#2563eb]" />
            <div className="min-w-0 flex-1">
              <p className="ds-text-primary truncate text-xs font-semibold">
                {rec.room_name}
              </p>
              <p className="ds-text-secondary text-[11px]">
                {Math.round((rec.duration_seconds ?? 0) / 60)} min
              </p>
            </div>
            <a
              href={rec.drive_url!}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-[#2563eb]"
            >
              {t("watch")}
            </a>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default NewRecordingsCard;
