"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Billing } from "../types/BillingType";

const UsageThisMonthCard = ({ usage }: { usage: Billing["usage"] }) => {
  const t = useTranslations("dashboard.billing.usage");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("title")}
        </Title>

        <div className="mt-5 space-y-4">
          {Object.entries(usage).map(([key, { used, limit }]) => {
            const isStorage = key === "storage_bytes";
            const show = (n: number) =>
              isStorage ? `${(n / 1024 ** 3).toFixed(1)} GB` : String(n);
            const percent = limit
              ? Math.min(100, Math.round((used / limit) * 100))
              : 0;

            return (
              <div key={key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Text size="xs" variant="primary" className="font-medium">
                    {t.has(`items.${key}`)
                      ? t(`items.${key}`)
                      : key.replaceAll("_", " ")}
                  </Text>
                  <Text size="xs" variant="secondary">
                    <span dir="ltr">
                      {show(used)} / {limit === null ? "∞" : show(limit)}
                    </span>
                  </Text>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#cbd5e1]/80 dark:bg-[#334155]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6254e7] via-[#3b82f6] to-[#0ea5e9]"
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
