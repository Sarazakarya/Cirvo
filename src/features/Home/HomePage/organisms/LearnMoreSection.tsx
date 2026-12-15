import Link from "next/link";
import { ChevronRight, HelpCircle, LineChart, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";
import { learnMoreItems } from "../data/home";

const iconMap = {
  features: LineChart,
  security: ShieldCheck,
  helpCenter: HelpCircle,
} as const;

const LearnMoreSection = () => {
  const t = useTranslations("learnMore");

  return (
    <Section>
      <div className="space-y-10">
        <SectionHeading title={t("title")} />

        <div className="relative grid gap-6 md:grid-cols-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-0 left-0 hidden h-2 -translate-y-1/2 rounded-full bg-linear-to-r from-[#3b82f6] via-[#6254e7] to-[#887df5] opacity-80 md:block"
          />

          {learnMoreItems.map((item) => {
            const Icon = iconMap[item.key];

            return (
              <div
                key={item.key}
                className="ds-bg-card border-border relative z-10 flex flex-col justify-between rounded-2xl border p-6 shadow-xs"
              >
                <div>
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl",
                      item.iconBg,
                      item.iconColor,
                    )}
                  >
                    <Icon className="size-5" />
                  </div>

                  <h3 className="ds-text-md ds-text-primary mt-4 font-semibold">
                    {t(`items.${item.key}.title`)}
                  </h3>

                  <p className="ds-text-sm ds-text-secondary mt-2 leading-relaxed">
                    {t(`items.${item.key}.description`)}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="text-primary mt-6 flex w-fit items-center gap-2 font-medium"
                >
                  <span>{t(`items.${item.key}.cta`)}</span>
                  <ChevronRight className="size-4 rtl:rotate-180" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default LearnMoreSection;
