"use client";

import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import useRecentSessions from "../hooks/useRecentSessions";
import RecentSessionItem from "./RecentSessionItem";

const RecentSessionsCard = ({ orgId }: { orgId: string }) => {
  const { t, sessions, getStatusLabel } = useRecentSessions(orgId);

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary" className="font-bold">
          {t("sessions.title")}
        </Title>

        <div className="divide-border mt-4 divide-y">
          {sessions.length > 0 ? (
            sessions.map((session) => (
              <RecentSessionItem
                key={session.id}
                session={session}
                statusLabel={getStatusLabel(
                  session.status,
                  session.lateMinutes,
                )}
              />
            ))
          ) : (
            <div className="py-10 text-center">
              <Text size="sm" variant="secondary">
                No recent sessions found.
              </Text>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentSessionsCard;
