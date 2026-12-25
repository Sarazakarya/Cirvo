"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/core/ui-states";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { useReportsData } from "../hooks/useReportsData";
import ReportPeriodTabs from "../molecules/ReportPeriodTabs";
import type { ReportPeriod } from "../types/report";
import EmailScheduleDialog from "./EmailScheduleDialog";
import ReportsContent from "./ReportsContent";

interface Props {
  orgId?: string;
  isAdmin?: boolean;
}

const ReportsContentSkeleton = () => (
  <div
    className="flex flex-col gap-4"
    aria-busy="true"
    aria-label="Loading reports"
  >
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    </div>

    <div className="space-y-3 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between pb-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-8 w-48 rounded-md" />
      </div>

      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-2 items-center gap-3 border-t border-border/60 pt-3 sm:grid-cols-6"
        >
          <div className="col-span-2 flex items-center gap-2.5 sm:col-span-2">
            <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  </div>
);

const ReportsPage = ({ orgId, isAdmin = true }: Props) => {
  const t = useTranslations("dashboard.reports");

  const [period, setPeriod] = useState<ReportPeriod>("monthly");
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    summary,
    isLoading,
    isError,
    refetch,
    scheduleEmail,
    isSchedulingEmail,
  } = useReportsData(period, { orgId, isAdmin });

  if (!isAdmin) {
    return null;
  }

  return (
    <section className="flex flex-col gap-5">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <Title as="h1" size="2xl">
            {t("title")}
          </Title>

          <Text size="sm" variant="secondary">
            {t("description")}
          </Text>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ReportPeriodTabs value={period} onChange={setPeriod} />

          <Button onClick={() => setDialogOpen(true)}>
            {t("email.button")}
          </Button>
        </div>
      </header>

      {isLoading ? (
        <ReportsContentSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : (
        <ReportsContent
          period={period}
          hours={summary?.hours ?? []}
          punctuality={summary?.punctuality ?? []}
          members={summary?.members ?? []}
          isLoading={false}
          onOpenEmailRecipients={() => setDialogOpen(true)}
        />
      )}

      <EmailScheduleDialog
        key={dialogOpen ? "open" : "closed"}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSchedule={({ frequency, recipient }) =>
          scheduleEmail({
            recipient: {
              email: recipient,
              daily_summary: frequency === "daily",
              weekly_summary: frequency === "weekly",
            },
          })
        }
        isSubmitting={isSchedulingEmail}
      />
    </section>
  );
};

export default ReportsPage;
