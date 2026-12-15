import { useTranslations } from "next-intl";
import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";

import PricingCard from "../molecules/PricingCard";
import { plans } from "../data/home";

const PricingSection = () => {
  const t = useTranslations("home.pricing");

  return (
    <Section id="pricing" className="bg-muted">
      <div className="space-y-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3 md:items-stretch">
          {plans.map((plan) => (
            <PricingCard
              key={plan.key}
              planKey={plan.key}
              price={plan.price}
              href={plan.href}
              featured={plan.featured}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default PricingSection;
