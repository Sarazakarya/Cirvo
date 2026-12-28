"use client";

import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Chat } from "../types/StudentHomeType";


const FromMentorCard = ({ chat }: { chat?: Chat }) => {
  const t = useTranslations("dashboard.studentHome.fromMentor");
  const locale = useLocale();

  return (
    <Card className="ds-bg-card rounded-2xl border-border">
      <CardContent className="space-y-4 p-5">
        <h3 className="ds-text-sm ds-text-primary font-bold">{t("title")}</h3>

        {chat?.last_message ? (
          <>
            <div>
              <p className="ds-text-primary text-xs font-semibold">
                {chat.other?.name}
              </p>
              <p className="ds-text-secondary text-[11px]">
                {new Date(chat.last_message.created_at).toLocaleString(locale)}
              </p>
            </div>
            <p dir="auto" className="ds-text-primary text-xs">
              {chat.last_message.body}
            </p>
          </>
        ) : (
          <p className="ds-text-secondary text-xs">—</p>
        )}
      </CardContent>
    </Card>
  );
};

export default FromMentorCard;
