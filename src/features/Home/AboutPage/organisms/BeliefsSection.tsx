"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Section from "../../HomePage/atoms/Section";
import BeliefItem from "../molecules/BeliefItem";
import BeliefPanel from "../molecules/BeliefPanel";
import { BELIEFS } from "../data/about";

const BeliefsSection = () => {
  const t = useTranslations("about.beliefs");

  const [activeKey, setActiveKey] = useState<string>(BELIEFS[0].key);

  const active =
    BELIEFS.find((belief) => belief.key === activeKey) ?? BELIEFS[0];

  return (
    <Section className="bg-muted">
      <div className="space-y-8">
        <Title as="h2" size="2xl" isCenter>
          {t("title")}
        </Title>

        <div className="grid gap-4 lg:grid-cols-[1fr_1.7fr]">
          <div className="flex flex-col gap-3">
            {BELIEFS.map((belief) => (
              <BeliefItem
                key={belief.key}
                icon={belief.icon}
                title={t(`items.${belief.key}.title`)}
                subtitle={t(`items.${belief.key}.subtitle`)}
                isActive={belief.key === activeKey}
                onClick={() => setActiveKey(belief.key)}
              />
            ))}
          </div>

          <BeliefPanel
            title={t(`items.${active.key}.title`)}
            headline={t(`items.${active.key}.headline`)}
            productLabel={t("productLabel")}
            description={t(`items.${active.key}.description`)}
            bars={active.bars.map((bar) => ({
              label: t(`bars.${bar.key}`),
              value: bar.value,
            }))}
          />
        </div>
      </div>
    </Section>
  );
};

export default BeliefsSection;
