"use client";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { RecentSessionItem as RecentSessionItemType } from "../types/StudentAttendanceReviewType";
import RecentSessionItem from "./RecentSessionItem";

interface RecentSessionsCardProps {
  sessions: RecentSessionItemType[];
  onRequestReview: (sessionId: string) => void;
}

const RecentSessionsCard = ({
  sessions,
  onRequestReview,
}: RecentSessionsCardProps) => {
  const t = useTranslations("dashboard.studentAttendanceReview");
  const tSessions = useTranslations(
    "dashboard.studentAttendanceReview.sessions",
  );

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-5">
        <Title as="h2" size="sm" variant="primary" className="mb-3 font-bold">
          {t("recentSessionsTitle")}
        </Title>

        {sessions.length === 0 ? (
          <Text className="py-8 text-center ds-text-secondary">
            {t("noRecentSessions")}
          </Text>
        ) : (
          <div className="divide-border divide-y">
            {sessions.map((session) => (
              <RecentSessionItem
                key={session.id}
                session={session}
                statusLabel={t(`status.${session.status}`)}
                title={tSessions(session.title)}
                reviewRequestLabel={t("requestReview")}
                reviewSentLabel={t("reviewRequestSent")}
                lateMinutesLabel={
                  session.lateMinutes
                    ? t("lateMinutesBadge", {
                        count: session.lateMinutes,
                      })
                    : undefined
                }
                onRequestReview={() => onRequestReview(session.id)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentSessionsCard;
