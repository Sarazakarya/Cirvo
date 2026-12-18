import { useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

const RecordingsHeader = () => {
  const t = useTranslations("dashboard.recordings");

  return (
    <header className="space-y-1">
      <Title as="h1" size="2xl">
        {t("title")}
      </Title>
      <Text size="sm">{t("subtitle")}</Text>
    </header>
  );
};

export default RecordingsHeader;
