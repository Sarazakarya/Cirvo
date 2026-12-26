"use client";
import { useTranslations } from "next-intl";
import { ErrorState } from "@/core/ui-states";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import usePlanBilling from "../hooks/usePlanBilling";
import CurrentPlanCard from "../molecules/CurrentPlanCard";
import InvoicesTableCard from "../molecules/InvoicesTableCard";
import UsageThisMonthCard from "../molecules/UsageThisMonthCard";
import PlanBillingSectionSkeleton from "../molecules/PlanBillingSectionSkeleton";

const PlanBillingSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.billing");

  const {
    billing,
    invoices,
    isPending,
    isError,
    refetch,
    handleAddPaymentMethod,
  } = usePlanBilling(orgId);

  if (isPending) {
    return <PlanBillingSectionSkeleton />;
  }

  if (isError || !billing) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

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
        <UsageThisMonthCard usage={billing.usage} />

        <CurrentPlanCard
          subscription={billing.subscription}
          onAddPaymentMethod={handleAddPaymentMethod}
        />
      </div>

      <InvoicesTableCard orgId={orgId} invoices={invoices} />
    </section>
  );
};

export default PlanBillingSection;
