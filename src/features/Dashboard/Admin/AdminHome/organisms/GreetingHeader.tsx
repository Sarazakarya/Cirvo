import { useLocale, useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { formatDate } from "../data/date";

const GreetingHeader = ({
  name,
  expected,
}: {
  name: string;
  expected: number;
}) => {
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
    <div className="space-y-1">
      <Title as="h1" size="2xl" variant="primary">
        {t(`greeting.${greeting}`, { name })}
      </Title>
      <Text size="sm" variant="secondary">
        {t("subtitle", { date, count: expected })}
      </Text>
    </div>
  );
};

export default GreetingHeader;
