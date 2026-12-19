"use client";

import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import useRecentSessions from "../hooks/useRecentSessions";
import RecentSessionItem from "./RecentSessionItem";

const RecentSessionsCard = () => {
  const { t, sessions, getStatusLabel } = useRecentSessions();

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary" className="font-bold">
          {t("sessions.title")}
        </Title>

        <div className="divide-border mt-4 divide-y">
          {sessions.map((session) => (
            <RecentSessionItem
              key={session.id}
              session={session}
              statusLabel={getStatusLabel(session.status, session.lateMinutes)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentSessionsCard;
