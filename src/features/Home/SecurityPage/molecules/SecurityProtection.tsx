import { useTranslations } from "next-intl";
import { Check, Bug } from "lucide-react";

import { cn } from "@/lib/utils/utils";

import Section from "../../HomePage/atoms/Section";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { securityChecks } from "../data/security";

const SecurityProtection = () => {
  const t = useTranslations("security.protection");

  return (
    <Section>
      <div className="space-y-8">
        <Title as="h2" size="2xl" isCenter>
          {t("title")}
        </Title>

        <div className="grid gap-4 md:grid-cols-2">
          {[securityChecks.slice(0, 3), securityChecks.slice(3)].map(
            (group, index) => (
              <div
                key={index}
                className="ds-bg-muted space-y-5 rounded-2xl p-6"
              >
                {group.map((item) => (
                  <div key={item.key} className="flex items-start gap-3">
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#6254e7] to-[#299cff] text-white">
                      <Check className="size-3.5" />
                    </div>

                    <Text
                      size="xs"
                      variant="primary"
                      className="pt-1 leading-relaxed"
                    >
                      {t(`items.${item.key}`)}
                    </Text>
                  </div>
                ))}
              </div>
            ),
          )}
        </div>

        <div className="ds-bg-muted flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Title as="h3" size="lg">
              {t("report.title")}
            </Title>

            <Text size="xs" className="max-w-xl leading-relaxed">
              {t("report.description")}
            </Text>
          </div>

          <a
            href="mailto:security@cirvo.app"
            className={cn(
              "inline-flex shrink-0 items-center justify-center gap-2",
              "rounded-lg border border-border bg-card px-4 py-2.5",
              "ds-text-xs ds-text-primary font-medium transition-colors",
              "hover:bg-muted",
            )}
          >
            <Bug className="size-4" />
            {t("report.button")}
          </a>
        </div>
      </div>
    </Section>
  );
};

export default SecurityProtection;
