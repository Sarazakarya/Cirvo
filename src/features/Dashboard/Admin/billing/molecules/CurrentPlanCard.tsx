"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Billing } from "../types/BillingType";

interface Props {
  subscription: Billing["subscription"];
  onAddPaymentMethod: () => void;
}

const CurrentPlanCard = ({ subscription, onAddPaymentMethod }: Props) => {
  const t = useTranslations("dashboard.billing.currentPlan");
  const locale = useLocale();
  const end = subscription.trial_ends_at ?? subscription.current_period_end;

  return (
    <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#0b1026] via-[#0e1b38] to-[#0e5a6f] text-white shadow-sm">
      <CardContent className="flex h-full flex-col justify-between p-6 sm:p-7">
        <div>
          <Text size="xs" variant="white" className="opacity-70">
            {t("label")}
          </Text>
          <Title as="h2" size="2xl" variant="white" className="mt-2">
            {subscription.plan_name}
          </Title>
          <Text size="xs" variant="white" className="mt-2 opacity-75">
            {subscription.status}
            {end && ` · ${new Date(end).toLocaleDateString(locale)}`}
          </Text>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            onClick={onAddPaymentMethod}
            className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white"
          >
            {t("addPayment")}
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-9 rounded-lg border-white/25 bg-white/5 px-4 text-xs text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/pricing">{t("comparePlans")}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentPlanCard;
