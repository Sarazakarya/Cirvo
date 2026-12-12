"use client";

import { useState } from "react";
import {
  BarChart3,
  CalendarClock,
  CreditCard,
  HardDrive,
  LayoutGrid,
  Star,
} from "@/assets/icons/icons";

import { useTranslations } from "next-intl";
import Link from "next/link";

import { cn } from "@/lib/utils/utils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { helpTopics } from "../data/help";
import Section from "../../HomePage/atoms/Section";
import HelpSearch from "../moecules/HelpSearch";

const topicIconMap = {
  gettingStarted: Star,
  virtualOffice: LayoutGrid,
  attendance: CalendarClock,
  reports: BarChart3,
  recordings: HardDrive,
  billing: CreditCard,
} as const;

const HelpHeroSection = () => {
  const t = useTranslations("help");
  const [query, setQuery] = useState("");

  const filteredTopics = helpTopics.filter((topic) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const title = t(`topics.${topic.key}.title`).toLowerCase();
    const description = t(`topics.${topic.key}.description`).toLowerCase();
    return title.includes(q) || description.includes(q);
  });

  return (
    <div className="relative overflow-hidden bg-linear-to-b from-[#eef3ff] via-[#f5f8ff] to-white ">
      <Section className="py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="ds-bg-brand-soft ds-text-brand inline-block rounded-full px-3.5 py-1 text-xs font-medium">
              {t("badge")}
            </span>

            <Title
              as="h1"
              size="3xl"
              className="mt-4 tracking-tight sm:text-4xl md:text-5xl"
            >
              {t("title")}
            </Title>

            <Text size="sm" className="mt-3">
              {t("subtitle")}
            </Text>

            <HelpSearch
              value={query}
              onChange={setQuery}
              placeholder={t("searchPlaceholder")}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic) => {
              const Icon = topicIconMap[topic.key];

              return (
                <Link
                  key={topic.key}
                  href={topic.href}
                  className="ds-bg-card border-border hover:border-primary/40 group flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div
                      className={cn(
                        "flex size-9 items-center justify-center rounded-lg",
                        topic.iconBg,
                        topic.iconColor,
                      )}
                    >
                      <Icon className="size-4" />
                    </div>

                    <Title
                      as="h2"
                      size="base"
                      className="group-hover:text-primary mt-4 transition-colors"
                    >
                      {t(`topics.${topic.key}.title`)}
                    </Title>

                    <Text size="xs" className="mt-1.5 leading-relaxed">
                      {t(`topics.${topic.key}.description`)}
                    </Text>
                  </div>

                  <Text size="xs" variant="blue" className="mt-5 font-medium">
                    {t("articlesCount", {
                      count: topic.articlesCount,
                    })}
                  </Text>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>
    </div>
  );
};

export default HelpHeroSection;
