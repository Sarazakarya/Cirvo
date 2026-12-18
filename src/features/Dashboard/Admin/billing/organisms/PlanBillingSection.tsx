"use client";

import { useTranslations } from "next-intl";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import CurrentPlanCard from "../molecules/CurrentPlanCard";
import InvoicesTableCard from "../molecules/InvoicesTableCard";
import UsageThisMonthCard from "../molecules/UsageThisMonthCard";

const PlanBillingSection = () => {
  const t = useTranslations("dashboard.billing");

  return (
    <section className="w-full space-y-6">
      <div>
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <UsageThisMonthCard />
        <CurrentPlanCard />
      </div>

      <InvoicesTableCard />
    </section>
  );
};

export default PlanBillingSection;
