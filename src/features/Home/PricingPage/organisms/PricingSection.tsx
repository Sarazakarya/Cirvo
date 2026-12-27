"use client";

import { useTranslations } from "next-intl";
import { ErrorState } from "@/core/ui-states";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import Section from "../../HomePage/atoms/Section";
import SectionHeading from "../../HomePage/molecules/SectionHeading";
import PricingSkeleton from "../molecules/PricingSkeleton";
import { usePlans } from "../hooks/usePlan";
import PricingComparison from "../molecules/PricingComparison";

const PricingSection = () => {
  const t = useTranslations("home.pricing");
  const { data, isError } = usePlans();

  return (
    <Section id="pricing" className="bg-muted">
      <div className="space-y-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        {isError ? (
          <ErrorState />
        ) : !data ? (
          <PricingSkeleton />
        ) : (
          <>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3 md:items-stretch">
              {data.data.map((plan) => (
                <article
                  key={plan.key}
                  className={`flex flex-col gap-4 rounded-2xl border bg-card p-6 ${
                    plan.badge ? "border-blue-500 shadow-lg" : "border-border"
                  }`}
                >
                  {plan.badge && (
                    <span className="w-fit rounded-full bg-blue-600 px-3 py-1 text-xs text-white">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.blurb}</p>
                  <p className="text-3xl font-bold">
                    {plan.price_per_seat.month}{" "}
                    <span className="text-sm font-normal">
                      {data.meta.currency}
                    </span>
                  </p>

                  <ul className="flex-1 space-y-2 text-sm">
                    {plan.highlights.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>

                  <ButtonLink href="/sign-up" variant="gradient" size="lg">
                    {plan.cta?.label ?? plan.name}
                  </ButtonLink>
                </article>
              ))}
            </div>

            <PricingComparison plans={data.data} />
          </>
        )}
      </div>
    </Section>
  );
};

export default PricingSection;
