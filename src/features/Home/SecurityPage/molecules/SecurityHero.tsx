import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Section from "../../HomePage/atoms/Section";

import { securityFeatures } from "../data/security";
import PillBadge from "../../FaeturesPage/atoms/PillBadge";
import SecurityFeatureCard from "./SecurityFeatureCard";

const SecurityHero = () => {
  const t = useTranslations("security");

  return (
    <Section className="bg-linear-to-br from-[#f5f3ff] via-white to-[#e5f0ff]">
      <div className="space-y-10">
        <div className="space-y-4 text-center">
          <PillBadge>{t("hero.badge")}</PillBadge>

          <Title
            as="h1"
            size="3xl"
            isCenter
            className="mx-auto max-w-3xl tracking-tight sm:text-5xl"
          >
            {t("hero.title")}
          </Title>

          <Text
            size="sm"
            isCenter
            className="mx-auto max-w-xl leading-relaxed sm:ds-text-base"
          >
            {t("hero.subtitle")}
          </Text>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {securityFeatures.map((feature) => (
            <SecurityFeatureCard
              key={feature.key}
              icon={feature.icon}
              iconClass={feature.iconClass}
              title={t(`features.${feature.key}.title`)}
              description={t(`features.${feature.key}.description`)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default SecurityHero;
