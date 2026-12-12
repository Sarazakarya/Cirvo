import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Section from "../../HomePage/atoms/Section";
import StatCard from "../molecules/StatCard";

import { stat } from "../data/about";
import PillBadge from "../../FaeturesPage/atoms/PillBadge";

const AboutHeroSection = () => {
  const t = useTranslations("about");

  return (
    <Section className="bg-linear-to-b from-[#eef3ff] via-[#f5f8ff] to-white">
      <div className="space-y-10 text-center">
        <div className="space-y-4">
          <PillBadge>{t("hero.badge")}</PillBadge>

          <Title
            as="h1"
            size="3xl"
            isCenter
            className="mx-auto max-w-3xl tracking-tight sm:text-5xl"
          >
            {t("hero.title")}
          </Title>

          <Text size="sm" isCenter className="mx-auto max-w-xl sm:ds-text-base">
            {t("hero.subtitle")}
          </Text>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stat.map((key) => (
            <StatCard
              key={key}
              value={t(`stats.${key}.value`)}
              label={t(`stats.${key}.label`)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default AboutHeroSection;
