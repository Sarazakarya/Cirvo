import { useTranslations } from "next-intl";

import Section from "../../HomePage/atoms/Section";
import SectionHeading from "../../HomePage/molecules/SectionHeading";
import { plans } from "../../HomePage/data/home";
import PricingCard from "../../HomePage/molecules/PricingCard";
import PricingComparison from "../molecules/PricingComparison";

const PricingSection = () => {
  const t = useTranslations("home.pricing");

  return (
    <Section id="pricing" className="bg-muted">
      <div className="space-y-12">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
        />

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

        <PricingComparison />
      </div>
    </Section>
  );
};

export default PricingSection;