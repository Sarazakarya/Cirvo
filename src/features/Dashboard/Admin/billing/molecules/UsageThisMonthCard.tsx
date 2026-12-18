"use client";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { usageMetrics } from "../data/billing";

const UsageThisMonthCard = () => {
  const t = useTranslations("dashboard.billing.usage");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("title")}
        </Title>

        <div className="mt-5 space-y-4">
          {usageMetrics.map((metric) => {
            const percent = Math.min(
              100,
              Math.round((metric.used / metric.limit) * 100),
            );

            const valueLabel = metric.unit
              ? `${metric.used} ${metric.unit} / ${metric.limit} ${metric.unit}`
              : `${metric.used} / ${metric.limit}`;

            return (
              <div key={metric.key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Text size="xs" variant="primary" className="font-medium">
                    {t(`items.${metric.key}`)}
                  </Text>

                  <Text size="xs" variant="secondary" className="font-medium">
                    <span dir="ltr">{valueLabel}</span>
                  </Text>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#cbd5e1]/80 dark:bg-[#334155]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6254e7] via-[#3b82f6] to-[#0ea5e9] transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default UsageThisMonthCard;
