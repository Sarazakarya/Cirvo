import { useTranslations } from "next-intl";
import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";
import { steps } from "../data/home";
import StepCard from "../molecules/StepCard";

const StepsSection = () => {
  const t = useTranslations("home.steps");

  return (
    <Section className="space-y-10">
      <SectionHeading title={t("title")} subtitle={t("subtitle")} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((key, index) => (
          <StepCard
            key={key}
            number={index + 1}
            title={t(`items.${key}.title`)}
            description={t(`items.${key}.description`)}
          />
        ))}
      </div>
    </Section>
  );
};

export default StepsSection;
