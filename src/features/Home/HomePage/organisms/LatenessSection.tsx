"use client";
import Section from "../atoms/Section";
import { useTranslations } from "next-intl";
import SectionHeading from "../molecules/SectionHeading";
import { Lateness } from "../data/home";
import CheckItem from "../molecules/CheckItem";
import LatenessCard from "../molecules/LatenessCard";

const LatenessSection = () => {
  const t = useTranslations("home.lateness");

  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <SectionHeading
            align="start"
            title={t("title")}
            subtitle={t("description")}
          />

          <ul className="space-y-3">
            {Lateness.map((key) => (
              <CheckItem key={key} text={t(`points.${key}`)} />
            ))}
          </ul>
        </div>

        <LatenessCard />
      </div>
    </Section>
  );
};

export default LatenessSection;
