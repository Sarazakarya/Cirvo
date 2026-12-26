"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState, EmptyState } from "@/core/ui-states";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import useAuditLogs from "../hooks/useAuditLogs";
import AuditLogTimelineItem from "../molecules/AuditLogTimelineItem";

const PER_VIEW = 10;
const VIEWS_PER_API_PAGE = 5; // الباك بيرجع 50 في الصفحة

const AuditLogSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.auditLog");
  const [part, setPart] = useState(0);

  const {
    logs,
    meta,
    page,
    setPage,
    isPending,
    isError,
    isPlaceholderData,
    refetch,
  } = useAuditLogs(orgId);

  const visible = logs.slice(part * PER_VIEW, (part + 1) * PER_VIEW);
  const current = (page - 1) * VIEWS_PER_API_PAGE + part + 1;
  const last = Math.max(1, Math.ceil((meta?.total ?? 0) / PER_VIEW));

  const goPrevious = () => {
    if (part > 0) return setPart(part - 1);
    setPage((prev) => prev - 1);
    setPart(VIEWS_PER_API_PAGE - 1);
  };

  const goNext = () => {
    if (part < VIEWS_PER_API_PAGE - 1) return setPart(part + 1);
    setPage((prev) => prev + 1);
    setPart(0);
  };

  return (
    <section className="space-y-6">
      <div>
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : (
        <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
          <CardContent className="p-6 sm:p-7">
            {isPending ? (
              Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="mb-4 h-12 w-full" />
              ))
            ) : visible.length > 0 ? (
              visible.map((log, index) => (
                <AuditLogTimelineItem
                  key={log.id}
                  log={log}
                  isLast={index === visible.length - 1}
                />
              ))
            ) : (
              <EmptyState
                title={t("empty.title")}
                message={t("empty.message")}
                className="min-h-64"
              />
            )}

            {meta && last > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <Text size="xs" variant="secondary">
                  {`Page ${current} of ${last} · ${meta.total} total`}
                </Text>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={current <= 1 || isPlaceholderData}
                    onClick={goPrevious}
                  >
                    Previous
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={current >= last || isPlaceholderData}
                    onClick={goNext}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </section>
  );
};

export default AuditLogSection;
