import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "../data/date";
import { KPI } from "../data/adminOverview";
import TeamFilterTabs from "../molecules/TeamFilterTabs";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const GreetingHeader = ({ name }: { name: string }) => {
  const t = useTranslations("dashboard.overview");
  const locale = useLocale();

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";

  const date = formatDate(now, locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <Title as="h1" size="2xl" variant="primary">
          {t(`greeting.${greeting}`, { name })}
        </Title>
        <Text size="sm" variant="secondary">
          {t("subtitle", { date, count: KPI.expected })}
        </Text>
      </div>

      <TeamFilterTabs />
    </div>
  );
};

export default GreetingHeader;
